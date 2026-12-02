import type {
  AnimeSceneKey,
  DokkaiPage,
  DokkaiPassage,
  DokkaiSentence,
  DokkaiVocabNote,
} from "../types/studio";
import { ANIME_SCENES, ANIME_SCENE_THUMBS } from "./scenes";

export const DOKKAI_GENRES = [
  "Daily Life",
  "Fantasy",
  "Food",
  "Hobbies",
  "Romance",
  "School",
  "Sci-Fi",
  "Social",
  "Sport",
  "Traditional",
  "Transport",
  "Travel",
  "True Stories",
  "Work",
] as const;

export type StoryInput = Omit<DokkaiPassage, "sentences" | "pages"> & {
  pages: Array<Omit<DokkaiPage, "pageNumber">>;
};

export function createStory(input: StoryInput): DokkaiPassage {
  const pages: DokkaiPage[] = input.pages.map((page, idx) => ({
    ...page,
    pageNumber: idx + 1,
  }));
  const thumbnail =
    input.thumbnail ||
    (input.animeTheme ? ANIME_SCENE_THUMBS[input.animeTheme] : input.image);
  return {
    ...input,
    thumbnail,
    pages,
    sentences: pages.flatMap((p) => p.sentences),
  };
}

export interface LangTerm {
  jp: string;
  ro: string;
  en: string;
  ur: string;
  sd: string;
}

export interface CompactStorySeed {
  id: string;
  titleJp: string;
  titleEn: string;
  description: string;
  genres: [string, string];
  theme: AnimeSceneKey;
  arc: 0 | 1 | 2 | 3;
  time: LangTerm;
  hero: LangTerm;
  place: LangTerm;
  focus: LangTerm;
  action: LangTerm;
  quote: LangTerm;
  closing: LangTerm;
  vocab: [string, string, string][];
  question: string;
  correct: string;
  wrongA: string;
  wrongB: string;
}

