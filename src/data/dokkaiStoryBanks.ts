import type { AnimeSceneKey } from "../types/studio";
import { buildStoriesFromSeeds, type CompactStorySeed, type LangTerm } from "./dokkaiStoryBuilder";

export const TIME_BANK: LangTerm[] = [
  {
    jp: "晴[は]れた朝[あさ]",
    ro: "Hareta asa",
    en: "On a sunny morning",
    ur: "ایک روشن صبح کو",
    sd: "هڪ کليل صبح جو",
  },
  {
    jp: "春[はる]の午後[ごご]",
    ro: "Haru no gogo",
    en: "On a spring afternoon",
    ur: "بہار کی دوپہر کو",
    sd: "بهار جي منجهند جو",
  },
  {
    jp: "雨[あめ]の夕方[ゆうがた]",
    ro: "Ame no yuugata",
    en: "On a rainy evening",
    ur: "بارش کی شام کو",
    sd: "مينهن واري شام جو",
  },
  {
    jp: "土曜日[どようび]の昼[ひる]",
    ro: "Doyoubi no hiru",
    en: "At Saturday noon",
    ur: "ہفتے کی دوپہر کو",
    sd: "ڇنڇر جي منجهند جو",
  },
  {
    jp: "日曜日[にちようび]の朝[あさ]",
    ro: "Nichiyoubi no asa",
    en: "On Sunday morning",
    ur: "اتوار کی صبح کو",
    sd: "آچر جي صبح جو",
  },
  {
    jp: "秋[あき]の涼[すず]しい日[ひ]",
    ro: "Aki no suzushii hi",
    en: "On a cool autumn day",
    ur: "خزاں کے خوشگوار دن",
    sd: "سرءُ جي ٿڌي ڏينهن تي",
  },
  {
    jp: "静[しず]かな夜[よる]",
    ro: "Shizuka na yoru",
    en: "On a quiet night",
    ur: "ایک پرسکون رات کو",
    sd: "هڪ پرامن رات جو",
  },
  {
    jp: "夏[なつ]の夕方[ゆうがた]",
    ro: "Natsu no yuugata",
    en: "On a summer evening",
    ur: "گرمیوں کی شام کو",
    sd: "اونهاري جي شام جو",
  },
  {
    jp: "冬[ふゆ]の寒[さむ]い朝[あさ]",
    ro: "Fuyu no samui asa",
    en: "On a cold winter morning",
    ur: "سردیوں کی ٹھنڈی صبح کو",
    sd: "سياري جي ٿڌي صبح جو",
  },
  {
    jp: "放課後[ほうかご]",
    ro: "Houkago",
    en: "After school",
    ur: "اسکول کی چھٹی کے بعد",
    sd: "اسڪول جي موڪل کان پوءِ",
  },
  {
    jp: "仕事[しごと]の帰[かえ]り道[みち]",
    ro: "Shigoto no kaerimichi",
    en: "On the way home from work",
    ur: "کام سے واپسی کے راستے میں",
    sd: "ڪم تان گهر موٽندي",
  },
  {
    jp: "金曜日[きんようび]の夜[よる]",
    ro: "Kinyoubi no yoru",
    en: "On Friday night",
    ur: "جمعہ کی رات کو",
    sd: "جمعي جي رات جو",
  },
  {
    jp: "連休[れんきゅう]の初日[しょにち]",
    ro: "Renkyuu no shonichi",
    en: "On the first day of the holiday",
    ur: "چھٹیوں کے پہلے دن",
    sd: "موڪلن جي پهرين ڏينهن تي",
  },
  {
    jp: "夕焼[ゆうや]けの時間[じかん]",
    ro: "Yuuyake no jikan",
    en: "During golden sunset hour",
    ur: "غروب آفتاب کے سنہری وقت",
    sd: "سج لهڻ جي سونهري وقت",
  },
  {
    jp: "朝[あさ]早[はや]く",
    ro: "Asa hayaku",
    en: "Early in the morning",
    ur: "صبح سویرے",
    sd: "صبح جو سوير",
  },
  {
    jp: "昼休[ひるやす]み",
    ro: "Hiruyasumi",
    en: "During lunch break",
    ur: "دوپہر کے وقفے میں",
    sd: "منجهند جي وقفي دوران",
  },
];

