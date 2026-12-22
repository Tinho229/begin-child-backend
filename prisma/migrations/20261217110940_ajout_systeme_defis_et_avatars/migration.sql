-- CreateEnum
CREATE TYPE "ChallengeMode" AS ENUM ('SOLO', 'GROUP');

-- CreateEnum
CREATE TYPE "ChallengeStatus" AS ENUM ('WAITING', 'FULL', 'IN_PROGRESS', 'FINISHED', 'CANCELLED');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "avatarId" TEXT NOT NULL DEFAULT 'avatar_01',
ADD COLUMN     "fcmToken" TEXT;

-- CreateTable
CREATE TABLE "challenge_rooms" (
    "id" TEXT NOT NULL,
    "mode" "ChallengeMode" NOT NULL,
    "subject" TEXT NOT NULL,
    "questionCount" INTEGER NOT NULL,
    "classLevel" TEXT NOT NULL,
    "status" "ChallengeStatus" NOT NULL DEFAULT 'WAITING',
    "maxPlayers" INTEGER NOT NULL,
    "hostId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "challenge_rooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "challenge_participants" (
    "id" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "team" INTEGER NOT NULL DEFAULT 1,
    "isReady" BOOLEAN NOT NULL DEFAULT true,
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "challenge_participants_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "challenge_rooms_classLevel_status_mode_idx" ON "challenge_rooms"("classLevel", "status", "mode");

-- CreateIndex
CREATE INDEX "challenge_rooms_hostId_idx" ON "challenge_rooms"("hostId");

-- CreateIndex
CREATE INDEX "challenge_participants_userId_idx" ON "challenge_participants"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "challenge_participants_roomId_userId_key" ON "challenge_participants"("roomId", "userId");

-- AddForeignKey
ALTER TABLE "challenge_rooms" ADD CONSTRAINT "challenge_rooms_hostId_fkey" FOREIGN KEY ("hostId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "challenge_participants" ADD CONSTRAINT "challenge_participants_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "challenge_rooms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "challenge_participants" ADD CONSTRAINT "challenge_participants_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
