
import { CULTURE_CATEGORIES } from "../constants/culture-categories.js";
import {
  searchWikipedia,
  getWikipediaArticle,
} from "./wikipedia.service.js";
import { AppError } from "../utils/app-error.js";

export const getCategories = () => {
  return CULTURE_CATEGORIES.map(({ searchTerms, ...category }) => category);
};

export const getCategoryBySlug = (slug: string) => {
  const category = CULTURE_CATEGORIES.find(
    (item) => item.slug === slug
  );

  if (!category) {
    throw new AppError(404, "Catégorie introuvable.");
  }

  const { searchTerms, ...publicCategory } = category;

  return {
    ...publicCategory,
    searchTerms,
  };
};

export const getCategoryTopics = async (
  slug: string,
  limit: number
) => {
  const category = CULTURE_CATEGORIES.find(
    (item) => item.slug === slug
  );

  if (!category) {
    throw new AppError(404, "Catégorie introuvable.");
  }

  const articles = await searchWikipedia(
    category.searchTerms,
    limit
  );

  return {
    category: {
      name: category.name,
      slug: category.slug,
    },
    articles,
    total: articles.length,
  };
};

export const searchTopics = async (
  query: string,
  limit: number
) => {
  const articles = await searchWikipedia(query, limit);

  return {
    query,
    articles,
    total: articles.length,
  };
};

export const getTopicDetails = async (title: string) => {
  const article = await getWikipediaArticle(title);

  if (!article) {

    throw new AppError(404, "Sujet introuvable sur Wikipédia.");
  }

  return article;
};
