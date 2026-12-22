import { prisma } from "../config/prisma.js";
import {
  type ChallengeMode,
  type ChallengeStatus,
  Prisma
} from "../generated/prisma/client.js";
import {
  ACTIVE_CHALLENGE_STATUSES,
  GROUP_MAX_PLAYERS,
  GROUP_TEAM_SIZE,
  SOLO_MAX_PLAYERS,
  isSubjectAllowedForMode
} from "../constants/challenge.constants.js";
import {
  type ChallengeRoomWithParticipants,
  challengeRoomInclude,
  findActiveParticipationByUserId,
  findChallengeRoomById,
  findWaitingSoloRoomCandidateId,
  listWaitingRoomsByClass,
  lockChallengeRoomRow,
  lockUserRow
} from "../models/challenge.model.js";
import { findUserById } from "../models/user.model.js";
import { AppError } from "../utils/app-error.js";

export interface SerializedChallengeParticipant {
  userId: string;
  fullName: string;
  classLevel: string;
  avatarId: string;
  team: number;
  isHost: boolean;
  isReady: boolean;
  joinedAt: string;
}

export interface SerializedChallengeRoom {
  id: string;
  mode: ChallengeMode;
  subject: string;
  questionCount: number;
  classLevel: string;
  status: ChallengeStatus;
  maxPlayers: number;
  currentPlayers: number;
  availableSlots: number;
  hostId: string;
  createdAt: string;
  updatedAt: string;
  participants: SerializedChallengeParticipant[];
  teams: {
    team1: SerializedChallengeParticipant[];
    team2: SerializedChallengeParticipant[];
  };
}

const CHALLENGE_TX_OPTIONS = {
  maxWait: 5000,
  timeout: 15000
} as const;

export const serializeChallengeRoom = (
  room: ChallengeRoomWithParticipants
): SerializedChallengeRoom => {
  const participants: SerializedChallengeParticipant[] = room.participants.map(
    (participant) => ({
      userId: participant.userId,
      fullName: participant.user.fullName,
      classLevel: participant.user.classLevel,
      avatarId: participant.user.avatarId,
      team: participant.team,
      isHost: participant.userId === room.hostId,
      isReady: participant.isReady,
      joinedAt: participant.joinedAt.toISOString()
    })
  );

  const currentPlayers = participants.length;

  return {
    id: room.id,
    mode: room.mode,
    subject: room.subject,
    questionCount: room.questionCount,
    classLevel: room.classLevel,
    status: room.status,
    maxPlayers: room.maxPlayers,
    currentPlayers,
    availableSlots: Math.max(0, room.maxPlayers - currentPlayers),
    hostId: room.hostId,
    createdAt: room.createdAt.toISOString(),
    updatedAt: room.updatedAt.toISOString(),
    participants,
    teams: {
      team1: participants.filter((p) => p.team === 1),
      team2: participants.filter((p) => p.team === 2)
    }
  };
};

const computeNextTeam = (
  mode: ChallengeMode,
  participants: Array<{ team: number }>
): number => {
  if (mode === "SOLO") {
    const team1Taken = participants.some((p) => p.team === 1);
    return team1Taken ? 2 : 1;
  }

  const team1Count = participants.filter((p) => p.team === 1).length;
  const team2Count = participants.filter((p) => p.team === 2).length;

  if (team1Count >= GROUP_TEAM_SIZE && team2Count >= GROUP_TEAM_SIZE) {
    throw new AppError(409, "Ce salon est complet.");
  }

  if (team1Count >= GROUP_TEAM_SIZE) {
    return 2;
  }

  if (team2Count >= GROUP_TEAM_SIZE) {
    return 1;
  }

  return team1Count <= team2Count ? 1 : 2;
};

const getRoomFullMessage = (mode: ChallengeMode): string => {
  return mode === "SOLO"
    ? "Ce duel est déjà complet."
    : "Ce salon est complet.";
};

const assertUserCanParticipate = async (
  tx: Prisma.TransactionClient,
  userId: string,
  targetRoomId?: string
) => {
  const lockedUser = await lockUserRow(tx, userId);

  if (!lockedUser) {
    throw new AppError(404, "Utilisateur introuvable.");
  }

  const activeParticipation = await findActiveParticipationByUserId(userId, tx);

  if (activeParticipation) {
    if (targetRoomId && activeParticipation.roomId === targetRoomId) {
      throw new AppError(409, "Vous êtes déjà inscrit dans ce salon.");
    }

    throw new AppError(
      409,
      "Vous participez déjà à un défi en attente ou en cours."
    );
  }

  return lockedUser;
};

