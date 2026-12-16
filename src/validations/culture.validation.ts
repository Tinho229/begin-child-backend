
import { z } from "zod";

export const categoryParamsSchema = z.object({
  slug: z.string().min(1),
});

export const topicParamsSchema = z.object({
  title: z.string().trim().min(1).max(200),
});

export const categoryTopicsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(20).default(10),
});

export const searchTopicsQuerySchema = z.object({
  q: z.string().trim().min(2).max(100),
  limit: z.coerce.number().int().min(1).max(20).default(10),
});
