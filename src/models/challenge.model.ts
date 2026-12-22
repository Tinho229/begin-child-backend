import { prisma } from "../config/prisma.js";
import {
  type ChallengeMode,
  type ChallengeStatus,
  Prisma
} from "../generated/prisma/client.js";
import { ACTIVE_CHALLENGE_STATUSES } from "../constants/challenge.constants.js";

type DbClient = Prisma.TransactionClient | typeof prisma;

export const challengeRoomInclude = {
  participants: {
    orderBy: {
      joinedAt: "asc" as const
    },
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
          classLevel: true,
          avatarId: true
        }
      }
    }
  }
} satisfies Prisma.ChallengeRoomInclude;

export type ChallengeRoomWithParticipants = Prisma.ChallengeRoomGetPayload<{
  include: typeof challengeRoomInclude;
}>;

export const lockUserRow = async (
  tx: Prisma.TransactionClient,
  userId: string
) => {
  const rows = await tx.$queryRaw<Array<{ id: string; classLevel: string }>>`
    SELECT id, "classLevel"
    FROM "users"
    WHERE id = ${userId}
    FOR UPDATE
  `;
  return rows[0] ?? null;
};

export const lockChallengeRoomRow = async (
  tx: Prisma.TransactionClient,
  roomId: string
) => {
  const rows = await tx.$queryRaw<Array<{ id: string }>>`
    SELECT id
    FROM "challenge_rooms"
    WHERE id = ${roomId}
    FOR UPDATE
  `;
  return rows[0] ?? null;
};

export const findWaitingSoloRoomCandidateId = async (
  tx: Prisma.TransactionClient,
  params: {
    classLevel: string;
    subject: string;
    questionCount: number;
    excludeUserId: string;
  }
) => {
  const rows = await tx.$queryRaw<Array<{ id: string }>>`
    SELECT id
    FROM "challenge_rooms"
    WHERE "mode" = 'SOLO'::"ChallengeMode"
      AND "status" = 'WAITING'::"ChallengeStatus"
      AND "classLevel" = ${params.classLevel}
      AND "subject" = ${params.subject}
      AND "questionCount" = ${params.questionCount}
      AND "hostId" <> ${params.excludeUserId}
    ORDER BY "createdAt" ASC
    LIMIT 1
    FOR UPDATE SKIP LOCKED
  `;
  return rows[0]?.id ?? null;
};

export const findChallengeRoomById = (
  roomId: string,
  db: DbClient = prisma
): Promise<ChallengeRoomWithParticipants | null> => {
  return db.challengeRoom.findUnique({
    where: { id: roomId },
    include: challengeRoomInclude
  });
};

export const findActiveParticipationByUserId = (
  userId: string,
  db: DbClient = prisma
) => {
  return db.challengeParticipant.findFirst({
    where: {
      userId,
      room: {
        status: {
          in: [...ACTIVE_CHALLENGE_STATUSES] as ChallengeStatus[]
        }
      }
    },
    include: {
      room: {
        include: challengeRoomInclude
      }
    }
  });
};

export const listWaitingRoomsByClass = (
  classLevel: string,
  filters?: {
    mode?: ChallengeMode;
    subject?: string;
  },
  db: DbClient = prisma
): Promise<ChallengeRoomWithParticipants[]> => {
  return db.challengeRoom.findMany({
    where: {
      classLevel,
      status: "WAITING",
      ...(filters?.mode ? { mode: filters.mode } : {}),
      ...(filters?.subject ? { subject: filters.subject } : {})
    },
    orderBy: {
      createdAt: "desc"
    },
    include: challengeRoomInclude
  });
};
