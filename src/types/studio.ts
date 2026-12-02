export type StudioSectionId = "bunpo" | "tango" | "dokkai" | "choukai";
export type TangoSubAppId = "kanjikaku" | "core2000";
export type ChoukaiStackId = "n5" | "n4" | "n3" | "all";
export type BunpoView = "directory" | "practice" | "flashcards" | "progress";

export interface ChoukaiSubAppTarget {
  level?: "ALL" | "N5" | "N4" | "N3";
  trackId?: string;
}

export interface ChoukaiStackMeta {
  id: ChoukaiStackId;
  level: "ALL" | "N5" | "N4" | "N3";
  title: string;
  jp: string;
  subtitle: string;
  image: string;
  badge: string;
  trackCountLabel: string;
}

export interface SceneBackdrop {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface HeroSlide {
  num: string;
  label: string;
  image: string;
}

export interface PillarCardMeta {
  id: StudioSectionId;
  title: string;
  jp: string;
  subtitle: string;
  image: string;
}

export interface TangoSubAppMeta {
  id: TangoSubAppId;
  title: string;
  jp: string;
  subtitle: string;
  image: string;
  url: string;
  badgeJp: string;
  badgeLabel: string;
}

export interface DokkaiSentence {
  jp: string;
  romaji: string;
  en: string;
  ur: string;
  sd: string;
}

export interface DokkaiVocabNote {
  word: string;
  reading: string;
  meaning: string;
}

export interface DokkaiPage {
  pageNumber: number;
  heading?: string;
  sentences: DokkaiSentence[];
  vocabNotes?: DokkaiVocabNote[];
}

export type AnimeSceneKey =
  | "trainCommute"
  | "ramenShop"
  | "schoolCourtyard"
  | "konbiniNight"
  | "shrineFestival"
  | "starryObservatory";

export interface DokkaiPassage {
  id: string;
  level: "N5" | "N4" | "N3";
  titleJp: string;
  titleEn: string;
  description: string;
  genres: string[];
  animeTheme?: AnimeSceneKey;
  image: string;
  thumbnail?: string;
  pages: DokkaiPage[];
  sentences: DokkaiSentence[];
  question: string;
  options: string[];
  answerIndex: number;
}

export interface ChoukaiLine {
  speaker: string;
  speakerJp: string;
  role: "lead" | "partner" | "narrator";
  jp: string;
  romaji: string;
  en: string;
  ur: string;
  sd: string;
}

export interface ChoukaiQuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
}

export interface ChoukaiTrack {
  id: string;
  level: "N5" | "N4" | "N3";
  category: string;
  durationSec: number;
  title: string;
  jpLabel: string;
  summary: string;
  transcriptJp: string;
  en: string;
  ur: string;
  sd: string;
  lines: ChoukaiLine[];
  vocabNotes: DokkaiVocabNote[];
  question: string;
  options: string[];
  answerIndex: number;
  questions: ChoukaiQuizQuestion[];
}

export interface CardPortalTransition {
  phase: "in" | "out";
  title: string;
  jp: string;
  subtitle: string;
  seal: string;
  image: string;
  ox: number;
  oy: number;
}