function buildN5Pages(seed: CompactStorySeed): Array<Omit<DokkaiPage, "pageNumber">> {
  const { time, hero, place, focus, action, quote, closing, vocab, arc } = seed;
  const v1 = vocab.slice(0, 2).map(([word, reading, meaning]): DokkaiVocabNote => ({
    word,
    reading,
    meaning,
  }));
  const v2 = vocab.slice(2, 4).map(([word, reading, meaning]): DokkaiVocabNote => ({
    word,
    reading,
    meaning,
  }));
  const v3 = vocab.slice(4, 6).map(([word, reading, meaning]): DokkaiVocabNote => ({
    word,
    reading,
    meaning,
  }));

  if (arc === 0) {
    return [
      {
        heading: "Arrival",
        sentences: [
          {
            jp: `${time.jp}、${hero.jp}は${place.jp}へ行[い]きました。`,
            romaji: `${time.ro}, ${hero.ro} wa ${place.ro} e ikimashita.`,
            en: `${time.en}, ${hero.en} went to ${place.en}.`,
            ur: `${time.ur}، ${hero.ur} ${place.ur} گئے۔`,
            sd: `${time.sd}، ${hero.sd} ${place.sd} ويا.`,
          },
          {
            jp: `そこで${focus.jp}を見[み]て、とてもうれしい気持[きも]ちになりました。`,
            romaji: `Soko de ${focus.ro} wo mite, totemo ureshii kimochi ni narimashita.`,
            en: `Seeing ${focus.en} there made them feel very happy.`,
            ur: `وہاں ${focus.ur} دیکھ کر دل بہت خوش ہوا۔`,
            sd: `اتي ${focus.sd} ڏسي دل تمام خوش ٿي وئي.`,
          },
        ],
        vocabNotes: v1,
      },
      {
        heading: "A Quiet Moment",
        sentences: [
          {
            jp: `${action.jp}。`,
            romaji: `${action.ro}.`,
            en: `${action.en}.`,
            ur: `${action.ur}۔`,
            sd: `${action.sd}.`,
          },
          {
            jp: `そして「${quote.jp}」と笑[わら]って言[い]いました。`,
            romaji: `Soshite "${quote.ro}" to waratte iimashita.`,
            en: `Then they smiled and said, "${quote.en}"`,
            ur: `پھر مسکرا کر کہا، "${quote.ur}"`,
            sd: `پوءِ مسڪرائي چيائون، "${quote.sd}"`,
          },
        ],
        vocabNotes: v2,
      },
      {
        heading: "Warm Memory",
        sentences: [
          {
            jp: `${closing.jp}。`,
            romaji: `${closing.ro}.`,
            en: `${closing.en}.`,
            ur: `${closing.ur}۔`,
            sd: `${closing.sd}.`,
          },
          {
            jp: `また今度[こんど]もゆっくり来[き]たいと思[おも]いました。`,
            romaji: `Mata kondo mo yukkuri kitai to omoimashita.`,
            en: `They thought they would love to come back slowly next time too.`,
            ur: `انہوں نے سوچا کہ اگلی بار بھی آرام سے ضرور آئیں گے۔`,
            sd: `هنن سوچيو ته ايندڙ ڀيري به آرام سان ضرور اينداسين.`,
          },
        ],
        vocabNotes: v3.length ? v3 : v1,
      },
    ];
  }

  if (arc === 1) {
    return [
      {
        heading: "Morning Step",
        sentences: [
          {
            jp: `${time.jp}、${place.jp}は静[しず]かできれいでした。`,
            romaji: `${time.ro}, ${place.ro} wa shizuka de kirei deshita.`,
            en: `${time.en}, ${place.en} was quiet and pretty.`,
            ur: `${time.ur}، ${place.ur} پرسکون اور خوبصورت تھا۔`,
            sd: `${time.sd}، ${place.sd} پرامن ۽ سهڻو هو.`,
          },
          {
            jp: `${hero.jp}は新[あたら]しい${focus.jp}を楽[たの]しみに待[ま]っていました。`,
            romaji: `${hero.ro} wa atarashii ${focus.ro} wo tanoshimi ni matte imashita.`,
            en: `${hero.en} was looking forward to ${focus.en}.`,
            ur: `${hero.ur} شوق سے ${focus.ur} کا انتظار کر رہے تھے۔`,
            sd: `${hero.sd} شوق سان ${focus.sd} جو انتظار ڪري رهيا هئا.`,
          },
        ],
        vocabNotes: v1,
      },
      {
        heading: "In the Scene",
        sentences: [
          {
            jp: `${action.jp}。`,
            romaji: `${action.ro}.`,
            en: `${action.en}.`,
            ur: `${action.ur}۔`,
            sd: `${action.sd}.`,
          },
          {
            jp: `${hero.jp}は心[こころ]の中[なか]で「${quote.jp}」と言い[い]いました。`,
            romaji: `${hero.ro} wa kokoro no naka de "${quote.ro}" to iimashita.`,
            en: `${hero.en} quietly thought, "${quote.en}"`,
            ur: `${hero.ur} نے دل میں کہا، "${quote.ur}"`,
            sd: `${hero.sd} دل ۾ چيو، "${quote.sd}"`,
          },
        ],
        vocabNotes: v2,
      },
      {
        heading: "Heading Home",
        sentences: [
          {
            jp: `${closing.jp}。`,
            romaji: `${closing.ro}.`,
            en: `${closing.en}.`,
            ur: `${closing.ur}۔`,
            sd: `${closing.sd}.`,
          },
          {
            jp: `今日[きょう]はとてもいい一[いち]日[にち]になりました。`,
            romaji: `Kyou wa totemo ii ichinichi ni narimashita.`,
            en: `Today turned into a really wonderful day.`,
            ur: `آج کا دن بہت ہی اچھا گزر گیا۔`,
            sd: `اڄ جو ڏينهن تمام سٺو گذريو.`,
          },
        ],
        vocabNotes: v3.length ? v3 : v1,
      },
    ];
  }

  if (arc === 2) {
    return [
      {
        heading: "At the Door",
        sentences: [
          {
            jp: `${time.jp}、${hero.jp}は友達[ともだち]と${place.jp}で会[あ]いました。`,
            romaji: `${time.ro}, ${hero.ro} wa tomodachi to ${place.ro} de aimashita.`,
            en: `${time.en}, ${hero.en} met a friend at ${place.en}.`,
            ur: `${time.ur}، ${hero.ur} نے دوست سے ${place.ur} پر ملاقات کی۔`,
            sd: `${time.sd}، ${hero.sd} دوست سان ${place.sd} تي مليا.`,
          },
          {
            jp: `二人[ふたり]は一緒[いっしょ]に${focus.jp}を見[み]つけました。`,
            romaji: `Futari wa issho ni ${focus.ro} wo mitsukemashita.`,
            en: `The two of them found ${focus.en} together.`,
            ur: `دونوں نے مل کر ${focus.ur} ڈھونڈ لیا۔`,
            sd: `ٻنهي گڏجي ${focus.sd} ڳولي لڌو.`,
          },
        ],
        vocabNotes: v1,
      },
      {
        heading: "Shared Smile",
        sentences: [
          {
            jp: `${action.jp}。`,
            romaji: `${action.ro}.`,
            en: `${action.en}.`,
            ur: `${action.ur}۔`,
            sd: `${action.sd}.`,
          },
          {
            jp: `友達[ともだち]も「${quote.jp}」と喜[よろこ]びました。`,
            romaji: `Tomodachi mo "${quote.ro}" to yorokobimashita.`,
            en: `The friend also cheered, "${quote.en}"`,
            ur: `دوست نے بھی خوشی سے کہا، "${quote.ur}"`,
            sd: `دوست به خوشيءَ مان چيو، "${quote.sd}"`,
          },
        ],
        vocabNotes: v2,
      },
      {
        heading: "Peaceful Evening",
        sentences: [
          {
            jp: `${closing.jp}。`,
            romaji: `${closing.ro}.`,
            en: `${closing.en}.`,
            ur: `${closing.ur}۔`,
            sd: `${closing.sd}.`,
          },
          {
            jp: `「また明日[あした]ね」と言[い]って帰[かえ]りました。`,
            romaji: `"Mata ashita ne" to itte kaerimashita.`,
            en: `They said "See you tomorrow" and went home.`,
            ur: `"کل پھر ملیں گے" کہہ کر گھر لوٹ آئے۔`,
            sd: `"سڀاڻي وري ملنداسين" چئي گهر موٽي آيا.`,
          },
        ],
        vocabNotes: v3.length ? v3 : v1,
      },
    ];
  }

  return [
    {
      heading: "First Glance",
      sentences: [
        {
          jp: `今日[きょう]、${hero.jp}は${time.jp}に${place.jp}へ出[で]かけました。`,
          romaji: `Kyou, ${hero.ro} wa ${time.ro} ni ${place.ro} e dekakemashita.`,
          en: `Today, ${hero.en} went out to ${place.en} (${time.en}).`,
          ur: `آج ${hero.ur} ${time.ur} ${place.ur} کے لیے نکلے۔`,
          sd: `اڄ ${hero.sd} ${time.sd} ${place.sd} ڏانهن نڪتا.`,
        },
        {
          jp: `やさしい風[かぜ]が吹[ふ]いて、${focus.jp}が光[ひか]っていました。`,
          romaji: `Yasashii kaze ga fuite, ${focus.ro} ga hikatte imashita.`,
          en: `A gentle breeze blew, and ${focus.en} sparkled softly.`,
          ur: `ہلکی ہوا چل رہی تھی اور ${focus.ur} چمک رہا تھا۔`,
          sd: `مٺي هير گهلي رهي هئي ۽ ${focus.sd} چمڪي رهيو هو.`,
        },
      ],
      vocabNotes: v1,
    },
    {
      heading: "Story Moment",
      sentences: [
        {
          jp: `${action.jp}。`,
          romaji: `${action.ro}.`,
          en: `${action.en}.`,
          ur: `${action.ur}۔`,
          sd: `${action.sd}.`,
        },
        {
          jp: `まわりの人[ひと]も「${quote.jp}」と話[はな]していました。`,
          romaji: `Mawari no hito mo "${quote.ro}" to hanashite imashita.`,
          en: `People nearby were also saying, "${quote.en}"`,
          ur: `آس پاس کے لوگ بھی کہہ رہے تھے، "${quote.ur}"`,
          sd: `آس پاس جا ماڻهو به چئي رهيا هئا، "${quote.sd}"`,
        },
      ],
      vocabNotes: v2,
    },
    {
      heading: "Gentle Close",
      sentences: [
        {
          jp: `${closing.jp}。`,
          romaji: `${closing.ro}.`,
          en: `${closing.en}.`,
          ur: `${closing.ur}۔`,
          sd: `${closing.sd}.`,
        },
        {
          jp: `ノートに小[ちい]さな思い出[おもいで]を書[か]きました。`,
          romaji: `Nooto ni chiisana omoide wo kakimashita.`,
          en: `They wrote down that little memory in their notebook.`,
          ur: `انہوں نے یہ خوبصورت یاد اپنی ڈائری میں لکھ لی۔`,
          sd: `هنن اها سٺي ياد پنهنجي ڊائريءَ ۾ لکي ڇڏي.`,
        },
      ],
      vocabNotes: v3.length ? v3 : v1,
    },
  ];
}

