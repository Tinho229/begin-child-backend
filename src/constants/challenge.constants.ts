export const AVATAR_IDS = [
  "avatar_01",
  "avatar_02",
  "avatar_03",
  "avatar_04",
  "avatar_05",
  "avatar_06"
] as const;

export type AvatarId = (typeof AVATAR_IDS)[number];

export const DEFAULT_AVATAR_ID: AvatarId = "avatar_01";

export const CHALLENGE_MODES = ["SOLO", "GROUP"] as const;
export type ChallengeModeType = (typeof CHALLENGE_MODES)[number];

export const SOLO_SUBJECTS = [
  "Mathématiques",
  "Dictée",
  "Grammaire",
  "Conjugaison"
] as const;

export const GROUP_SUBJECTS = [
  "Culture générale",
  "Mathématiques",
  "Dictée",
  "Grammaire"
] as const;

export const ALL_CHALLENGE_SUBJECTS = [
  "Culture générale",
  "Mathématiques",
  "Dictée",
  "Grammaire",
  "Conjugaison"
] as const;

export const ALLOWED_QUESTION_COUNTS = [10, 20] as const;

export const SOLO_MAX_PLAYERS = 2;
export const GROUP_MAX_PLAYERS = 6;
export const GROUP_TEAM_SIZE = 3;

export const ACTIVE_CHALLENGE_STATUSES = [
  "WAITING",
  "FULL",
  "IN_PROGRESS"
] as const;

export const isSubjectAllowedForMode = (
  mode: ChallengeModeType,
  subject: string
): boolean => {
  if (mode === "SOLO") {
    return (SOLO_SUBJECTS as readonly string[]).includes(subject);
  }
  return (GROUP_SUBJECTS as readonly string[]).includes(subject);
};
