import type {
  ChoukaiTrack,
  DokkaiPassage,
  HeroSlide,
  PillarCardMeta,
  TangoSubAppMeta,
} from "../types/studio";
import { SECTION_MEDIA } from "./scenes";

function resolveAssetPath(relPath: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  return `${cleanBase}${relPath.replace(/^\/+/, "")}`;
}

export const BUNPO_SUBAPP = {
  id: "bunpou-studio" as const,
  url: resolveAssetPath("subapps/bunpou-studio.html"),
  badgeLabel: "Bunpo Studio",
};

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

export const DOKKAI_PASSAGES: DokkaiPassage[] = [
  {
    id: "d-1",
    level: "N5",
    titleJp: "京都の朝",
    titleEn: "Morning in Kyoto",
    image: SECTION_MEDIA.kyotoCourtyard,
    sentences: [
      {
        jp: "日曜[にちよう]日[び]の朝[あさ]、わたしは六時[ろくじ]に起[お]きました。",
        romaji: "Nichiyoubi no asa, watashi wa roku-ji ni okimashita.",
        en: "On Sunday morning, I woke up at six o'clock.",
        ur: "اتوار کی صبح میں چھ بجے جاگا۔",
        sd: "آچر جي صبح جو مان ڇھين بجي اٿيس.",
      },
      {
        jp: "外[そと]はまだ涼[すず]しくて、とても静[しず]かでした。",
        romaji: "Soto wa mada suzushikute, totemo shizuka deshita.",
        en: "Outside it was still cool and very quiet.",
        ur: "باہر ابھی خنکی تھی اور بہت خاموشی تھی۔",
        sd: "ٻاهر اڃا ٿڌڪار ۽ تمام گهڻي خاموشي هئي.",
      },
      {
        jp: "近[ちか]くの神社[じんじゃ]まで歩[ある]いて、温[あたた]かいお茶[ちゃ]を飲[の]みました。",
        romaji: "Chikaku no jinja made aruite, atatakai ocha wo nomimashita.",
        en: "I walked to a nearby shrine and drank warm green tea.",
        ur: "میں قریبی مندر تک پیدل گیا اور گرم سبز چائے پی۔",
        sd: "مان ويجهي مندر تائين پنڌ ويس ۽ گرم سائي چانهه پيتم.",
      },
    ],
    question: "What did the writer do after walking to the shrine?",
    options: [
      "Slept until noon",
      "Drank warm green tea",
      "Boarded a Shinkansen",
    ],
    answerIndex: 1,
  },
  {
    id: "d-2",
    level: "N5",
    titleJp: "駅のカフェ",
    titleEn: "Café by the Station",
    image: SECTION_MEDIA.kyotoUmbrellaRain,
    sentences: [
      {
        jp: "駅前[えきまえ]に小[ちい]さくてきれいなカフェがあります。",
        romaji: "Ekimae ni chiisakute kirei na kafe ga arimasu.",
        en: "There is a small and pretty café in front of the station.",
        ur: "اسٹیشن کے سامنے ایک چھوٹا اور خوبصورت کیفے ہے۔",
        sd: "اسٽيشن جي سامهون هڪ ننڍڙو ۽ سهڻو ڪيفي آهي.",
      },
      {
        jp: "わたしは毎週[まいしゅう]金曜日[きんようび]にそこで日本語[にほんご]の本[ほん]を読[よ]みます。",
        romaji:
          "Watashi wa maishuu kinyoubi ni soko de Nihongo no hon wo yomimasu.",
        en: "Every Friday I read a Japanese book there.",
        ur: "میں ہر جمعہ وہاں جاپانی کتاب پڑھتا ہوں۔",
        sd: "مان هر جمعي تي اتي جاپاني ڪتاب پڙهندو آهيان.",
      },
      {
        jp: "今日[きょう]はコーヒーとケーキを注文[ちゅうもん]しました。",
        romaji: "Kyou wa koohii to keeki wo chuumon shimashita.",
        en: "Today I ordered coffee and cake.",
        ur: "آج میں نے کافی اور کیک منگوایا۔",
        sd: "اڄ مون ڪافي ۽ ڪيڪ آرڊر ڪيو.",
      },
    ],
    question: "How often does the writer read a Japanese book at the café?",
    options: ["Every Monday", "Once a year", "Every Friday"],
    answerIndex: 2,
  },
  {
    id: "d-3",
    level: "N4",
    titleJp: "雨の日の約束",
    titleEn: "Rainy Day Promise",
    image: SECTION_MEDIA.sakuraPagoda,
    sentences: [
      {
        jp: "朝[あさ]から雨[あめ]が降[ふ]っていましたが、友達[ともだち]と会[あ]う約束[やくそく]をしていました。",
        romaji:
          "Asa kara ame ga futte imashita ga, tomodachi to au yakusoku wo shite imashita.",
        en: "It had been raining since morning, yet I had a promise to meet a friend.",
        ur: "صبح سے بارش ہو رہی تھی لیکن دوست سے ملنے کا وعدہ تھا۔",
        sd: "صبح کان مينهن وسندو رهيو هو پر دوست سان ملڻ جو واعدو هوم.",
      },
      {
        jp: "赤[あか]い傘[かさ]をさして、駅[えき]の西口[にしぐち]で十分[じゅっぷん]ぐらい待[ま]ちました。",
        romaji:
          "Akai kasa wo sashite, eki no nishiguchi de juppun gurai machimashita.",
        en: "Holding a red umbrella, I waited about ten minutes at the west exit.",
        ur: "لال چھتری لیے میں نے اسٹیشن کے مغربی دروازے پر دس منٹ انتظار کیا۔",
        sd: "ڳاڙهي ڇتري کڻي اسٽيشن جي اولھ دروازي وٽ ڏھ منٽ انتظار ڪيم.",
      },
      {
        jp: "二人[ふたり]で美術館[びじゅつかん]へ行[い]ったおかげで、雨[あめ]の日[ひ]も楽[たの]しくなりました。",
        romaji:
          "Futari de bijutsukan e itta okage de, ame no hi mo tanoshiku narimashita.",
        en: "Thanks to visiting the art museum together, even the rainy day became joyful.",
        ur: "اکٹھے آرٹ میوزیم جانے کی بدولت بارش کا دن بھی خوشگوار ہو گیا۔",
        sd: "گڏجي آرٽ ميوزيم وڃڻ جي ڪري مينهن وارو ڏينهن به خوشگوار ٿي ويو.",
      },
    ],
    question: "Where did the narrator wait for their friend?",
    options: [
      "At the station's west exit",
      "Inside the art museum",
      "At a library entrance",
    ],
    answerIndex: 0,
  },
];

