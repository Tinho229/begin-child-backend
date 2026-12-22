import "dotenv/config";
import { prisma } from "../src/config/prisma.js";
import { CE1_FRENCH_CURRICULUM, CLASS_LEVEL_CE1 } from "./seed_ce1_data.js";

async function main() {
  console.log(`Seeding ${CLASS_LEVEL_CE1} Français curriculum...`);

  let totalChapters = 0;
  let totalLessons = 0;
  let totalActivities = 0;
  let totalExercises = 0;

  for (const subjectData of CE1_FRENCH_CURRICULUM) {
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
            classLevel: CLASS_LEVEL_CE1,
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
          classLevel: CLASS_LEVEL_CE1,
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
            classLevel: CLASS_LEVEL_CE1,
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
            classLevel: CLASS_LEVEL_CE1,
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

  console.log(
    `Done! Seeded ${CE1_FRENCH_CURRICULUM.length} subjects, ` +
      `${totalChapters} chapters, ${totalLessons} lessons, ` +
      `${totalActivities} activities, ${totalExercises} exercises for ${CLASS_LEVEL_CE1}.`,
  );
}

main()
  .catch((error) => {
    console.error("Seed CE1 failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
