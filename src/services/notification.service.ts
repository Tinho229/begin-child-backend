import { getFirebaseMessaging } from "../config/firebase.js";
import {
  clearFcmTokens,
  findClassmateFcmTokens,
  findUserById
} from "../models/user.model.js";
import type { SerializedChallengeRoom } from "./challenge.service.js";
import { AppError } from "../utils/app-error.js";
import { updateUserFcmToken } from "../models/user.model.js";

const INVALID_TOKEN_ERROR_CODES = new Set([
  "messaging/registration-token-not-registered",
  "messaging/invalid-registration-token"
]);

const FCM_MULTICAST_BATCH_SIZE = 500;

export const registerUserFcmToken = async (
  userId: string,
  fcmToken: string
): Promise<void> => {
  const user = await findUserById(userId);
  if (!user) {
    throw new AppError(404, "Utilisateur introuvable.");
  }

  await updateUserFcmToken(userId, fcmToken.trim());
};

export const removeUserFcmToken = async (userId: string): Promise<void> => {
  const user = await findUserById(userId);
  if (!user) {
    throw new AppError(404, "Utilisateur introuvable.");
  }

  await updateUserFcmToken(userId, null);
};

export const notifyClassAboutChallengeRoom = async (
  room: SerializedChallengeRoom
): Promise<void> => {
  const messaging = getFirebaseMessaging();
  if (!messaging) {
    return;
  }

  const tokens = await findClassmateFcmTokens(room.classLevel, room.hostId);
  if (tokens.length === 0) {
    return;
  }

  const host = room.participants.find((p) => p.userId === room.hostId);
  const hostName = host?.fullName ?? "Un camarade";

  const title =
    room.mode === "SOLO"
      ? `Nouveau duel · ${room.subject}`
      : `Défi groupe 3 vs 3 · ${room.subject}`;

  const body =
    room.mode === "SOLO"
      ? `${hostName} (${room.classLevel}) cherche un adversaire pour ${room.questionCount} questions !`
      : `${hostName} (${room.classLevel}) a ouvert un salon de groupe (${room.questionCount} questions).`;

  const invalidTokens: string[] = [];

  for (let i = 0; i < tokens.length; i += FCM_MULTICAST_BATCH_SIZE) {
    const batch = tokens.slice(i, i + FCM_MULTICAST_BATCH_SIZE);

    try {
      const response = await messaging.sendEachForMulticast({
        fids: batch,
        notification: {
          title,
          body
        },
        data: {
          type: "CHALLENGE_AVAILABLE",
          roomId: room.id,
          mode: room.mode,
          subject: room.subject,
          questionCount: String(room.questionCount),
          classLevel: room.classLevel
        },
        android: {
          priority: "high",
          notification: {
            channelId: "beginchild_challenges"
          }
        }
      });

      response.responses.forEach((result, index) => {
        if (!result.success && result.error) {
          if (INVALID_TOKEN_ERROR_CODES.has(result.error.code)) {
            invalidTokens.push(batch[index]);
          }
        }
      });
    } catch (error) {
      console.error("Erreur lors de l'envoi des notifications FCM :", error);
    }
  }

  if (invalidTokens.length > 0) {
    await clearFcmTokens(invalidTokens).catch((error) => {
      console.error("Erreur lors du nettoyage des tokens FCM :", error);
    });
  }
};
