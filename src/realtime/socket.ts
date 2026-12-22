import type { Server as HttpServer } from "node:http";
import { Server as SocketIOServer, type Socket } from "socket.io";

import { findUserById } from "../models/user.model.js";
import * as challengeService from "../services/challenge.service.js";
import * as challengeRealtimeService from "../services/challenge-realtime.service.js";
import { AppError } from "../utils/app-error.js";
import { verifyToken } from "../utils/jwt.util.js";
import {
  createGroupRoomSchema,
  roomParamsSchema,
  soloMatchmakingSchema
} from "../validations/challenge.validation.js";
import {
  cancelDisconnectTimer,
  challengeRoomName,
  classRoomName,
  clearAllDisconnectTimers,
  getSocketServer,
  scheduleDisconnectTimer,
  setSocketServer,
  userRoomName
} from "./socket-store.js";

interface SocketUserData {
  userId: string;
  classLevel: string;
  fullName: string;
  avatarId: string;
}

type SocketAck = (response: {
  success: boolean;
  message?: string;
  statusCode?: number;
  data?: unknown;
}) => void;

const DEFAULT_DISCONNECT_GRACE_MS = 15_000;

const getDisconnectGraceMs = (): number => {
  const configured = Number(process.env.CHALLENGE_DISCONNECT_GRACE_MS);
  if (Number.isFinite(configured) && configured >= 0) {
    return configured;
  }
  return DEFAULT_DISCONNECT_GRACE_MS;
};

const extractTokenFromSocket = (socket: Socket): string | null => {
  const authToken = socket.handshake.auth?.token;
  if (typeof authToken === "string" && authToken.trim().length > 0) {
    return authToken.replace(/^Bearer\s+/i, "").trim();
  }

  const headerAuth = socket.handshake.headers.authorization;
  if (typeof headerAuth === "string" && headerAuth.startsWith("Bearer ")) {
    return headerAuth.substring(7).trim();
  }

  return null;
};

