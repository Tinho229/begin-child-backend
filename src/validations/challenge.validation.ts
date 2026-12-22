import { z } from "zod";

import {
  ALLOWED_QUESTION_COUNTS,
  CHALLENGE_MODES,
  GROUP_SUBJECTS,
  SOLO_SUBJECTS
} from "../constants/challenge.constants.js";

const questionCountSchema = z.coerce
  .number()
  .int("Le nombre de questions doit être un entier.")
  .refine(
    (value) => (ALLOWED_QUESTION_COUNTS as readonly number[]).includes(value),
    { message: "Le nombre de questions doit être 10 ou 20." }
  );

export const soloMatchmakingSchema = z.object({
  subject: z.enum(SOLO_SUBJECTS, {
    message: "Matière invalide pour un défi solo."
  }),
  questionCount: questionCountSchema
});

export const createGroupRoomSchema = z.object({
  subject: z.enum(GROUP_SUBJECTS, {
    message: "Matière invalide pour un défi groupe."
  }),
  questionCount: questionCountSchema.default(10)
});

export const listRoomsQuerySchema = z.object({
  mode: z.enum(CHALLENGE_MODES).optional(),
  subject: z.string().trim().min(1).max(100).optional()
});

export const roomParamsSchema = z.object({
  roomId: z.string().uuid("Identifiant de salon invalide.")
});
