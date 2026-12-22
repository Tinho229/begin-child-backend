import {
  challengeRoomName,
  classRoomName,
  getSocketServer,
  userRoomName
} from "../realtime/socket-store.js";
import * as challengeService from "./challenge.service.js";
import type { SerializedChallengeRoom } from "./challenge.service.js";
import { notifyClassAboutChallengeRoom } from "./notification.service.js";

const getFullRoomMessage = (room: SerializedChallengeRoom): string => {
  return room.mode === "SOLO"
    ? "Duel complet ! La partie est prête."
    : "Salon complet ! Les deux équipes de 3 joueurs sont prêtes.";
};

const emitRoomJoinedEvents = async (
  room: SerializedChallengeRoom,
  joinedUserId: string
): Promise<void> => {
  const io = getSocketServer();
  if (!io) return;

  await io.in(userRoomName(joinedUserId)).socketsJoin(challengeRoomName(room.id));

  const participant = room.participants.find((p) => p.userId === joinedUserId);

  io.to(challengeRoomName(room.id)).emit("challenge:player_joined", {
    room,
    participant
  });
  io.to([challengeRoomName(room.id), classRoomName(room.classLevel)]).emit(
    "challenge:updated",
    { room }
  );

  if (room.status === "FULL") {
    io.to(challengeRoomName(room.id)).emit("challenge:full", {
      room,
      message: getFullRoomMessage(room)
    });
    io.to([challengeRoomName(room.id), classRoomName(room.classLevel)]).emit(
      "challenge:state_changed",
      {
        roomId: room.id,
        status: room.status,
        room
      }
    );
  }
};

const emitRoomCreatedEvents = async (
  room: SerializedChallengeRoom,
  creatorUserId: string
): Promise<void> => {
  const io = getSocketServer();
  if (io) {
    await io
      .in(userRoomName(creatorUserId))
      .socketsJoin(challengeRoomName(room.id));

    io.to(classRoomName(room.classLevel))
      .except(userRoomName(creatorUserId))
      .emit("challenge:available", { room });
    io.to(classRoomName(room.classLevel)).emit("challenge:updated", { room });
  }

  void notifyClassAboutChallengeRoom(room).catch((error) => {
    console.error("Erreur notification FCM nouveau défi :", error);
  });
};

export const findOrCreateSoloMatchAndNotify = async (
  userId: string,
  params: {
    subject: string;
    questionCount: number;
  }
) => {
  const result = await challengeService.findOrCreateSoloMatch(userId, params);

  if (result.action === "CREATED") {
    await emitRoomCreatedEvents(result.room, userId);
  } else {
    await emitRoomJoinedEvents(result.room, userId);
  }

  return result;
};

export const createGroupRoomAndNotify = async (
  userId: string,
  params: {
    subject: string;
    questionCount: number;
  }
) => {
  const room = await challengeService.createGroupRoom(userId, params);

  await emitRoomCreatedEvents(room, userId);

  return room;
};

export const joinRoomAndNotify = async (userId: string, roomId: string) => {
  const room = await challengeService.joinChallengeRoom(userId, roomId);

  await emitRoomJoinedEvents(room, userId);

  return room;
};

export const leaveRoomAndNotify = async (userId: string, roomId: string) => {
  const result = await challengeService.leaveChallengeRoom(userId, roomId);
  const { room, previousStatus, leftUserId } = result;

  const io = getSocketServer();
  if (io) {
    await io
      .in(userRoomName(userId))
      .socketsLeave(challengeRoomName(room.id));

    io.to(userRoomName(userId)).emit("challenge:left", {
      roomId: room.id,
      room
    });

    io.to(challengeRoomName(room.id)).emit("challenge:player_left", {
      room,
      leftUserId
    });
    io.to([challengeRoomName(room.id), classRoomName(room.classLevel)]).emit(
      "challenge:updated",
      { room }
    );

    if (room.status !== previousStatus) {
      io.to([challengeRoomName(room.id), classRoomName(room.classLevel)]).emit(
        "challenge:state_changed",
        {
          roomId: room.id,
          status: room.status,
          room
        }
      );

      if (previousStatus === "FULL" && room.status === "WAITING") {
        io.to(classRoomName(room.classLevel))
          .except(challengeRoomName(room.id))
          .emit("challenge:available", {
            room
          });
      }
    }
  }

  return result;
};

export const startRoomAndNotify = async (userId: string, roomId: string) => {
  const room = await challengeService.startChallengeRoom(userId, roomId);

  const io = getSocketServer();
  if (io) {
    io.to([challengeRoomName(room.id), classRoomName(room.classLevel)]).emit(
      "challenge:state_changed",
      {
        roomId: room.id,
        status: room.status,
        room
      }
    );
    io.to([challengeRoomName(room.id), classRoomName(room.classLevel)]).emit(
      "challenge:updated",
      { room }
    );
  }

  return room;
};
