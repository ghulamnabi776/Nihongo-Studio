import type { DokkaiPassage } from "../types/studio";
import { N3_EXTRA_STORIES } from "./dokkaiStoriesN3";
import { N4_EXTRA_STORIES } from "./dokkaiStoriesN4";
import { N5_EXTRA_STORIES } from "./dokkaiStoriesN5";
import { createStory, DOKKAI_GENRES } from "./dokkaiStoryBuilder";
import { ANIME_SCENES } from "./scenes";

export { DOKKAI_GENRES };

export const DOKKAI_PASSAGES: DokkaiPassage[] = [
  // ===================== JLPT N5 STORIES =====================
  createStory({
    id: "n5-tea-journey",
    level: "N5",
    titleJp: "お茶の旅",
    titleEn: "Journey of the Tea",
    description:
      "Follow Japanese green tea from spring hills in Uji to a warm teacup in a quiet Kyoto home.",
    genres: ["Traditional", "Food", "Daily Life"],
    animeTheme: "schoolCourtyard",
    image: ANIME_SCENES.schoolCourtyard,
    pages: [
      {
        heading: "Spring in Uji",
        sentences: [
          {
            jp: "春[はる]になると、京都[きょうと]の宇治[うじ]はとてもきれいになります。",
            romaji: "Haru ni naru to, Kyouto no Uji wa totemo kirei ni narimasu.",
            en: "When spring arrives, Uji in Kyoto becomes very beautiful.",
            ur: "جب بہار آتی ہے تو کیوٹو کا اوجی علاقہ بہت خوبصورت ہو جاتا ہے۔",
            sd: "جڏهن بهار ايندو آهي تہ ڪيوٽو جو اوجي علائقو تمام سهڻو ٿي ويندو آهي.",
          },
          {
            jp: "山[やま]の緑[みどり]のお茶[ちゃ]の葉[は]が元氣[げんき]に育[そだ]ちます。",
            romaji: "Yama no midori no ocha no ha ga genki ni sodachimasu.",
            en: "The green tea leaves on the hills grow fresh and strong.",
            ur: "پہاڑوں پر سبز چائے کے پتے تروتازہ اگتے ہیں۔",
            sd: "جبلن تي سائي چانهه جا پن تازا ۽ مضبوط وڌندا آهن.",
          },
        ],
        vocabNotes: [
          { word: "春", reading: "はる", meaning: "spring" },
          { word: "お茶の葉", reading: "おちゃのは", meaning: "tea leaves" },
          { word: "育ちます", reading: "そだちます", meaning: "to grow" },
        ],
      },
      {
        heading: "Picking Fresh Leaves",
        sentences: [
          {
            jp: "朝[あさ]早[はや]く、農[のう]家[か]の人[ひと]たちが畑[はたけ]へ来[き]ます。",
            romaji: "Asa hayaku, nouka no hitotachi ga hatake e kimasu.",
            en: "Early in the morning, the farmers come to the tea fields.",
            ur: "صبح سویرے کسان چائے کے کھیتوں میں آتے ہیں۔",
            sd: "صبح جو سوير هاري چانهه جي ٻنين ۾ ايندا آهن.",
          },
          {
            jp: "一[ひと]つ一[ひと]つ、手[て]でやわらかい葉[は]を摘[つ]みます。",
            romaji: "Hitotsu hitotsu, te de yawarakai ha wo tsumimasu.",
            en: "One by one, they pick the soft leaves by hand.",
            ur: "وہ ہاتھ سے ایک ایک نرم پتا چنتے ہیں۔",
            sd: "اهي هٿ سان هڪ هڪ نرم پن چونڊيندا آهن.",
          },
        ],
        vocabNotes: [
          { word: "朝早く", reading: "あさはやく", meaning: "early in the morning" },
          { word: "畑", reading: "はたけ", meaning: "field / farm" },
          { word: "摘みます", reading: "つみます", meaning: "to pick / pluck" },
        ],
      },
      {
        heading: "Steaming and Rolling",
        sentences: [
          {
            jp: "それから、工場[こうじょう]でお茶[ちゃ]の葉[は]を蒸[む]します。",
            romaji: "Sorekara, koujou de ocha no ha wo mushimasu.",
            en: "After that, the tea leaves are steamed at the workshop.",
            ur: "اس کے بعد کارخانے میں چائے کے پتوں کو بھاپ دی جاتی ہے۔",
            sd: "ان کان پوءِ ڪارخاني ۾ چانهه جي پنن کي ٻاڦ ڏني ويندي آهي.",
          },
          {
            jp: "いい香[かお]りが部屋[へや]いっぱいに広[ひろ]がります。",
            romaji: "Ii kaori ga heya ippai ni hirogarimasu.",
            en: "A wonderful aroma fills the whole room.",
            ur: "ایک خوشگوار خوشبو پورے کمرے میں پھیل جاتی ہے۔",
            sd: "هڪ سٺي خوشبو سڄي ڪمري ۾ پکڙجي ويندي آهي.",
          },
        ],
        vocabNotes: [
          { word: "蒸します", reading: "むします", meaning: "to steam" },
          { word: "香り", reading: "かおり", meaning: "aroma / fragrance" },
        ],
      },
      {
        heading: "To the Tea Shop",
        sentences: [
          {
            jp: "できあがったお茶[ちゃ]は小[ちい]さな箱[はこ]に入[はい]ります。",
            romaji: "Dekiagatta ocha wa chiisana hako ni hairimasu.",
            en: "The finished tea goes into small boxes.",
            ur: "تیار شدہ چائے چھوٹے ڈبوں میں رکھی جاتی ہے۔",
            sd: "تيار ٿيل چانهه ننڍن دٻن ۾ رکي ويندي آهي.",
          },
          {
            jp: "電車[でんしゃ]やトラックで町[まち]のお店[みせ]へ届[とど]けます。",
            romaji: "Densha ya torakku de machi no omise e todokemasu.",
            en: "It is delivered to town shops by train and truck.",
            ur: "ٹرین اور ٹرک کے ذریعے شہر کی دکانوں تک پہنچائی جاتی ہے۔",
            sd: "ٽرين ۽ ٽرڪ ذريعي شهر جي دڪانن تائين پهچائي ويندي آهي.",
          },
        ],
        vocabNotes: [
          { word: "箱", reading: "はこ", meaning: "box" },
          { word: "届けます", reading: "とどけます", meaning: "to deliver" },
        ],
      },
      {
        heading: "Warm Cup at Home",
        sentences: [
          {
            jp: "夕方[ゆうがた]、わたしは急須[きゅうす]にお湯[ゆ]を注[そそ]ぎます。",
            romaji: "Yuugata, watashi wa kyuusu ni oyu wo sosogimasu.",
            en: "In the evening, I pour hot water into the teapot.",
            ur: "شام کو میں چائے دانی میں گرم پانی ڈالتا ہوں۔",
            sd: "شام جو مان چانهه دانيءَ ۾ گرم پاڻي وجهندو آهيان.",
          },
          {
            jp: "温[あたた]かいお茶[ちゃ]を飲[の]むと、心[こころ]がほっとします。",
            romaji: "Atatakai ocha wo nomu to, kokoro ga hotto shimasu.",
            en: "When I drink warm tea, my heart feels peaceful.",
            ur: "گرم چائے پینے سے دل کو سکون ملتا ہے۔",
            sd: "گرم چانهه پيئڻ سان دل کي سڪون ملندو آهي.",
          },
        ],
        vocabNotes: [
          { word: "急須", reading: "きゅうす", meaning: "Japanese teapot" },
          { word: "心", reading: "こころ", meaning: "heart / mind" },
        ],
      },
    ],
    question: "How are the soft tea leaves picked in Uji?",
    options: [
      "By hand, one by one",
      "Only at midnight with lanterns",
      "From autumn river boats",
    ],
    answerIndex: 0,
  }),

  createStory({
    id: "n5-morning-shrine",
    level: "N5",
    titleJp: "神社の朝",
    titleEn: "Morning at the Shrine",
    description:
      "A peaceful Sunday walk through misty Kyoto streets leads to hot tea beside an old wooden shrine.",
    genres: ["Daily Life", "Traditional", "Social"],
    animeTheme: "shrineFestival",
    image: ANIME_SCENES.shrineFestival,
    pages: [
      {
        heading: "Six O'Clock Wake-up",
        sentences: [
          {
            jp: "日曜日[にちようび]の朝[あさ]、わたしは六時[ろくじ]に起[お]きました。",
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
        ],
        vocabNotes: [
          { word: "涼しい", reading: "すずしい", meaning: "cool / refreshing" },
          { word: "静か", reading: "しずか", meaning: "quiet" },
        ],
      },
      {
        heading: "Walking the Stone Path",
        sentences: [
          {
            jp: "近[ちか]くの神社[じんじゃ]までゆっくり歩[ある]きました。",
            romaji: "Chikaku no jinja made yukkuri arukimashita.",
            en: "I walked slowly to the nearby shrine.",
            ur: "میں قریبی مندر تک آہستہ پیدل گیا۔",
            sd: "مان ويجهي مندر تائين آهستي پنڌ ويس.",
          },
          {
            jp: "池[いけ]の水[みず]に赤[あか]い灯[とう]籠[ろう]が映[うつ]っていました。",
            romaji: "Ike no mizu ni akai tourou ga utsutte imashita.",
            en: "Red stone lanterns were reflected in the pond water.",
            ur: "تالاب کے پانی میں سرخ فانوسوں کا عکس نظر آ رہا تھا۔",
            sd: "تلاءَ جي پاڻيءَ ۾ ڳاڙهن فانوسن جو عڪس نظر اچي رهيو هو.",
          },
        ],
        vocabNotes: [
          { word: "神社", reading: "じんじゃ", meaning: "Shinto shrine" },
          { word: "池", reading: "いけ", meaning: "pond" },
        ],
      },
      {
        heading: "Meeting a Neighbor",
        sentences: [
          {
            jp: "木[き]の下[した]で近所[きんじょ]の田中[たなか]さんに会[あ]いました。",
            romaji: "Ki no shita de kinjo no Tanaka-san ni aimashita.",
            en: "Under the trees, I met my neighbor Mr. Tanaka.",
            ur: "درخت کے نیچے پڑوسی تاناکا صاحب سے ملاقات ہوئی۔",
            sd: "وڻ هيٺان پاڙيسري تاناڪا سان ملاقات ٿي.",
          },
          {
            jp: "「おはようございます」と元気[げんき]に挨拶[あいさつ]しました。",
            romaji: '"Ohayou gozaimasu" to genki ni aisatsu shimashita.',
            en: 'We greeted each other cheerfully with "Good morning."',
            ur: "ہم نے خوشی سے 'صبح بخیر' کہہ کر سلام کیا۔",
            sd: "اسان خوشيءَ سان 'صبح بخير' چئي سلام ڪيو.",
          },
        ],
        vocabNotes: [
          { word: "近所", reading: "きんじょ", meaning: "neighborhood" },
          { word: "挨拶", reading: "あいさつ", meaning: "greeting" },
        ],
      },
      {
        heading: "Warm Green Tea",
        sentences: [
          {
            jp: "お参[まい]りのあとで、二人[ふたり]でベンチに座[すわ]りました。",
            romaji: "Omairi no ato de, futari de benchi ni suwarimashita.",
            en: "After praying, the two of us sat on a bench.",
            ur: "دعا کے بعد ہم دونوں بینچ پر بیٹھ گئے۔",
            sd: "دعا کان پوءِ اسان ٻئي بينچ تي ويٺاسين.",
          },
          {
            jp: "温[あたた]かいお茶[ちゃ]を飲[の]みながら、少[すこ]し話[はな]しました。",
            romaji: "Atatakai ocha wo nominagara, sukoshi hanashimashita.",
            en: "While drinking warm green tea, we talked for a little while.",
            ur: "گرم سبز چائے پیتے ہوئے ہم نے تھوڑی بات چیت کی۔",
            sd: "گرم سائي چانهه پيئندي اسان ٿوري ڳالھ ٻولھ ڪئي.",
          },
        ],
        vocabNotes: [
          { word: "座ります", reading: "すわります", meaning: "to sit" },
          { word: "話します", reading: "はなします", meaning: "to talk" },
        ],
      },
      {
        heading: "A Bright Start",
        sentences: [
          {
            jp: "朝[あさ]の空気[くうき]はおいしくて、体[からだ]が軽[かる]くなりました。",
            romaji: "Asa no kuuki wa oishikute, karada ga karuku narimashita.",
            en: "The morning air was fresh, and my body felt light.",
            ur: "صبح کی ہوا تازہ تھی اور جسم ہلکا پھلکا محسوس ہوا۔",
            sd: "صبح جي هوا تازي هئي ۽ جسم هلڪو محسوس ٿيو.",
          },
          {
            jp: "来週[らいしゅう]の日曜日[にちようび]もまた来[き]たいです。",
            romaji: "Raishuu no nichiyoubi mo mata kitai desu.",
            en: "I want to come again next Sunday too.",
            ur: "میں اگلے اتوار کو بھی دوبارہ آنا چاہتا ہوں۔",
            sd: "مان ايندڙ آچر تي به ٻيهر اچڻ چاهيان ٿو.",
          },
        ],
        vocabNotes: [
          { word: "空気", reading: "くうき", meaning: "air" },
          { word: "来週", reading: "らいしゅう", meaning: "next week" },
        ],
      },
    ],
    question: "Who did the narrator meet under the trees?",
    options: [
      "A train conductor",
      "Mr. Tanaka, a neighbor",
      "A tea farmer from Osaka",
    ],
    answerIndex: 1,
  }),

  createStory({
    id: "n5-station-cafe",
    level: "N5",
    titleJp: "駅のカフェ",
    titleEn: "Café by the Station",
    description:
      "Every Friday afternoon, a student escapes the rain in a cozy café with coffee, cake, and a Japanese book.",
    genres: ["Food", "Daily Life", "Social"],
    animeTheme: "konbiniNight",
    image: ANIME_SCENES.konbiniNight,
    pages: [
      {
        heading: "The Corner Café",
        sentences: [
          {
            jp: "駅前[えきまえ]に小[ちい]さくてきれいなカフェがあります。",
            romaji: "Ekimae ni chiisakute kirei na kafe ga arimasu.",
            en: "There is a small and pretty café in front of the station.",
            ur: "اسٹیشن کے سامنے ایک چھوٹا اور خوبصورت کیفے ہے۔",
            sd: "اسٽيشن جي سامهون هڪ ننڍڙو ۽ سهڻو ڪيفي آهي.",
          },
          {
            jp: "窓[まど]の外[そと]に古[ふる]い木[き]と赤い傘[かさ]が見[み]えます。",
            romaji: "Mado no soto ni furui ki to akai kasa ga miemasu.",
            en: "Outside the window, you can see old trees and red umbrellas.",
            ur: "کھڑکی کے باہر پرانے درخت اور سرخ چھتریاں نظر آتی ہیں۔",
            sd: "دريءَ جي ٻاهر پراڻا وڻ ۽ ڳاڙهيون ڇتريون نظر اچن ٿيون.",
          },
        ],
        vocabNotes: [
          { word: "駅前", reading: "えきまえ", meaning: "in front of the station" },
          { word: "窓", reading: "まど", meaning: "window" },
        ],
      },
      {
        heading: "Friday Habit",
        sentences: [
          {
            jp: "わたしは毎週[まいしゅう]金曜日[きんようび]にここへ来[き]ます。",
            romaji: "Watashi wa maishuu kinyoubi ni koko e kimasu.",
            en: "I come here every Friday.",
            ur: "میں ہر جمعہ کو یہاں آتا ہوں۔",
            sd: "مان هر جمعي تي هتي ايندو آهيان.",
          },
          {
            jp: "学校[がっこう]のあとで日本語[にほんご]の本[ほん]を読[よ]むためです。",
            romaji: "Gakkou no ato de Nihongo no hon wo yomu tame desu.",
            en: "It is so I can read a Japanese book after school.",
            ur: "تاکہ اسکول کے بعد جاپانی کتاب پڑھ سکوں۔",
            sd: "تہ جيئن اسڪول کان پوءِ جاپاني ڪتاب پڙهي سگهان.",
          },
        ],
        vocabNotes: [
          { word: "毎週", reading: "まいしゅう", meaning: "every week" },
          { word: "金曜日", reading: "きんようび", meaning: "Friday" },
        ],
      },
      {
        heading: "Today's Order",
        sentences: [
          {
            jp: "今日[きょう]は雨が降[ふ]っていて、少[すこ]し寒[さむ]いです。",
            romaji: "Kyou wa ame ga futte ite, sukoshi samui desu.",
            en: "Today it is raining and a little cold.",
            ur: "آج بارش ہو رہی ہے اور تھوڑی سردی ہے۔",
            sd: "اڄ مينهن پئجي رهيو آهي ۽ ٿوري سردي آهي.",
          },
          {
            jp: "ホットコーヒーとチーズケーキを一[ひと]つ注文[ちゅうもん]しました。",
            romaji: "Hotto koohii to chiizukeeki wo hitotsu chuumon shimashita.",
            en: "I ordered one hot coffee and a cheesecake.",
            ur: "میں نے ایک گرم کافی اور چیز کیک آرڈر کیا۔",
            sd: "مون هڪ گرم ڪافي ۽ چيز ڪيڪ آرڊر ڪيو.",
          },
        ],
        vocabNotes: [
          { word: "寒い", reading: "さむい", meaning: "cold (weather)" },
          { word: "注文", reading: "ちゅうもん", meaning: "order" },
        ],
      },
      {
        heading: "Helpful Clerk",
        sentences: [
          {
            jp: "店[みせ]の人[ひと]はやさしくて、いつも笑顔[えがお]です。",
            romaji: "Mise no hito wa yasashikute, itsumo egao desu.",
            en: "The café staff are kind and always smiling.",
            ur: "دکان کے لوگ مہربان ہیں اور ہمیشہ مسکراتے رہتے ہیں۔",
            sd: "دڪان جا ماڻهو مهربان آهن ۽ هميشه مسڪرائيندا آهن.",
          },
          {
            jp: "わからない漢字[かんじ]があると、読[よ]み方[かた]を教[おし]えてくれます。",
            romaji: "Wakaranai kanji ga aru to, yomikata wo oshiete kuremasu.",
            en: "When there is a kanji I don't know, they teach me how to read it.",
            ur: "جب کوئی کانجی سمجھ نہ آئے تو وہ پڑھنے کا طریقہ بتا دیتے ہیں۔",
            sd: "جڏهن ڪو ڪانجي سمجهه ۾ نہ اچي تہ اهي پڙهڻ جو طريقو سيکاريندا آهن.",
          },
        ],
        vocabNotes: [
          { word: "笑顔", reading: "えがお", meaning: "smiling face" },
          { word: "読み方", reading: "よみかた", meaning: "how to read" },
        ],
      },
      {
        heading: "Time Flies",
        sentences: [
          {
            jp: "一時間[いちじかん]ぐらい静[しず]かに勉強[べんきょう]しました。",
            romaji: "Ichijikan gurai shizuka ni benkyou shimashita.",
            en: "I studied quietly for about one hour.",
            ur: "میں نے تقریباً ایک گھنٹہ خاموشی سے مطالعہ کیا۔",
            sd: "مون تقريبن هڪ ڪلاڪ خاموشيءَ سان پڙهيو.",
          },
          {
            jp: "雨[あめ]が止[や]んだので、傘[かさ]を閉[と]じて家[いえ]へ帰[かえ]りました。",
            romaji: "Ame ga yanda node, kasa wo tojite ie e kaerimashita.",
            en: "Since the rain stopped, I closed my umbrella and went home.",
            ur: "بارش رک گئی تھی اس لیے چھتری بند کر کے گھر لوٹ گیا۔",
            sd: "مينهن بيهي ويو هو تنهنڪري ڇتري بند ڪري گهر موٽي ويس.",
          },
        ],
        vocabNotes: [
          { word: "止む", reading: "やむ", meaning: "to stop (rain/wind)" },
          { word: "閉じる", reading: "とじる", meaning: "to close" },
        ],
      },
    ],
    question: "How often does the narrator visit the café?",
    options: ["Every Monday", "Once a year", "Every Friday"],
    answerIndex: 2,
  }),

  createStory({
    id: "n5-thousand-gates",
    level: "N5",
    titleJp: "千本鳥居の散歩",
    titleEn: "A Thousand Vermilion Gates",
    description:
      "Kenji climbs the bright red mountain path of Fushimi Inari before tourists arrive for morning exercise.",
    genres: ["Travel", "Sport", "Traditional"],
    animeTheme: "shrineFestival",
    image: ANIME_SCENES.shrineFestival,
    pages: [
      {
        heading: "At the Mountain Base",
        sentences: [
          {
            jp: "健二[けんじ]さんは早朝[そうちょう]に稲荷[いなり]駅[えき]に着[つ]きました。",
            romaji: "Kenji-san wa souchou ni Inari-eki ni tsukimashita.",
            en: "Kenji arrived at Inari Station early in the morning.",
            ur: "کینجی صبح سویرے ایناری اسٹیشن پہنچا۔",
            sd: "ڪينجي صبح جو سوير ايناري اسٽيشن تي پهتو.",
          },
          {
            jp: "駅[えき]のすぐ前[まえ]に大[おお]きな赤[あか]い鳥居[とりい]があります。",
            romaji: "Eki no sugu mae ni ookina akai torii ga arimasu.",
            en: "Right in front of the station stands a huge red torii gate.",
            ur: "اسٹیشن کے بالکل سامنے ایک بڑا سرخ توری گیٹ ہے۔",
            sd: "اسٽيشن جي بلڪل سامهون هڪ وڏو ڳاڙهو توري گيٽ آهي.",
          },
        ],
        vocabNotes: [
          { word: "鳥居", reading: "とりい", meaning: "shrine gate" },
          { word: "着きます", reading: "つきます", meaning: "to arrive" },
        ],
      },
      {
        heading: "Climbing the Stairs",
        sentences: [
          {
            jp: "山[やま]の道[みち]にはたくさん階段[かいだん]があります。",
            romaji: "Yama no michi ni wa takusan kaidan ga arimasu.",
            en: "There are many stone stairs on the mountain path.",
            ur: "پہاڑی راستے پر بہت سی سیڑھیاں ہیں۔",
            sd: "جبل جي رستي تي گهڻيون ئي ڏاڪڻيون آهن.",
          },
          {
            jp: "健二[けんじ]さんは毎日[まいにち]走[はし]るので、足[あし]が強[つよ]いです。",
            romaji: "Kenji-san wa mainichi hashiru node, ashi ga tsuyoi desu.",
            en: "Because Kenji runs every day, his legs are strong.",
            ur: "چونکہ کینجی روزانہ دوڑتا ہے اس لیے اس کی ٹانگیں مضبوط ہیں۔",
            sd: "ڇو تہ ڪينجي روزانو ڊوڙندو آهي تنهنڪري سندس ٽنگون مضبوط آهن.",
          },
        ],
        vocabNotes: [
          { word: "階段", reading: "かいだん", meaning: "stairs" },
          { word: "強い", reading: "つよい", meaning: "strong" },
        ],
      },
      {
        heading: "Under the Cedar Trees",
        sentences: [
          {
            jp: "古[ふる]い杉[すぎ]の木[き]の間[あいだ]から光[ひかり]がさしています。",
            romaji: "Furui sugi no ki no aida kara hikari ga sashite imasu.",
            en: "Sunlight shines through the old cedar trees.",
            ur: "پرانے دیودار کے درختوں کے درمیان سے روشنی چھن کر آ رہی ہے۔",
            sd: "پراڻن ديودار جي وڻن جي وچ مان روشني اچي رهي آهي.",
          },
          {
            jp: "鳥[とり]の声[こえ]が聞こ[きこ]えて、とても気持[きも]ちがいいです。",
            romaji: "Tori no koe ga kikoete, totemo kimochi ga ii desu.",
            en: "You can hear birds singing, and it feels wonderful.",
            ur: "پرندوں کی آوازیں سنائی دیتی ہیں اور بہت اچھا لگتا ہے۔",
            sd: "پکين جا آواز ٻڌڻ ۾ اچن ٿا ۽ تمام سٺو لڳي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "光", reading: "ひかり", meaning: "light" },
          { word: "気持ちがいい", reading: "きもちがいい", meaning: "feels pleasant" },
        ],
      },
      {
        heading: "Resting at the Viewpoint",
        sentences: [
          {
            jp: "三十分[さんじゅっぷん]後[ご]、高[たか]い場所[ばしょ]に着[つ]きました。",
            romaji: "Sanjuppun go, takai basho ni tsukimashita.",
            en: "Thirty minutes later, he reached a high viewpoint.",
            ur: "تیس منٹ بعد وہ ایک بلند مقام پر پہنچ گیا۔",
            sd: "ٽيهه منٽن کان پوءِ هو هڪ اوچي هنڌ تي پهچي ويو.",
          },
          {
            jp: "ここから京都[きょうと]の町[まち]が全部[ぜんぶ]見[み]えます。",
            romaji: "Kara koko Kyouto no machi ga zenbu miemasu.",
            en: "From here, you can see the entire city of Kyoto.",
            ur: "یہاں سے پورا کیوٹو شہر نظر آتا ہے۔",
            sd: "هتان کان سڄو ڪيوٽو شهر نظر اچي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "場所", reading: "ばしょ", meaning: "place" },
          { word: "全部", reading: "ぜんぶ", meaning: "all / entire" },
        ],
      },
      {
        heading: "Heading Back",
        sentences: [
          {
            jp: "水[みず]を飲[の]んでから、写真[しゃしん]を二枚[にまい]撮[と]りました。",
            romaji: "Mizu wo nonde kara, shashin wo nimai torimashita.",
            en: "After drinking water, he took two photos.",
            ur: "پانی پینے کے بعد اس نے دو تصویریں کھینچیں۔",
            sd: "پاڻي پيئڻ کان پوءِ هن ٻه تصويرون ڪڍيون.",
          },
          {
            jp: "朝[あさ]ごはんの前[まえ]に、元気[げんき]よく山[やま]を下[お]りました。",
            romaji: "Asagohan no mae ni, genki yoku yama wo orimashita.",
            en: "Before breakfast, he walked energetically down the mountain.",
            ur: "ناشتے سے پہلے وہ چستی سے پہاڑ سے نیچے اتر آیا۔",
            sd: "ناشتي کان اڳ هو چستيءَ سان جبل تان هيٺ لهي آيو.",
          },
        ],
        vocabNotes: [
          { word: "写真", reading: "しゃしん", meaning: "photograph" },
          { word: "下ります", reading: "おります", meaning: "to descend" },
        ],
      },
    ],
    question: "Why was it easy for Kenji to climb the mountain stairs?",
    options: [
      "He took a cable car to the top",
      "He runs every day so his legs are strong",
      "He only walked five steps",
    ],
    answerIndex: 1,
  }),

  // ===================== JLPT N4 STORIES =====================
  createStory({
    id: "n4-to-mount-fuji",
    level: "N4",
    titleJp: "富士山への旅",
    titleEn: "To Mount Fuji",
    description:
      "An elderly woodcarver finally boards the morning train to see snow-capped Mount Fuji with his own eyes.",
    genres: ["Travel", "Sport", "True Stories"],
    animeTheme: "starryObservatory",
    image: ANIME_SCENES.starryObservatory,
    pages: [
      {
        heading: "A Long-Held Dream",
        sentences: [
          {
            jp: "高橋[たかはし]さんは七十歳[ななじゅっさい]になりましたが、まだ富士山[ふじさん]を見[み]たことがありませんでした。",
            romaji: "Takahashi-san wa nanajussai ni narimashita ga, mada Fujisan wo mita koto ga arimasen deshita.",
            en: "Mr. Takahashi had turned seventy, yet he had never seen Mount Fuji.",
            ur: "تاکاہاشی صاحب ستر سال کے ہو چکے تھے لیکن ابھی تک ماؤنٹ فوجی نہیں دیکھا تھا۔",
            sd: "تاکاهاشي صاحب ستر ورهين جا ٿي ويا هئا پر اڃا تائين مائونٽ فوجي نہ ڏٺو هئائون.",
          },
          {
            jp: "若[わか]いころから仕事[しごと]が忙[いそが]しくて、遠[とお]くへ旅行[りょこう]できなかったのです。",
            romaji: "Wakai koro kara shigoto ga isogashikute, tooku e ryokou dekinakatta no desu.",
            en: "Since his youth, work was so busy that he could not travel far.",
            ur: "جوانی سے کام کی مصروفیت کے باعث وہ دور سفر نہیں کر سکے تھے۔",
            sd: "جوانيءَ کان ڪم جي مصروفيت سبب هو پري سفر نہ ڪري سگهيا هئا.",
          },
        ],
        vocabNotes: [
          { word: "〜たことがある", reading: "たことがある", meaning: "have experienced" },
          { word: "忙しい", reading: "いそがしい", meaning: "busy" },
        ],
      },
      {
        heading: "Preparing the Backpack",
        sentences: [
          {
            jp: "秋[あき]の終[お]わりに、孫[まご]が電車の切符[きっぷ]を買[か]ってくれました。",
            romaji: "Aki no owari ni, mago ga densha no kippu wo katte kuremashita.",
            en: "At the end of autumn, his grandchild bought him a train ticket.",
            ur: "خزاں کے آخر میں ان کے پوتے نے ٹرین کا ٹکٹ خرید کر دیا۔",
            sd: "خزان جي آخر ۾ سندن پوٽي کين ٽرين جو ٽڪيٽ خريد ڪري ڏنو.",
          },
          {
            jp: "高橋[たかはし]さんは古[ふる]い帽子[ぼうし]とスケッチブックをカバンに入[い]れました。",
            romaji: "Takahashi-san wa furui boushi to sukecchibukku wo kaban ni iremashita.",
            en: "Mr. Takahashi packed his old hat and sketchbook into his bag.",
            ur: "تاکاہاشی صاحب نے اپنی پرانی ٹوپی اور اسکیچ بک بیگ میں رکھی۔",
            sd: "تاڪاهاشي صاحب پنهنجي پراڻي ٽوپي ۽ اسڪيچ بڪ بيگ ۾ رکي.",
          },
        ],
        vocabNotes: [
          { word: "孫", reading: "まご", meaning: "grandchild" },
          { word: "切符", reading: "きっぷ", meaning: "ticket" },
        ],
      },
      {
        heading: "Through the Train Window",
        sentences: [
          {
            jp: "電車[でんしゃ]が静岡[しずおか]に入[はい]ると、雲[くも]がゆっくり晴[は]れました。",
            romaji: "Densha ga Shizuoka ni hairu to, kumo ga yukkuri haremashita.",
            en: "When the train entered Shizuoka, the clouds slowly cleared.",
            ur: "جب ٹرین شیزوکا پہنچی تو بادل آہستہ آہستہ چھٹ گئے۔",
            sd: "جڏهن ٽرين شيزوڪا پهتي تہ ڪڪر آهستي آهستي صاف ٿي ويا.",
          },
          {
            jp: "窓[まど]の向[む]こうに、雪[ゆき]をかぶった大[おお]きな山[やま]が現[あらわ]れました。",
            romaji: "Mado no mukou ni, yuki wo kabutta ookina yama ga arawaremashita.",
            en: "Beyond the window, a great mountain covered in snow appeared.",
            ur: "کھڑکی کے پار برف سے ڈھکا ہوا عظیم پہاڑ نمودار ہوا۔",
            sd: "دريءَ جي پار برف سان ڍڪيل هڪ عظيم جبل ظاهر ٿيو.",
          },
        ],
        vocabNotes: [
          { word: "晴れる", reading: "はれる", meaning: "to clear up" },
          { word: "現れる", reading: "あらわれる", meaning: "to appear" },
        ],
      },
      {
        heading: "Walking Along the Ridge",
        sentences: [
          {
            jp: "駅[えき]を降[お]りてから、湖[みずうみ]のまわりを五[ご]キロぐらい歩[ある]きました。",
            romaji: "Eki wo orite kara, mizuumi no mawari wo go-kiro gurai arukimashita.",
            en: "After getting off the train, he walked about five kilometers around the lake.",
            ur: "اسٹیشن پر اترنے کے بعد انہوں نے جھیل کے گرد تقریباً پانچ کلومیٹر پیدل چلا۔",
            sd: "اسٽيشن تان لهڻ کان پوءِ هو ڍنڍ جي چوڌاري تقريبن پنج ڪلوميٽر پنڌ هليا.",
          },
          {
            jp: "風[かぜ]は冷[つめ]たかったですが、元気[げんき]がいっぱい湧[わ]いてきました。",
            romaji: "Kaze wa tsumetakatta desu ga, genki ga ippai waite kimashita.",
            en: "The wind was chilly, yet energy welled up inside him.",
            ur: "ہوا ٹھنڈی تھی مگر ان کے اندر خوب توانائی بھر آئی۔",
            sd: "هوا ٿڌي هئي پر سندن اندر توانائي ڀرجي آئي.",
          },
        ],
        vocabNotes: [
          { word: "湖", reading: "みずうみ", meaning: "lake" },
          { word: "冷たい", reading: "つめたい", meaning: "cold (to touch)" },
        ],
      },
      {
        heading: "Under the Starry Sky",
        sentences: [
          {
            jp: "夜[よる]になると、空[そら]に数[かぞ]えきれないほどの星[ほし]が出[で]ました。",
            romaji: "Yoru ni naru to, sora ni kazoekirenai hodo no hoshi ga demashita.",
            en: "When night fell, countless stars appeared in the sky.",
            ur: "رات ہوتے ہی آسمان پر بے شمار ستارے نکل آئے۔",
            sd: "رات ٿيندي ئي آسمان تي بيشمار تارا نڪري آيا.",
          },
          {
            jp: "「来[き]て本当[ほんとう]によかった」と小[ちい]さな声[こえ]で言[い]いました。",
            romaji: '"Kite hontou ni yokatta" to chiisana koe de iimashita.',
            en: '"I am truly glad I came," he said softly.',
            ur: "انہوں نے دھیمی آواز میں کہا، 'میرا یہاں آنا واقعی بہت اچھا رہا۔'",
            sd: "هنن آهستي آواز ۾ چيو، 'منهنجو هتي اچڻ واقعي تمام سٺو رهيو.'",
          },
        ],
        vocabNotes: [
          { word: "数えきれない", reading: "かぞえきれない", meaning: "countless" },
          { word: "星", reading: "ほし", meaning: "star" },
        ],
      },
      {
        heading: "A Sketch for Tomorrow",
        sentences: [
          {
            jp: "旅館[りょかん]に戻[もど]って、今日[きょう]見[み]た富士山[ふじさん]の絵[え]をていねいに描[か]きました。",
            romaji: "Ryokan ni modotte, kyou mita Fujisan no e wo teinei ni kakimashita.",
            en: "Returning to the inn, he carefully drew the Mount Fuji he saw today.",
            ur: "مسافر خانے واپس آ کر انہوں نے آج دیکھے گئے ماؤنٹ فوجی کی تصویر بنائی۔",
            sd: "مسافرخاني واپس اچي هنن اڄ ڏٺل مائونٽ فوجي جي تصوير ٺاهي.",
          },
          {
            jp: "次[つぎ]の春[はる]は、孫[まご]と一緒[いっしょ]にもう一度[いちど]登[のぼ]ってみるつもりです。",
            romaji: "Tsugi no haru wa, mago to issho ni mou ichido nobotte miru tsumori desu.",
            en: "Next spring, he intends to try climbing partway together with his grandchild.",
            ur: "اگلی بہار میں ان کا ارادہ ہے کہ پوتے کے ساتھ دوبارہ اوپر چڑھیں۔",
            sd: "ايندڙ بهار ۾ سندن ارادو آهي تہ پوٽي سان گڏ ٻيهر مٿي چڙهن.",
          },
        ],
        vocabNotes: [
          { word: "旅館", reading: "りょかん", meaning: "traditional Japanese inn" },
          { word: "〜つもり", reading: "つもり", meaning: "intend to" },
        ],
      },
    ],
    question: "Who bought Mr. Takahashi the train ticket to see Mount Fuji?",
    options: [
      "His grandchild",
      "A station master",
      "A mountain guide",
    ],
    answerIndex: 0,
  }),

  createStory({
    id: "n4-rainy-promise",
    level: "N4",
    titleJp: "雨の日の約束",
    titleEn: "Rainy Day Promise",
    description:
      "Even steady morning rain cannot spoil an afternoon meeting at the station's west exit.",
    genres: ["Romance", "Daily Life", "Social"],
    animeTheme: "konbiniNight",
    image: ANIME_SCENES.konbiniNight,
    pages: [
      {
        heading: "Rain Since Morning",
        sentences: [
          {
            jp: "朝[あさ]から雨[あめ]が降[ふ]っていましたが、友達[ともだち]と会[あ]う約束[やくそく]をしていました。",
            romaji: "Asa kara ame ga futte imashita ga, tomodachi to au yakusoku wo shite imashita.",
            en: "It had been raining since morning, yet I had a promise to meet a friend.",
            ur: "صبح سے بارش ہو رہی تھی لیکن دوست سے ملنے کا وعدہ تھا۔",
            sd: "صبح کان مينهن وسندو رهيو هو پر دوست سان ملڻ جو واعدو هوم.",
          },
          {
            jp: "雨[あめ]の日[ひ]は電車[でんしゃ]が混[こ]むので、少し早[はや]めに家[いえ]を出[で]ました。",
            romaji: "Ame no hi wa densha ga komu node, sukoshi hayame ni ie wo demashita.",
            en: "Because trains get crowded on rainy days, I left home a bit early.",
            ur: "بارش کے دن ٹرین میں بھیڑ ہوتی ہے اس لیے میں گھر سے جلدی نکلا۔",
            sd: "مينهن جي ڏينهن ٽرين ۾ رش هوندي آهي تنهنڪري مان گهر کان ٿورو سوير نڪتس.",
          },
        ],
        vocabNotes: [
          { word: "約束", reading: "やくそく", meaning: "promise / appointment" },
          { word: "混む", reading: "こむ", meaning: "to be crowded" },
        ],
      },
      {
        heading: "At the West Exit",
        sentences: [
          {
            jp: "赤[あか]い傘[かさ]をさして、駅[えき]の西口[にしぐち]で十分[じゅっぷん]ぐらい待[ま]ちました。",
            romaji: "Akai kasa wo sashite, eki no nishiguchi de juppun gurai machimashita.",
            en: "Holding a red umbrella, I waited about ten minutes at the west exit.",
            ur: "لال چھتری لیے میں نے اسٹیشن کے مغربی دروازے پر دس منٹ انتظار کیا۔",
            sd: "ڳاڙهي ڇتري کڻي اسٽيشن جي اولھ دروازي وٽ ڏھ منٽ انتظار ڪيم.",
          },
          {
            jp: "「ごめん、バスが遅[おく]れちゃった」と言[い]いながら、美咲[みさき]さんが走[はし]ってきました。",
            romaji: '"Gomen, basu ga okurechatta" to iinagara, Misaki-san ga hashitte kimashita.',
            en: '"Sorry, the bus got delayed," Misaki said as she ran up.',
            ur: "'معاف کرنا، بس دیر سے آئی،' کہتے ہوئے میساکی دوڑتی ہوئی آئی۔",
            sd: "'معاف ڪجان، بس دير سان آئي،' چوندي ميساڪي ڊوڙندي آئي.",
          },
        ],
        vocabNotes: [
          { word: "西口", reading: "にしぐち", meaning: "west exit" },
          { word: "遅れる", reading: "おくれる", meaning: "to be delayed" },
        ],
      },
      {
        heading: "Inside the Museum",
        sentences: [
          {
            jp: "二人[ふたり]で美術館[びじゅつかん]へ行[い]ったおかげで、雨[あめ]の日[ひ]も楽[たの]しくなりました。",
            romaji: "Futari de bijutsukan e itta okage de, ame no hi mo tanoshiku narimashita.",
            en: "Thanks to visiting the art museum together, even the rainy day became joyful.",
            ur: "اکٹھے آرٹ میوزیم جانے کی بدولت بارش کا دن بھی خوشگوار ہو گیا۔",
            sd: "گڏجي آرٽ ميوزيم وڃڻ جي ڪري مينهن وارو ڏينهن به خوشگوار ٿي ويو.",
          },
          {
            jp: "日本画[にほんが]の部屋[へや]では、桜[さくら]や五重塔[ごじゅうのとう]の絵[え]を見[み]ました。",
            romaji: "Nihonga no heya de wa, sakura ya gojuunotou no e wo mimashita.",
            en: "In the Japanese painting room, we saw paintings of cherry blossoms and a pagoda.",
            ur: "جاپانی مصوری کے کمرے میں ہم نے چیری بلاسم اور پگوڈا کی تصویریں دیکھیں۔",
            sd: "جاپاني مصوريءَ جي ڪمري ۾ اسان چيري جي گلن ۽ پگوڊا جون تصويرون ڏٺيون.",
          },
        ],
        vocabNotes: [
          { word: "〜おかげで", reading: "おかげで", meaning: "thanks to" },
          { word: "美術館", reading: "びじゅつかん", meaning: "art museum" },
        ],
      },
      {
        heading: "Tea with Sweets",
        sentences: [
          {
            jp: "帰り道[かえりみち]に、和菓子[わがし]の店[みせ]に寄[よ]ることにしました。",
            romaji: "Kaerimichi ni, wagashi no mise ni yoru koto ni shimashita.",
            en: "On the way home, we decided to stop by a Japanese sweets shop.",
            ur: "واپسی کے راستے میں ہم نے جاپانی مٹھائی کی دکان پر رکنے کا فیصلہ کیا۔",
            sd: "واپسيءَ جي رستي تي اسان جاپاني مٺائيءَ جي دڪان تي بيهڻ جو فيصلو ڪيو.",
          },
          {
            jp: "雨[あめ]の音[おと]を聞[き]きながら飲[の]む抹茶[まっちゃ]は格別[かくべつ]でした。",
            romaji: "Ame no oto wo kikinagara nomu maccha wa kakubetsu deshita.",
            en: "The matcha we drank while listening to the rain was extraordinary.",
            ur: "بارش کی آواز سنتے ہوئے ماچا چائے پینا لاجواب تھا۔",
            sd: "مينهن جو آواز ٻڌندي ماچا چانهه پيئڻ لاجواب هو.",
          },
        ],
        vocabNotes: [
          { word: "寄る", reading: "よる", meaning: "to drop by" },
          { word: "格別", reading: "かくべつ", meaning: "special / extraordinary" },
        ],
      },
      {
        heading: "Next Sunny Weekend",
        sentences: [
          {
            jp: "店[みせ]を出[で]ると、西[にし]の空[そら]にきれいないろの虹[にじ]が出ていました。",
            romaji: "Mise wo deru to, nishi no sora ni kirei na iro no niji ga dete imashita.",
            en: "When we left the shop, a colorful rainbow appeared in the western sky.",
            ur: "دکان سے نکلتے ہی مغربی آسمان پر خوبصورت قوسِ قزح نظر آئی۔",
            sd: "دڪان کان نڪرندي ئي اولھ آسمان تي سهڻي انڊلٺ نظر آئي.",
          },
          {
            jp: "「次[つぎ]は晴[は]れた日[ひ]にピクニックをしよう」と約束[やくそく]しました。",
            romaji: '"Tsugi wa hareta hi ni pikunikku wo shiyou" to yakusoku shimashita.',
            en: '"Next time, let\'s have a picnic on a sunny day," we promised.',
            ur: "ہم نے وعدہ کیا کہ اگلی بار دھوپ والے دن پکنک منائیں گے۔",
            sd: "اسان واعدو ڪيو تہ ايندڙ ڀيري اس واري ڏينهن پڪنڪ ڪنداسين.",
          },
        ],
        vocabNotes: [
          { word: "虹", reading: "にじ", meaning: "rainbow" },
          { word: "晴れた日", reading: "はれたひ", meaning: "sunny day" },
        ],
      },
    ],
    question: "Where did the narrator wait for Misaki?",
    options: [
      "At the station's west exit",
      "Inside the art museum",
      "At a library entrance",
    ],
    answerIndex: 0,
  }),

  createStory({
    id: "n4-midnight-vending",
    level: "N4",
    titleJp: "真夜中の自販機",
    titleEn: "Midnight Vending Machine",
    description:
      "After missing the last bus in Gion, Ren discovers a glowing lantern-lit vending machine offering unusual warm drinks.",
    genres: ["Fantasy", "Daily Life", "Food"],
    animeTheme: "konbiniNight",
    image: ANIME_SCENES.konbiniNight,
    pages: [
      {
        heading: "Missing the Last Bus",
        sentences: [
          {
            jp: "アルバイトが終[お]わったとき、時計[とけい]はもう夜[よる]の十一時[じゅういちじ]を過[す]ぎていました。",
            romaji: "Arubaito ga owatta toki, tokei wa mou yoru no juuichi-ji wo sugite imashita.",
            en: "When my part-time shift ended, it was already past eleven at night.",
            ur: "جب میری پارٹ ٹائم شفٹ ختم ہوئی تو رات کے گیارہ بج چکے تھے۔",
            sd: "جڏهن منهنجي پارٽ ٽائيم ڊيوٽي ختم ٿي تہ رات جا يارهن وڄي چڪا هئا.",
          },
          {
            jp: "最終[さいしゅう]バスに乗[の]り遅[おく]れてしまったので、歩[ある]いて帰[かえ]ることにしました。",
            romaji: "Saishuu basu ni noriokurete shimatta node, aruite kaeru koto ni shimashita.",
            en: "Because I missed the last bus, I decided to walk home.",
            ur: "آخری بس چھوٹ جانے کی وجہ سے میں نے پیدل گھر جانے کا فیصلہ کیا۔",
            sd: "آخري بس ڇٽي وڃڻ سبب مون پيادل گهر وڃڻ جو فيصلو ڪيو.",
          },
        ],
        vocabNotes: [
          { word: "乗り遅れる", reading: "のりおくれる", meaning: "to miss (a bus/train)" },
          { word: "最終", reading: "さいしゅう", meaning: "last / final" },
        ],
      },
      {
        heading: "The Narrow Alley",
        sentences: [
          {
            jp: "近道[ちかみち]をしようと思[おも]って、灯[とう]籠[ろう]の並ぶ細[ほそ]い道[みち]に入[はい]りました。",
            romaji: "Chikamichi wo shiyou to omotte, tourou no narabu hosoi michi ni hairimashita.",
            en: "Thinking to take a shortcut, I entered a narrow lane lined with lanterns.",
            ur: "مختصر راستے کے خیال سے میں لالٹینوں والی تنگ گلی میں داخل ہوا۔",
            sd: "مختصر رستو وٺڻ لاءِ مان فانوسن واري سوڙهي گهٽيءَ ۾ داخل ٿيس.",
          },
          {
            jp: "いつも通[とお]る道[みち]なのに、今夜[こんや]は少[すこ]し様子[ようす]が違[ちが]いました。",
            romaji: "Itsumo tooru michi na noni, konya wa sukoshi yousu ga chigaimashita.",
            en: "Although I walk this street often, tonight its atmosphere felt slightly different.",
            ur: "حالانکہ میں ہمیشہ یہاں سے گزرتا ہوں، مگر آج رات ماحول کچھ الگ تھا۔",
            sd: "جيتوڻيڪ مان هميشه هتان گذرندو آهيان، پر اڄ رات ماحول ڪجهه الڳ لڳو.",
          },
        ],
        vocabNotes: [
          { word: "近道", reading: "ちかみち", meaning: "shortcut" },
          { word: "様子", reading: "ようす", meaning: "atmosphere / appearance" },
        ],
      },
      {
        heading: "A Strange Glow",
        sentences: [
          {
            jp: "角[かど]を曲[ま]がると、古[ふる]い木造[もくぞう]の壁[かべ]の横[よこ]に自販機[じはんき]が光[ひか]っていました。",
            romaji: "Kado wo magaru to, furui mokuzou no kabe no yoko ni jihanki ga hikatte imashita.",
            en: "Turning the corner, a vending machine glowed beside an old wooden wall.",
            ur: "موڑ مڑتے ہی پرانی لکڑی کی دیوار کے پاس ایک وینڈنگ مشین چمک رہی تھی۔",
            sd: "موڙ مڙندي ئي پراڻي ڪاٺ جي ديوار وٽ هڪ وينڊنگ مشين چمڪي رهي هئي.",
          },
          {
            jp: "ボタンを見[み]ると、「月[つき]のゆず茶[ちゃ]」という不思議[ふしぎ]な飲[の]み物[もの]がありました。",
            romaji: 'Botan wo miru to, "Tsuki no yuzu-cha" to iu fushigi na nomimono ga arimashita.',
            en: 'Looking at the buttons, there was a mysterious drink called "Moon Yuzu Tea."',
            ur: "بٹنوں پر دیکھا تو 'چاند کی یوزو چائے' نام کا ایک عجیب مشروب تھا۔",
            sd: "بٽڻن تي ڏٺم تہ 'چنڊ جي يوزو چانهه' نالي هڪ عجيب مشروب موجود هو.",
          },
        ],
        vocabNotes: [
          { word: "自販機", reading: "じはんき", meaning: "vending machine" },
          { word: "不思議", reading: "ふしぎ", meaning: "mysterious / wonderful" },
        ],
      },
      {
        heading: "Warmth in Hand",
        sentences: [
          {
            jp: "百五十円[ひゃくごじゅうえん]を入[い]れると、金[きん]いろの缶[かん]がコトンと落[お]ちてきました。",
            romaji: "Hyakugojuu-en wo ireru to, kin-iro no kan ga koton to ochite kimashita.",
            en: "When I inserted 150 yen, a golden can dropped down with a clunk.",
            ur: "جب میں نے ۱۵۰ ین ڈالے تو سنہری رنگ کا کین کھٹ سے نیچے گرا۔",
            sd: "جڏهن مون ۱۵۰ ين وڌا تہ سونهري رنگ جو ڪين هيٺ ڪريو.",
          },
          {
            jp: "ひと口[くち]飲[の]むと、甘[あま]くてさわやかな香り[かおり]がして、疲[つか]れが消[き]えました。",
            romaji: "Hitokuchi nomu to, amakute sawayaka na kaori ga shite, tsukare ga kiemashita.",
            en: "Taking one sip, its sweet, refreshing aroma made my tiredness vanish.",
            ur: "ایک گھونٹ پیتے ہی میٹھی اور تازہ خوشبو سے میری ساری تھکان غائب ہو گئی۔",
            sd: "هڪ ڍڪ پيئڻ سان ئي مٺي ۽ تازي خوشبو سان منهنجو سڄو ٿڪ لهي ويو.",
          },
        ],
        vocabNotes: [
          { word: "ひと口", reading: "ひとくち", meaning: "one sip / one bite" },
          { word: "疲れ", reading: "つかれ", meaning: "fatigue / tiredness" },
        ],
      },
      {
        heading: "Disappeared by Dawn",
        sentences: [
          {
            jp: "次[つぎ]の日[ひ]の昼[ひる]、もう一[いち]度[ど]その角[かど]へ行[い]ってみました。",
            romaji: "Tsugi no hi no hiru, mou ichido sono kado e itte mimashita.",
            en: "At noon the next day, I went to that corner once more.",
            ur: "اگلے دن دوپہر کو میں دوبارہ اس موڑ پر گیا۔",
            sd: "ٻئي ڏينهن منجهند جو مان ٻيهر انهيءَ موڙ تي ويس.",
          },
          {
            jp: "けれども、そこにはただ静[しず]かな石[いし]の壁[かべ]しかありませんでした。",
            romaji: "Keredomo, soko ni wa tada shizuka na ishi no kabe shika arimasen deshita.",
            en: "However, nothing was there except a quiet stone wall.",
            ur: "مگر وہاں صرف ایک خاموش پتھر کی دیوار کے سوا کچھ نہ تھا۔",
            sd: "پر اتي رڳو هڪ خاموش پٿر جي ديوار کان سواءِ ڪجهه به نه هو.",
          },
        ],
        vocabNotes: [
          { word: "〜しか〜ない", reading: "しか〜ない", meaning: "nothing but / only" },
          { word: "石", reading: "いし", meaning: "stone" },
        ],
      },
    ],
    question: "What happened when Ren visited the same alley the next afternoon?",
    options: [
      "He bought ten more golden cans",
      "The vending machine was gone, leaving only a stone wall",
      "The last bus was parked in the alley",
    ],
    answerIndex: 1,
  }),

  createStory({
    id: "n4-autumn-sketch",
    level: "N4",
    titleJp: "秋の橋とスケッチ",
    titleEn: "Autumn Bridge Sketch",
    description:
      "Two art club friends race to finish painting red maple leaves before sunset over Kyoto's wooden temple bridge.",
    genres: ["Hobbies", "School", "Travel"],
    animeTheme: "schoolCourtyard",
    image: ANIME_SCENES.schoolCourtyard,
    pages: [
      {
        heading: "Art Club Field Trip",
        sentences: [
          {
            jp: "十一月[じゅういちがつ]の土曜日[どようび]、美術部[びじゅつぶ]のみんなでお寺[てら]の橋[はし]へ行[い]きました。",
            romaji: "Juuichigatsu no doyoubi, bijutsubu no minna de otera no hashi e ikimashita.",
            en: "On a Saturday in November, everyone in the art club went to a temple bridge.",
            ur: "نومبر کے ہفتے کو آرٹ کلب کے تمام دوست مندر کے پل پر گئے۔",
            sd: "نومبر جي ڇنڇر تي آرٽ ڪلب جا سڀ شاگرد مندر جي پل تي ويا.",
          },
          {
            jp: "橋[はし]のまわりには赤[あか]やオレンジの紅葉[もみじ]が咲[さ]きほこっていました。",
            romaji: "Hashi no mawari ni wa aka ya orenji no momiji ga sakihokotte imashita.",
            en: "Around the bridge, red and orange autumn maple leaves were in full glory.",
            ur: "پل کے اردگرد سرخ اور نارنجی رنگ کے خزاں کے پتے چمک رہے تھے۔",
            sd: "پل جي چوڌاري ڳاڙها ۽ نارنگي خزان جا پن پنهنجي پوري جوڀن تي هئا.",
          },
        ],
        vocabNotes: [
          { word: "美術部", reading: "びじゅつぶ", meaning: "art club" },
          { word: "紅葉", reading: "もみじ", meaning: "autumn leaves" },
        ],
      },
      {
        heading: "Choosing the Colors",
        sentences: [
          {
            jp: "健太[けんた]くんは水彩[すいさい]えのぐを開[あ]けて、色[いろ]を混[ま]ぜ始[はじ]めました。",
            romaji: "Kenta-kun wa suisai enogu wo akete, iro wo maze hajimemashita.",
            en: "Kenta opened his watercolors and began mixing colors.",
            ur: "کینتا نے واٹر کلرز کھولے اور رنگ ملانا شروع کیے۔",
            sd: "ڪينتا واٽر ڪلر کوليا ۽ رنگ ملائڻ شروع ڪيا.",
          },
          {
            jp: "しかし、本当[ほんとう]の紅葉[もみじ]のような深[ふか]い赤[あか]がなかなか出[で]ませんでした。",
            romaji: "Shikashi, hontou no momiji no you na fukai aka ga nakanaka demasen deshita.",
            en: "However, he couldn't easily get a deep red like the real maple leaves.",
            ur: "تاہم، اصلی پتوں جیسا گہرا سرخ رنگ آسانی سے نہیں بن رہا تھا۔",
            sd: "پر اصل پنن جهڙو گهرو ڳاڙهو رنگ آسانيءَ سان نہ پئي ٺهيو.",
          },
        ],
        vocabNotes: [
          { word: "混ぜる", reading: "まぜる", meaning: "to mix" },
          { word: "なかなか〜ない", reading: "なかなか〜ない", meaning: "not easily" },
        ],
      },
      {
        heading: "Advice from a Friend",
        sentences: [
          {
            jp: "となりにいた咲[さ]良[ら]さんが、「少し茶色[ちゃいろ]を足[た]してみて」と教[おし]えてくれました。",
            romaji: 'Tonari ni ita Sara-san ga, "Sukoshi chairo wo tashite mite" to oshiete kuremashita.',
            en: 'Sara beside him suggested, "Try adding a little brown."',
            ur: "پاس بیٹھی سارا نے مشورہ دیا، 'تھوڑا سا بھورا رنگ ملا کر دیکھو۔'",
            sd: "ڀرسان ويٺل سارا صلاح ڏني، 'ٿورو ناسي رنگ ملائي ڏس.'",
          },
          {
            jp: "言[い]われた通[とお]りにすると、葉[は]の暖[あたた]かい色[いろ]が紙[かみ]に浮[う]かびました。",
            romaji: "Iwareta toori ni suru to, ha no atatakai iro ga kami ni ukabimashita.",
            en: "When he did as suggested, the warm color of the leaves came alive on paper.",
            ur: "کہنے کے مطابق کرنے پر پتوں کا گرم رنگ کاغذ پر ابھر آیا۔",
            sd: "چوڻ موجب ڪرڻ تي پنن جو گرم رنگ ڪاغذ تي نروار ٿي پيو.",
          },
        ],
        vocabNotes: [
          { word: "足す", reading: "たす", meaning: "to add" },
          { word: "〜通りに", reading: "とおりに", meaning: "just as / according to" },
        ],
      },
      {
        heading: "Racing the Sunset",
        sentences: [
          {
            jp: "午後[ごご]四時[よじ]ごろになると、谷[たに]に夕日[ゆうひ]が差[さ]し込[こ]みました。",
            romaji: "Gogo yo-ji goro ni naru to, tani ni yuuhi ga sashikomimashita.",
            en: "Around four in the afternoon, the evening sun shone into the valley.",
            ur: "شام چار بجے کے قریب وادی میں ڈوبتے سورج کی روشنی پھیل گئی۔",
            sd: "منجهند جو چار وڳي ڌاري واديءَ ۾ لهندڙ سج جي روشني پکڙجي وئي.",
          },
          {
            jp: "橋[はし]の影[かげ]が長[なが]くなる前[まえ]に、最後[さいご]の線[せん]を描[か]き終[お]えました。",
            romaji: "Hashi no kage ga nagaku naru mae ni, saigo no sen wo kaki oemashita.",
            en: "Before the bridge's shadow grew long, they finished drawing the final lines.",
            ur: "پل کا سایہ لمبا ہونے سے پہلے انہوں نے آخری لکیریں مکمل کر لیں۔",
            sd: "پل جو پاڇو ڊگهو ٿيڻ کان اڳ هنن آخري ليڪون مڪمل ڪري ورتيون.",
          },
        ],
        vocabNotes: [
          { word: "夕日", reading: "ゆうひ", meaning: "evening sun" },
          { word: "影", reading: "かげ", meaning: "shadow" },
        ],
      },
      {
        heading: "School Exhibition",
        sentences: [
          {
            jp: "来月[らいげつ]の文化祭[ぶんかさい]で、その絵[え]を廊下[ろうか]に飾[かざ]る予定[よてい]です。",
            romaji: "Raigetsu no bunkasai de, sono e wo rouka ni kazaru yotei desu.",
            en: "At next month's cultural festival, they plan to display the painting in the hallway.",
            ur: "اگلے مہینے کے ثقافتی میلے میں یہ تصویر راہداری میں سجانے کا منصوبہ ہے۔",
            sd: "ايندڙ مهيني جي ثقافتي ميلي ۾ اها تصوير راهداريءَ ۾ سجائڻ جو پروگرام آهي.",
          },
          {
            jp: "秋[あき]の風[かぜ]を感[かん]じながら、二人[ふたり]は満足[まんぞく]して駅[えき]へ向[む]かいました。",
            romaji: "Aki no kaze wo kanjinagara, futari wa manzoku shite eki e mukaimashita.",
            en: "Feeling the autumn breeze, the two headed toward the station satisfied.",
            ur: "خزاں کی ہوا محسوس کرتے ہوئے دونوں مطمئن ہو کر اسٹیشن کی طرف چل پڑے۔",
            sd: "خزان جي هوا محسوس ڪندي ٻئي مطمئن ٿي اسٽيشن ڏانهن روانا ٿيا.",
          },
        ],
        vocabNotes: [
          { word: "文化祭", reading: "ぶんかさい", meaning: "school cultural festival" },
          { word: "飾る", reading: "かざる", meaning: "to decorate / display" },
        ],
      },
    ],
    question: "What color did Sara suggest adding to create the deep red maple shade?",
    options: ["A little blue", "A little brown", "Bright yellow"],
    answerIndex: 1,
  }),

  // ===================== JLPT N3 STORIES =====================
  createStory({
    id: "n3-haruka-osaka",
    level: "N3",
    titleJp: "ハルカの大阪旅行",
    titleEn: "Haruka's Trip to Osaka",
    description:
      "Haruka takes an express train from Kyoto to explore Osaka Castle, bustling shopping arcades, and local street food.",
    genres: ["Travel", "Transport", "Food"],
    animeTheme: "trainCommute",
    image: ANIME_SCENES.trainCommute,
    pages: [
      {
        heading: "Morning Departure from Kyoto",
        sentences: [
          {
            jp: "土曜日の朝[あさ]、ハルカは京都駅[きょうとえき]の新快速[しんかいそく]に乗って大阪[おおさか]へ向[む]かった。",
            romaji: "Doyoubi no asa, Haruka wa Kyouto-eki no shinkaisoku ni notte Oosaka e mukatta.",
            en: "On Saturday morning, Haruka boarded the Special Rapid train at Kyoto Station heading for Osaka.",
            ur: "ہفتے کی صبح ہاروکا کیوٹو اسٹیشن سے تیز رفتار ٹرین میں سوار ہو کر اوساکا روانہ ہوئی۔",
            sd: "ڇنڇر جي صبح جو هاروڪا ڪيوٽو اسٽيشن تان تيز رفتار ٽرين ۾ چڙهي اوساڪا رواني ٿي.",
          },
          {
            jp: "大阪[おおさか]までは電車[でんしゃ]でわずか三十分[さんじゅっぷん]ほどだが、彼女[かのじょ]にとっては初[はじ]めての一人旅[ひとりたび]だった。",
            romaji: "Oosaka made wa densha de wazuka sanjuppun hodo da ga, kanojo ni totte wa hajimete no hitoritabi datta.",
            en: "Even though Osaka is only thirty minutes by train, for her it was her very first solo trip.",
            ur: "اگرچہ اوساکا ٹرین سے محض تیس منٹ کی دوری پر تھا، لیکن اس کے لیے یہ پہلا تنہا سفر تھا۔",
            sd: "جيتوڻيڪ اوساڪا ٽرين ذريعي رڳو ٽيهه منٽن جي پنڌ تي هو، پر هن لاءِ اهو پهريون اڪيلو سفر هو.",
          },
        ],
        vocabNotes: [
          { word: "新快速", reading: "しんかいそく", meaning: "Special Rapid train" },
          { word: "〜にとって", reading: "にとって", meaning: "for / to (someone)" },
        ],
      },
      {
        heading: "The Mist Around Osaka Castle",
        sentences: [
          {
            jp: "最初[さいしょ]に訪[おとず]れた大阪城[おおさかじょう]では、朝[あさ]の霧[きり]がお堀[ほり]の水面[すいめん]をやさしく包[つつ]んでいた。",
            romaji: "Saisho ni otozureta Oosaka-jou de wa, asa no kiri ga ohori no suimen wo yasashiku tsutsunde ita.",
            en: "At Osaka Castle, her first stop, morning mist gently wrapped the surface of the moat.",
            ur: "پہلی منزل اوساکا قلعے پر صبح کی دھند خندق کے پانی کو نرمی سے ڈھانپے ہوئے تھی۔",
            sd: "پهرين منزل اوساڪا قلعي تي صبح جي ڌنڌ کاهيءَ جي پاڻيءَ کي نرميءَ سان ڍڪي رهي هئي.",
          },
          {
            jp: "天守閣[てんしゅかく]の最上階[さいじょうかい]に上[あ]がると、都会[とかい]のビル群[ぐん]と広[ひろ]い公園[こうえん]が一望[いちぼう]できた。",
            romaji: "Tenshukaku no saijoukai ni agaru to, tokai no birugun to hiroi kouen ga ichibou dekita.",
            en: "Climbing to the top floor of the keep, she could take in the city skyline and vast park in one view.",
            ur: "قلعے کی سب سے اوپری منزل پر پہنچ کر پورا شہر اور وسیع پارک ایک نظر میں دکھائی دیا۔",
            sd: "قلعي جي مٿئين ماڙ تي چڙهي شهر جون عمارتون ۽ وسيع پارڪ هڪ نظر ۾ ڏسي سگهيا.",
          },
        ],
        vocabNotes: [
          { word: "お堀", reading: "おほり", meaning: "castle moat" },
          { word: "一望できる", reading: "いちぼうできる", meaning: "to command a panoramic view" },
        ],
      },
      {
        heading: "Lively Dotonbori",
        sentences: [
          {
            jp: "昼[ひる]すぎに難波[なんば]へ移動[いどう]すると、通[とお]りは観光客[かんこうきゃく]と地元[じもと]の人[ひと]でにぎわっていた。",
            romaji: "Hirusugi ni Nanba e idou suru to, toori wa kankoukyaku to jimoto no hito de nigiwatte ita.",
            en: "Moving to Namba after noon, the streets were bustling with tourists and locals alike.",
            ur: "دوپہر کے بعد نامبا پہنچنے پر گلیاں سیاحوں اور مقامی لوگوں سے بھری ہوئی تھیں۔",
            sd: "منجهند کان پوءِ نامبا پهچڻ تي گهٽيون سياحن ۽ مقامي ماڻهن سان ڀريل هيون.",
          },
          {
            jp: "関西弁[かんさいべん]の明[あか]るい会話[かいわ]がいたるところから聞[き]こえ、京都[きょうと]とは別[べつ]のエネルギーを感[かん]じた。",
            romaji: "Kansaiben no akarui kaiwa ga itaru tokoro kara kikoe, Kyouto to wa betsu no enerugii wo kanjita.",
            en: "Cheerful Kansai-dialect conversations echoed everywhere, giving off a different energy from Kyoto.",
            ur: "ہر طرف سے کانسائی لہجے کی زندہ دل گفتگو سنائی دے رہی تھی جو کیوٹو سے بالکل مختلف تھی۔",
            sd: "هر طرف کان ڪانسائي لهجي جون زنده دل ڳالهيون ٻڌڻ ۾ آيون، جيڪي ڪيوٽو کان الگ توانائي ڏئي رهيون هيون.",
          },
        ],
        vocabNotes: [
          { word: "にぎわう", reading: "にぎわう", meaning: "to bustle with people" },
          { word: "いたるところ", reading: "いたるところ", meaning: "everywhere" },
        ],
      },
      {
        heading: "Tasting Takoyaki",
        sentences: [
          {
            jp: "行列[ぎょうれつ]ができている屋台[やたい]で、焼[や]きたてのたこ焼[や]きを一皿[ひとさら]買[か]ってみた。",
            romaji: "Gyouretsu ga dekite iru yatai de, yakitate no takoyaki wo hitosara katte mita.",
            en: "At a food stall with a waiting line, she bought a plate of freshly grilled takoyaki.",
            ur: "ایک قطار والے اسٹال سے اس نے تازہ پکی ہوئی تاکویاکی کی ایک پلیٹ خریدی۔",
            sd: "هڪ قطار واري اسٽال تان هن تازي پڪل تاڪوياڪيءَ جي هڪ پليٽ خريد ڪئي.",
          },
          {
            jp: "外[そと]はカリッとしていて中[なか]はとろりとしており、思[おも]わず「おいしい」と声[こえ]が出[で]た。",
            romaji: 'Soto wa karitto shite ite naka wa torori to shite ori, omowazu "oishii" to koe ga deta.',
            en: 'Crispy outside and creamy inside, she involuntarily exclaimed "Delicious!"',
            ur: "باہر سے خستہ اور اندر سے نرم ذائقے پر بے ساختہ اس کے منہ سے 'واہ!' نکل گیا۔",
            sd: "ٻاهر کان خستا ۽ اندر کان نرم ذائقي تي بي اختيار سندس واتان 'مزیدار!' نڪري ويو.",
          },
        ],
        vocabNotes: [
          { word: "行列", reading: "ぎょうれつ", meaning: "queue / line" },
          { word: "思わず", reading: "おもわず", meaning: "unintentionally / spontaneously" },
        ],
      },
      {
        heading: "Chatting with a Shopkeeper",
        sentences: [
          {
            jp: "商店街[しょうてんがい]の喫茶店[きっさてん]で休[やす]んでいると、隣[となり]の席[せき]のおばあさんが話[はな]しかけてくれた。",
            romaji: "Shoutengai no kissaten de yasunde iru to, tonari no seki no obaasan ga hanashikakete kureta.",
            en: "While resting at a retro café in the shopping arcade, an elderly woman beside her struck up a conversation.",
            ur: "شاپنگ آرکیڈ کے ایک کیفے میں آرام کرتے ہوئے برابر والی بزرگ خاتون نے بات شروع کی۔",
            sd: "شاپنگ آرڪيڊ جي هڪ ڪيفي ۾ آرام ڪندي ڀرسان ويٺل بزرگ عورت ڳالهائڻ شروع ڪيو.",
          },
          {
            jp: "おすすめのお土産[みやげ]まで教[おし]えてもらい、旅[たび]の楽しさが増[ま]した。",
            romaji: "Osusume no omiyage made oshiete morai, tabi no tanoshisa ga mashita.",
            en: "She even got recommendations for local souvenirs, adding to the joy of the trip.",
            ur: "انہوں نے تحائف کے لیے بہترین چیزیں بھی بتائیں جس سے سفر کا لطف دوگنا ہو گیا۔",
            sd: "هنن تحفن لاءِ به بهترين شيون ٻڌايون جنهن سان سفر جو مزو ٻيڻو ٿي ويو.",
          },
        ],
        vocabNotes: [
          { word: "商店街", reading: "しょうてんがい", meaning: "shopping street" },
          { word: "増す", reading: "ます", meaning: "to increase" },
        ],
      },
      {
        heading: "Evening Train Home",
        sentences: [
          {
            jp: "夕方[ゆうがた]、お土産の箱[はこ]を大切[たいせつ]に抱[かか]えて帰[かえ]りの電車[でんしゃ]に乗[の]り込[こ]んだ。",
            romaji: "Yuugata, omiyage no hako wo taisetsu ni kakaete kaeri no densha ni norikonda.",
            en: "In the evening, cradling her box of souvenirs carefully, she boarded the return train.",
            ur: "شام کو تحائف کا ڈبہ احتیاط سے سنبھالے وہ واپسی کی ٹرین میں سوار ہوئی۔",
            sd: "شام جو تحفن جو دٻو احتياط سان جهلي هوءَ واپسيءَ جي ٽرين ۾ چڙهي.",
          },
          {
            jp: "窓[まど]に映[うつ]る自分[じぶん]の顔[かお]は、朝[あさ]より少[すこ]しだけ自信[じしん]に満[み]ちて見[み]えた。",
            romaji: "Mado ni utsuru jibun no kao wa, asa yori sukoshi dake jishin ni michite mieta.",
            en: "Her reflection in the train window looked just a bit more confident than that morning.",
            ur: "کھڑکی میں نظر آنے والا اس کا چہرہ صبح کے مقابلے میں زیادہ پراعتماد لگ رہا تھا۔",
            sd: "دريءَ ۾ نظر ايندڙ سندس چهرو صبح کان وڌيڪ پراعتماد لڳي رهيو هو.",
          },
        ],
        vocabNotes: [
          { word: "抱える", reading: "かかえる", meaning: "to hold in one's arms" },
          { word: "自信", reading: "じしん", meaning: "self-confidence" },
        ],
      },
    ],
    question: "How did Haruka feel as she rode the evening train back to Kyoto?",
    options: [
      "Disappointed that Osaka Castle was closed",
      "More confident after her first solo trip",
      "Regretful for eating takoyaki",
    ],
    answerIndex: 1,
  }),

  createStory({
    id: "n3-correct-folding",
    level: "N3",
    titleJp: "正しいたたみ方",
    titleEn: "The Correct Way to Fold",
    description:
      "Aoi begins a part-time job at a traditional Kyoto inn and learns why patience matters in folding every kimono.",
    genres: ["Work", "Traditional", "Daily Life"],
    animeTheme: "shrineFestival",
    image: ANIME_SCENES.shrineFestival,
    pages: [
      {
        heading: "First Week at the Ryokan",
        sentences: [
          {
            jp: "アオイは京都[きょうと]の老舗[しにせ]旅館[りょかん]でアルバイトを始[はじ]めたばかりだった。",
            romaji: "Aoi wa Kyouto no shinise ryokan de arubaito wo hajimeta bakari datta.",
            en: "Aoi had just started a part-time job at a long-established inn in Kyoto.",
            ur: "آوئی نے ابھی ابھی کیوٹو کے ایک قدیم روایتی مسافر خانے میں پارٹ ٹائم کام شروع کیا تھا۔",
            sd: "آوئيءَ اڃا تازو ڪيوٽو جي هڪ قديم روايتي مسافرخاني ۾ پارٽ ٽائيم ڪم شروع ڪيو هو.",
          },
          {
            jp: "お客様[きゃくさま]を迎[むか]える準備[じゅんび]の中で、彼女[かのじょ]が最[もっと]も苦手[にがて]だったのは浴衣[ゆかた]のたたみ方[かた]だ。",
            romaji: "Okyakusama wo mukaeru junbi no naka de, kanojo ga mottomo nigate datta no wa yukata no tatamikata da.",
            en: "Among the preparations to welcome guests, what she struggled with most was folding yukata properly.",
            ur: "مہمانوں کے استقبال کی تیاریوں میں اسے سب سے زیادہ مشکل یوکاتا تہہ کرنے میں آتی تھی۔",
            sd: "مهمانن جي آجيان جي تيارين ۾ کيس سڀ کان وڌيڪ ڏکيائي يوڪاتا تهه ڪرڻ ۾ ايندي هئي.",
          },
        ],
        vocabNotes: [
          { word: "老舗", reading: "しにせ", meaning: "long-established shop/inn" },
          { word: "苦手", reading: "にがて", meaning: "weak at / difficult" },
        ],
      },
      {
        heading: "Wrinkled Sleeves",
        sentences: [
          {
            jp: "急[いそ]いでたたむと、どうしても襟[えり]の部分[ぶぶん]に細[こま]かいしわが寄[よ]ってしまう。",
            romaji: "Isoide tatamu to, doushitemo eri no bubun ni komakai shiwa ga yotte shimau.",
            en: "Whenever she folded in a hurry, tiny wrinkles inevitably formed along the collar.",
            ur: "جلدی میں تہہ کرنے پر کالر کے حصے پر باریک شکنیں پڑ ہی جاتی تھیں۔",
            sd: "تڪڙ ۾ تهه ڪرڻ تي ڪالر واري حصي تي ننڍا گهنج پئجي ويندا هئا.",
          },
          {
            jp: "先輩[せんぱい]の佐藤[さとう]さんは、アオイの手元[てもと]をじっと見[み]て「力[ちから]が入[はい]りすぎだよ」と微笑[ほほえ]んだ。",
            romaji: 'Senpai no Satou-san wa, Aoi no temoto wo jitto mite "Chikara ga hairisugi da yo" to hohoenda.',
            en: 'Her senior colleague Sato watched her hands closely and smiled, "You are using too much force."',
            ur: "سینئر ساتو نے اس کے ہاتھ دیکھ کر مسکراتے ہوئے کہا، 'تم زیادہ زور لگا رہی ہو۔'",
            sd: "سينيئر ساتو سندس هٿن ڏانهن ڏسي مسڪرائيندي چيو، 'تون گهڻو زور لڳائي رهي آهين.'",
          },
        ],
        vocabNotes: [
          { word: "襟", reading: "えり", meaning: "collar" },
          { word: "手元", reading: "てもと", meaning: "one's hands / close at hand" },
        ],
      },
      {
        heading: "Following the Seams",
        sentences: [
          {
            jp: "「布[ぬの]の縫[ぬ]い目[め]に沿[そ]って指先[ゆびさき]をすべらせれば、自然[しぜん]に形[かたち]が整[ととの]うのよ」と佐藤[さとう]さんは示[しめ]した。",
            romaji: '"Nuno no nuime ni sotte yubisaki wo suberasereba, shizen ni katachi ga totonou no yo" to Satou-san wa shimeshita.',
            en: '"If you glide your fingertips along the fabric seams, the shape aligns naturally," Sato demonstrated.',
            ur: "'کپڑے کی سلائی کے ساتھ انگلیاں پھیرو تو شکل خودبخود درست ہو جاتی ہے،' ساتو نے کر کے دکھایا۔",
            sd: "'ڪپڙي جي سلائيءَ سان گڏ آڱريون هلائيندينءَ تہ شڪل پاڻمرادو سڌي ٿي ويندي،' ساتو عملي طور ڏيکاريو.",
          },
          {
            jp: "その動[うご]きはまるでお茶[ちゃ]や生[い]け花[ばな]の作法[さほう]のように滑[なめ]らかだった。",
            romaji: "Sono ugoki wa marude ocha ya ikebana no sahou no you ni nameraka datta.",
            en: "Her movements were as smooth as tea ceremony or flower arrangement etiquette.",
            ur: "اس کا انداز بالکل چائے کی رسم یا پھول سجانے کے آداب جیسا رواں تھا۔",
            sd: "سندس انداز بلڪل چانهه جي رسم يا گل سجائڻ جي آداب وانگر نرم ۽ روانيءَ وارو هو.",
          },
        ],
        vocabNotes: [
          { word: "縫い目", reading: "ぬいいめ", meaning: "seam" },
          { word: "作法", reading: "さほう", meaning: "etiquette / proper manners" },
        ],
      },
      {
        heading: "Practice After Shift",
        sentences: [
          {
            jp: "仕事[しごと]の後[あと]、アオイは十分[じゅっぷん]だけ残[のこ]って何度[なんど]も練習[れんしゅう]を続[つづ]けた。",
            romaji: "Shigoto no ato, Aoi wa juppun dake nokotte nando mo renshuu wo tsuzuketa.",
            en: "After her shift, Aoi stayed back just ten minutes and kept practicing over and over.",
            ur: "کام کے بعد آوئی صرف دس منٹ رک کر بار بار مشق کرتی رہی۔",
            sd: "ڊيوٽي کان پوءِ آوئي رڳو ڏھ منٽ رکي بار بار مشق ڪندي رهي.",
          },
          {
            jp: "呼吸[こきゅう]を整[ととの]えながら折[お]ると、不思議[ふしぎ]と気持ち[きもち]まで落[お]ち着[つ]いてきた。",
            romaji: "Kokyuu wo totonoena gara oru to, fushigi to kimochi made ochitsuite kita.",
            en: "Folding while steadying her breathing, even her own mind curiously grew calm.",
            ur: "سانس کو متوازن رکھ کر تہہ کرنے سے حیرت انگیز طور پر اس کا ذہن بھی پرسکون ہو گیا۔",
            sd: "ساھ کي متوازن رکي تهه ڪرڻ سان حيرت جوڳي نموني سندس ذهن به پرسڪون ٿي ويو.",
          },
        ],
        vocabNotes: [
          { word: "呼吸", reading: "こきゅう", meaning: "breathing" },
          { word: "落ち着く", reading: "おちつく", meaning: "to calm down" },
        ],
      },
      {
        heading: "A Guest's Compliment",
        sentences: [
          {
            jp: "一週間[いっしゅうかん]後[ご]、海外[かいがい]からの宿泊客[しゅくはくきゃく]が部屋[へや]の浴衣[ゆかた]を見[み]て「芸術[げいじゅつ]みたい」と感心[かんしん]してくれた。",
            romaji: 'Isshuukan go, kaigai kara no shukuhakukyaku ga heya no yukata wo mite "Geijutsu mitai" to kanshin shite kureta.',
            en: 'A week later, an overseas guest saw the folded yukata in their room and admired it, saying "It looks like art."',
            ur: "ایک ہفتے بعد بیرونِ ملک سے آئے ایک مہمان نے تہہ شدہ یوکاتا دیکھ کر کہا، 'یہ تو فن پارہ لگتا ہے۔'",
            sd: "هڪ هفتي کان پوءِ پرڏيھ کان آيل هڪ مهمان تهه ٿيل يوڪاتا ڏسي ساراهيو، 'هي تہ فن پارو لڳي ٿو.'",
          },
          {
            jp: "丁寧[ていねい]な仕事[しごと]は必[かなら]ず誰[だれ]かの心[こころ]に届[とど]くのだと、アオイは実感[じっかん]した。",
            romaji: "Teinei na shigoto wa kanarazu dareka no kokoro ni todoku no da to, Aoi wa jikkan shita.",
            en: "Careful work always reaches someone's heart, Aoi realized deeply.",
            ur: "آوئی نے دل سے محسوس کیا کہ توجہ اور محبت سے کیا گیا کام ضرور دوسروں کے دل تک پہنچتا ہے۔",
            sd: "آوئيءَ دل سان محسوس ڪيو تہ محنت ۽ سچائيءَ سان ڪيل ڪم ضرور ٻين جي دل تائين پهچي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "感心する", reading: "かんしんする", meaning: "to be impressed" },
          { word: "実感する", reading: "じっかんする", meaning: "to truly realize" },
        ],
      },
    ],
    question: "What advice did senior colleague Sato give Aoi about folding yukata?",
    options: [
      "Use less force and follow the seams gently",
      "Fold as quickly as possible before guests arrive",
      "Iron every sleeve twice first",
    ],
    answerIndex: 0,
  }),

  createStory({
    id: "n3-mist-signals",
    level: "N3",
    titleJp: "霧の向こうの信号",
    titleEn: "Signals from the Mist",
    description:
      "A young railway engineer tracks an unexplained radio echo across misty Lake Ashi that preserves voices from 1964.",
    genres: ["Sci-Fi", "Transport", "Travel"],
    animeTheme: "trainCommute",
    image: ANIME_SCENES.trainCommute,
    pages: [
      {
        heading: "Testing Lake Receivers",
        sentences: [
          {
            jp: "無線[むせん]技士[ぎし]の蓮[れん]は、山間[さんかん]の鉄道[てつどう]トンネル付近[ふきん]で電波[でんぱ]の強[つよ]さを調[しら]べていた。",
            romaji: "Musen gishi no Ren wa, sankan no tetsudou tonneru fukin de denpa no tsuyosa wo shirabete ita.",
            en: "Radio engineer Ren was measuring signal strength near a mountain railway tunnel.",
            ur: "ریڈیو انجینئر رین پہاڑی ریلوے سرنگ کے قریب سگنل کی طاقت ناپ رہا تھا۔",
            sd: "ريڊيو انجنيئر رين جابلو ريلوي سرنگهه وٽ سگنل جي طاقت چيڪ ڪري رهيو هو.",
          },
          {
            jp: "濃[こ]い霧[きり]が湖[みずうみ]を覆[おお]う朝[あさ]だけ、計器[けいき]に奇妙[きみょう]な波形[はけい]が現[あらわ]れるという報告[ほうこく]があったからだ。",
            romaji: "Koi kiri ga mizuumi wo oou asa dake, keiki ni kimyou na hakei ga arawareru to iu houkoku ga atta kara da.",
            en: "There had been reports that strange waveforms appeared on meters only on mornings when thick fog covered the lake.",
            ur: "کیونکہ اطلاع تھی کہ صرف گہری دھند والی صبحوں میں آلات پر عجیب لہریں ظاہر ہوتی ہیں۔",
            sd: "ڇو تہ رپورٽ هئي تہ رڳو گهاٽي ڌنڌ واري صبح جو اوزارن تي عجيب لهرون ظاهر ٿين ٿيون.",
          },
        ],
        vocabNotes: [
          { word: "電波", reading: "でんぱ", meaning: "radio wave" },
          { word: "奇妙", reading: "きみょう", meaning: "strange / curious" },
        ],
      },
      {
        heading: "Echoes in the Headphones",
        sentences: [
          {
            jp: "午前[ごぜん]五時半[ごじはん]、ヘッドホンから古[ふる]い新幹線[しんかんせん]の駅[えき]のアナウンスが微[かす]かに流[なが]れてきた。",
            romaji: "Gozen gojihan, heddohon kara furui shinkansen no eki no anaunsu ga kasuka ni nagarete kita.",
            en: "At 5:30 a.m., an announcement from an old Shinkansen station drifted faintly through his headphones.",
            ur: "صبح ساڑھے پانچ بجے ہیڈفون میں پرانی شنکانسن ٹرین کے اسٹیشن کا اعلان مدھم آواز میں سنائی دیا۔",
            sd: "صبح جو ساڍي پنجين وڳي هيڊفون ۾ پراڻي شنڪانسن اسٽيشن جو اعلان مدهم آواز ۾ ٻڌڻ آيو.",
          },
          {
            jp: "「千九百六十四年[せんきゅうひゃくろくじゅうよねん]、東京行[とうきょうゆ]きまもなく発車[はっしゃ]します」という声[こえ]だった。",
            romaji: '"Senkyuuhyakurokujuuyo-nen, Toukyou-yuki mamonaku hassha shimasu" to iu koe datta.',
            en: 'It was a voice saying, "1964, train bound for Tokyo departing shortly."',
            ur: "آواز کہہ رہی تھی، '۱۹۶۴، ٹوکیو جانے والی ٹرین جلد روانہ ہونے والی ہے۔'",
            sd: "آواز چئي رهيو هو، '۱۹۶۴، ٽوڪيو ويندڙ ٽرين جلد رواني ٿيندي.'",
          },
        ],
        vocabNotes: [
          { word: "微か", reading: "かすか", meaning: "faint / dim" },
          { word: "発車", reading: "はっしゃ", meaning: "departure (of a train)" },
        ],
      },
      {
        heading: "Acoustic Layering",
        sentences: [
          {
            jp: "最初[さいしょ]はイタズラかと思[おも]ったが、記録[きろく]データを解析[かいせき]すると現実[げんじつ]の反射[はんしゃ]現象[げんしょう]だとわかった。",
            romaji: "Saisho wa itazura ka to omotta ga, kiroku deeta wo kaiseki suru to genjitsu no hansha genshou da to wakatta.",
            en: "At first he thought it was a prank, but analyzing the logs revealed it was a real reflection phenomenon.",
            ur: "پہلے اس نے اسے مذاق سمجھا، مگر ڈیٹا کے تجزیے سے پتا چلا کہ یہ حقیقت میں لہروں کا انعکاس تھا۔",
            sd: "پهرين هن ان کي مذاق سمجهيو، پر ڊيٽا جي تجزيي مان پتو پيو تہ اهو حقيقي عڪاسي عمل هو.",
          },
          {
            jp: "湿[しめ]った霧[きり]の層[そう]と湖[みずうみ]の地形[ちけい]が重[かさ]なり、古[ふる]いラジオ放送[ほうそう]を閉[と]じ込[こ]めていたのだ。",
            romaji: "Shimetta kiri no sou to mizuumi no chikei ga kasanari, furui rajio housou wo tojikomete ita no da.",
            en: "Layers of humid fog and the lake's terrain overlapped, trapping echoes of an old radio broadcast.",
            ur: "نم دھند کی تہوں اور جھیل کی بناوٹ نے پرانی ریڈیو نشریات کی گونج کو محفوظ رکھا ہوا تھا۔",
            sd: "آلي ڌنڌ جي تهن ۽ ڍنڍ جي بناوٽ پراڻي ريڊيو نشريات جي گونج کي پاڻ ۾ قيد ڪري رکيو هو.",
          },
        ],
        vocabNotes: [
          { word: "解析", reading: "かいせき", meaning: "analysis" },
          { word: "閉じ込める", reading: "とじこめる", meaning: "to lock inside / trap" },
        ],
      },
      {
        heading: "Sharing the Discovery",
        sentences: [
          {
            jp: "蓮[れん]は録音[ろくおん]した音声[おんせい]を、当時[とうじ]の駅員[えきいん]だった祖父[そふ]に聞[き]かせてみた。",
            romaji: "Ren wa rokuon shita onsei wo, touji no ekiin datta sofu ni kikasete mita.",
            en: "Ren played the recorded audio for his grandfather, who had been a station attendant back then.",
            ur: "رین نے ریکارڈ کی گئی آواز اپنے دادا کو سنائی جو اس زمانے میں اسٹیشن ملازم تھے۔",
            sd: "رين رڪارڊ ڪيل آواز پنهنجي ڏاڏي کي ٻڌايو جيڪو ان وقت اسٽيشن ملازم هو.",
          },
          {
            jp: "祖父[そふ]は目[め]を丸[まる]くして、「これは若[わか]いころの私[わたし]の声[こえ]だよ」と笑[わら]った。",
            romaji: 'Sofu wa me wo maruku shite, "Kore wa wakai koro no watashi no koe da yo" to waratta.',
            en: 'His grandfather opened his eyes wide and laughed, "Why, that is my voice from my younger days!"',
            ur: "دادا نے حیرانی سے آنکھیں پھیلائیں اور ہنس کر بولے، 'ارے، یہ تو میری جوانی کی آواز ہے!'",
            sd: "ڏاڏي حيرت سان اکيون ڦاڙيون ۽ کلي چيو، 'اري، هي تہ منهنجي جوانيءَ جو آواز آهي!'",
          },
        ],
        vocabNotes: [
          { word: "録音", reading: "ろくおん", meaning: "audio recording" },
          { word: "目を丸くする", reading: "めをまるくする", meaning: "to be astonished" },
        ],
      },
      {
        heading: "Bridging Eras",
        sentences: [
          {
            jp: "最新[さいしん]の機械[きかい]を使[つか]っても、自然[しぜん]が偶然[ぐうぜん]作[つく]り出[だ]す奇跡[きせき]にはかなわないと蓮[れん]は思[おも]った。",
            romaji: "Saishin no kikai wo tsukatte mo, shizen ga guuzen tsukuridasu kiseki ni wa kanawanai to Ren wa omotta.",
            en: "Even with the latest machines, nothing matches the miracles nature creates by chance, Ren thought.",
            ur: "رین نے سوچا کہ جدید ترین مشینیں بھی قدرت کے اتفاقی معجزوں کا مقابلہ نہیں کر سکتیں۔",
            sd: "رين سوچيو تہ جديد ترين مشينون به فطرت جي اتفاقي معجزن جو مقابلو نٿيون ڪري سگهن.",
          },
          {
            jp: "霧[きり]の向[む]こうの鳥居[とりい]は、過去[かこ]と未来[みらい]をつなぐ門[もん]のように静[しず]かに立[た]っていた。",
            romaji: "Kiri no mukou no torii wa, kako to mirai wo tsunagu mon no you ni shizuka ni tatte ita.",
            en: "Beyond the mist, the torii gate stood quietly like a portal linking past and future.",
            ur: "دھند کے پار توری گیٹ ماضی اور مستقبل کو جوڑنے والے دروازے کی طرح خاموشی سے کھڑا تھا۔",
            sd: "ڌنڌ جي پار توري گيٽ ماضي ۽ مستقبل کي ملائيندڙ دروازي وانگر خاموشيءَ سان بيٺو هو.",
          },
        ],
        vocabNotes: [
          { word: "偶然", reading: "ぐうぜん", meaning: "by chance" },
          { word: "つなぐ", reading: "つなぐ", meaning: "to connect" },
        ],
      },
    ],
    question: "Whose voice was preserved inside the misty radio echo?",
    options: [
      "A radio DJ from Osaka",
      "Ren's grandfather from 1964 when he worked at the station",
      "A weather forecaster from Kyoto",
    ],
    answerIndex: 1,
  }),

  createStory({
    id: "n3-waterfall-keeper",
    level: "N3",
    titleJp: "滝を守る約束",
    titleEn: "Keeper of the Waterfall",
    description:
      "Every autumn, villagers gather at a secluded mountain waterfall to restore its ancient wooden bridge and protect the forest spring.",
    genres: ["Traditional", "Fantasy", "True Stories"],
    animeTheme: "shrineFestival",
    image: ANIME_SCENES.shrineFestival,
    pages: [
      {
        heading: "The Sound of Falling Water",
        sentences: [
          {
            jp: "京都[きょうと]の北[きた]にある小[ちい]さな村[むら]には、何百年[なんびゃくねん]も枯[か]れたことがない清[きよ]らかな滝[たき]がある。",
            romaji: "Kyouto no kita ni aru chiisana mura ni wa, nanbyakunen mo kareta koto ga nai kiyoraka na taki ga aru.",
            en: "In a small village north of Kyoto, there is a pure waterfall that has not dried up for hundreds of years.",
            ur: "کیوٹو کے شمال میں ایک چھوٹے گاؤں میں ایک شفاف آبشار ہے جو صدیوں سے کبھی خشک نہیں ہوئی۔",
            sd: "ڪيوٽو جي اتر ۾ هڪ ننڍڙي ڳوٺ ۾ هڪ صاف آبشار آهي جيڪو صدين کان ڪڏهن به سڪو ناهي.",
          },
          {
            jp: "村人[むらびと]たちは毎年[まいとし]十月[じゅうがつ]になると、滝[たき]へ続[つづ]く赤[あか]い橋[はし]を点検[てんけん]する習慣[しゅうかん]を守[まも]ってきた。",
            romaji: "Murabitotachi wa maitoshi juugatsu ni naru to, taki e tsuzuku akai hashi wo tenken suru shuukan wo mamotte kita.",
            en: "Every October, the villagers have upheld the custom of inspecting the red bridge leading to the falls.",
            ur: "گاؤں والے ہر اکتوبر میں آبشار کی طرف جانے والے سرخ پل کا معائنہ کرنے کی روایت نبھاتے آئے ہیں۔",
            sd: "ڳوٺاڻا هر آڪٽوبر ۾ آبشار ڏانهن ويندڙ ڳاڙهي پل جو معائنو ڪرڻ جي روايت نڀائيندا آيا آهن.",
          },
        ],
        vocabNotes: [
          { word: "枯れる", reading: "かれる", meaning: "to dry up" },
          { word: "点検", reading: "てんけん", meaning: "inspection" },
        ],
      },
      {
        heading: "Returning Home",
        sentences: [
          {
            jp: "東京[とうきょう]の大学[だいがく]へ進[すす]んだ慎也[しんや]も、今年[ことし]は三年[さんねん]ぶりに手伝[てつだ]いに戻[もど]ってきた。",
            romaji: "Toukyou no daigaku e susunda Shinya mo, kotoshi wa sannen-buri ni tetsudai ni modotte kita.",
            en: "Shinya, who had gone to university in Tokyo, returned to help for the first time in three years.",
            ur: "ٹوکیو کی یونیورسٹی جانے والا شنیا بھی تین سال بعد مدد کے لیے گاؤں واپس آیا تھا۔",
            sd: "ٽوڪيو جي يونيورسٽيءَ ۾ پڙهندڙ شنيا به ٽن سالن کان پوءِ مدد لاءِ ڳوٺ موٽي آيو هو.",
          },
          {
            jp: "水[みず]しぶきを浴[あ]びながら丸太[まるた]を運[はこ]ぶ作業[さぎょう]は、想像[そうぞう]以上[いじょう]に体力[たいりょく]が必要[ひつよう]だった。",
            romaji: "Mizushibuki wo abinagara maruta wo hakobu sagyou wa, souzou ijou ni tairyoku ga hitsuyou datta.",
            en: "Carrying cedar logs while soaked in mist spray required far more stamina than he imagined.",
            ur: "پانی کی پھوار میں لکڑی کے لٹھے اٹھانے کے کام میں توقع سے زیادہ جسمانی طاقت درکار تھی۔",
            sd: "پاڻيءَ جي ڦوهاري ۾ ڪاٺ جا ٿڙ کڻڻ واري ڪم ۾ سوچ کان وڌيڪ جسماني طاقت جي ضرورت هئي.",
          },
        ],
        vocabNotes: [
          { word: "〜ぶりに", reading: "ぶりに", meaning: "for the first time in..." },
          { word: "体力", reading: "たいりょく", meaning: "physical strength / stamina" },
        ],
      },
      {
        heading: "Elder's Story",
        sentences: [
          {
            jp: "休憩[きゅうけい]の時間[じかん]、長老[ちょうろう]が「森[もり]の木[き]を守[まも]らなければ、水[みず]も消[き]えてしまう」と語[かた]った。",
            romaji: 'Kyuukei no jikan, chourou ga "Mori no ki wo mamoranakereba, mizu mo kiete shimau" to katatta.',
            en: 'During the break, the village elder said, "If we fail to protect the forest trees, the water too will disappear."',
            ur: "وقفے کے دوران بزرگ نے بتایا، 'اگر ہم جنگل کے درختوں کی حفاظت نہ کریں تو پانی بھی ختم ہو جائے گا۔'",
            sd: "وقفي دوران بزرگ ٻڌايو، 'جيڪڏهن اسان جهنگ جي وڻن جي حفاظت نه ڪنداسين ته پاڻي به ختم ٿي ويندو.'",
          },
          {
            jp: "一本[いっぽん]の苗木[なえぎ]を植[う]えることが、百年後[ひゃくねんご]の命[いのち]を支[ささ]えているのだ。",
            romaji: "Ippon no naegi wo ueru koto ga, hyakunen-go no inochi wo sasaete iru no da.",
            en: "Planting a single sapling sustains life a hundred years from now.",
            ur: "آج ایک پودا لگانا سو سال بعد کی زندگی کو سہارا دیتا ہے۔",
            sd: "اڄ هڪ ننڍو ٻوٽو لڳائڻ سئو سالن کان پوءِ جي زندگيءَ کي سهارو ڏئي ٿو.",
          },
        ],
        vocabNotes: [
          { word: "苗木", reading: "なえぎ", meaning: "sapling / young tree" },
          { word: "支える", reading: "ささえる", meaning: "to support / sustain" },
        ],
      },
      {
        heading: "Legend of the Spirit",
        sentences: [
          {
            jp: "夕暮[ゆうぐ]れ時[どき]、滝[たき]つぼの霧[きり]の中[なか]に白[しろ]い鹿[しか]のような影[かげ]が一瞬[いっしゅん]見[み]えた気[き]がした。",
            romaji: "Yuuguredoki, takitsubo no kiri no naka ni shiroi shika no you na kage ga isshun mieta ki ga shita.",
            en: "At dusk, he felt he glimpsed a silhouette like a white deer inside the waterfall mist for a split second.",
            ur: "شام ڈھلے آبشار کی دھند میں ایک لمحے کے لیے سفید ہرن جیسا سایہ دکھائی دیا۔",
            sd: "سج لٿي مهل آبشار جي ڌنڌ ۾ هڪ پل لاءِ اڇي هرڻ جهڙو پاڇو نظر آيو.",
          },
          {
            jp: "見[み]間違[まちが]いかもしれないが、森[もり]が自分[じぶん]たちの行動[こうどう]を見守[みまも]っているように思[おも]えた。",
            romaji: "Mimachigai kamoshirenai ga, mori ga jibuntachi no koudou wo mimamotte iru you ni omoeta.",
            en: "It may have been an illusion, yet it felt as though the forest itself was watching over their work.",
            ur: "ہو سکتا ہے یہ نظر کا دھوکا ہو، مگر یوں لگا جیسے جنگل خود ان کے کام کی نگرانی کر رہا ہو۔",
            sd: "ٿي سگهي ٿو اهو نظر جو دوکو هجي، پر ائين لڳو ڄڻ جهنگ پاڻ سندن ڪم جي نگهباني ڪري رهيو هجي.",
          },
        ],
        vocabNotes: [
          { word: "見間違い", reading: "みまちがい", meaning: "mistaking what one saw" },
          { word: "見守る", reading: "みまもる", meaning: "to watch over" },
        ],
      },
      {
        heading: "A Promise Kept",
        sentences: [
          {
            jp: "作業[さぎょう]を終[お]えて見上[みあ]げると、橋[はし]の塗[ぬ]り直[なお]された赤[あか]が紅葉[もみじ]に映[は]えて美[うつく]しかった。",
            romaji: "Sagyou wo oete miageru to, hashi no nurinaosareta aka ga momiji ni haete utsukushikatta.",
            en: "Looking up after finishing, the freshly painted red of the bridge shone brilliantly against the maple leaves.",
            ur: "کام ختم کر کے اوپر دیکھا تو پل کا نیا سرخ رنگ خزاں کے پتوں کے ساتھ بے حد خوبصورت لگ رہا تھا۔",
            sd: "ڪم پورو ڪري مٿي ڏٺو ته پل جو نئون ڳاڙهو رنگ خزان جي پنن سان گڏ نهايت سهڻو لڳي رهيو هو.",
          },
          {
            jp: "慎也[しんや]は心[こころ]の中[なか]で、「来年[らいねん]も必[かなら]ず帰[かえ]ってくる」と静[しず]かに誓[ちか]った。",
            romaji: 'Shinya wa kokoro no naka de, "Rainen mo kanarazu kaette kuru" to shizuka ni chikatta.',
            en: 'Inside his heart, Shinya quietly vowed, "Next year too, I will surely come back."',
            ur: "شنیا نے دل ہی دل میں خاموشی سے عہد کیا کہ 'اگلے سال بھی ضرور واپس آؤں گا۔'",
            sd: "شنيا دل ئي دل ۾ خاموشيءَ سان واعدو ڪيو، 'ايندڙ سال به ضرور واپس ايندس.'",
          },
        ],
        vocabNotes: [
          { word: "映える", reading: "はえる", meaning: "to shine / look attractive against" },
          { word: "誓う", reading: "ちかう", meaning: "to vow / pledge" },
        ],
      },
    ],
    question: "Why does the village inspect the bridge and protect the forest every October?",
    options: [
      "To build a large shopping center",
      "Because protecting the trees sustains the waterfall for future generations",
      "To sell timber to Tokyo",
    ],
    answerIndex: 1,
  }),

  // ===================== ADDITIONAL N5 STORIES =====================
  createStory({
    id: "n5-bento-lunch",
    level: "N5",
    titleJp: "学校のお弁当",
    titleEn: "School Bento Box",
    description:
      "Yuki wakes up early to make her very first homemade tamagoyaki lunchbox for her best friend at school.",
    genres: ["School", "Food", "Daily Life"],
    animeTheme: "ramenShop",
    image: ANIME_SCENES.ramenShop,
    pages: [
      {
        heading: "Waking Up Early",
        sentences: [
          {
            jp: "今日[きょう]は金曜日[きんようび]です。ユキさんは六時半[ろくじはん]に起[お]きました。",
            romaji: "Kyou wa kinyoubi desu. Yuki-san wa rokujihan ni okimashita.",
            en: "Today is Friday. Yuki woke up at 6:30.",
            ur: "آج جمعہ ہے۔ یوکی ساڑھے چھ بجے جاگی۔",
            sd: "اڄ جمعو آهي. يوڪي ساڍي ڇهين وڳي اٿي.",
          },
          {
            jp: "台所[だいどころ]へ行[い]って、はじめて自分[じぶん]でお弁当[べんとう]を作[つく]ります。",
            romaji: "Daidokoro e itte, hajimete jibun de obentou wo tsukurimasu.",
            en: "She goes to the kitchen to make a bento lunchbox by herself for the first time.",
            ur: "وہ باورچی خانے میں جا کر پہلی بار خود لنچ باکس بناتی ہے۔",
            sd: "هوءَ بورچيخاني ۾ وڃي پهرين ڀيري پاڻ لنچ باڪس ٺاهي ٿي.",
          },
        ],
        vocabNotes: [
          { word: "台所", reading: "だいどころ", meaning: "kitchen" },
          { word: "お弁当", reading: "おべんとう", meaning: "boxed lunch" },
        ],
      },
      {
        heading: "Cooking Eggs",
        sentences: [
          {
            jp: "最初[さいしょ]に、白[しろ]いごはんを箱[はこ]に入[い]れます。",
            romaji: "Saisho ni, shiroi gohan wo hako ni iremasu.",
            en: "First, she puts white rice into the box.",
            ur: "سب سے پہلے وہ ڈبے میں سفید چاول ڈالتی ہے۔",
            sd: "سڀ کان پهرين هوءَ دٻي ۾ اڇا چانور وجهي ٿي.",
          },
          {
            jp: "つぎに、甘[あま]い卵焼[たまごや]きと赤[あか]いトマトをならべます。",
            romaji: "Tsugi ni, amai tamagoyaki to akai tomato wo narabemasu.",
            en: "Next, she arranges sweet rolled egg and red tomatoes.",
            ur: "اس کے بعد وہ میٹھا آملیٹ اور سرخ ٹماٹر سجاتی ہے۔",
            sd: "ان کان پوءِ هوءَ مٺو آمليٽ ۽ ڳاڙها ٽماٽا سجايو رکي ٿي.",
          },
        ],
        vocabNotes: [
          { word: "卵焼き", reading: "たまごやき", meaning: "Japanese rolled omelette" },
          { word: "甘い", reading: "あまい", meaning: "sweet" },
        ],
      },
      {
        heading: "Lunchtime Under the Trees",
        sentences: [
          {
            jp: "昼休[ひるやす]みに、友[とも]だちのミナさんと庭[にわ]のベンチに座[すわ]りました。",
            romaji: "Hiruyasumi ni, tomodachi no Mina-san to niwa no benchi ni suwarimashita.",
            en: "At lunch break, she sat on a garden bench with her friend Mina.",
            ur: "دوپہر کے وقفے میں وہ اپنی دوست مینا کے ساتھ باغ کے بینچ پر بیٹھ گئی۔",
            sd: "منجهند جي وقفي ۾ هوءَ پنهنجي دوست مينا سان گڏ باغ جي بينچ تي ويٺي.",
          },
          {
            jp: "「わあ、色[いろ]がとてもきれいですね」とミナさんはうれしそうに言[い]いました。",
            romaji: '"Waa, iro ga totemo kirei desu ne" to Mina-san wa ureshisou ni iimashita.',
            en: '"Wow, the colors are so pretty!" Mina said happily.',
            ur: "'واہ، رنگ کتنے خوبصورت ہیں!' مینا نے خوشی سے کہا۔",
            sd: "'واھ، رنگ ڪيڏا نه سهڻا آهن!' مينا خوشيءَ سان چيو.",
          },
        ],
        vocabNotes: [
          { word: "昼休み", reading: "ひるやすみ", meaning: "lunch break" },
          { word: "色", reading: "いろ", meaning: "color" },
        ],
      },
      {
        heading: "Sharing Together",
        sentences: [
          {
            jp: "二人[ふたり]で「いただきます」と言[い]って、ゆっくり食[た]べました。",
            romaji: 'Futari de "Itadakimasu" to itte, yukkuri tabemashita.',
            en: 'Together they said "Itadakimasu" and ate slowly.',
            ur: "دونوں نے 'اتاداکیمسو' کہہ کر آرام سے کھانا کھایا۔",
            sd: "ٻنهي 'اتاداڪيمسو' چئي آرام سان کاڌو کاڌو.",
          },
          {
            jp: "少[すこ]し塩[しお]が強[つよ]かったですが、とてもおいしかったです。",
            romaji: "Sukoshi shio ga tsuyokatta desu ga, totemo oishikatta desu.",
            en: "It was a little salty, yet it tasted delicious.",
            ur: "نمک تھوڑا تیز تھا لیکن ذائقہ بہت مزیدار تھا۔",
            sd: "لوڻ ٿورو تيز هو پر ذائقو تمام لذيذ هو.",
          },
        ],
        vocabNotes: [
          { word: "塩", reading: "しお", meaning: "salt" },
          { word: "おいしい", reading: "おいしい", meaning: "delicious" },
        ],
      },
    ],
    question: "Who did Yuki eat her homemade bento with?",
    options: ["Her teacher", "Her friend Mina", "Her younger brother"],
    answerIndex: 1,
  }),

  createStory({
    id: "n5-sunday-cycling",
    level: "N5",
    titleJp: "鴨川のサイクリング",
    titleEn: "Cycling by the Kamo River",
    description:
      "Daiki rides his bicycle along Kyoto's sunny riverside path, waving to families and ducks along the water.",
    genres: ["Sport", "Hobbies", "Daily Life"],
    animeTheme: "trainCommute",
    image: ANIME_SCENES.trainCommute,
    pages: [
      {
        heading: "Clear Blue Sky",
        sentences: [
          {
            jp: "日曜日[にちようび]の午後[ごご]、天気[てんき]がとてもよかったので、自転車[じてんしゃ]に乗[の]りました。",
            romaji: "Nichiyoubi no gogo, tenki ga totemo yokatta node, jitensha ni norimashita.",
            en: "On Sunday afternoon, because the weather was great, I rode my bicycle.",
            ur: "اتوار کی دوپہر موسم بہت اچھا تھا اس لیے میں نے سائیکل چلائی۔",
            sd: "آچر جي منجهند موسم تمام سٺي هئي تنهنڪري مون سائيڪل هلائي.",
          },
          {
            jp: "鴨川[かもがわ]の横[よこ]には広[ひろ]くて安全な道[みち]があります。",
            romaji: "Kamogawa no yoko ni wa hirokute anzen na michi ga arimasu.",
            en: "Beside the Kamo River, there is a wide and safe path.",
            ur: "کامو دریا کے ساتھ ایک کشادہ اور محفوظ راستہ ہے۔",
            sd: "ڪامو درياھ جي پاسي هڪ ويڪرو ۽ محفوظ رستو آهي.",
          },
        ],
        vocabNotes: [
          { word: "自転車", reading: "じてんしゃ", meaning: "bicycle" },
          { word: "安全", reading: "あんぜん", meaning: "safe" },
        ],
      },
      {
        heading: "People by the Water",
        sentences: [
          {
            jp: "川[かわ]の近[ちか]くで、犬[いぬ]と散歩[さんぽ]する人[ひと]や走[はし]る人[ひと]がたくさんいました。",
            romaji: "Kawa no chikaku de, inu to sanpo suru hito ya hashiru hito ga takusan imashita.",
            en: "Near the river, there were many people walking dogs and jogging.",
            ur: "دریا کے پاس بہت سے لوگ کتوں کو ٹہلا رہے تھے اور دوڑ رہے تھے۔",
            sd: "درياھ وٽ گهڻا ماڻهو ڪتن کي گهمائي رهيا هئا ۽ ڊوڙي رهيا هئا.",
          },
          {
            jp: "水[みず]の上[うえ]で白[しろ]い鳥[とり]も休[やす]んでいました。",
            romaji: "Mizu no ue de shiroi tori mo yasunde imashita.",
            en: "White birds were resting on the water as well.",
            ur: "پانی پر سفید پرندے بھی آرام کر رہے تھے۔",
            sd: "پاڻيءَ مٿان اڇا پکي به آرام ڪري رهيا هئا.",
          },
        ],
        vocabNotes: [
          { word: "散歩", reading: "さんぽ", meaning: "stroll / walk" },
          { word: "鳥", reading: "とり", meaning: "bird" },
        ],
      },
      {
        heading: "A Cold Drink Break",
        sentences: [
          {
            jp: "三十分[さんじゅっぷん]走[はし]ってから、橋[はし]の下[した]で止[と]まりました。",
            romaji: "Sanjuppun hashitte kara, hashi no shita de tomarimashita.",
            en: "After riding for thirty minutes, I stopped under a bridge.",
            ur: "تیس منٹ سائیکل چلانے کے بعد میں ایک پل کے نیچے رک گیا۔",
            sd: "ٽيهه منٽ سائيڪل هلائڻ کان پوءِ مان هڪ پل هيٺان بيهي رهيس.",
          },
          {
            jp: "バッグから冷[つめ]たい麦茶[むぎちゃ]を出[だ]して飲[の]みました。",
            romaji: "Baggu kara tsumetai mugicha wo dashite nomimashita.",
            en: "I took cold barley tea out of my bag and drank it.",
            ur: "بیگ سے ٹھنڈی جو کی چائے نکال کر پی۔",
            sd: "بيگ مان ٿڌي جَوَ جي چانهه ڪڍي پيتم.",
          },
        ],
        vocabNotes: [
          { word: "橋", reading: "はし", meaning: "bridge" },
          { word: "麦茶", reading: "むぎちゃ", meaning: "barley tea" },
        ],
      },
      {
        heading: "Home Before Sunset",
        sentences: [
          {
            jp: "夕方[ゆうがた]五時[ごじ]に空[そら]がきれいなオレンジ色[いろ]になりました。",
            romaji: "Yuugata go-ji ni sora ga kirei na orenji-iro ni narimashita.",
            en: "At five in the evening, the sky turned a lovely orange color.",
            ur: "شام پانچ بجے آسمان خوبصورت نارنجی رنگ کا ہو گیا۔",
            sd: "شام جو پنجين وڳي آسمان سهڻي نارنگي رنگ جو ٿي ويو.",
          },
          {
            jp: "とてもいい運動[うんどう]になって、夜[よる]よく眠[ねむ]れました。",
            romaji: "Totemo ii undou ni natte, yoru yoku nemuremashita.",
            en: "It was great exercise, and I slept well at night.",
            ur: "بہت اچھی ورزش ہوئی اور رات کو اچھی نیند آئی۔",
            sd: "تمام سٺي ورزش ٿي ۽ رات جو سٺي ننڊ آئي.",
          },
        ],
        vocabNotes: [
          { word: "運動", reading: "うんどう", meaning: "exercise" },
          { word: "眠る", reading: "ねむる", meaning: "to sleep" },
        ],
      },
    ],
    question: "What did the narrator drink under the bridge?",
    options: ["Hot coffee", "Cold barley tea", "Orange juice"],
    answerIndex: 1,
  }),

  // ===================== ADDITIONAL N4 STORIES =====================
  createStory({
    id: "n4-shinkansen-window",
    level: "N4",
    titleJp: "新幹線の窓から",
    titleEn: "View from the Shinkansen",
    description:
      "Riding the bullet train toward Tokyo for the first time, Sora watches rice fields turn into gleaming skyscrapers.",
    genres: ["Transport", "Travel", "Social"],
    animeTheme: "trainCommute",
    image: ANIME_SCENES.trainCommute,
    pages: [
      {
        heading: "Boarding Platform 12",
        sentences: [
          {
            jp: "朝[あさ]九時[くじ]、ソラさんは東京行[とうきょうゆ]きの新幹線[しんかんせん]に乗[の]り込[こ]みました。",
            romaji: "Asa ku-ji, Sora-san wa Toukyou-yuki no shinkansen ni norikomimashita.",
            en: "At nine in the morning, Sora boarded the Shinkansen bound for Tokyo.",
            ur: "صبح نو بجے سورا ٹوکیو جانے والی شنکانسن ٹرین میں سوار ہوئی۔",
            sd: "صبح جو نائين وڳي سورا ٽوڪيو ويندڙ شنڪانسن ٽرين ۾ چڙهي.",
          },
          {
            jp: "一番[いちばん]見晴[みは]らしのいいE席[せき]を予約[よやく]しておいたのです。",
            romaji: "Ichiban miharashi no ii E-seki wo yoyaku shite oita no desu.",
            en: "She had reserved Seat E, which has the best view.",
            ur: "اس نے بہترین نظارے والی ای سیٹ پہلے ہی بک کرا رکھی تھی۔",
            sd: "هن بهترين نظاري واري اي سيٽ اڳواٽ بڪ ڪرائي رکي هئي.",
          },
        ],
        vocabNotes: [
          { word: "予約する", reading: "よやくする", meaning: "to reserve" },
          { word: "見晴らし", reading: "みはらし", meaning: "scenic view" },
        ],
      },
      {
        heading: "Speeding Past Towns",
        sentences: [
          {
            jp: "静[しず]かに出発[しゅっぱつ]した電車[でんしゃ]は、あっという間[ま]にスピードを上[あ]げました。",
            romaji: "Shizuka ni shuppatsu shita densha wa, atto iu ma ni supiido wo agemashita.",
            en: "Departing quietly, the train picked up speed in the blink of an eye.",
            ur: "خاموشی سے روانہ ہونے والی ٹرین پلک جھپکتے ہی تیز ہو گئی۔",
            sd: "خاموشيءَ سان رواني ٿيل ٽرين اک ڇنڀ ۾ تيز ٿي وئي.",
          },
          {
            jp: "青[あお]い空[そら]の下[した]で、緑[みどり]の田[た]んぼが後ろへ流[なが]れていきます。",
            romaji: "Aoi sora no shita de, midori no tanbo ga ushiro e nagarete ikimasu.",
            en: "Under the blue sky, green rice paddies streamed past behind.",
            ur: "نیلے آسمان تلے سرسبز چاول کے کھیت تیزی سے پیچھے گزرتے گئے۔",
            sd: "نيري آسمان هيٺ ساوڪ وارا چانورن جا ٻنيون تيزيءَ سان پوئتي وهنديون ويون.",
          },
        ],
        vocabNotes: [
          { word: "あっという間に", reading: "あっというまに", meaning: "in the blink of an eye" },
          { word: "田んぼ", reading: "たんぼ", meaning: "rice field" },
        ],
      },
      {
        heading: "Station Bento Box",
        sentences: [
          {
            jp: "名古屋[なごや]を過[す]ぎたころ、買[か]っておいた駅弁[えきべん]を開[あ]けました。",
            romaji: "Nagoya wo sugita koro, katte oita ekiben wo akemashita.",
            en: "Around the time they passed Nagoya, she opened the station bento she had bought.",
            ur: "ناگویا سے گزرنے کے بعد اس نے خریدا ہوا اسٹیشن بینٹو کھولا۔",
            sd: "ناگويا کان گذرڻ وقت هن خريد ڪيل اسٽيشن بينٽو کوليو.",
          },
          {
            jp: "隣[となり]のおじいさんが「いい旅[たび]を」と笑顔[えがお]で話[はな]しかけてくれました。",
            romaji: 'Tonari no ojiisan ga "Ii tabi wo" to egao de hanashikakete kuremashita.',
            en: 'The elderly man beside her smiled and said, "Have a wonderful trip."',
            ur: "برابر بیٹھے بزرگ نے مسکرا کر کہا، 'سفر بخیر!'",
            sd: "ڀرسان ويٺل بزرگ مسڪرائي چيو، 'سفر سٺو گذري!'",
          },
        ],
        vocabNotes: [
          { word: "駅弁", reading: "えきべん", meaning: "station boxed meal" },
          { word: "笑顔", reading: "えがお", meaning: "smiling face" },
        ],
      },
      {
        heading: "Arriving in the Capital",
        sentences: [
          {
            jp: "二時間[にじかん]後[ご]、窓[まど]の外[そと]に高[たか]いビルがたくさん見[み]えてきました。",
            romaji: "Nijikan go, mado no soto ni takai biru ga takusan miete kimashita.",
            en: "Two hours later, many tall buildings came into view outside the window.",
            ur: "دو گھنٹے بعد کھڑکی کے باہر بہت سی بلند عمارتیں نظر آنے لگیں۔",
            sd: "ٻن ڪلاڪن کان پوءِ دريءَ کان ٻاهر گهڻيون ئي اوچيون عمارتون نظر اچڻ لڳيون.",
          },
          {
            jp: "東京[とうきょう]での新[あたら]しい生活[せいかつ]に、心[こころ]がわくわくしました。",
            romaji: "Toukyou de no atarashii seikatsu ni, kokoro ga wakuwaku shimashita.",
            en: "Her heart thrilled with excitement for her new life in Tokyo.",
            ur: "ٹوکیو میں نئی زندگی کے خیال سے اس کا دل خوشی سے جھوم اٹھا۔",
            sd: "ٽوڪيو ۾ نئين زندگيءَ جي خيال سان سندس دل خوشيءَ سان ڀرجي ويو.",
          },
        ],
        vocabNotes: [
          { word: "生活", reading: "せいかつ", meaning: "daily life / living" },
          { word: "わくわくする", reading: "わくわくする", meaning: "to feel excited" },
        ],
      },
    ],
    question: "Why did Sora book Seat E on the Shinkansen?",
    options: [
      "Because it was nearest the exit",
      "Because it offered the best scenic view",
      "Because it included free coffee",
    ],
    answerIndex: 1,
  }),

  createStory({
    id: "n4-lost-umbrella",
    level: "N4",
    titleJp: "図書館の青い傘",
    titleEn: "The Blue Umbrella at Library",
    description:
      "A small thank-you note tucked inside a borrowed umbrella starts an unexpected friendship on campus.",
    genres: ["School", "Romance", "Daily Life"],
    animeTheme: "schoolCourtyard",
    image: ANIME_SCENES.schoolCourtyard,
    pages: [
      {
        heading: "Unexpected Evening Shower",
        sentences: [
          {
            jp: "図書館[としょかん]を出[で]ると、急[きゅう]に強[つよ]い雨が降[ふ]り出[だ]していました。",
            romaji: "Toshokan wo deru to, kyuu ni tsuyoi ame ga furidashite imashita.",
            en: "Stepping out of the library, heavy rain had suddenly started falling.",
            ur: "لائبریری سے نکلتے ہی اچانک تیز بارش شروع ہو چکی تھی۔",
            sd: "لائبريريءَ مان نڪرندي ئي اوچتو تيز مينهن وسڻ شروع ٿي ويو هو.",
          },
          {
            jp: "傘[かさ]を持[も]っていなかった健[けん]くんは、玄関[げんかん]の前[まえ]で困[こま]っていました。",
            romaji: "Kasa wo motte inakatta Ken-kun wa, genkan no mae de komatte imashita.",
            en: "Without an umbrella, Ken stood troubled at the entrance.",
            ur: "چھتری نہ ہونے کی وجہ سے کین دروازے پر پریشان کھڑا تھا۔",
            sd: "ڇتري نہ هئڻ ڪري ڪين دروازي وٽ پريشان بيٺو هو.",
          },
        ],
        vocabNotes: [
          { word: "図書館", reading: "としょかん", meaning: "library" },
          { word: "困る", reading: "こまる", meaning: "to be troubled" },
        ],
      },
      {
        heading: "Kindness at the Door",
        sentences: [
          {
            jp: "そこへ同[おな]じクラスの美優[みゆ]さんが来[き]て、「一本[いっぽん]余[あま]っているから使[つか]って」と青[あお]い傘[かさ]を貸[か]してくれました。",
            romaji: 'Soko e onaji kurasu no Miyu-san ga kite, "Ippon amatte iru kara tsukatte" to aoi kasa wo kashite kuremashita.',
            en: 'Then classmate Miyu came up and lent him a blue umbrella, saying, "I have an extra one, please use it."',
            ur: "تبھی ہم جماعت میو آئی اور نیلی چھتری دیتے ہوئے بولی، 'میرے پاس ایک فالتو ہے، یہ لے لو۔'",
            sd: "تڏهن هم جماعت ميو آئي ۽ نيري ڇتري ڏيندي چيو، 'مون وٽ هڪ واڌو آهي، هي استعمال ڪر.'",
          },
          {
            jp: "濡[ぬ]れずに帰[かえ]ることができて、本当[ほんとう]に助[たす]かりました。",
            romaji: "Nurezu ni kaeru koto ga dekite, hontou ni tasukarimashita.",
            en: "Being able to get home without getting wet was a huge help.",
            ur: "بھیگے بغیر گھر پہنچنے پر اسے بڑی راحت ملی۔",
            sd: "پسجڻ کانسواءِ گهر پهچي وڃڻ سان کيس وڏي مدد ملي.",
          },
        ],
        vocabNotes: [
          { word: "貸す", reading: "かす", meaning: "to lend" },
          { word: "助かる", reading: "たすかる", meaning: "to be saved / helped" },
        ],
      },
      {
        heading: "A Note with the Umbrella",
        sentences: [
          {
            jp: "次[つぎ]の朝[あさ]、健[けん]くんはきれいに拭[ふ]いた傘[かさ]に小[ちい]さなメモを添[そ]えて返[かえ]しました。",
            romaji: "Tsugi no asa, Ken-kun wa kirei ni fuita kasa ni chiisana memo wo soete kaeshimashita.",
            en: "The next morning, Ken wiped the umbrella dry and returned it with a little note attached.",
            ur: "اگلی صبح کین نے چھتری صاف کر کے ایک چھوٹے شکریے کے رقعے کے ساتھ واپس کر دی۔",
            sd: "ٻئي ڏينهن صبح جو ڪين ڇتري صاف ڪري هڪ ننڍڙي پرچيءَ سان گڏ واپس ڪئي.",
          },
          {
            jp: "「昨日はありがとう。今度[こんど]カフェでコーヒーをごちそうさせてね」と書[か]いてありました。",
            romaji: '"Kinou wa arigatou. Kondo kafe de koohii wo gochisou sasete ne" to kaite arimashita.',
            en: '"Thank you for yesterday. Let me treat you to coffee at the café next time," it read.',
            ur: "اس پر لکھا تھا، 'کل کے لیے شکریہ۔ اگلی بار کیفے میں میری طرف سے کافی ضرور پینا۔'",
            sd: "ان تي لکيل هو، 'ڪالھ لاءِ مهرباني. ايندڙ ڀيري ڪيفي ۾ منهنجي طرفان ڪافي ضرور پيئجانءِ.'",
          },
        ],
        vocabNotes: [
          { word: "添える", reading: "そえる", meaning: "to attach / accompany" },
          { word: "ごちそうする", reading: "ごちそうする", meaning: "to treat someone (to food/drink)" },
        ],
      },
      {
        heading: "Study Partners",
        sentences: [
          {
            jp: "週末[しゅうまつ]、二人[ふたり]は駅[えき]のそばのカフェでテストの勉強[べんきょう]をしました。",
            romaji: "Shuumatsu, futari wa eki no soba no kafe de tesuto no benkyou wo shimashita.",
            en: "On the weekend, the two studied for their exam at a café near the station.",
            ur: "ہفتے کے آخر میں دونوں نے اسٹیشن کے قریب کیفے میں امتحان کی تیاری کی۔",
            sd: "هفتي جي آخر ۾ ٻنهي اسٽيشن ويجھو ڪيفي ۾ امتحان جي تياري ڪئي.",
          },
          {
            jp: "あの雨[あめ]の日[ひ]から、二人[ふたり]はよく一緒[いっしょ]に図書館[としょかん]へ通[かよ]うようになりました。",
            romaji: "Ano ame no hi kara, futari wa yoku issho ni toshokan e kayou you ni narimashita.",
            en: "Since that rainy day, the two began going to the library together often.",
            ur: "اس بارش والے دن کے بعد سے وہ اکثر اکٹھے لائبریری جانے لگے۔",
            sd: "انهيءَ مينهن واري ڏينهن کان پوءِ اهي اڪثر گڏجي لائبريري وڃڻ لڳا.",
          },
        ],
        vocabNotes: [
          { word: "通う", reading: "かよう", meaning: "to commute / attend regularly" },
          { word: "〜ようになる", reading: "ようになる", meaning: "to come to / start doing" },
        ],
      },
    ],
    question: "How did Ken thank Miyu when returning her blue umbrella?",
    options: [
      "He left it silently in a locker",
      "He attached a thank-you note offering to treat her to coffee",
      "He bought her a brand new bicycle",
    ],
    answerIndex: 1,
  }),

  // ===================== ADDITIONAL N3 STORIES =====================
  createStory({
    id: "n3-starlight-observatory",
    level: "N3",
    titleJp: "星見台の夜",
    titleEn: "Night at the Mountain Observatory",
    description:
      "During a Perseid meteor shower near Mount Fuji, an amateur astronomer captures an unexpected satellite signal on film.",
    genres: ["Sci-Fi", "Hobbies", "True Stories"],
    animeTheme: "starryObservatory",
    image: ANIME_SCENES.starryObservatory,
    pages: [
      {
        heading: "Setting Up the Telescope",
        sentences: [
          {
            jp: "八月[はちがつ]の中旬[ちゅうじゅん]、祐介[ゆうすけ]は流星群[りゅうせいぐん]を観察[かんさつ]するために標高[ひょうこう]千五百[せんごひゃく]メートルの展望台[てんぼうだい]へ登[のぼ]った。",
            romaji: "Hachigatsu no chuujun, Yuusuke wa ryuuseigun wo kansatsu suru tame ni hyoukou sengohyaku meetoru no tenboudai e nobotta.",
            en: "In mid-August, Yusuke climbed to an observatory deck at 1,500 meters elevation to watch a meteor shower.",
            ur: "اگست کے وسط میں یوسوکے شہاب ثاقب دیکھنے کے لیے ۱۵۰۰ میٹر بلند رصدگاہ پر گیا۔",
            sd: "آگسٽ جي وچ ۾ يوسوڪي تارن جي برسات ڏسڻ لاءِ ۱۵۰۰ ميٽر اوچي مشاهدي گاهه تي چڙهيو.",
          },
          {
            jp: "街[まち]の明[あ]かりから離[はな]れているため、天[あま]の川[がわ]までくっきりと肉眼[にくがん]で見[み]えた。",
            romaji: "Machi no akari kara hanarete iru tame, Amanogawa made kukkiri to nikugan de mieta.",
            en: "Far from city lights, even the Milky Way was clearly visible to the naked eye.",
            ur: "شہر کی روشنیوں سے دور ہونے کی وجہ سے کہکشاں بھی کھلی آنکھ سے صاف نظر آ رہی تھی۔",
            sd: "شهر جي روشنيءَ کان پري هئڻ ڪري کيرڌارا به کليل اک سان صاف نظر اچي رهي هئي.",
          },
        ],
        vocabNotes: [
          { word: "流星群", reading: "りゅうせいぐん", meaning: "meteor shower" },
          { word: "肉眼", reading: "にくがん", meaning: "naked eye" },
        ],
      },
      {
        heading: "Waiting in the Chill",
        sentences: [
          {
            jp: "夏[なつ]とはいえ山頂[さんちょう]付近[ふきん]の深夜[しんや]は冷[ひ]え込[こ]み、持参[じさん]した魔法瓶[まほうびん]のスープがありがたかった。",
            romaji: "Natsu to wa ie sanchou fukin no shinya wa hiekomi, jisan shita mahoubin no suupu ga arigatakatta.",
            en: "Even though it was summer, midnight near the peak grew chilly, making the thermos of soup he brought deeply welcome.",
            ur: "اگرچہ گرمیوں کا موسم تھا، مگر چوٹی کے قریب آدھی رات کو سردی تھی اور تھرموس کا گرم سوپ نعمت لگا۔",
            sd: "جيتوڻيڪ اونهارو هو، پر چوٽيءَ ويجھو اڌ رات جو سيءُ هو ۽ ٿرموس وارو گرم سوپ وڏي نعمت لڳو.",
          },
          {
            jp: "カメラのシャッターを長時間[ちょうじかん]開[あ]けたまま、静[しず]かに空[そら]の動[うご]きを見守[みまも]った。",
            romaji: "Kamera no shattaa wo choujikan aketa mama, shizuka ni sora no ugoki wo mimamotta.",
            en: "Leaving the camera shutter open for long exposures, he quietly watched the motion of the sky.",
            ur: "کیمرے کا شٹر دیر تک کھلا رکھ کر اس نے خاموشی سے آسمان کی حرکت دیکھی۔",
            sd: "ڪئميرا جو شٽر گهڻي دير تائين کليل رکي هن خاموشيءَ سان آسمان جي چرپر ڏٺي.",
          },
        ],
        vocabNotes: [
          { word: "〜とはいえ", reading: "とはいえ", meaning: "although / even though" },
          { word: "冷え込む", reading: "ひえこむ", meaning: "to get chilly" },
        ],
      },
      {
        heading: "Streaks Across Fuji",
        sentences: [
          {
            jp: "午前[ごぜん]二時[にじ]を過[す]ぎた瞬間[しゅんかん]、富士山[ふじさん]のシルエットの上[うえ]を青白[あおじろ]い光[ひかり]が一直線[いっちょくせん]に横切[よこぎ]った。",
            romaji: "Gozen ni-ji wo sugita shunkan, Fujisan no shiruetto no ue wo aojiro-i hikari ga icchokusen ni yokogitta.",
            en: "Just past two a.m., a pale blue streak shot straight across above Mount Fuji's silhouette.",
            ur: "رات دو بجتے ہی ماؤنٹ فوجی کے سائے کے اوپر نیلی سفید روشنی کی لکیر سیدھی گزر گئی۔",
            sd: "رات جو ٻين وڳي ڌاري مائونٽ فوجيءَ جي پاڇولي مٿان نيري اڇي روشنيءَ جي ليڪ سڌي گذري وئي.",
          },
          {
            jp: "モニターを確認[かくにん]すると、ちょうど完璧[かんぺき]なタイミングと構図[こうず]で写[うつ]っていた。",
            romaji: "Monitaa wo kakunin suru to, choudo kanpeki na taimingu to kouzu de utsutte ita.",
            en: "Checking the screen, it had been captured with perfect timing and framing.",
            ur: "اسکرین دیکھنے پر پتا چلا کہ وہ بالکل بہترین وقت اور فریم میں قید ہو چکی تھی۔",
            sd: "اسڪرين چيڪ ڪرڻ تي معلوم ٿيو تہ اها بلڪل صحيح وقت ۽ فريم ۾ قيد ٿي وئي هئي.",
          },
        ],
        vocabNotes: [
          { word: "横切る", reading: "よこぎる", meaning: "to cross / shoot across" },
          { word: "構図", reading: "こうず", meaning: "composition (in art/photo)" },
        ],
      },
      {
        heading: "Dawn Over the Clouds",
        sentences: [
          {
            jp: "東[ひがし]の水平線[すいへいせん]が薄[うす]く赤[あか]らみ始[はじ]めると、雲海[うんかい]の向[む]こうから太陽[たいよう]が顔[かお]を出[だ]した。",
            romaji: "Higashi no suiheisen ga usuku akarami hajimeru to, unkai no mukou kara taiyou ga kao wo dashita.",
            en: "As the eastern horizon faintly blushed crimson, the sun peeked over the sea of clouds.",
            ur: "مشرقی افق ہلکا سرخ ہوتے ہی بادلوں کے سمندر کے پار سے سورج طلوع ہوا۔",
            sd: "اوڀر افق هلڪو ڳاڙهو ٿيندي ئي ڪڪرن جي سمنڊ مان سج اڀريو.",
          },
          {
            jp: "眠気[ねむけ]も忘[わす]れるほどの美[うつく]しさに、深[ふか]く息[いき]を吸[す]い込[こ]んだ。",
            romaji: "Nemuke mo wasureru hodo no utsukushisa ni, fukaku iki wo suikonda.",
            en: "Overwhelmed by a beauty that erased all sleepiness, he drew a deep breath.",
            ur: "اس قدر خوبصورتی میں نیند بھی غائب ہو گئی اور اس نے گہرا سانس بھرا۔",
            sd: "اهڙي سونهن ۾ ننڊ به وسري وئي ۽ هن گهرو ساھ کنيو.",
          },
        ],
        vocabNotes: [
          { word: "雲海", reading: "うんかい", meaning: "sea of clouds" },
          { word: "眠気", reading: "ねむけ", meaning: "sleepiness" },
        ],
      },
    ],
    question: "Why was the Milky Way clearly visible from the mountain deck?",
    options: [
      "Because it was far away from city lights",
      "Because the observatory used artificial spotlights",
      "Because it was midday",
    ],
    answerIndex: 0,
  }),

  createStory({
    id: "n3-first-presentation",
    level: "N3",
    titleJp: "初めての日本語スピーチ",
    titleEn: "First Speech in Japanese",
    description:
      "Nervous before presenting in front of his Kyoto workplace team, Bilal discovers how preparation turns anxiety into connection.",
    genres: ["Work", "School", "Social"],
    animeTheme: "schoolCourtyard",
    image: ANIME_SCENES.schoolCourtyard,
    pages: [
      {
        heading: "Preparing the Slides",
        sentences: [
          {
            jp: "来日[らいにち]して半年[はんとし]が経[た]ったビラルは、会社[かいしゃ]の朝礼[ちょうれい]で三分間[さんぷんかん]スピーチを任[まか]された。",
            romaji: "Rainichi shite hantoshi ga tatta Biraru wa, kaisha no chourei de sanpunkan supiichi wo makasareta.",
            en: "Six months after coming to Japan, Bilal was assigned a three-minute speech at the company morning assembly.",
            ur: "جاپان آئے چھ ماہ گزرنے کے بعد بلال کو کمپنی کے صبح کے اجلاس میں تین منٹ کی تقریر سونپی گئی۔",
            sd: "جاپان اچي ڇھ مهينا گذرڻ کان پوءِ بلال کي ڪمپنيءَ جي صبح واري گڏجاڻيءَ ۾ ٽن منٽن جي تقرير ڏني وئي.",
          },
          {
            jp: "日本[にほん]の同僚[どうりょう]たちの前[まえ]で話[はな]すのは初[はじ]めてで、前日[ぜんじつ]まで緊張[きんちょう]が解[と]けなかった。",
            romaji: "Nihon no douryoutachi no mae de hanasu no wa hajimete de, zenjitsu made kinchou ga tokenakatta.",
            en: "Speaking before Japanese colleagues for the first time, his nervousness didn't ease until the day before.",
            ur: "جاپانی ساتھیوں کے سامنے پہلی بار بولنے کی وجہ سے ایک دن پہلے تک گھبراہٹ برقرار تھی۔",
            sd: "جاپاني ساٿين آڏو پهرين ڀيري ڳالهائڻ سبب اڳئين ڏينهن تائين گهبراهٽ برقرار رهي.",
          },
        ],
        vocabNotes: [
          { word: "朝礼", reading: "ちょうれい", meaning: "morning office assembly" },
          { word: "同僚", reading: "どうりょう", meaning: "colleague / coworker" },
        ],
      },
      {
        heading: "Practicing Natural Pauses",
        sentences: [
          {
            jp: "同僚[どうりょう]の林[はやし]さんが「速[はや]く話[はな]そうとせず、ゆっくり区切[くぎ]れば大丈夫[だいじょうぶ]だよ」と励[はげ]ましてくれた。",
            romaji: 'Douryou no Hayashi-san ga "Hayaku hanasou to sezu, yukkuri kugireba daijoubu da yo" to hagemashite kureta.',
            en: 'His colleague Hayashi encouraged him, "Don\'t try to speak fast—just pause gently and you\'ll do fine."',
            ur: "ساتھی ہایاشی نے حوصلہ بڑھایا، 'تیز بولنے کی کوشش نہ کرو، آرام سے وقفے دے کر بولو تو سب ٹھیک ہوگا۔'",
            sd: "ساٿي هاياشي حوصلو ڏيندي چيو، 'تيز ڳالهائڻ جي ڪوشش نہ ڪر، آرام سان وقفا ڏيئي ڳالهاءِ تہ سڀ ٺيڪ رهندو.'",
          },
          {
            jp: "竹林[ちくりん]の遊歩道[ゆうほどう]を歩[ある]きながら、発音[はつおん]を何度[なんど]も声[こえ]に出[だ]して確[たし]かめた。",
            romaji: "Chikurin no yuuhodou wo arukinagara, hatsuon wo nando mo koe ni dashite tashikameta.",
            en: "Walking along the bamboo grove path, he practiced his pronunciation aloud again and again.",
            ur: "بانس کے جنگل کی پگڈنڈی پر چلتے ہوئے اس نے بار بار بلند آواز سے تلفظ کی مشق کی۔",
            sd: "بانس جي جهنگ جي پيچري تي هلندي هن بار بار وڏي آواز ۾ تلفظ جي مشق ڪئي.",
          },
        ],
        vocabNotes: [
          { word: "励ます", reading: "はげます", meaning: "to encourage" },
          { word: "区切る", reading: "くぎる", meaning: "to pause / divide phrasing" },
        ],
      },
      {
        heading: "The Morning Moment",
        sentences: [
          {
            jp: "本番[ほんばん]の朝[あさ]、ビラルは母国[ぼこく]のお茶[ちゃ]文化[ぶんか]と京都[きょうと]の抹茶[まっちゃ]の共通点[きょうつうてん]について語[かた]った。",
            romaji: "Honban no asa, Biraru wa bokoku no ocha bunka to Kyouto no maccha no kyoutsuuten ni tsuite katatta.",
            en: "On the morning of the speech, Bilal spoke about what his homeland's tea culture shares with Kyoto matcha.",
            ur: "تقریر کی صبح بلال نے اپنے وطن کی چائے کی ثقافت اور کیوٹو کی ماچا کی مشترکہ قدروں پر بات کی۔",
            sd: "تقرير جي صبح بلال پنهنجي وطن جي چانهه واري ثقافت ۽ ڪيوٽو جي ماچا جي گڏيل ڳالهين تي ڳالهايو.",
          },
          {
            jp: "話[はな]し終[お]えると、会議室[かいぎしつ]に温[あたた]かい拍手[はくしゅ]が響[ひび]いた。",
            romaji: "Hanashi oeru to, kaigishitsu ni atatakai hakushu ga hibiita.",
            en: "When he finished speaking, warm applause echoed through the meeting room.",
            ur: "جب اس نے بات ختم کی تو میٹنگ روم میں گرمجوشی سے تالیاں گونج اٹھیں۔",
            sd: "جڏهن هن ڳالھ پوري ڪئي تہ ميٽنگ روم ۾ گرمجوشيءَ سان تاڙيون گونجي اٿيون.",
          },
        ],
        vocabNotes: [
          { word: "共通点", reading: "きょうつうてん", meaning: "common point" },
          { word: "拍手", reading: "はくしゅ", meaning: "applause" },
        ],
      },
      {
        heading: "New Confidence",
        sentences: [
          {
            jp: "言葉[ことば]が完璧[かんぺき]でなくても、相手[あいて]に伝[つた]えたい気持[きも]ちがあれば通[つう]じ合うのだと実感[じっかん]した。",
            romaji: "Kotoba ga kanpeki de nakute mo, aite ni tsutaetai kimochi ga areba tsuujiau no da to jikkan shita.",
            en: "He realized that even if one's wording isn't perfect, sincere intent bridges hearts.",
            ur: "اس نے محسوس کیا کہ اگر الفاظ مکمل نہ بھی ہوں تو سچی نیت دلوں کو جوڑ دیتی ہے۔",
            sd: "هن محسوس ڪيو تہ لفظ مڪمل نہ به هجن تہ به سچو جذبو دلين کي ملائي ڇڏيندو آهي.",
          },
          {
            jp: "昼休[ひるやす]みには、数人[すうにん]の社員[しゃいん]から「ぜひ今度[こんど]お茶[ちゃ]を飲[の]みましょう」と誘[さそ]われた。",
            romaji: 'Hiruyasumi ni wa, suunin no shain kara "Zehi kondo ocha wo nomimashou" to sasowareta.',
            en: 'At lunch, several coworkers invited him, saying, "Let\'s definitely have tea together sometime!"',
            ur: "دوپہر کے وقفے میں کئی ساتھیوں نے کہا، 'آئندہ ضرور ساتھ چائے پیتے ہیں!'",
            sd: "منجهند جي وقفي ۾ ڪيترن ئي ساٿين دعوت ڏني، 'ايندڙ ڀيري ضرور گڏجي چانهه پيئنداسين!'",
          },
        ],
        vocabNotes: [
          { word: "通じ合う", reading: "つうじあう", meaning: "to understand each other" },
          { word: "誘う", reading: "さそう", meaning: "to invite" },
        ],
      },
    ],
    question: "What topic did Bilal choose for his Japanese morning speech?",
    options: [
      "Company financial spreadsheets",
      "Similarities between his homeland's tea culture and Kyoto matcha",
      "Weather forecasts for Tokyo",
    ],
    answerIndex: 1,
  }),

  // Expand to 100 N5 + 100 N4 + 100 N3 = 300 total graded stories
  ...N5_EXTRA_STORIES.slice(0, 94),
  ...N4_EXTRA_STORIES.slice(0, 94),
  ...N3_EXTRA_STORIES.slice(0, 94),
];

