
import { Router } from "express";
import * as cultureController from "../controllers/culture.controller.js";
import { validate } from "../middlewares/validate.middleware.js";

import {
  categoryParamsSchema,
  topicParamsSchema,
  categoryTopicsQuerySchema,
  searchTopicsQuerySchema,
} from "../validations/culture.validation.js";

const router = Router();

// Liste des 9 catégories
router.get(
  "/categories",
  cultureController.getCategories
);

// Détail d'une catégorie
router.get(
  "/categories/:slug",
  validate(categoryParamsSchema, "params"),
  cultureController.getCategory
);

// Sujets Wikipédia d'une catégorie
router.get(
  "/categories/:slug/topics",
  validate(categoryParamsSchema, "params"),
  validate(categoryTopicsQuerySchema, "query"),
  cultureController.getCategoryTopics
);

// Recherche libre sur Wikipédia
router.get(
  "/search",
  validate(searchTopicsQuerySchema, "query"),
  cultureController.searchTopics
);

// Détail d'un article Wikipédia
router.get(
  "/articles/:title",
  validate(topicParamsSchema, "params"),
  cultureController.getTopicDetails
);

export default router;
