
import {
  createUser,
  findUserByPhone,
  findUserById
} from "../models/user.model.js";

import {
  hashPassword,
  comparePassword
} from "../utils/password.util.js";

import { generateToken } from "../utils/jwt.util.js";
import { AppError } from "../utils/app-error.js";
import {
  AVATAR_IDS,
  DEFAULT_AVATAR_ID,
  type AvatarId
} from "../constants/challenge.constants.js";

const CLASS_LEVELS = [
  "CI",
  "CP",
  "CE1",
  "CE2",
  "CM1",
  "CM2"
] as const;

const serializeUser = (user: {
  id: string;
  fullName: string;
  phoneNumber: string;
  classLevel: string;
  avatarId: string;
}) => ({
  id: user.id,
  fullName: user.fullName,
  phoneNumber: user.phoneNumber,
  classLevel: user.classLevel,
  avatarId: user.avatarId
});

export const registerUser = async (data: {
  fullName: string;
  phoneNumber: string;
  classLevel: string;
  avatarId?: string;
  password: string;
}) => {
  const fullName = data.fullName.trim().replace(/\s+/g, " ");
  const phoneNumber = data.phoneNumber.trim().replace(/\s+/g, "");
  const avatarId: AvatarId =
    data.avatarId && (AVATAR_IDS as readonly string[]).includes(data.avatarId)
      ? (data.avatarId as AvatarId)
      : DEFAULT_AVATAR_ID;

  if (!CLASS_LEVELS.includes(data.classLevel as typeof CLASS_LEVELS[number])) {
    throw new AppError(400, "La classe sélectionnée est invalide.");
  }

  const existingUser = await findUserByPhone(phoneNumber);

  if (existingUser) {
    throw new AppError(
      409,
      "Ce numéro de téléphone est déjà associé à un compte."
    );
  }

  const passwordHash = await hashPassword(data.password);

  try {
    const user = await createUser({
      fullName,
      phoneNumber,
      classLevel: data.classLevel,
      avatarId,
      passwordHash
    });

    return {
      user: serializeUser(user),
      token: generateToken(user.id)
    };
  } catch (error) {
    // Protection contre deux inscriptions simultanées avec le même numéro.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      throw new AppError(409, "Ce numéro est déjà utilisé.");
    }

    throw error;
  }
};

export const loginUser = async (data: {
  phoneNumber: string;
  password: string;
}) => {
  const phoneNumber = data.phoneNumber.trim().replace(/\s+/g, "");

  const user = await findUserByPhone(phoneNumber);

  if (!user) {
    throw new AppError(401, "Numéro ou mot de passe incorrect.");
  }

  const passwordIsValid = await comparePassword(
    data.password,
    user.passwordHash
  );

  if (!passwordIsValid) {
    throw new AppError(401, "Numéro ou mot de passe incorrect.");
  }

  return {
    user: serializeUser(user),
    token: generateToken(user.id)
  };
};

export const getAuthenticatedUser = async (userId: string) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError(404, "Utilisateur introuvable.");
  }

  return serializeUser(user);
};
