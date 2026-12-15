
import jwt, { type JwtPayload } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET est absent du fichier .env");
}

export const generateToken = (userId: string): string => {
  return jwt.sign(
    {},
    JWT_SECRET,
    {
      subject: userId,
      expiresIn: "7d"
    }
  );
};

export const verifyToken = (token: string): JwtPayload => {
  const decoded = jwt.verify(token, JWT_SECRET);

  if (typeof decoded === "string" || !decoded.sub) {
    throw new Error("Token invalide.");
  }

  return decoded;
};
