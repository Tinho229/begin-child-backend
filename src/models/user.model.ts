
import { prisma } from "../config/prisma.js";

export const findUserByPhone = (phoneNumber: string) => {
  return prisma.user.findUnique({
    where: { phoneNumber }
  });
};

export const findUserById = (id: string) => {
  return prisma.user.findUnique({
    where: { id }
  });
};

export const createUser = (data: {
  fullName: string;
  phoneNumber: string;
  classLevel: string;
  avatarId: string;
  passwordHash: string;
}) => {
  return prisma.user.create({
    data
  });
};

export const updateUserFcmToken = (userId: string, fcmToken: string | null) => {
  return prisma.user.update({
    where: { id: userId },
    data: { fcmToken }
  });
};

export const clearFcmTokens = (tokens: string[]) => {
  if (tokens.length === 0) {
    return Promise.resolve({ count: 0 });
  }
  return prisma.user.updateMany({
    where: {
      fcmToken: {
        in: tokens
      }
    },
    data: {
      fcmToken: null
    }
  });
};

export const findClassmateFcmTokens = async (
  classLevel: string,
  excludeUserId: string
): Promise<string[]> => {
  const users = await prisma.user.findMany({
    where: {
      classLevel,
      id: { not: excludeUserId },
      fcmToken: { not: null }
    },
    select: {
      fcmToken: true
    }
  });

  const uniqueTokens = new Set<string>();
  for (const user of users) {
    if (user.fcmToken && user.fcmToken.trim().length > 0) {
      uniqueTokens.add(user.fcmToken);
    }
  }

  return Array.from(uniqueTokens);
};