function buildN4Pages(seed: CompactStorySeed): Array<Omit<DokkaiPage, "pageNumber">> {
  const { time, hero, place, focus, action, quote, closing, vocab, arc } = seed;
  const v1 = vocab.slice(0, 2).map(([word, reading, meaning]): DokkaiVocabNote => ({
    word,
    reading,
    meaning,
  }));
  const v2 = vocab.slice(2, 4).map(([word, reading, meaning]): DokkaiVocabNote => ({
    word,
    reading,
    meaning,
  }));
  const v3 = vocab.slice(4, 6).map(([word, reading, meaning]): DokkaiVocabNote => ({
    word,
    reading,
    meaning,
  }));

  if (arc === 0) {
    return [
      {
        heading: "Setting Out",
        sentences: [
          {
            jp: `${time.jp}、${hero.jp}は${place.jp}へ行[い]ってみることにしました。`,
            romaji: `${time.ro}, ${hero.ro} wa ${place.ro} e itte miru koto ni shimashita.`,
            en: `${time.en}, ${hero.en} decided to try visiting ${place.en}.`,
            ur: `${time.ur}، ${hero.ur} نے ${place.ur} جا کر دیکھنے کا فیصلہ کیا۔`,
            sd: `${time.sd}، ${hero.sd} ${place.sd} وڃي ڏسڻ جو فيصلو ڪيو.`,
          },
          {
            jp: `ずっと前[まえ]から${focus.jp}を見[み]たかったからです。`,
            romaji: `Zutto mae kara ${focus.ro} wo mitakatta kara desu.`,
            en: `It was because they had wanted to see ${focus.en} for a long time.`,
            ur: `کیونکہ وہ کافی عرصے سے ${focus.ur} دیکھنا چاہتے تھے۔`,
            sd: `ڇاڪاڻ ته هو گهڻي وقت کان ${focus.sd} ڏسڻ چاهيندا هئا.`,
          },
        ],
        vocabNotes: v1,
      },
      {
        heading: "Discovery",
        sentences: [
          {
            jp: `${action.jp}。`,
            romaji: `${action.ro}.`,
            en: `${action.en}.`,
            ur: `${action.ur}۔`,
            sd: `${action.sd}.`,
          },
          {
            jp: `案内[あんない]の人[ひと]が「${quote.jp}」と優[やさ]しく教[おし]えてくれました。`,
            romaji: `Annai no hito ga "${quote.ro}" to yasashiku oshiete kuremashita.`,
            en: `The guide kindly explained, "${quote.en}"`,
            ur: `گائیڈ نے نرمی سے بتایا، "${quote.ur}"`,
            sd: `گائيڊ نرميءَ سان سمجهايو، "${quote.sd}"`,
          },
        ],
        vocabNotes: v2,
      },
      {
        heading: "New Appreciation",
        sentences: [
          {
            jp: `${closing.jp}。`,
            romaji: `${closing.ro}.`,
            en: `${closing.en}.`,
            ur: `${closing.ur}۔`,
            sd: `${closing.sd}.`,
          },
          {
            jp: `写真[しゃしん]を撮[と]りながら、季節[きせつ]の変化[へんか]を感[かん]じました。`,
            romaji: `Shashin wo torinagara, kisetsu no henka wo kanjimashita.`,
            en: `While taking photos, they felt the subtle change of the season.`,
            ur: `تصویریں بناتے ہوئے انہوں نے موسم کی تبدیلی محسوس کی۔`,
            sd: `تصويرون ڪڍندي هنن موسم جي تبديلي محسوس ڪئي.`,
          },
        ],
        vocabNotes: v3.length ? v3 : v1,
      },
    ];
  }

  if (arc === 1) {
    return [
      {
        heading: "Unexpected Turn",
        sentences: [
          {
            jp: `${time.jp}、${hero.jp}は${place.jp}の前[まえ]を通[とお]りかかりました。`,
            romaji: `${time.ro}, ${hero.ro} wa ${place.ro} no mae wo toorikakarimashita.`,
            en: `${time.en}, ${hero.en} happened to pass right by ${place.en}.`,
            ur: `${time.ur}، ${hero.ur} اتفاق سے ${place.ur} کے سامنے سے گزرے۔`,
            sd: `${time.sd}، ${hero.sd} اتفاق سان ${place.sd} اڳيان گذريا.`,
          },
          {
            jp: `忙[いそが]しい毎日[まいにち]でも、${focus.jp}のおかげで気持[きも]ちが軽[かる]くなります。`,
            romaji: `Isogashii mainichi demo, ${focus.ro} no okage de kimochi ga karuku narimasu.`,
            en: `Even during busy days, ${focus.en} makes their heart feel lighter.`,
            ur: `مصروف دنوں میں بھی ${focus.ur} کی وجہ سے دل ہلکا ہو جاتا ہے۔`,
            sd: `مصروف ڏينهن ۾ به ${focus.sd} سبب دل هلڪي ٿي ويندي آهي.`,
          },
        ],
        vocabNotes: v1,
      },
      {
        heading: "Closer Look",
        sentences: [
          {
            jp: `${action.jp}。`,
            romaji: `${action.ro}.`,
            en: `${action.en}.`,
            ur: `${action.ur}۔`,
            sd: `${action.sd}.`,
          },
          {
            jp: `思[おも]わず「${quote.jp}」と声[こえ]に出[だ]してしまいました。`,
            romaji: `Omowazu "${quote.ro}" to koe ni dashite shimaimashita.`,
            en: `Without thinking, they said aloud, "${quote.en}"`,
            ur: `بے ساختہ ان کے منہ سے نکل گیا، "${quote.ur}"`,
            sd: `بي اختيار سندن واتان نڪري ويو، "${quote.sd}"`,
          },
        ],
        vocabNotes: v2,
      },
      {
        heading: "Evening Reflection",
        sentences: [
          {
            jp: `${closing.jp}。`,
            romaji: `${closing.ro}.`,
            en: `${closing.en}.`,
            ur: `${closing.ur}۔`,
            sd: `${closing.sd}.`,
          },
          {
            jp: `明日[あした]も頑張[がんば]れそうな気[き]がしてきました。`,
            romaji: `Ashita mo ganbaresou na ki ga shite kimashita.`,
            en: `They started feeling ready to do their best tomorrow too.`,
            ur: `محسوس ہوا کہ کل بھی نئے جوش سے محنت کر سکیں گے۔`,
            sd: `لڳو ته سڀاڻي به نئين جذبي سان محنت ڪري سگهندس.`,
          },
        ],
        vocabNotes: v3.length ? v3 : v1,
      },
    ];
  }

  return [
    {
      heading: "Careful Plan",
      sentences: [
        {
          jp: `${time.jp}、${hero.jp}は遅[おく]れないように早[はや]めに${place.jp}へ着[つ]きました。`,
          romaji: `${time.ro}, ${hero.ro} wa okurenai you ni hayame ni ${place.ro} e tsukimashita.`,
          en: `${time.en}, ${hero.en} arrived early at ${place.en} so as not to be late.`,
          ur: `${time.ur}، ${hero.ur} دیر سے بچنے کے لیے جلدی ${place.ur} پہنچ گئے۔`,
          sd: `${time.sd}، ${hero.sd} دير کان بچڻ لاءِ سوير ${place.sd} پهچي ويا.`,
        },
        {
          jp: `今日[きょう]は特別[とくべつ]な${focus.jp}を体験[たいけん]する日[ひ]だったのです。`,
          romaji: `Kyou wa tokubetsu na ${focus.ro} wo taiken suru hi datta no desu.`,
          en: `Today was the special day to experience ${focus.en}.`,
          ur: `آج خاص ${focus.ur} کا تجربہ کرنے کا دن تھا۔`,
          sd: `اڄ خاص ${focus.sd} جو تجربو ڪرڻ جو ڏينهن هو.`,
        },
      ],
      vocabNotes: v1,
    },
    {
      heading: "Shared Effort",
      sentences: [
        {
          jp: `${action.jp}。`,
          romaji: `${action.ro}.`,
          en: `${action.en}.`,
          ur: `${action.ur}۔`,
          sd: `${action.sd}.`,
        },
        {
          jp: `先輩[せんぱい]が「${quote.jp}」と笑[わら]いながら手伝[てつだ]ってくれました。`,
          romaji: `Senpai ga "${quote.ro}" to warainagara tetsudatte kuremashita.`,
          en: `A senior helper laughed and helped while saying, "${quote.en}"`,
          ur: `سینئر نے مسکراتے ہوئے مدد کی اور کہا، "${quote.ur}"`,
          sd: `سينيئر کلندي مدد ڪئي ۽ چيو، "${quote.sd}"`,
        },
      ],
      vocabNotes: v2,
    },
    {
      heading: "Lesson Kept",
      sentences: [
        {
          jp: `${closing.jp}。`,
          romaji: `${closing.ro}.`,
          en: `${closing.en}.`,
          ur: `${closing.ur}۔`,
          sd: `${closing.sd}.`,
        },
        {
          jp: `日本[にほん]での暮[く]らしが少[すこ]しずつ自分[じぶん]のものになってきました。`,
          romaji: `Nihon de no kurashi ga sukoshizutsu jibun no mono ni natte kimashita.`,
          en: `Life in Japan gradually began to feel truly their own.`,
          ur: `جاپان کی زندگی آہستہ آہستہ اپنی سی لگنے لگی۔`,
          sd: `جاپان جي زندگي آهستي آهستي پنهنجي لڳڻ لڳي.`,
        },
      ],
      vocabNotes: v3.length ? v3 : v1,
    },
  ];
}

