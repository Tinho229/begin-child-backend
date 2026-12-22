import type { RequestHandler } from "express";
import { prisma } from "../config/prisma.js";
import * as learningService from "../services/learning.service.js";
import { AppError } from "../utils/app-error.js";

export const listSubjects: RequestHandler = async (_req, res, next) => {
  try {
    const subjects = await learningService.getSubjects();
    return res.status(200).json({
      success: true,
      data: subjects,
    });
  } catch (error) {
    return next(error);
  }
};

export const getSubjectPath: RequestHandler = async (req, res, next) => {
  try {
    const slug = String(req.params.slug ?? "");
    const userId = req.authUser?.userId;
    const queryClass =
      typeof req.query.classLevel === "string"
        ? req.query.classLevel
        : undefined;

    let classLevel = queryClass;
    if (!classLevel && userId) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { classLevel: true },
      });
      classLevel = user?.classLevel;
    }

    const path = await learningService.getSubjectLearningPath(
      slug,
      classLevel ?? "CE1",
      userId,
    );

    return res.status(200).json({
      success: true,
      data: path,
    });
  } catch (error) {
    return next(error);
  }
};

export const getLesson: RequestHandler = async (req, res, next) => {
  try {
    const lessonId = String(req.params.id ?? "");
    const lesson = await learningService.getLessonDetails(lessonId);

    return res.status(200).json({
      success: true,
      data: lesson,
    });
  } catch (error) {
    return next(error);
  }
};

export const completeLesson: RequestHandler = async (req, res, next) => {
  try {
    if (!req.authUser) {
      throw new AppError(401, "Authentification requise.");
    }

    const lessonId = String(req.params.id ?? "");
    const rawScore = req.body?.score;
    const score =
      rawScore === undefined || rawScore === null ? 100 : Number(rawScore);

    if (!Number.isFinite(score) || score < 0 || score > 100) {
      throw new AppError(400, "Le score doit être compris entre 0 et 100.");
    }

    const result = await learningService.completeLesson(
      req.authUser.userId,
      lessonId,
      Math.round(score),
    );

    return res.status(200).json({
      success: true,
      message: "Progression enregistrée.",
      data: result,
    });
  } catch (error) {
    return next(error);
  }
};
