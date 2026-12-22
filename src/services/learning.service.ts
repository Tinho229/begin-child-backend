import { prisma } from "../config/prisma.js";
import { LessonProgressStatus } from "../generated/prisma/enums.js";
import { AppError } from "../utils/app-error.js";

export async function getSubjects() {
  return prisma.subject.findMany({
    where: { isActive: true },
    orderBy: { position: "asc" },
    select: {
      id: true,
      slug: true,
      name: true,
      description: true,
      accentColor: true,
      softBgColor: true,
      imageAsset: true,
      position: true,
    },
  });
}

export async function getSubjectLearningPath(
  slug: string,
  classLevel: string,
  userId?: string,
) {
  const normalizedClass = classLevel.trim().toUpperCase();

  const subject = await prisma.subject.findUnique({
    where: { slug },
    include: {
      chapters: {
        where: { classLevel: normalizedClass },
        orderBy: { position: "asc" },
        include: {
          lessons: {
            where: { isPublished: true },
            orderBy: { number: "asc" },
            select: {
              id: true,
              slug: true,
              number: true,
              title: true,
              objective: true,
              points: true,
            },
          },
        },
      },
    },
  });

  if (!subject) {
    throw new AppError(404, "Matière introuvable.");
  }

  const allLessonIds = subject.chapters.flatMap((c) =>
    c.lessons.map((l) => l.id),
  );

  const progressMap = new Map<
    string,
    { status: string; score: number; pointsEarned: number }
  >();

  if (userId && allLessonIds.length > 0) {
    const progressRows = await prisma.userLessonProgress.findMany({
      where: {
        userId,
        lessonId: { in: allLessonIds },
      },
      select: {
        lessonId: true,
        status: true,
        score: true,
        pointsEarned: true,
      },
    });

    for (const row of progressRows) {
      progressMap.set(row.lessonId, {
        status: row.status,
        score: row.score,
        pointsEarned: row.pointsEarned,
      });
    }
  }

  let hasCurrent = false;
  let globalLessonNumber = 0;
  let completedLessons = 0;
  let totalPointsEarned = 0;

  const chapters = subject.chapters.map((chapter) => ({
    id: chapter.id,
    number: chapter.number,
    title: chapter.title,
    description: chapter.description,
    lessons: chapter.lessons.map((lesson) => {
      globalLessonNumber += 1;
      const saved = progressMap.get(lesson.id);

      let status = saved?.status;
      if (!status) {
        if (!hasCurrent) {
          status = "CURRENT";
          hasCurrent = true;
        } else {
          status = "LOCKED";
        }
      } else if (status === "CURRENT") {
        hasCurrent = true;
      }

      if (status === "COMPLETED") {
        completedLessons += 1;
        totalPointsEarned += saved?.pointsEarned ?? lesson.points;
      }

      return {
        id: lesson.id,
        slug: lesson.slug,
        number: globalLessonNumber,
        chapterLessonNumber: lesson.number,
        title: lesson.title,
        objective: lesson.objective,
        points: lesson.points,
        status,
        score: saved?.score ?? 0,
      };
    }),
  }));

  return {
    subject: {
      id: subject.id,
      slug: subject.slug,
      name: subject.name,
      description: subject.description,
      accentColor: subject.accentColor,
      softBgColor: subject.softBgColor,
      imageAsset: subject.imageAsset,
    },
    classLevel: normalizedClass,
    completedLessons,
    totalLessons: allLessonIds.length,
    totalPointsEarned,
    chapters,
  };
}

export async function getLessonDetails(lessonIdOrSlug: string) {
  const lesson = await prisma.lesson.findFirst({
    where: {
      OR: [{ id: lessonIdOrSlug }, { slug: lessonIdOrSlug }],
      isPublished: true,
    },
    include: {
      chapter: {
        include: {
          subject: {
            select: {
              id: true,
              slug: true,
              name: true,
              accentColor: true,
              softBgColor: true,
              imageAsset: true,
            },
          },
        },
      },
      activities: { orderBy: { position: "asc" } },
      exercises: { orderBy: { position: "asc" } },
    },
  });

  if (!lesson) {
    throw new AppError(404, "Leçon introuvable.");
  }

  return lesson;
}

export async function completeLesson(
  userId: string,
  lessonIdOrSlug: string,
  score: number,
) {
  const lesson = await prisma.lesson.findFirst({
    where: {
      OR: [{ id: lessonIdOrSlug }, { slug: lessonIdOrSlug }],
      isPublished: true,
    },
    include: {
      chapter: {
        select: {
          subjectId: true,
          classLevel: true,
        },
      },
    },
  });

  if (!lesson) {
    throw new AppError(404, "Leçon introuvable.");
  }

  const passed = score >= 50;
  const status = passed
    ? LessonProgressStatus.COMPLETED
    : LessonProgressStatus.CURRENT;
  const pointsEarned = passed ? lesson.points : 0;

  const progress = await prisma.userLessonProgress.upsert({
    where: {
      userId_lessonId: {
        userId,
        lessonId: lesson.id,
      },
    },
    create: {
      userId,
      lessonId: lesson.id,
      status,
      score,
      pointsEarned,
      completedAt: passed ? new Date() : null,
    },
    update: {
      status,
      score,
      pointsEarned,
      completedAt: passed ? new Date() : null,
    },
  });

  let nextLessonId: string | null = null;

  if (passed) {
    const chapters = await prisma.chapter.findMany({
      where: {
        subjectId: lesson.chapter.subjectId,
        classLevel: lesson.chapter.classLevel,
      },
      orderBy: { position: "asc" },
      include: {
        lessons: {
          where: { isPublished: true },
          orderBy: { number: "asc" },
          select: { id: true },
        },
      },
    });

    const orderedIds = chapters.flatMap((chapter) =>
      chapter.lessons.map((item) => item.id),
    );
    const currentIndex = orderedIds.indexOf(lesson.id);
    const followingId =
      currentIndex >= 0 ? orderedIds[currentIndex + 1] : undefined;

    if (followingId) {
      nextLessonId = followingId;
      const existing = await prisma.userLessonProgress.findUnique({
        where: {
          userId_lessonId: {
            userId,
            lessonId: followingId,
          },
        },
      });

      if (!existing || existing.status === LessonProgressStatus.LOCKED) {
        await prisma.userLessonProgress.upsert({
          where: {
            userId_lessonId: {
              userId,
              lessonId: followingId,
            },
          },
          create: {
            userId,
            lessonId: followingId,
            status: LessonProgressStatus.CURRENT,
          },
          update: {
            status: LessonProgressStatus.CURRENT,
          },
        });
      }
    }
  }

  return {
    lessonId: lesson.id,
    status: progress.status,
    score: progress.score,
    pointsEarned: progress.pointsEarned,
    nextLessonId,
  };
}
