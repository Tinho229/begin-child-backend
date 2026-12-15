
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
  passwordHash: string;
}) => {
  return prisma.user.create({
    data
  });
};
