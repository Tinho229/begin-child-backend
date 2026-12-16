
import { RequestHandler } from "express";
import * as cultureService from "../services/culture.service.js";
import {
  categoryParamsSchema,
  topicParamsSchema,
  categoryTopicsQuerySchema,
  searchTopicsQuerySchema,
} from "../validations/culture.validation.js";
import { z } from "zod";

type CategoryParams = z.infer<typeof categoryParamsSchema>;
type TopicParams = z.infer<typeof topicParamsSchema>;
type CategoryTopicsQuery = z.infer<typeof categoryTopicsQuerySchema>;
type SearchQuery = z.infer<typeof searchTopicsQuerySchema>;

export const getCategories: RequestHandler = (_req, res) => {
  res.status(200).json({
    success: true,
    data: cultureService.getCategories(),
  });
};

export const getCategory: RequestHandler = (_req, res) => {
  const { slug } = res.locals.validated as CategoryParams;

  const category = cultureService.getCategoryBySlug(slug);

  res.status(200).json({
    success: true,
    data: category,
  });
};

export const getCategoryTopics: RequestHandler = async (_req, res) => {
  const { slug } = res.locals.validated as CategoryParams;
  const { limit } = res.locals.validated as CategoryTopicsQuery;

  const result = await cultureService.getCategoryTopics(slug, limit);

  res.status(200).json({
    success: true,
    data: result,
  });
};

export const searchTopics: RequestHandler = async (_req, res) => {
  const { q, limit } = res.locals.validated as SearchQuery;

  const result = await cultureService.searchTopics(q, limit);

  res.status(200).json({
    success: true,
    data: result,
  });
};

export const getTopicDetails: RequestHandler = async (_req, res) => {
  const { title } = res.locals.validated as TopicParams;

  const article = await cultureService.getTopicDetails(title);

  res.status(200).json({
    success: true,
    data: article,
  });
};
