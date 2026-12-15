
import type {
  Request,
  Response,
  NextFunction
} from "express";

import { AppError } from "../utils/app-error.js";

export const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  console.error("Erreur serveur :", error);

  return res.status(500).json({
    success: false,
    message: "Une erreur interne est survenue."
  });
};
