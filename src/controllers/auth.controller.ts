
import type {
  Request,
  Response,
  NextFunction
} from "express";

import {
  loginUser,
  registerUser,
  getAuthenticatedUser
} from "../services/auth.service.js";

import { AppError } from "../utils/app-error.js";

import { z } from "zod";

const registerSchema = z.object({
  fullName: z.string().trim().min(3, "Le nom doit contenir au moins 3 caractères."),
  phoneNumber: z.string().trim().min(8).max(20),
  classLevel: z.enum(["CI", "CP", "CE1", "CE2", "CM1", "CM2"]),
  password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères.")
});

const loginSchema = z.object({
  phoneNumber: z.string().trim().min(8).max(20),
  password: z.string().min(1, "Le mot de passe est obligatoire.")
});

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      throw new AppError(
        400,
        validation.error.issues[0]?.message ?? "Données invalides."
      );
    }

    const result = await registerUser(validation.data);

    return res.status(201).json({
      success: true,
      message: "Votre compte a été créé avec succès.",
      data: result
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      throw new AppError(
        400,
        validation.error.issues[0]?.message ?? "Données invalides."
      );
    }

    const result = await loginUser(validation.data);

    return res.status(200).json({
      success: true,
      message: "Connexion réussie.",
      data: result
    });
  } catch (error) {
    next(error);
  }
};

export const me = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.authUser) {
      throw new AppError(401, "Authentification requise.");
    }

    const user = await getAuthenticatedUser(req.authUser.userId);

    return res.status(200).json({
      success: true,
      data: { user }
    });
  } catch (error) {
    next(error);
  }
};