function buildN3Pages(seed: CompactStorySeed): Array<Omit<DokkaiPage, "pageNumber">> {
  const { time, hero, place, focus, action, quote, closing, vocab, arc } = seed;
  const v1 = vocab.slice(0, 2).map(([word, reading, meaning]): DokkaiVocabNote => ({
    word,
    reading,
    meaning,
  }));
  const v2 = vocab.slice(2, 4).map(([word, reading, meaning]): DokkaiVocabNote => ({
    word,
    reading,
    meaning,
  }));
  const v3 = vocab.slice(4, 6).map(([word, reading, meaning]): DokkaiVocabNote => ({
    word,
    reading,
    meaning,
  }));

  if (arc === 0) {
    return [
      {
        heading: "Context & Observation",
        sentences: [
          {
            jp: `${time.jp}、${hero.jp}は${place.jp}を訪[おとず]れ、地域[ちいき]の人々[ひとびと]と${focus.jp}について語[かた]り合[あ]いました。`,
            romaji: `${time.ro}, ${hero.ro} wa ${place.ro} wo otozure, chiiki no hitobito to ${focus.ro} ni tsuite katariaimashita.`,
            en: `${time.en}, ${hero.en} visited ${place.en} and spoke with locals about ${focus.en}.`,
            ur: `${time.ur}، ${hero.ur} نے ${place.ur} کا دورہ کیا اور مقامی لوگوں سے ${focus.ur} کے بارے میں بات کی۔`,
            sd: `${time.sd}، ${hero.sd} ${place.sd} گهمڻ ويا ۽ مقامي ماڻهن سان ${focus.sd} بابت ڳالهه ٻولهه ڪئي.`,
          },
          {
            jp: `表面[ひょうめん]だけでは分[わ]からない工夫[くふう]が、あちこちに残[のこ]っていました。`,
            romaji: `Hyoumen dake de wa wakaranai kufuu ga, achikochi ni nokotte imashita.`,
            en: `Clever craftsmanship not visible at first glance remained everywhere.`,
            ur: `بظاہر نظر نہ آنے والی باریک مہارت ہر کونے میں موجود تھی۔`,
            sd: `ٻاهران نظر نه ايندڙ سگهڙائپ هر هنڌ موجود هئي.`,
          },
        ],
        vocabNotes: v1,
      },
      {
        heading: "The Turning Insight",
        sentences: [
          {
            jp: `${action.jp}。`,
            romaji: `${action.ro}.`,
            en: `${action.en}.`,
            ur: `${action.ur}۔`,
            sd: `${action.sd}.`,
          },
          {
            jp: `担当者[たんとうしゃ]は「${quote.jp}」と微笑[ほほえ]みながら説明[せつめい]してくれました。`,
            romaji: `Tantousha wa "${quote.ro}" to hohoeminagara setsumei shite kuremashita.`,
            en: `Smiling, the person in charge explained, "${quote.en}"`,
            ur: `منتظم نے مسکراتے ہوئے وضاحت کی، "${quote.ur}"`,
            sd: `منتظم مرڪندي سمجهايو، "${quote.sd}"`,
          },
        ],
        vocabNotes: v2,
      },
      {
        heading: "Lasting Perspective",
        sentences: [
          {
            jp: `${closing.jp}。`,
            romaji: `${closing.ro}.`,
            en: `${closing.en}.`,
            ur: `${closing.ur}۔`,
            sd: `${closing.sd}.`,
          },
          {
            jp: `効率[こうりつ]ばかりを求[もと]める毎日[まいにち]を見直[みなお]すきっかけになったようです。`,
            romaji: `Kouritsu bakari wo motomeru mainichi wo minaosu kikkake ni natta you desu.`,
            en: `It became a chance to rethink days spent chasing only efficiency.`,
            ur: `یہ صرف رفتار کے پیچھے دوڑنے والے معمول پر دوبارہ غور کرنے کا موقع بن گیا۔`,
            sd: `اهو رڳو تيزيءَ پٺيان ڊوڙندڙ معمول تي نئين سر غور ڪرڻ جو موقعو بڻجي ويو.`,
          },
        ],
        vocabNotes: v3.length ? v3 : v1,
      },
    ];
  }

  return [
    {
      heading: "Setting the Stage",
      sentences: [
        {
          jp: `${time.jp}、${hero.jp}は${place.jp}で${focus.jp}に取[と]り組[く]むようにしていました。`,
          romaji: `${time.ro}, ${hero.ro} wa ${place.ro} de ${focus.ro} ni torikumu you ni shite imashita.`,
          en: `${time.en}, ${hero.en} made a habit of working on ${focus.en} at ${place.en}.`,
          ur: `${time.ur}، ${hero.ur} نے ${place.ur} میں ${focus.ur} پر باقاعدگی سے توجہ دینے کی کوشش کی۔`,
          sd: `${time.sd}، ${hero.sd} ${place.sd} تي ${focus.sd} تي باقاعدگي سان ڌيان ڏيڻ جي ڪوشش ڪئي.`,
        },
        {
          jp: `最初[さいしょ]は簡単[かんたん]なわけではないと感じ[かん]じていたのです。`,
          romaji: `Saisho wa kantan na wake de wa nai to kanjite ita no desu.`,
          en: `At first, they felt that it was by no means simple.`,
          ur: `شروع میں انہیں لگا کہ یہ کام بالکل آسان نہیں ہے۔`,
          sd: `شروع ۾ کين محسوس ٿيو ته اهو ڪم بلڪل آسان ناهي.`,
        },
      ],
      vocabNotes: v1,
    },
    {
      heading: "Deepening Craft",
      sentences: [
        {
          jp: `${action.jp}。`,
          romaji: `${action.ro}.`,
          en: `${action.en}.`,
          ur: `${action.ur}۔`,
          sd: `${action.sd}.`,
        },
        {
          jp: `仲間[なかま]の一人[ひとり]が「${quote.jp}」と励[はげ]ましてくれたおかげで自信[じしん]が湧[わ]きました。`,
          romaji: `Nakama no hitori ga "${quote.ro}" to hagemashite kureta okage de jishin ga wakimashita.`,
          en: `Thanks to a colleague encouraging them with "${quote.en}", confidence welled up.`,
          ur: `ایک ساتھی کے "${quote.ur}" کہہ کر حوصلہ بڑھانے کی بدولت اعتماد جاگ اٹھا۔`,
          sd: `هڪ ساٿيءَ جي "${quote.sd}" چئي همت ڏيارڻ سبب اعتماد وڌي ويو.`,
        },
      ],
      vocabNotes: v2,
    },
    {
      heading: "Quiet Resolution",
      sentences: [
        {
          jp: `${closing.jp}。`,
          romaji: `${closing.ro}.`,
          en: `${closing.en}.`,
          ur: `${closing.ur}۔`,
          sd: `${closing.sd}.`,
        },
        {
          jp: `小[ちい]さな積[つ]み重[かさ]ねが確[たし]かな実[みの]りにつながることを実感[じっかん]しました。`,
          romaji: `Chiisana tsumikasane ga tashika na minori ni tsunagaru koto wo jikkan shimashita.`,
          en: `They truly realized how small steady steps lead to real results.`,
          ur: `انہوں نے دل سے محسوس کیا کہ چھوٹی مستقل کوششیں بڑی کامیابی لاتی ہیں۔`,
          sd: `هنن دل سان محسوس ڪيو ته ننڍيون مسلسل ڪوششون پڪي ڪاميابي تائين پهچائين ٿيون.`,
        },
      ],
      vocabNotes: v3.length ? v3 : v1,
    },
  ];
}

export function buildStoriesFromSeeds(
  level: "N5" | "N4" | "N3",
  seeds: CompactStorySeed[]
): DokkaiPassage[] {
  return seeds.map((seed, idx) => {
    const pages: Array<Omit<DokkaiPage, "pageNumber">> =
      level === "N5"
        ? buildN5Pages(seed)
        : level === "N4"
        ? buildN4Pages(seed)
        : buildN3Pages(seed);

    const rot = idx % 3;
    const options =
      rot === 0
        ? [seed.correct, seed.wrongA, seed.wrongB]
        : rot === 1
        ? [seed.wrongA, seed.correct, seed.wrongB]
        : [seed.wrongA, seed.wrongB, seed.correct];
    const answerIndex = rot;

    return createStory({
      id: seed.id,
      level,
      titleJp: seed.titleJp,
      titleEn: seed.titleEn,
      description: seed.description,
      genres: [...seed.genres],
      animeTheme: seed.theme,
      image: ANIME_SCENES[seed.theme],
      thumbnail: ANIME_SCENE_THUMBS[seed.theme],
      pages,
      question: seed.question,
      options,
      answerIndex,
    });
  });
}

export type DokkaiSentenceRow = DokkaiSentence;
