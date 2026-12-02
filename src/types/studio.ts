export type StudioSectionId = "bunpo" | "tango" | "dokkai" | "choukai";
export type TangoSubAppId = "kanjikaku" | "core2000";
export type BunpoView = "directory" | "practice" | "flashcards" | "progress";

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

export interface DokkaiPassage {
  id: string;
  level: "N5" | "N4";
  titleJp: string;
  titleEn: string;
  image: string;
  sentences: DokkaiSentence[];
  question: string;
  options: string[];
  answerIndex: number;
}

export interface ChoukaiTrack {
  id: string;
  level: "N5" | "N4";
  title: string;
  jpLabel: string;
  transcriptJp: string;
  en: string;
  ur: string;
  sd: string;
  question: string;
  options: string[];
  answerIndex: number;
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
