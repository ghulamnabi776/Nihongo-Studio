import type {
  ChoukaiStackMeta,
  HeroSlide,
  PillarCardMeta,
  TangoSubAppMeta,
} from "../types/studio";
import { ANIME_SCENES, SECTION_MEDIA } from "./scenes";
export { CHOUKAI_TRACKS } from "./choukaiTracks";
export { DOKKAI_GENRES, DOKKAI_PASSAGES } from "./dokkaiStories";

function resolveAssetPath(relPath: string): string {
  const base = import.meta.env?.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  return `${cleanBase}${relPath.replace(/^\/+/, "")}`;
}

export const BUNPO_SUBAPP = {
  id: "bunpou-studio" as const,
  url: resolveAssetPath("subapps/bunpou-studio.html"),
  badgeLabel: "Bunpo Studio",
};

export const CHOUKAI_SUBAPP = {
  id: "choukai-studio" as const,
  url: resolveAssetPath("subapps/choukai-studio.html"),
  badgeLabel: "Choukai Studio",
};

export const CHOUKAI_STACKS: ChoukaiStackMeta[] = [
  {
    id: "n5",
    level: "N5",
    title: "N5 STACK",
    jp: "聴解初級 · N5の4本",
    subtitle: "Station, Ramen, Picnic & Clinic (~1 min tracks)",
    image: SECTION_MEDIA.kyotoUmbrellaRain,
    badge: "JLPT N5",
    trackCountLabel: "4 Stacks · ~4 min",
  },
  {
    id: "n4",
    level: "N4",
    title: "N4 STACK",
    jp: "聴解初中級 · N4の4本",
    subtitle: "Train Delay, Cafe Shift, Ryokan & Library (~1 min tracks)",
    image: SECTION_MEDIA.kyotoLanternAlley,
    badge: "JLPT N4",
    trackCountLabel: "4 Stacks · ~4 min",
  },
  {
    id: "n3",
    level: "N3",
    title: "N3 STACK",
    jp: "聴解中級 · N3の4本",
    subtitle: "Office Brief, Lost Card, Apartment & Festival (~1 min)",
    image: SECTION_MEDIA.starryMtFujiNight,
    badge: "JLPT N3",
    trackCountLabel: "4 Stacks · ~4.2 min",
  },
  {
    id: "all",
    level: "ALL",
    title: "CORE 12 DECK",
    jp: "聴解総合 · 全12トラック",
    subtitle: "All N5–N3 1-min voices · Tap for JP, Urdu & Sindhi",
    image: SECTION_MEDIA.kyotoAutumnBridge,
    badge: "N5–N3 ALL",
    trackCountLabel: "12 Stacks · ~12 min",
  },
];

export const TANGO_SUBAPPS: TangoSubAppMeta[] = [
  {
    id: "kanjikaku",
    title: "KANJIKAKU",
    jp: "漢字筆順 · かく漢字",
    subtitle: "N5–N3 stroke order, radicals & SRS",
    image: SECTION_MEDIA.japaneseCastleMist,
    url: resolveAssetPath("subapps/kanjikaku.html"),
    badgeJp: "漢字筆順辞典",
    badgeLabel: "KanjiKaku N5–N3",
  },
  {
    id: "core2000",
    title: "CORE 2000",
    jp: "核心単語 · 2000語彙",
    subtitle: "2000 essential vocabulary lexicon",
    image: SECTION_MEDIA.arashiyamaBambooDawn,
    url: resolveAssetPath("subapps/core2000.html"),
    badgeJp: "核心単語",
    badgeLabel: "Core 2000 Lexicon",
  },
];


export const HERO_SLIDES: HeroSlide[] = [
  { num: "01", label: "Torii Mist Sanctuary", image: SECTION_MEDIA.toriiMistLake },
  {
    num: "02",
    label: "Kyoto Lantern Courtyard",
    image: SECTION_MEDIA.kyotoCourtyard,
  },
  {
    num: "03",
    label: "Kyoto Shrine Waterfall",
    image: SECTION_MEDIA.kyotoWaterfall,
  },
  { num: "04", label: "Cedar Torii Path", image: SECTION_MEDIA.kyotoCanopy },
  {
    num: "05",
    label: "Arashiyama Bamboo Dawn",
    image: SECTION_MEDIA.arashiyamaBambooDawn,
  },
  {
    num: "06",
    label: "Autumn Maple Temple Bridge",
    image: SECTION_MEDIA.kyotoAutumnBridge,
  },
  {
    num: "07",
    label: "Kyoto Lantern Dusk",
    image: SECTION_MEDIA.kyotoLanternAlley,
  },
];

export const PILLAR_CARDS: PillarCardMeta[] = [
  {
    id: "bunpo",
    title: "BUNPO",
    jp: "文法 · ぶんぽう",
    subtitle: "Complete N5 & N4 Japanese studio",
    image: SECTION_MEDIA.kyotoCanopy,
  },
  {
    id: "tango",
    title: "TANGO",
    jp: "単語 · たんご",
    subtitle: "Essential words, kanji & audio",
    image: SECTION_MEDIA.japaneseCastleMist,
  },
  {
    id: "dokkai",
    title: "DOKKAI",
    jp: "読解 · どっかい",
    subtitle: "300 N5–N3 anime stories · Shinobi reader",
    image: ANIME_SCENES.shrineFestival,
  },
  {
    id: "choukai",
    title: "CHOUKAI",
    jp: "聴解 · ちょうかい",
    subtitle: "1-min N5–N3 voices & speed lab",
    image: SECTION_MEDIA.kyotoUmbrellaRain,
  },
];

export const INTRO_SAKURA_MOTES = [
  { left: "10%", size: 7, dur: "16s", delay: "-2s" },
  { left: "24%", size: 6, dur: "20s", delay: "-8s" },
  { left: "41%", size: 8, dur: "18s", delay: "-4s" },
  { left: "58%", size: 6, dur: "21s", delay: "-11s" },
  { left: "74%", size: 8, dur: "17s", delay: "-6s" },
  { left: "89%", size: 7, dur: "19s", delay: "-13s" },
];

export const INTRO_PILLAR_ORBITS = [
  {
    id: "bunpo",
    num: "01",
    jp: "文法",
    en: "Bunpo",
    posDesk: "translate3d(-228px, -114px, 0)",
    posMob: "translate3d(-96px, -124px, 0)",
    delay: "80ms",
  },
  {
    id: "tango",
    num: "02",
    jp: "単語",
    en: "Tango",
    posDesk: "translate3d(228px, -114px, 0)",
    posMob: "translate3d(96px, -124px, 0)",
    delay: "140ms",
  },
  {
    id: "dokkai",
    num: "03",
    jp: "読解",
    en: "Dokkai",
    posDesk: "translate3d(-238px, 108px, 0)",
    posMob: "translate3d(-96px, 98px, 0)",
    delay: "200ms",
  },
  {
    id: "choukai",
    num: "04",
    jp: "聴解",
    en: "Choukai",
    posDesk: "translate3d(238px, 108px, 0)",
    posMob: "translate3d(96px, 98px, 0)",
    delay: "260ms",
  },
] as const;