const joinLockedRoomInTx = async (
  tx: Prisma.TransactionClient,
  params: {
    roomId: string;
    userId: string;
    userClassLevel: string;
  }
): Promise<SerializedChallengeRoom> => {
  const lockedRoom = await lockChallengeRoomRow(tx, params.roomId);

  if (!lockedRoom) {
    throw new AppError(404, "Salon de défi introuvable.");
  }

  const room = await findChallengeRoomById(params.roomId, tx);

  if (!room) {
    throw new AppError(404, "Salon de défi introuvable.");
  }

  if (room.classLevel !== params.userClassLevel) {
    throw new AppError(
      403,
      `Ce défi est réservé aux élèves de ${room.classLevel}.`
    );
  }

  if (room.participants.some((p) => p.userId === params.userId)) {
    throw new AppError(409, "Vous êtes déjà inscrit dans ce salon.");
  }

  if (room.status === "FULL" || room.participants.length >= room.maxPlayers) {
    throw new AppError(409, getRoomFullMessage(room.mode));
  }

  if (room.status !== "WAITING") {
    throw new AppError(409, "Ce salon n'accepte plus de nouveaux joueurs.");
  }

  const assignedTeam = computeNextTeam(room.mode, room.participants);

  await tx.challengeParticipant.create({
    data: {
      roomId: room.id,
      userId: params.userId,
      team: assignedTeam,
      isReady: true
    }
  });

  const updatedCount = room.participants.length + 1;
  const nextStatus: ChallengeStatus =
    updatedCount >= room.maxPlayers ? "FULL" : "WAITING";

  const updatedRoom = await tx.challengeRoom.update({
    where: { id: room.id },
    data: { status: nextStatus },
    include: challengeRoomInclude
  });

  return serializeChallengeRoom(updatedRoom);
};

export const findOrCreateSoloMatch = async (
  userId: string,
  params: {
    subject: string;
    questionCount: number;
  }
): Promise<{
  action: "MATCHED" | "CREATED";
  room: SerializedChallengeRoom;
}> => {
  if (!isSubjectAllowedForMode("SOLO", params.subject)) {
    throw new AppError(400, "Matière invalide pour un défi solo.");
  }

  return prisma.$transaction(async (tx) => {
    const user = await assertUserCanParticipate(tx, userId);

    for (let attempt = 0; attempt < 5; attempt++) {
      const candidateId = await findWaitingSoloRoomCandidateId(tx, {
        classLevel: user.classLevel,
        subject: params.subject,
        questionCount: params.questionCount,
        excludeUserId: userId
      });

      if (!candidateId) {
        break;
      }

      const candidate = await findChallengeRoomById(candidateId, tx);

      if (
        candidate &&
        candidate.status === "WAITING" &&
        candidate.participants.length < candidate.maxPlayers
      ) {
        const joinedRoom = await joinLockedRoomInTx(tx, {
          roomId: candidate.id,
          userId,
          userClassLevel: user.classLevel
        });

        return {
          action: "MATCHED",
          room: joinedRoom
        };
      }
    }

    const createdRoom = await tx.challengeRoom.create({
      data: {
        mode: "SOLO",
        subject: params.subject,
        questionCount: params.questionCount,
        classLevel: user.classLevel,
        status: "WAITING",
        maxPlayers: SOLO_MAX_PLAYERS,
        hostId: userId,
        participants: {
          create: {
            userId,
            team: 1,
            isReady: true
          }
        }
      },
      include: challengeRoomInclude
    });

    return {
      action: "CREATED",
      room: serializeChallengeRoom(createdRoom)
    };
  }, CHALLENGE_TX_OPTIONS);
};

export const createGroupRoom = async (
  userId: string,
  params: {
    subject: string;
    questionCount: number;
  }
): Promise<SerializedChallengeRoom> => {
  if (!isSubjectAllowedForMode("GROUP", params.subject)) {
    throw new AppError(400, "Matière invalide pour un défi groupe.");
  }

  return prisma.$transaction(async (tx) => {
    const user = await assertUserCanParticipate(tx, userId);

    const createdRoom = await tx.challengeRoom.create({
      data: {
        mode: "GROUP",
        subject: params.subject,
        questionCount: params.questionCount,
        classLevel: user.classLevel,
        status: "WAITING",
        maxPlayers: GROUP_MAX_PLAYERS,
        hostId: userId,
        participants: {
          create: {
            userId,
            team: 1,
            isReady: true
          }
        }
      },
      include: challengeRoomInclude
    });

    return serializeChallengeRoom(createdRoom);
  }, CHALLENGE_TX_OPTIONS);
};

export const joinChallengeRoom = async (
  userId: string,
  roomId: string
): Promise<SerializedChallengeRoom> => {
  return prisma.$transaction(async (tx) => {
    const user = await assertUserCanParticipate(tx, userId, roomId);

    return joinLockedRoomInTx(tx, {
      roomId,
      userId,
      userClassLevel: user.classLevel
    });
  }, CHALLENGE_TX_OPTIONS);
};

