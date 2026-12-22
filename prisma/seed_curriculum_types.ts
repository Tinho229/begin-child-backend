export interface SeedExample {
  label: string;
  sentence: string;
  highlight?: string;
}

export interface SeedQuickCheck {
  question: string;
  options: string[];
  correctOption: string;
}

export interface SeedActivity {
  title: string;
  prompt: string;
  sentence?: string;
  hint?: string;
  options: string[];
  correctOption: string;
  explanation: string;
}

export interface SeedExercise {
  question: string;
  options: string[];
  correctOption: string;
  sentenceComplete?: string;
  explanationSteps: string[];
  tip?: string;
}

export interface SeedLesson {
  number: number;
  slug: string;
  title: string;
  objective: string;
  rule: string;
  examples: SeedExample[];
  tip: string;
  quickCheck?: SeedQuickCheck;
  songTitle?: string;
  songLyrics?: string;
  points?: number;
  activities: SeedActivity[];
  exercises: SeedExercise[];
}

export interface SeedChapter {
  number: number;
  title: string;
  description?: string;
  lessons: SeedLesson[];
}

export interface SeedSubject {
  slug: string;
  name: string;
  description: string;
  accentColor: string;
  softBgColor: string;
  imageAsset: string;
  position: number;
  chapters: SeedChapter[];
}