export const HERO_BANK: LangTerm[] = [
  { jp: "さくら", ro: "Sakura", en: "Sakura", ur: "ساکورا", sd: "ساڪورا" },
  { jp: "はると", ro: "Haruto", en: "Haruto", ur: "ہاروتو", sd: "هاروتو" },
  { jp: "ゆい", ro: "Yui", en: "Yui", ur: "یوئی", sd: "يوئي" },
  { jp: "けんじ", ro: "Kenji", en: "Kenji", ur: "کینجی", sd: "ڪينجي" },
  { jp: "あおい", ro: "Aoi", en: "Aoi", ur: "آوئی", sd: "آوئي" },
  { jp: "れん", ro: "Ren", en: "Ren", ur: "رین", sd: "رين" },
  { jp: "みさき", ro: "Misaki", en: "Misaki", ur: "میساکی", sd: "ميساڪي" },
  { jp: "そら", ro: "Sora", en: "Sora", ur: "سورا", sd: "سورا" },
  { jp: "ひな", ro: "Hina", en: "Hina", ur: "ہینا", sd: "هينا" },
  { jp: "かいと", ro: "Kaito", en: "Kaito", ur: "کائیتو", sd: "ڪائتو" },
  { jp: "りく", ro: "Riku", en: "Riku", ur: "ریکو", sd: "ريڪو" },
  { jp: "ななみ", ro: "Nanami", en: "Nanami", ur: "نانامی", sd: "نانامي" },
  { jp: "だいき", ro: "Daiki", en: "Daiki", ur: "دائیکی", sd: "دائڪي" },
  { jp: "こはる", ro: "Koharu", en: "Koharu", ur: "کوہارو", sd: "ڪوهارو" },
  { jp: "つばさ", ro: "Tsubasa", en: "Tsubasa", ur: "تسوباسا", sd: "تسوباسا" },
  { jp: "めい", ro: "Mei", en: "Mei", ur: "مئی", sd: "مي" },
];

/**
 * Tuple format:
 * [0] id
 * [1] titleJp
 * [2] titleEn
 * [3] description
 * [4] genres [g1, g2]
 * [5] animeTheme
 * [6] arc (0..3)
 * [7] timeIdx
 * [8] heroIdx
 * [9] place [jp, ro, en, ur, sd]
 * [10] focus [jp, ro, en, ur, sd]
 * [11] action [jp, ro, en, ur, sd]
 * [12] quote [jp, ro, en, ur, sd]
 * [13] closing [jp, ro, en, ur, sd]
 * [14] vocab [[word, reading, meaning], ...]
 * [15] question
 * [16] correct
 * [17] wrongA
 * [18] wrongB
 */
export type CompactStoryTuple = [
  string,
  string,
  string,
  string,
  [string, string],
  AnimeSceneKey,
  0 | 1 | 2 | 3,
  number,
  number,
  [string, string, string, string, string],
  [string, string, string, string, string],
  [string, string, string, string, string],
  [string, string, string, string, string],
  [string, string, string, string, string],
  [string, string, string][],
  string,
  string,
  string,
  string,
];

function toTerm(arr: [string, string, string, string, string]): LangTerm {
  return { jp: arr[0], ro: arr[1], en: arr[2], ur: arr[3], sd: arr[4] };
}

export function expandCompactLevel(
  level: "N5" | "N4" | "N3",
  rows: CompactStoryTuple[]
) {
  const seeds: CompactStorySeed[] = rows.map((r) => ({
    id: r[0],
    titleJp: r[1],
    titleEn: r[2],
    description: r[3],
    genres: r[4],
    theme: r[5],
    arc: r[6],
    time: TIME_BANK[r[7] % TIME_BANK.length],
    hero: HERO_BANK[r[8] % HERO_BANK.length],
    place: toTerm(r[9]),
    focus: toTerm(r[10]),
    action: toTerm(r[11]),
    quote: toTerm(r[12]),
    closing: toTerm(r[13]),
    vocab: r[14],
    question: r[15],
    correct: r[16],
    wrongA: r[17],
    wrongB: r[18],
  }));
  return buildStoriesFromSeeds(level, seeds);
}