export const leaveChallengeRoom = async (
  userId: string,
  roomId: string
): Promise<{
  room: SerializedChallengeRoom;
  previousStatus: ChallengeStatus;
  leftUserId: string;
}> => {
  return prisma.$transaction(async (tx) => {
    const lockedRoom = await lockChallengeRoomRow(tx, roomId);

    if (!lockedRoom) {
      throw new AppError(404, "Salon de défi introuvable.");
    }

    const room = await findChallengeRoomById(roomId, tx);

    if (!room) {
      throw new AppError(404, "Salon de défi introuvable.");
    }

    const isParticipant = room.participants.some((p) => p.userId === userId);

    if (!isParticipant) {
      throw new AppError(404, "Vous ne participez pas à ce salon.");
    }

    if (
      !(ACTIVE_CHALLENGE_STATUSES as readonly string[]).includes(room.status)
    ) {
      throw new AppError(409, "Ce défi est déjà terminé ou annulé.");
    }

    await tx.challengeParticipant.delete({
      where: {
        roomId_userId: {
          roomId,
          userId
        }
      }
    });

    const remaining = room.participants.filter((p) => p.userId !== userId);

    let nextStatus: ChallengeStatus = room.status;
    let nextHostId = room.hostId;

    if (remaining.length === 0) {
      nextStatus =
        room.status === "IN_PROGRESS" ? "FINISHED" : "CANCELLED";
    } else {
      if (room.hostId === userId) {
        nextHostId = remaining[0].userId;
      }

      if (room.status === "FULL" && remaining.length < room.maxPlayers) {
        nextStatus = "WAITING";
      } else if (room.status === "IN_PROGRESS") {
        const team1Remaining = remaining.filter((p) => p.team === 1).length;
        const team2Remaining = remaining.filter((p) => p.team === 2).length;
        if (team1Remaining === 0 || team2Remaining === 0) {
          nextStatus = "FINISHED";
        }
      }
    }

    const updatedRoom = await tx.challengeRoom.update({
      where: { id: roomId },
      data: {
        status: nextStatus,
        hostId: nextHostId
      },
      include: challengeRoomInclude
    });

    return {
      room: serializeChallengeRoom(updatedRoom),
      previousStatus: room.status,
      leftUserId: userId
    };
  }, CHALLENGE_TX_OPTIONS);
};

export const startChallengeRoom = async (
  userId: string,
  roomId: string
): Promise<SerializedChallengeRoom> => {
  return prisma.$transaction(async (tx) => {
    const lockedRoom = await lockChallengeRoomRow(tx, roomId);

    if (!lockedRoom) {
      throw new AppError(404, "Salon de défi introuvable.");
    }

    const room = await findChallengeRoomById(roomId, tx);

    if (!room) {
      throw new AppError(404, "Salon de défi introuvable.");
    }

    if (room.hostId !== userId) {
      throw new AppError(
        403,
        "Seul l'hôte du salon peut démarrer la partie."
      );
    }

    if (room.status !== "FULL" || room.participants.length < room.maxPlayers) {
      throw new AppError(
        409,
        "Le salon doit être complet avant de démarrer."
      );
    }

    const updatedRoom = await tx.challengeRoom.update({
      where: { id: roomId },
      data: { status: "IN_PROGRESS" },
      include: challengeRoomInclude
    });

    return serializeChallengeRoom(updatedRoom);
  }, CHALLENGE_TX_OPTIONS);
};

export const listAvailableRooms = async (
  userId: string,
  filters?: {
    mode?: ChallengeMode;
    subject?: string;
  }
): Promise<SerializedChallengeRoom[]> => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError(404, "Utilisateur introuvable.");
  }

  const rooms = await listWaitingRoomsByClass(user.classLevel, filters);

  return rooms.map(serializeChallengeRoom);
};

export const getActiveRoomForUser = async (
  userId: string
): Promise<SerializedChallengeRoom | null> => {
  const activeParticipation = await findActiveParticipationByUserId(userId);

  if (!activeParticipation) {
    return null;
  }

  return serializeChallengeRoom(activeParticipation.room);
};

export const getRoomDetails = async (
  userId: string,
  roomId: string
): Promise<SerializedChallengeRoom> => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError(404, "Utilisateur introuvable.");
  }

  const room = await findChallengeRoomById(roomId);

  if (!room) {
    throw new AppError(404, "Salon de défi introuvable.");
  }

  if (room.classLevel !== user.classLevel) {
    throw new AppError(
      403,
      `Ce défi est réservé aux élèves de ${room.classLevel}.`
    );
  }

  return serializeChallengeRoom(room);
};
