
import type {
  Request,
  Response,
  NextFunction
} from "express";

import { verifyToken } from "../utils/jwt.util.js";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Vous devez être connecté."
    });
  }

  const token = authorization.substring(7);

  try {
    const decoded = verifyToken(token);

    if (!decoded.sub) {
      return res.status(401).json({
        success: false,
        message: "Token invalide."
      });
    }

    req.authUser = {
      userId: decoded.sub
    };

    return next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Votre session est invalide ou a expiré."
    });
  }
};

export const optionalAuthenticate = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return next();
  }

  try {
    const decoded = verifyToken(authorization.substring(7));
    if (decoded.sub) {
      req.authUser = { userId: decoded.sub };
    }
  } catch {
    // Un jeton absent ou expiré laisse le parcours lisible sans progression personnelle.
  }

  return next();
};