const handleSocketAction = async (
  socket: Socket,
  ack: unknown,
  action: () => Promise<{ message?: string; data?: unknown }>
) => {
  const callback = typeof ack === "function" ? (ack as SocketAck) : undefined;

  try {
    const result = await action();
    callback?.({
      success: true,
      message: result.message,
      data: result.data
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    const message =
      error instanceof AppError
        ? error.message
        : "Une erreur temps réel est survenue.";

    socket.emit("challenge:error", { statusCode, message });
    callback?.({
      success: false,
      statusCode,
      message
    });
  }
};

export const initializeSocketServer = (
  httpServer: HttpServer
): SocketIOServer => {
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.FRONTEND_URL?.split(",") ?? true,
      credentials: true
    }
  });

  setSocketServer(io);

  io.use(async (socket, next) => {
    try {
      const token = extractTokenFromSocket(socket);
      if (!token) {
        return next(new Error("Authentification requise."));
      }

      const decoded = verifyToken(token);
      if (!decoded.sub) {
        return next(new Error("Token invalide."));
      }

      const user = await findUserById(decoded.sub);
      if (!user) {
        return next(new Error("Utilisateur introuvable."));
      }

      socket.data.user = {
        userId: user.id,
        classLevel: user.classLevel,
        fullName: user.fullName,
        avatarId: user.avatarId
      } satisfies SocketUserData;

      return next();
    } catch {
      return next(new Error("Session invalide ou expirée."));
    }
  });

  io.on("connection", (socket) => {
    const user = socket.data.user as SocketUserData;

    cancelDisconnectTimer(user.userId);

    const joinInitialRooms = async () => {
      await socket.join(classRoomName(user.classLevel));
      await socket.join(userRoomName(user.userId));

      try {
        const activeRoom = await challengeService.getActiveRoomForUser(
          user.userId
        );
        if (activeRoom) {
          await socket.join(challengeRoomName(activeRoom.id));
          socket.emit("challenge:sync", { room: activeRoom });
        }
      } catch (error) {
        console.error("Erreur lors de la synchronisation socket :", error);
      }
    };

    const readyPromise = joinInitialRooms();

    socket.on("challenge:solo_find", (payload: unknown, ack?: unknown) => {
      void handleSocketAction(socket, ack, async () => {
        await readyPromise;
        const parsed = soloMatchmakingSchema.safeParse(payload);
        if (!parsed.success) {
          throw new AppError(
            400,
            parsed.error.issues[0]?.message ?? "Paramètres de défi invalides."
          );
        }

        const result = await challengeRealtimeService.findOrCreateSoloMatchAndNotify(
          user.userId,
          parsed.data
        );

        return {
          message:
            result.action === "MATCHED"
              ? "Adversaire trouvé ! Le duel est complet."
              : "Recherche d'un adversaire en cours.",
          data: result
        };
      });
    });

    socket.on("challenge:group_create", (payload: unknown, ack?: unknown) => {
      void handleSocketAction(socket, ack, async () => {
        await readyPromise;
        const parsed = createGroupRoomSchema.safeParse(payload);
        if (!parsed.success) {
          throw new AppError(
            400,
            parsed.error.issues[0]?.message ?? "Paramètres de salon invalides."
          );
        }

        const room = await challengeRealtimeService.createGroupRoomAndNotify(
          user.userId,
          parsed.data
        );

        return {
          message: "Salon de groupe créé avec succès.",
          data: { room }
        };
      });
    });

    socket.on("challenge:join", (payload: unknown, ack?: unknown) => {
      void handleSocketAction(socket, ack, async () => {
        await readyPromise;
        const parsed = roomParamsSchema.safeParse(payload);
        if (!parsed.success) {
          throw new AppError(
            400,
            parsed.error.issues[0]?.message ?? "Identifiant de salon invalide."
          );
        }

        const room = await challengeRealtimeService.joinRoomAndNotify(
          user.userId,
          parsed.data.roomId
        );

        return {
          message:
            room.status === "FULL"
              ? room.mode === "SOLO"
                ? "Duel complet ! La partie peut commencer."
                : "Salon complet ! Les deux équipes sont prêtes."
              : "Vous avez rejoint le salon.",
          data: { room }
        };
      });
    });

    socket.on("challenge:leave", (payload: unknown, ack?: unknown) => {
      void handleSocketAction(socket, ack, async () => {
        await readyPromise;
        const parsed = roomParamsSchema.safeParse(payload);
        if (!parsed.success) {
          throw new AppError(
            400,
            parsed.error.issues[0]?.message ?? "Identifiant de salon invalide."
          );
        }

        const result = await challengeRealtimeService.leaveRoomAndNotify(
          user.userId,
          parsed.data.roomId
        );

        return {
          message: "Vous avez quitté le salon.",
          data: { room: result.room }
        };
      });
    });

    socket.on("challenge:start", (payload: unknown, ack?: unknown) => {
      void handleSocketAction(socket, ack, async () => {
        await readyPromise;
        const parsed = roomParamsSchema.safeParse(payload);
        if (!parsed.success) {
          throw new AppError(
            400,
            parsed.error.issues[0]?.message ?? "Identifiant de salon invalide."
          );
        }

        const room = await challengeRealtimeService.startRoomAndNotify(
          user.userId,
          parsed.data.roomId
        );

        return {
          message: "La partie a commencé.",
          data: { room }
        };
      });
    });

    socket.on("challenge:subscribe_room", (payload: unknown, ack?: unknown) => {
      void handleSocketAction(socket, ack, async () => {
        await readyPromise;
        const parsed = roomParamsSchema.safeParse(payload);
        if (!parsed.success) {
          throw new AppError(
            400,
            parsed.error.issues[0]?.message ?? "Identifiant de salon invalide."
          );
        }

        const room = await challengeService.getRoomDetails(
          user.userId,
          parsed.data.roomId
        );
        await socket.join(challengeRoomName(room.id));

        return { data: { room } };
      });
    });

    socket.on("disconnect", async () => {
      try {
        const remainingSockets = await io
          .in(userRoomName(user.userId))
          .fetchSockets();

        if (remainingSockets.length > 0) {
          return;
        }

        const activeRoom = await challengeService.getActiveRoomForUser(
          user.userId
        );

        if (!activeRoom) {
          return;
        }

        const graceMs = getDisconnectGraceMs();

        scheduleDisconnectTimer(user.userId, graceMs, async () => {
          const reconnectedSockets = await io
            .in(userRoomName(user.userId))
            .fetchSockets();

          if (reconnectedSockets.length > 0) {
            return;
          }

          const currentActive = await challengeService.getActiveRoomForUser(
            user.userId
          );

          if (!currentActive) {
            return;
          }

          await challengeRealtimeService.leaveRoomAndNotify(
            user.userId,
            currentActive.id
          );
        });
      } catch (error) {
        console.error(
          `Erreur lors de la gestion de déconnexion (${user.userId}) :`,
          error
        );
      }
    });
  });

  return io;
};

export const closeSocketServer = async (): Promise<void> => {
  clearAllDisconnectTimers();
  const io = getSocketServer();
  setSocketServer(null);
  if (io) {
    await new Promise<void>((resolve) => {
      io.close(() => resolve());
    });
  }
};
