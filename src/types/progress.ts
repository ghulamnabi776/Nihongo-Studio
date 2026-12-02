export interface PracticeStat {
  attempts: number;
  correct: number;
}

export interface StudyProgress {
  masteredIds: string[];
  bookmarkedIds: string[];
  practicedCounts: Record<string, PracticeStat>;
  totalQuizzesCompleted: number;
  bestStreak: number;
}

export const DEFAULT_PROGRESS: StudyProgress = {
  masteredIds: [],
  bookmarkedIds: [],
  practicedCounts: {},
  totalQuizzesCompleted: 0,
  bestStreak: 0,
};