export const CHOUKAI_TRACKS: ChoukaiTrack[] = [
  {
    id: "c-1",
    level: "N5",
    title: "Track 01 · Train Station Directions",
    jpLabel: "駅での質問",
    transcriptJp:
      "すみません、京都[きょうと]行[い]きの電車[でんしゃ]は何番線[なんばんせん]ですか。三番線[さんばんせん]ですよ。十分後[じゅっぷんご]に出発[しゅっぱつ]します。",
    en: "Excuse me, which platform is the train bound for Kyoto? — It's platform 3. It departs in ten minutes.",
    ur: "معاف کیجیے، کیوٹو جانے والی ٹرین کس پلیٹ فارم پر ہے؟ — پلیٹ فارم نمبر ۳ پر۔ یہ دس منٹ بعد روانہ ہوگی۔",
    sd: "معاف ڪجو، ڪيوٽو ويندڙ ٽرين ڪهڙي پليٽ فارم تي آهي؟ — پليٽ فارم ۳ تي. اها ڏھ منٽن ۾ رواني ٿيندي.",
    question: "When does the train for Kyoto depart?",
    options: [
      "From platform 1 immediately",
      "From platform 3 in 10 minutes",
      "From platform 5 in 30 minutes",
    ],
    answerIndex: 1,
  },
  {
    id: "c-2",
    level: "N5",
    title: "Track 02 · Ordering Ramen",
    jpLabel: "レストランで注文",
    transcriptJp:
      "いらっしゃいませ。ご注文[ちゅうもん]はお決[き]まりですか。はい、味噌[みそ]ラーメンを一[ひと]つと、冷[つめ]たいお水[みず]をお願[ねが]いします。",
    en: "Welcome! Have you decided on your order? — Yes, one miso ramen and a cold water please.",
    ur: "خوش آمدید! کیا آپ نے آرڈر طے کر لیا؟ — جی ہاں، ایک میسو رامن اور ٹھنڈا پانی دیجیے۔",
    sd: "ڀلي ڪري آيا! ڇا اوهان آرڊر طئي ڪري ورتو آهي؟ — ها، هڪ ميسو رامين ۽ ٿڌو پاڻي ڏيو.",
    question: "What did the customer order?",
    options: [
      "Two coffees and a cake",
      "One miso ramen and cold water",
      "Sushi and hot green tea",
    ],
    answerIndex: 1,
  },
  {
    id: "c-3",
    level: "N4",
    title: "Track 03 · Weekend Plans",
    jpLabel: "週末の予定",
    transcriptJp:
      "今週末[こんしゅうまつ]、もし天気[てんき]が良[よ]かったら、公園[こうえん]へ桜[さくら]を見[み]に行[い]きませんか。いいですね、午前中[ごぜんちゅう]に出[で]かけましょう。",
    en: "This weekend, if the weather is nice, would you like to go to the park to see the cherry blossoms? — Sounds great, let's head out in the morning.",
    ur: "اس ویک اینڈ پر اگر موسم اچھا ہوا تو کیا پارک میں چیری بلاسم دیکھنے چلیں؟ — بہت خوب، صبح نکلتے ہیں۔",
    sd: "هن هفتي جي آخر ۾ جيڪڏهن موسم سٺي رهي ته ڇا پارڪ ۾ چيري جا گل ڏسڻ هلون؟ — تمام سٺو، صبح جو نڪرنداسين.",
    question: "What time of day do they plan to go out?",
    options: ["In the morning", "Late at night", "After dinner"],
    answerIndex: 0,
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
    subtitle: "Kyoto stories & furigana reading",
    image: SECTION_MEDIA.sakuraPagoda,
  },
  {
    id: "choukai",
    title: "CHOUKAI",
    jp: "聴解 · ちょうかい",
    subtitle: "Spoken Japanese ear training",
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
