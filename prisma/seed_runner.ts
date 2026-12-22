import { prisma } from "../src/config/prisma.js";
import type { SeedSubject } from "./seed_curriculum_types.js";

const ADDITIONAL_SUBJECTS = [
  {
    slug: "lecture",
    name: "Lecture",
    description: "Lis et comprends des textes variés.",
    accentColor: "#0369A1",
    softBgColor: "#E0F2FE",
    imageAsset: "assets/images/subjects/reading.png",
    position: 5,
  },
  {
    slug: "mathematiques",
    name: "Mathématiques",
    description: "Calcule, mesure et résous des problèmes.",
    accentColor: "#1D4ED8",
    softBgColor: "#EEF2FF",
    imageAsset: "assets/images/subjects/mathematics.png",
    position: 6,
  },
];

/**
 * Ajoute les matières complémentaires (Lecture, Mathématiques) sans curriculum.
 * Idempotent : peut être rejoué sans créer de doublons.
 */
export async function seedAdditionalSubjects() {
  for (const subject of ADDITIONAL_SUBJECTS) {
    const metadata = {
      name: subject.name,
      description: subject.description,
      accentColor: subject.accentColor,
      softBgColor: subject.softBgColor,
      imageAsset: subject.imageAsset,
      position: subject.position,
      isActive: true,
    };

    await prisma.subject.upsert({
      where: { slug: subject.slug },
      update: metadata,
      create: {
        slug: subject.slug,
        ...metadata,
      },
    });
  }

  console.log(
    `Done! Seeded ${ADDITIONAL_SUBJECTS.length} additional subjects (lecture, mathématiques).`,
  );
}

/**
 * Insère (ou met à jour) un curriculum de français pour une classe donnée.
 * Idempotent : peut être rejoué sans créer de doublons.
 */
export async function seedCurriculum(
  curriculum: SeedSubject[],
  classLevel: string,
) {
  console.log(`Seeding ${classLevel} Français curriculum...`);

  let totalChapters = 0;
  let totalLessons = 0;
  let totalActivities = 0;
  let totalExercises = 0;

  for (const subjectData of curriculum) {
    const subject = await prisma.subject.upsert({
      where: { slug: subjectData.slug },
      update: {
        name: subjectData.name,
        description: subjectData.description,
        accentColor: subjectData.accentColor,
        softBgColor: subjectData.softBgColor,
        imageAsset: subjectData.imageAsset,
        position: subjectData.position,
        isActive: true,
      },
      create: {
        slug: subjectData.slug,
        name: subjectData.name,
        description: subjectData.description,
        accentColor: subjectData.accentColor,
        softBgColor: subjectData.softBgColor,
        imageAsset: subjectData.imageAsset,
        position: subjectData.position,
        isActive: true,
      },
    });

    for (const chapterData of subjectData.chapters) {
      totalChapters += 1;
      const chapter = await prisma.chapter.upsert({
        where: {
          subjectId_classLevel_number: {
            subjectId: subject.id,
            classLevel,
            number: chapterData.number,
          },
        },
        update: {
          title: chapterData.title,
          description: chapterData.description ?? null,
          position: chapterData.number,
        },
        create: {
          subjectId: subject.id,
          classLevel,
          number: chapterData.number,
          title: chapterData.title,
          description: chapterData.description ?? null,
          position: chapterData.number,
        },
      });

      for (const lessonData of chapterData.lessons) {
        totalLessons += 1;
        const lesson = await prisma.lesson.upsert({
          where: { slug: lessonData.slug },
          update: {
            chapterId: chapter.id,
            classLevel,
            number: lessonData.number,
            title: lessonData.title,
            objective: lessonData.objective,
            rule: lessonData.rule,
            examples: lessonData.examples,
            tip: lessonData.tip,
            quickCheck: lessonData.quickCheck ?? null,
            songTitle: lessonData.songTitle ?? null,
            songLyrics: lessonData.songLyrics ?? null,
            points: lessonData.points ?? 20,
            isPublished: true,
          },
          create: {
            chapterId: chapter.id,
            classLevel,
            number: lessonData.number,
            slug: lessonData.slug,
            title: lessonData.title,
            objective: lessonData.objective,
            rule: lessonData.rule,
            examples: lessonData.examples,
            tip: lessonData.tip,
            quickCheck: lessonData.quickCheck ?? null,
            songTitle: lessonData.songTitle ?? null,
            songLyrics: lessonData.songLyrics ?? null,
            points: lessonData.points ?? 20,
            isPublished: true,
          },
        });

        for (let i = 0; i < lessonData.activities.length; i++) {
          const activity = lessonData.activities[i];
          totalActivities += 1;
          await prisma.practiceActivity.upsert({
            where: {
              lessonId_position: {
                lessonId: lesson.id,
                position: i + 1,
              },
            },
            update: {
              title: activity.title,
              prompt: activity.prompt,
              sentence: activity.sentence ?? null,
              hint: activity.hint ?? null,
              options: activity.options,
              correctOption: activity.correctOption,
              explanation: activity.explanation,
            },
            create: {
              lessonId: lesson.id,
              position: i + 1,
              title: activity.title,
              prompt: activity.prompt,
              sentence: activity.sentence ?? null,
              hint: activity.hint ?? null,
              options: activity.options,
              correctOption: activity.correctOption,
              explanation: activity.explanation,
            },
          });
        }

        for (let i = 0; i < lessonData.exercises.length; i++) {
          const exercise = lessonData.exercises[i];
          totalExercises += 1;
          await prisma.exercise.upsert({
            where: {
              lessonId_position: {
                lessonId: lesson.id,
                position: i + 1,
              },
            },
            update: {
              question: exercise.question,
              options: exercise.options,
              correctOption: exercise.correctOption,
              sentenceComplete: exercise.sentenceComplete ?? null,
              explanationSteps: exercise.explanationSteps,
              tip: exercise.tip ?? null,
            },
            create: {
              lessonId: lesson.id,
              position: i + 1,
              question: exercise.question,
              options: exercise.options,
              correctOption: exercise.correctOption,
              sentenceComplete: exercise.sentenceComplete ?? null,
              explanationSteps: exercise.explanationSteps,
              tip: exercise.tip ?? null,
            },
          });
        }
      }
    }
  }

  await seedAdditionalSubjects();

  console.log(
    `Done! Seeded ${curriculum.length} subjects, ` +
      `${totalChapters} chapters, ${totalLessons} lessons, ` +
      `${totalActivities} activities, ${totalExercises} exercises for ${classLevel}.`,
  );
}
