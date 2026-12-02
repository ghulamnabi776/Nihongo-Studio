import type {
  ChoukaiLine,
  ChoukaiQuizQuestion,
  ChoukaiTrack,
  DokkaiVocabNote,
} from "../types/studio";

interface RawChoukaiTrack {
  id: string;
  level: "N5" | "N4" | "N3";
  category: string;
  durationSec: number;
  title: string;
  jpLabel: string;
  summary: string;
  lines: ChoukaiLine[];
  vocabNotes: DokkaiVocabNote[];
  questions: ChoukaiQuizQuestion[];
}

function hydrateTrack(raw: RawChoukaiTrack): ChoukaiTrack {
  const firstQuestion = raw.questions[0];
  return {
    ...raw,
    transcriptJp: raw.lines.map((l) => l.jp).join(" "),
    en: raw.lines.map((l) => `${l.speaker}: ${l.en}`).join(" "),
    ur: raw.lines.map((l) => `${l.speakerJp}: ${l.ur}`).join(" "),
    sd: raw.lines.map((l) => `${l.speakerJp}: ${l.sd}`).join(" "),
    question: firstQuestion?.question || "",
    options: firstQuestion?.options || [],
    answerIndex: firstQuestion?.answerIndex ?? 0,
  };
}

const RAW_CHOUKAI_TRACKS: RawChoukaiTrack[] = [
  {
    id: "c-n5-1",
    level: "N5",
    category: "Station & Transit",
    durationSec: 58,
    title: "Track 01 · Morning Train & Platform Transfer",
    jpLabel: "駅での乗り換え",
    summary:
      "A traveler asks a station attendant how to reach Kyoto Station, which express train saves time, and where to buy a drink.",
    lines: [
      {
        speaker: "Aoi",
        speakerJp: "あおい",
        role: "lead",
        jp: "すみません、ちょっとお願[ねが]いします。京都[きょうと]へ行[い]きたいのですが、どの電車[でんしゃ]に乗[の]りますか。",
        romaji:
          "Sumimasen, chotto onegai shimasu. Kyōto e ikitai no desu ga, dono densha ni norimasu ka.",
        en: "Excuse me, may I ask something? I want to go to Kyoto; which train should I take?",
        ur: "معاف کیجیے، ایک بات پوچھنی تھی۔ مجھے کیوٹو جانا ہے، کس ٹرین میں سوار ہوں؟",
        sd: "معاف ڪجو، هڪ ڳالھ پڇڻي هئي. مون کي ڪيوٽو وڃڻو آهي، ڪهڙي ٽرين ۾ چڙهان؟",
      },
      {
        speaker: "Staff",
        speakerJp: "駅員",
        role: "partner",
        jp: "京都[きょうと]ですね。今[いま]からだと、三番線[さんばんせん]の急行[きゅうこう]が一番[いちばん]早[はや]いですよ。",
        romaji:
          "Kyōto desu ne. Ima kara da to, san-bansen no kyūkō ga ichiban hayai desu yo.",
        en: "Kyoto, right? Leaving now, the express train on Track 3 is the fastest.",
        ur: "کیوٹو جانا ہے نا؟ ابھی کے حساب سے پلیٹ فارم ۳ کی ایکسپریس ٹرین سب سے تیز ہے۔",
        sd: "ڪيوٽو نه؟ هينئر جي حساب سان پليٽ فارم ۳ واري ايڪسپريس ٽرين سڀ کان تيز آهي.",
      },
      {
        speaker: "Aoi",
        speakerJp: "あおい",
        role: "lead",
        jp: "そうですか。急行[きゅうこう]は何分[なんぷん]に出発[しゅっぱつ]しますか。",
        romaji: "Sō desu ka. Kyūkō wa nan-pun ni shuppatsu shimasu ka.",
        en: "I see. At what minute does the express train depart?",
        ur: "اچھا! ایکسپریس ٹرین کتنے منٹ میں روانہ ہوگی؟",
        sd: "اڇا! ايڪسپريس ٽرين ڪيتري دير ۾ رواني ٿيندي؟",
      },
      {
        speaker: "Staff",
        speakerJp: "駅員",
        role: "partner",
        jp: "えっと、今[いま]は九時[くじ]五分[ごふん]ですから、あと八分[はっぷん]で出[で]ます。九時十三分発[くじじゅうさんぷんはつ]です。",
        romaji:
          "Etto, ima wa ku-ji go-fun desu kara, ato happun de demasu. Ku-ji jūsan-pun hatsu desu.",
        en: "Let's see, it is 9:05 now, so it leaves in 8 minutes—the 9:13 departure.",
        ur: "دیکھیے، ابھی ۹ بج کر ۵ منٹ ہوئے ہیں، تو ۸ منٹ بعد یعنی ۹:۱۳ پر نکلے گی۔",
        sd: "ڏسو، هينئر ۹ لڳي ۵ منٽ ٿيا آهن، تنهنڪري ۸ منٽن بعد ۹:۱۳ تي نڪرندي.",
      },
      {
        speaker: "Aoi",
        speakerJp: "あおい",
        role: "lead",
        jp: "わかりました。京都駅[きょうとえき]までどのぐらいかかりますか。",
        romaji: "Wakarimashita. Kyōto-eki made dono gurai kakarimasu ka.",
        en: "Got it. About how long does it take to Kyoto Station?",
        ur: "سمجھ گئی۔ کیوٹو اسٹیشن تک تقریباً کتنا وقت لگتا ہے؟",
        sd: "سمجهي ويس. ڪيوٽو اسٽيشن تائين لڳ ڀڳ ڪيترو وقت لڳندو؟",
      },
      {
        speaker: "Staff",
        speakerJp: "駅員",
        role: "partner",
        jp: "だいたい二十五分[にじゅうごふん]です。途中[とちゅう]の駅[えき]で乗[の]り換[か]えはありません。",
        romaji:
          "Daitai nijūgo-fun desu. Tochū no eki de norikae wa arimasen.",
        en: "About twenty-five minutes. There are no transfers along the way.",
        ur: "تقریباً پچیس منٹ۔ راستے میں کسی اسٹیشن پر ٹرین بدلنے کی ضرورت نہیں۔",
        sd: "تقريباً پنجويھ منٽ. رستي ۾ ڪنهن به اسٽيشن تي ٽرين بدلائڻي نه پوندي.",
      },
      {
        speaker: "Aoi",
        speakerJp: "あおい",
        role: "lead",
        jp: "それは便利[べんり]ですね。あの、電車[でんしゃ]の中[なか]で朝[あさ]ごはんを食[た]べてもいいですか。",
        romaji:
          "Sore wa benri desu ne. Ano, densha no naka de asagohan o tabete mo ii desu ka.",
        en: "That's convenient. Um, is it okay to eat breakfast inside the train?",
        ur: "یہ تو بہت سہولت ہے۔ اچھا، کیا ٹرین کے اندر ناشتہ کرنا جائز ہے؟",
        sd: "اها ته وڏي سهولت آهي. ڀلا، ڇا ٽرين اندر ناشتو ڪرڻ ٺيڪ آهي؟",
      },
      {
        speaker: "Staff",
        speakerJp: "駅員",
        role: "partner",
        jp: "すみませんが、通勤電車[つうきんでんしゃ]なので食事[しょくじ]はご遠慮[えんりょ]ください。お水[みず]やお茶[ちゃ]なら大丈夫[だいじょうぶ]です。",
        romaji:
          "Sumimasen ga, tsūkin densha na no de shokuji wa go-enryo kudasai. Omizu ya ocha nara daijōbu desu.",
        en: "Sorry, since it is a commuter train, please refrain from eating meals. Water or tea is fine.",
        ur: "معذرت، یہ مسافر ٹرین ہے اس لیے کھانا کھانے سے گریز کریں۔ پانی یا چائے پی سکتے ہیں۔",
        sd: "معاف ڪجو، هي ڪم تي ويندڙن جي ٽرين آهي تنهنڪري کاڌو نه کائو. پاڻي يا چانهه پي سگهجي ٿي.",
      },
      {
        speaker: "Aoi",
        speakerJp: "あおい",
        role: "lead",
        jp: "はい、わかりました。じゃ、ホームの売店[ばいてん]で冷[つめ]たい緑茶[りょくちゃ]だけ買[か]います。",
        romaji:
          "Hai, wakarimashita. Ja, hōmu no baiten de tsumetai ryokucha dake kaimasu.",
        en: "Yes, understood. Then I'll just buy cold green tea at the platform kiosk.",
        ur: "جی سمجھ گئی۔ تو پھر پلیٹ فارم کی دکان سے صرف ٹھنڈی سبز چائے خرید لیتی ہوں۔",
        sd: "ها، سمجهي ويس. پوءِ پليٽ فارم جي دڪان تان رڳو ٿڌي سائي چانهه خريد ڪنديس.",
      },
      {
        speaker: "Staff",
        speakerJp: "駅員",
        role: "partner",
        jp: "階段[かいだん]を降[お]りて右手[みぎて]に売店[ばいてん]がありますよ。お気[き]をつけていってらっしゃい。",
        romaji:
          "Kaidan o orite migite ni baiten ga arimasu yo. O-ki o tsukete itterasshai.",
        en: "Go down the stairs and the kiosk is on your right. Have a safe trip!",
        ur: "سیڑھیاں اتر کر دائیں ہاتھ پر دکان موجود ہے۔ خیال سے جائیے گا!",
        sd: "ڏاڪڻ لھي ساڄي هٿ تي دڪان آهي. خيال سان وڃجو!",
      },
    ],
    vocabNotes: [
      { word: "急行", reading: "きゅうこう", meaning: "express train" },
      { word: "乗り換え", reading: "のりかえ", meaning: "train/bus transfer" },
      { word: "出発する", reading: "しゅっぱつする", meaning: "to depart" },
      { word: "売店", reading: "ばいてん", meaning: "station kiosk / small shop" },
      { word: "ご遠慮ください", reading: "ごえんりょください", meaning: "please refrain from" },
    ],
    questions: [
      {
        question: "What time does the express train to Kyoto depart?",
        options: [
          "At 9:05 from Track 1",
          "At 9:13 from Track 3",
          "At 9:25 from Track 3",
          "At 9:30 with one transfer",
        ],
        answerIndex: 1,
        explanation:
          "It is 9:05 now and leaves in 8 minutes at 9:13 (九時十三分発) from Track 3 (三番線).",
      },
      {
        question: "What does Aoi decide to buy at the platform kiosk?",
        options: [
          "A warm bento box",
          "Hot coffee and bread",
          "Only cold green tea",
          "Nothing at all",
        ],
        answerIndex: 2,
        explanation:
          "Meals are not allowed on the commuter train, so Aoi buys only cold green tea (冷たい緑茶).",
      },
    ],
  },
  {
    id: "c-n5-2",
    level: "N5",
    category: "Food & Restaurant",
    durationSec: 60,
    title: "Track 02 · Ordering Ramen & Custom Toppings",
    jpLabel: "ラーメン屋で注文",
    summary:
      "Two friends order lunch at a cozy neighborhood ramen shop, choosing soup flavors, noodle firmness, and extra toppings.",
    lines: [
      {
        speaker: "Clerk",
        speakerJp: "店員",
        role: "partner",
        jp: "いらっしゃいませ。お二人様[ふたりさま]ですか。こちらのお席[せき]へどうぞ。",
        romaji:
          "Irasshaimase. O-futari-sama desu ka. Kochira no o-seki e dōzo.",
        en: "Welcome! Two people? Please come to this table here.",
        ur: "خوش آمدید! دو افراد ہیں؟ براہِ کرم اس میز پر تشریف رکھیں۔",
        sd: "ڀلي ڪري آيا! ٻه ڄڻا آهيو؟ مھرباني ڪري هن ميز تي ويهو.",
      },
      {
        speaker: "Ken",
        speakerJp: "けん",
        role: "lead",
        jp: "ありがとうございます。すみません、おすすめは何[なん]ですか。",
        romaji: "Arigatō gozaimasu. Sumimasen, osusume wa nan desu ka.",
        en: "Thank you. Excuse me, what do you recommend?",
        ur: "شکریہ۔ معاف کیجیے، یہاں کی خاص تجویز کردہ ڈش کیا ہے؟",
        sd: "مهرباني. معاف ڪجو، هتي جي خاص پسنديده ڊش ڪهڙي آهي؟",
      },
      {
        speaker: "Clerk",
        speakerJp: "店員",
        role: "partner",
        jp: "今日[きょう]のおすすめは特製[とくせい]味噌[みそ]ラーメンです。野菜[やさい]がたっぷり入[はい]っています。",
        romaji:
          "Kyō no osusume wa tokusei miso rāmen desu. Yasai ga tappuri haitte imasu.",
        en: "Today's special is our signature miso ramen. It comes loaded with vegetables.",
        ur: "آج کی خاص ڈش اسپیشل میسو رامن ہے۔ اس میں سبزیاں بھرپور مقدار میں ہوتی ہیں۔",
        sd: "اڄ جي خاص ڊش اسپيشل ميسو رامين آهي. ان ۾ ڀاڄيون گهڻيون پيل هونديون آهن.",
      },
      {
        speaker: "Ken",
        speakerJp: "けん",
        role: "lead",
        jp: "いいですね。じゃ、僕[ぼく]は味噌[みそ]ラーメンを大盛[おおも]りで一[ひと]つお願[ねが]いします。",
        romaji:
          "Ii desu ne. Ja, boku wa miso rāmen o ōmori de hitotsu onegai shimasu.",
        en: "Sounds great. Then I'll have one large portion of miso ramen, please.",
        ur: "بہت خوب۔ تو میرے لیے ایک بڑی پلیٹ میسو رامن لے آئیے۔",
        sd: "تمام سٺو. پوءِ مون لاءِ هڪ وڏي پليٽ ميسو رامين آڻجو.",
      },
      {
        speaker: "Sora",
        speakerJp: "そら",
        role: "narrator",
        jp: "私[わたし]は醤油[しょうゆ]ラーメンの普通[ふつう]サイズにします。あと、煮卵[にたまご]をトッピングできますか。",
        romaji:
          "Watashi wa shōyu rāmen no futsū saizu ni shimasu. Ato, nitamago o toppingu dekimasu ka.",
        en: "I will have a regular-size soy sauce ramen. Also, can I add a seasoned egg topping?",
        ur: "میں نارمل سائز کی شویو رامن لوں گی۔ اور کیا اس میں مصالحہ دار ابلا انڈا شامل ہو سکتا ہے؟",
        sd: "آءٌ نارمل سائيز جي شويو رامين وٺنديس. ۽ ڇا ان مٿان مصالحي وارو اٻريل آنو رکي سگهجي ٿو؟",
      },
      {
        speaker: "Clerk",
        speakerJp: "店員",
        role: "partner",
        jp: "はい、煮卵[にたまご]は百二十円[ひゃくにじゅうえん]です。麺[めん]の硬[かた]さはどうなさいますか。",
        romaji:
          "Hai, nitamago wa hyakunijū-en desu. Men no katasa wa dō nasaimasu ka.",
        en: "Yes, a seasoned egg is 120 yen. How would you like your noodle firmness?",
        ur: "جی ہاں، مصالحہ دار انڈا ۱۲۰ ین کا ہے۔ آپ نوڈلز کتنے سخت یا نرم پسند کریں گے؟",
        sd: "ها، مصالحي وارو آنو ۱۲۰ ين جو آهي. نوڊلز ڪيترا سخت يا نرم هجن؟",
      },
      {
        speaker: "Sora",
        speakerJp: "そら",
        role: "narrator",
        jp: "私[わたし]は普通[ふつう]でお願[ねが]いします。ケンくんはどうする？",
        romaji: "Watashi wa futsū de onegai shimasu. Ken-kun wa dō suru?",
        en: "Regular for me, please. How about you, Ken?",
        ur: "میرے لیے نارمل رکھیں۔ کین، تم کیسا لو گے؟",
        sd: "منهنجي لاءِ نارمل رکو. ڪين، تون ڪيئن کائيندين؟",
      },
      {
        speaker: "Ken",
        speakerJp: "けん",
        role: "lead",
        jp: "僕[ぼく]は少[すこ]し硬[かた]めがいいです。それから餃子[ぎょうざ]も一皿[ひとさら]シェアしようよ。",
        romaji:
          "Boku wa sukoshi katame ga ii desu. Sorekara gyōza mo hitosara shea shiyō yo.",
        en: "I'd like mine a little firm. Also let's share a plate of gyoza dumplings.",
        ur: "مجھے تھوڑے سخت پسند ہیں۔ اور چلو گيوزا ڈمپلنگز کی ایک پلیٹ بھی بانٹ کر کھاتے ہیں۔",
        sd: "مون کي ٿورا سخت پسند آهن. ان کان سواءِ اچو ته گيوزا جي هڪ پليٽ به گڏجي کائون.",
      },
      {
        speaker: "Clerk",
        speakerJp: "店員",
        role: "partner",
        jp: "かしこまりました。味噌大盛[みそおおも]り硬[かた]め、醤油[しょうゆ]に煮卵[にたまご]、餃子一皿[ぎょうざひとさら]ですね。",
        romaji:
          "Kashikomarimashita. Miso ōmori katame, shōyu ni nitamago, gyōza hitosara desu ne.",
        en: "Certainly. One large firm miso ramen, soy sauce ramen with egg, and one plate of gyoza.",
        ur: "جی بہتر۔ ایک بڑی سخت میسو رامن، انڈے کے ساتھ شویو رامن، اور گيوزا کی ایک پلیٹ، درست؟",
        sd: "جي بلڪل. هڪ وڏي سخت ميسو رامين، آني سان گڏ شويو رامين، ۽ هڪ پليٽ گيوزا، صحيح؟",
      },
      {
        speaker: "Ken",
        speakerJp: "けん",
        role: "lead",
        jp: "はい、お水[みず]も二[ふた]つお願[ねが]いします。お会計[かいけい]は食[た]べた後[あと]ですか。",
        romaji:
          "Hai, omizu mo futatsu onegai shimasu. O-kaikei wa tabeta ato desu ka.",
        en: "Yes, and two waters please. Do we pay after eating?",
        ur: "جی ہاں، اور دو گلاس پانی بھی دیجیے گا۔ بل کھانے کے بعد دینا ہے؟",
        sd: "ها، ۽ ٻه گلاس پاڻي به ڏجو. بل کائڻ کان پوءِ ڏيڻو آهي؟",
      },
    ],
    vocabNotes: [
      { word: "特製", reading: "とくせい", meaning: "house special / signature" },
      { word: "大盛り", reading: "おおもり", meaning: "large serving" },
      { word: "煮卵", reading: "にたまご", meaning: "seasoned soft-boiled egg" },
      { word: "麺の硬さ", reading: "めんのかたさ", meaning: "noodle firmness" },
      { word: "お会計", reading: "おかいけい", meaning: "the bill / checkout" },
    ],
    questions: [
      {
        question: "What did Sora order?",
        options: [
          "Large miso ramen with extra vegetables",
          "Regular soy sauce ramen with a seasoned egg",
          "Soft noodles and two plates of gyoza",
          "Only water and gyoza",
        ],
        answerIndex: 1,
        explanation:
          "Sora chose regular soy sauce ramen (醤油ラーメンの普通サイズ) with a seasoned egg (煮卵).",
      },
      {
        question: "How did Ken ask for his noodles to be cooked?",
        options: ["Very soft", "Regular", "A little firm", "No noodles"],
        answerIndex: 2,
        explanation:
          "Ken specifically asked for sukoshi katame (少し硬め — a little firm).",
      },
    ],
  },
  {
    id: "c-n5-3",
    level: "N5",
    category: "Daily Life & Plans",
    durationSec: 59,
    title: "Track 03 · Weekend Picnic & Weather Check",
    jpLabel: "週末のピクニック",
    summary:
      "Two classmates check Saturday's weather forecast, choose a meeting time outside the station, and divide snacks to bring.",
    lines: [
      {
        speaker: "Mina",
        speakerJp: "みな",
        role: "lead",
        jp: "たけしさん、今週[こんしゅう]の土曜日[どようび]はもう予定[よてい]がありますか。",
        romaji: "Takeshi-san, konshū no doyōbi wa mō yotei ga arimasu ka.",
        en: "Takeshi, do you already have plans for this Saturday?",
        ur: "تاکیشی، کیا اس ہفتے کے روز آپ کا کوئی پروگرام طے ہے؟",
        sd: "تاڪيشي، ڇا هن ڇنڇر تي توهان جو اڳي ئي ڪو پروگرام طئي آهي؟",
      },
      {
        speaker: "Takeshi",
        speakerJp: "たけし",
        role: "partner",
        jp: "ううん、午前中[ごぜんちゅう]はちょっと掃除[そうじ]をしますが、午後[ごご]は暇[ひま]ですよ。",
        romaji:
          "Uun, gozenchū wa chotto sōji o shimasu ga, gogo wa hima desu yo.",
        en: "Nope, I'll clean a bit in the morning, but I'm free in the afternoon.",
        ur: "نہیں، صبح تھوڑی صفائی کروں گا، لیکن دوپہر کے بعد بالکل فارغ ہوں۔",
        sd: "نه، صبح جو ٿوري صفائي ڪندس، پر منجهند کان پوءِ بلڪل واندا آهيان.",
      },
      {
        speaker: "Mina",
        speakerJp: "みな",
        role: "lead",
        jp: "よかった！天気予報[てんきよほう]によると、土曜日[どようび]はとても暖[あたた]かくて晴[は]れるそうです。",
        romaji:
          "Yokatta! Tenkiyohō ni yoru to, doyōbi wa totemo atatakakute hareru sō desu.",
        en: "Great! According to the weather forecast, Saturday will be very warm and sunny.",
        ur: "بہت اچھا! موسم کی پیشگوئی کے مطابق ہفتے کو موسم گرم اور دھوپ والا رہے گا۔",
        sd: "تمام سٺو! موسم جي اڳڪٿي موجب ڇنڇر تي موسم تمام گرم ۽ روشن رهندي.",
      },
      {
        speaker: "Takeshi",
        speakerJp: "たけし",
        role: "partner",
        jp: "じゃあ、大[おお]きい公園[こうえん]でみんなでピクニックをしませんか。",
        romaji: "Jā, ōkii kōen de minna de pikunikku o shimasen ka.",
        en: "Then shall we all have a picnic at the big park?",
        ur: "تو پھر کیوں نہ سب مل کر بڑے پارک میں پکنک منائیں؟",
        sd: "پوءِ ڇو نه سڀ گڏجي وڏي پارڪ ۾ پکنڪ ملهايون؟",
      },
      {
        speaker: "Mina",
        speakerJp: "みな",
        role: "lead",
        jp: "さんせい！一時[いちじ]に駅[えき]の北口[きたぐち]で会[あ]いましょう。本屋[ほんや]の前[まえ]はどうですか。",
        romaji:
          "Sansei! Ichi-ji ni eki no kitaguchi de aimashō. Hon'ya no mae wa dō desu ka.",
        en: "I agree! Let's meet at the station north exit at 1:00. How about in front of the bookstore?",
        ur: "بالکل منظور! ۱ بجے اسٹیشن کے شمالی دروازے پر ملتے ہیں۔ کتابوں کی دکان کے سامنے کیسا رہے گا؟",
        sd: "بلڪل صحيح! ۱ وڳي اسٽيشن جي اترئين دروازي تي ملنداسين. ڪتابن جي دڪان اڳيان ڪيئن رهندو؟",
      },
      {
        speaker: "Takeshi",
        speakerJp: "たけし",
        role: "partner",
        jp: "わかりました。何[なに]を持[も]っていけばいいですか。おにぎりを作[つく]りましょうか。",
        romaji:
          "Wakarimashita. Nani o motte ikeba ii desu ka. Onigiri o tsukurimashō ka.",
        en: "Got it. What should I bring? Should I make rice balls?",
        ur: "ٹھیک ہے۔ میں کیا لے کر آؤں؟ کیا چاول کے گولے (اونیگیری) بنا لاؤں؟",
        sd: "ٺيڪ آهي. آءٌ ڇا کڻي اچان؟ ڇا اونيگيري ٺاهي آڻيان؟",
      },
      {
        speaker: "Mina",
        speakerJp: "みな",
        role: "lead",
        jp: "おにぎりは私[わたし]が作[つく]ってきますよ。たけしさんは飲[の]み物[もの]と紙[かみ]コップをお願[ねが]いできますか。",
        romaji:
          "Onigiri wa watashi ga tsukutte kimasu yo. Takeshi-san wa nomimono to kamikoppu o onegai dekimasu ka.",
        en: "I'll make the rice balls. Could you bring drinks and paper cups, Takeshi?",
        ur: "اونیگیری میں بنا لاؤں گی۔ تاکیشی، کیا آپ مشروبات اور کاغذ کے کپ لے آئیں گے؟",
        sd: "اونيگيري آءٌ ٺاهي آڻينديس. تاڪيشي، ڇا توهان شربت ۽ ڪاغذ جا ڪپ آڻي سگهو ٿا؟",
      },
      {
        speaker: "Takeshi",
        speakerJp: "たけし",
        role: "partner",
        jp: "任[まか]せてください。駅[えき]の近[ちか]くのスーパーで買[か]っていきます。レジャーシートもありますよ。",
        romaji:
          "Makasete kudasai. Eki no chikaku no sūpā de katte ikimasu. Rejā shīto mo arimasu yo.",
        en: "Leave it to me. I'll buy them at the supermarket near the station. I also have a picnic mat.",
        ur: "مجھ پر چھوڑ دیں۔ اسٹیشن کے پاس سپرمارکیٹ سے خرید لوں گا۔ میرے پاس بیٹھنے کی چٹائی بھی ہے۔",
        sd: "مون تي ڇڏيو. اسٽيشن ويجهو سپرمارڪيٽ تان خريد ڪندس. مون وٽ پکنڪ جي تڙي به آهي.",
      },
      {
        speaker: "Mina",
        speakerJp: "みな",
        role: "lead",
        jp: "すごい、助[たす]かります！ギターも持[も]ってきたら、もっと楽[たの]しいかもしれませんね。",
        romaji:
          "Sugoi, tasukarimasu! Gitā mo motte kitara, motto tanoshii kamo shiremasen ne.",
        en: "Awesome, that really helps! If you bring your guitar too, it might be even more fun.",
        ur: "زبردست، بڑی مدد ہو گئی! اگر گٹار بھی لے آئیں تو شاید اور بھی مزہ آئے گا۔",
        sd: "واھ، تمام گھڻي مدد ٿي! جيڪڏهن گٽار به کڻي اچو ته شايد وڌيڪ مزو ايندو.",
      },
      {
        speaker: "Takeshi",
        speakerJp: "たけし",
        role: "partner",
        jp: "はは、じゃ、軽[かる]いアコースティックギターを持[も]っていきますね。土曜日[どようび]が楽[たの]しみです！",
        romaji:
          "Haha, ja, karui akōsutikku gitā o motte ikimasu ne. Doyōbi ga tanoshimi desu!",
        en: "Haha, okay, I'll bring my light acoustic guitar. Looking forward to Saturday!",
        ur: "ہاہا، ٹھیک ہے ہلکا سا ایکوسٹک گٹار لے آؤں گا۔ ہفتے کا بے صبری سے انتظار ہے!",
        sd: "هاها، ٺيڪ آهي، هلڪو ايڪوسٽڪ گٽار کڻي ايندس. ڇنڇر جو بي صبريءَ سان انتظار آهي!",
      },
    ],
    vocabNotes: [
      { word: "天気予報", reading: "てんきよほう", meaning: "weather forecast" },
      { word: "北口", reading: "きたぐち", meaning: "north exit" },
      { word: "任せて", reading: "まかせて", meaning: "leave it to me" },
      { word: "レジャーシート", reading: "れじゃーしーと", meaning: "picnic tarp / groundsheet" },
    ],
    questions: [
      {
        question: "When and where will Mina and Takeshi meet on Saturday?",
        options: [
          "At 9:00 AM inside the supermarket",
          "At 1:00 PM in front of the bookstore at the station north exit",
          "At 3:00 PM at the park fountain",
          "At 12:00 PM at the south exit",
        ],
        answerIndex: 1,
        explanation:
          "Mina suggested 1:00 PM (一時) at the north exit (北口) in front of the bookstore (本屋の前).",
      },
      {
        question: "What will Mina prepare for the picnic?",
        options: [
          "Drinks and paper cups",
          "Sandwiches",
          "Rice balls (onigiri)",
          "Picnic mat",
        ],
        answerIndex: 2,
        explanation: "Mina says: おにぎりは私が作ってきますよ.",
      },
    ],
  },
  {
    id: "c-n5-4",
    level: "N5",
    category: "Clinic & Everyday Errands",
    durationSec: 56,
    title: "Track 04 · Clinic Check-In & Medicine Instructions",
    jpLabel: "病院の受付で",
    summary:
      "A student with a mild fever checks into a neighborhood clinic, shows their health insurance card, and learns where to pick up medicine.",
    lines: [
      {
        speaker: "Reception",
        speakerJp: "受付",
        role: "partner",
        jp: "こんにちは。今日[きょう]はどうなさいましたか。初[はじ]めての受診[じゅしん]ですか。",
        romaji:
          "Konnichiwa. Kyō wa dō nasaimashita ka. Hajimete no jushin desu ka.",
        en: "Hello. What brings you in today? Is this your first visit here?",
        ur: "ہیلو۔ آج کیا تکلیف ہے؟ کیا آپ پہلی بار اس کلینک میں آئے ہیں؟",
        sd: "سلام. اڄ ڇا تڪليف آهي؟ ڇا توهان پهريون ڀيرو هن ڪلينڪ تي آيا آهيو؟",
      },
      {
        speaker: "Rina",
        speakerJp: "りな",
        role: "lead",
        jp: "はい、初[はじ]めてです。昨日[きのう]の夜[よる]からのどが痛[いた]くて、少[すこ]し熱[ねつ]もあります。",
        romaji:
          "Hai, hajimete desu. Kinō no yoru kara nodo ga itakute, sukoshi netsu mo arimasu.",
        en: "Yes, it's my first time. Since last night my throat hurts and I have a slight fever.",
        ur: "جی، پہلی بار آئی ہوں۔ کل رات سے گلا خراب ہے اور ہلکا بخار بھی ہے۔",
        sd: "ها، پهريون ڀيرو آئي آهيان. ڪالھ رات کان گلو خراب آهي ۽ هلڪو بخار به اٿم.",
      },
      {
        speaker: "Reception",
        speakerJp: "受付",
        role: "partner",
        jp: "それはおつらいですね。健康保険証[けんこうほけんしょう]はお持[も]ちですか。",
        romaji:
          "Sore wa otsurai desu ne. Kenkō hokenshō wa o-mochi desu ka.",
        en: "That must be tough. Do you have your health insurance card with you?",
        ur: "یہ تو بڑی تکلیف کی بات ہے۔ کیا آپ کے پاس ہیلتھ انشورنس کارڈ موجود ہے؟",
        sd: "اهو ته تمام ڏکيو آهي. ڇا توهان وٽ هيلٿ انشورنس ڪارڊ آهي؟",
      },
      {
        speaker: "Rina",
        speakerJp: "りな",
        role: "lead",
        jp: "はい、これです。それから、学生証[がくせいしょう]も必要[ひつよう]ですか。",
        romaji: "Hai, kore desu. Sorekara, gakuseishō mo hitsuyō desu ka.",
        en: "Yes, here it is. Also, do you need my student ID card too?",
        ur: "جی، یہ لیجیے۔ اور کیا طالبِ علم کارڈ بھی ضروری ہے؟",
        sd: "ها، هي رهيو. ۽ ڇا شاگرد وارو ڪارڊ به گھربل آهي؟",
      },
      {
        speaker: "Reception",
        speakerJp: "受付",
        role: "partner",
        jp: "いいえ、保険証[ほけんしょう]だけで大丈夫[だいじょうぶ]です。この問診票[もんしんひょう]に名前[なまえ]と住所[じゅうしょ]を書[か]いてください。",
        romaji:
          "Iie, hokenshō dake de daijōbu desu. Kono monshinhyō ni namae to jūsho o kaite kudasai.",
        en: "No, just the insurance card is fine. Please write your name and address on this intake form.",
        ur: "نہیں، صرف انشورنس کارڈ کافی ہے۔ اس فارم پر اپنا نام اور پتہ لکھ دیجیے۔",
        sd: "نه، رڳو انشورنس ڪارڊ ڪافي آهي. هن فارم تي پنهنجو نالو ۽ پتو لکي ڇڏيو.",
      },
      {
        speaker: "Rina",
        speakerJp: "りな",
        role: "lead",
        jp: "わかりました。あの、どれくらい待[ま]ちますか。",
        romaji: "Wakarimashita. Ano, dore kurai machimasu ka.",
        en: "Understood. Um, about how long will the wait be?",
        ur: "سمجھ گئی۔ اچھا، تقریباً کتنی دیر انتظار کرنا ہوگا؟",
        sd: "سمجهي ويس. ڀلا، لڳ ڀڳ ڪيتري دير انتظار ڪرڻو پوندو؟",
      },
      {
        speaker: "Reception",
        speakerJp: "受付",
        role: "partner",
        jp: "今[いま]三人[さんにん]待[ま]っていますので、二十分[にじゅっぷん]ほどでお呼[よ]びします。体温計[たいおんけい]で熱[ねつ]を測[はか]っておいてくださいね。",
        romaji:
          "Ima sannin matte imasu no de, nijuppun hodo de oyobi shimasu. Taionkei de netsu o hakatte oite kudasai ne.",
        en: "Three patients are waiting right now, so we'll call you in about 20 minutes. Please take your temperature with this thermometer.",
        ur: "ابھی تین مریض انتظار میں ہیں، اس لیے تقریباً بیس منٹ میں آپ کو بلائیں گے۔ تب تک تھرمامیٹر سے بخار ناپ لیں۔",
        sd: "هينئر ٽي مريض انتظار ۾ آهن، تنهنڪري لڳ ڀڳ ويھ منٽن ۾ سڏينداسين. تيسين ٿرماميٽر سان بخار ماپي وٺو.",
      },
      {
        speaker: "Rina",
        speakerJp: "りな",
        role: "lead",
        jp: "はい。あの、診察[しんさつ]の後[あと]で、薬[くすり]はここで買[か]えますか。",
        romaji:
          "Hai. Ano, shinsatsu no ato de, kusuri wa koko de kaemasu ka.",
        en: "Okay. Um, after the exam, can I buy the medicine right here?",
        ur: "جی۔ معائنے کے بعد کیا دوائی یہیں سے مل جائے گی؟",
        sd: "ها. معائني کان پوءِ ڇا دوا هتان ئي ملي ويندي؟",
      },
      {
        speaker: "Reception",
        speakerJp: "受付",
        role: "partner",
        jp: "処方箋[しょほうせん]をお渡[わた]ししますので、隣[となり]の建物[たてもの]の一階[いっかい]にある薬局[やっきょく]へ行[い]ってください。",
        romaji:
          "Shohōsen o o-watashi shimasu no de, tonari no tatemono no ikkai ni aru yakkyoku e itte kudasai.",
        en: "We'll give you a prescription, so please go to the pharmacy on the first floor of the building next door.",
        ur: "ہم آپ کو نسخہ دیں گے، تو ساتھ والی عمارت کی پہلی منزل پر واقع فارمیسی چلی جائیے گا۔",
        sd: "اسين توهان کي نسخو ڏينداسين، تنهنڪري ڀر واري عمارت جي پهرين منزل تي دواخاني ۾ وڃجو.",
      },
      {
        speaker: "Rina",
        speakerJp: "りな",
        role: "lead",
        jp: "隣[となり]の薬局[やっきょく]ですね。よくわかりました。どうもありがとうございます。",
        romaji:
          "Tonari no yakkyoku desu ne. Yoku wakarimashita. Dōmo arigatō gozaimasu.",
        en: "The pharmacy next door, got it. Thank you very much.",
        ur: "ساتھ والی فارمیسی، سمجھ گئی۔ بہت بہت شکریہ۔",
        sd: "ڀر وارو دواخانو، سمجهي ويس. تمام گھڻي مهرباني.",
      },
    ],
    vocabNotes: [
      { word: "健康保険証", reading: "けんこうほけんしょう", meaning: "health insurance card" },
      { word: "問診票", reading: "もんしんひょう", meaning: "medical intake questionnaire" },
      { word: "体温計", reading: "たいおんけい", meaning: "thermometer" },
      { word: "処方箋", reading: "しょほうせん", meaning: "medical prescription" },
      { word: "薬局", reading: "やっきょく", meaning: "pharmacy" },
    ],
    questions: [
      {
        question: "About how long will Rina wait before seeing the doctor?",
        options: [
          "5 minutes",
          "About 20 minutes",
          "1 hour",
          "Until tomorrow morning",
        ],
        answerIndex: 1,
        explanation:
          "The receptionist notes 3 people are waiting, so roughly 20 minutes (二十分ほど).",
      },
      {
        question: "Where should Rina pick up her medicine afterward?",
        options: [
          "At the clinic reception desk",
          "At the station kiosk",
          "At the pharmacy on the 1st floor next door",
          "At her university office",
        ],
        answerIndex: 2,
        explanation:
          "She gets a prescription for the pharmacy on the 1st floor of the neighboring building (隣の建物の一階にある薬局).",
      },
    ],
  },
  {
    id: "c-n4-1",
    level: "N4",
    category: "Public Announcement",
    durationSec: 62,
    title: "Track 05 · Typhoon Rain & Train Delay Announcement",
    jpLabel: "電車の遅延アナウンス",
    summary:
      "A station PA announcement followed by two coworkers deciding an alternate subway route during heavy summer rain.",
    lines: [
      {
        speaker: "PA Announcer",
        speakerJp: "駅アナウンス",
        role: "narrator",
        jp: "本日[ほんじつ]はＪＲ東線[じぇいあーるひがしせん]をご利[り]用[よう]いただき、誠[まこと]にありがとうございます。",
        romaji:
          "Honjitsu wa JR Higashi-sen o go-riyō itadaki, makoto ni arigatō gozaimasu.",
        en: "Thank you very much for using the JR East Line today.",
        ur: "آج جے آر ایسٹ لائن استعمال کرنے کا تہِ دل سے شکریہ۔",
        sd: "اڄ جي آر ايسٽ لائين استعمال ڪرڻ لاءِ تمام گھڻي مهرباني.",
      },
      {
        speaker: "PA Announcer",
        speakerJp: "駅アナウンス",
        role: "narrator",
        jp: "ただいま強[つよ]い雨[あめ]と風[かぜ]の影響[えいきょう]により、一部[いちぶ]の区間[くかん]で運転[うんてん]を見合[みあ]わせております。",
        romaji:
          "Tadaima tsuyoi ame to kaze no eikyō ni yori, ichibu no kukan de unten o miawasete orimasu.",
        en: "Due to strong rain and wind, operations are currently suspended on some sections.",
        ur: "اس وقت تیز بارش اور ہوا کے باعث کچھ حصوں پر ٹرین سروس عارضی طور پر معطل ہے۔",
        sd: "هن وقت تيز مينهن ۽ هوا سبب ڪجهه حصن تي ٽرين سروس عارضي طور بند آهي.",
      },
      {
        speaker: "PA Announcer",
        speakerJp: "駅アナウンス",
        role: "narrator",
        jp: "新宿方面[しんじゅくほうめん]へお急[いそ]ぎのお客様[きゃくさま]は、地下[ちか]の地下鉄東西線[ちかてつとうざいせん]へお回[まわ]りください。",
        romaji:
          "Shinjuku hōmen e o-isogi no o-kyakusama wa, chika no Chikatetsu Tōzai-sen e o-mawari kudasai.",
        en: "Passengers in a hurry toward Shinjuku should transfer to the underground Tozai Subway Line.",
        ur: "شنجوکو کی طرف جلدی جانے والے مسافر زیرِ زمین توزائی سب وے لائن کی طرف چلے جائیں۔",
        sd: "شنجوڪو ڏانهن تڪڙ ۾ ويندڙ مسافر زيرِ زمين توزائي سب وي لائين ڏانهن وڃن.",
      },
      {
        speaker: "Yuta",
        speakerJp: "ゆうた",
        role: "lead",
        jp: "あちゃあ、やっぱり止[と]まっちゃったね。これから打[う]ち合[あ]わせがあるのに困[こま]ったなあ。",
        romaji:
          "Achā, yappari tomat-chatta ne. Kore kara uchiawase ga aru noni komatta nā.",
        en: "Oh no, it really stopped after all. We have a meeting coming up—this is trouble.",
        ur: "اوہ، آخرکار رک ہی گئی۔ ابھی ہماری میٹنگ بھی ہے، بڑی مشکل ہو گئی۔",
        sd: "اوھ، آخرڪار بيهجي ئي وئي. اڳيان اسان جي ميٽنگ به آهي، ڏکيائي ٿي پئي.",
      },
      {
        speaker: "Haruka",
        speakerJp: "はるか",
        role: "partner",
        jp: "大丈夫[だいじょうぶ]、まだ十分[じゅっぷん]ぐらい余裕[よゆう]があるよ。振替輸送[ふりかえゆそう]の切符[きっぷ]をもらえるみたい。",
        romaji:
          "Daijōbu, mada juppun gurai yoyū ga aru yo. Furikae yusō no kippu o moraeru mitai.",
        en: "It's okay, we still have about 10 minutes to spare. Looks like we can get a transfer ticket.",
        ur: "فکر نہ کرو، ابھی تقریباً دس منٹ کی گنجائش ہے۔ لگتا ہے متبادل سفر کا ٹکٹ مل جائے گا۔",
        sd: "فڪر نه ڪر، اڃا لڳ ڀڳ ڏھ منٽ آهن. لڳي ٿو متبادل سفر جو ٽڪيٽ ملي ويندو.",
      },
      {
        speaker: "Yuta",
        speakerJp: "ゆうた",
        role: "lead",
        jp: "本当[ほんとう]？でも改札[かいさつ]の前[まえ]に長[なが]い行列[ぎょうれつ]ができているから、ＩＣカードのまま乗[の]ろうか。",
        romaji:
          "Hontō? Demo kaisatsu no mae ni nagai gyōretsu ga dekite iru kara, IC kādo no mama norō ka.",
        en: "Really? But there's a long line at the ticket gate, so why don't we just tap our IC cards?",
        ur: "سچ میں؟ لیکن ٹکٹ گیٹ کے سامنے لمبی قطار لگی ہے، کیوں نہ آئی سی کارڈ سے ہی سفر کر لیں؟",
        sd: "سچ؟ پر ٽڪيٽ گيٽ اڳيان ڊگهي قطار لڳل آهي، ڇو نه آءِ سي ڪارڊ سان ئي هلي پئون؟",
      },
      {
        speaker: "Haruka",
        speakerJp: "はるか",
        role: "partner",
        jp: "そうだね、二百円[にひゃくえん]しか違[ちが]わないし、時間[じかん]のほうが大事[だいじ]だよね。",
        romaji:
          "Sō da ne, nihyaku-en shika chigawanai shi, jikan no hō ga daiji da yo ne.",
        en: "True, it's only a 200-yen difference, and time is more important.",
        ur: "ہاں ٹھیک ہے، صرف دو سو ین کا فرق ہے، وقت زیادہ قیمتی ہے۔",
        sd: "ها صحيح آهي، رڳو ٻه سؤ ين جو فرق آهي، وقت وڌيڪ قيمتي آهي.",
      },
      {
        speaker: "Yuta",
        speakerJp: "ゆうた",
        role: "lead",
        jp: "先[さき]にクライアントへ「雨[あめ]で少[すこ]し遅[おく]れるかもしれません」と連絡[れんらく]しておいたほうがいいかな。",
        romaji:
          "Saki ni kuraianto e 'ame de sukoshi okureru kamo shiremasen' to renraku shite oita hō ga ii kana.",
        en: "Should I message the client in advance saying we might be a little late because of the rain?",
        ur: "کیا بہتر ہوگا کہ پہلے کلائنٹ کو پیغام بھیج دوں کہ بارش کی وجہ سے تھوڑی دیر ہو سکتی ہے؟",
        sd: "ڇا بهتر ٿيندو ته اڳواٽ ڪلائنٽ کي اطلاع ڏيان ته مينهن سبب ٿوري دير ٿي سگهي ٿي؟",
      },
      {
        speaker: "Haruka",
        speakerJp: "はるか",
        role: "partner",
        jp: "うん、そうしよう。東西線[とうざいせん]ならあと十五分[じゅうごふん]で着[つ]くはずだよ。",
        romaji:
          "Un, sō shiyō. Tōzai-sen nara ato jūgo-fun de tsuku hazu da yo.",
        en: "Yeah, let's do that. With the Tozai Line we should arrive in 15 minutes.",
        ur: "ہاں، ایسا ہی کرو۔ توزائی لائن سے تو پندرہ منٹ میں پہنچ جانا چاہیے۔",
        sd: "ها، ائين ئي ڪر. توزائي لائين سان پندرنهن منٽن ۾ پهچي وڃڻ گھرجي.",
      },
      {
        speaker: "Yuta",
        speakerJp: "ゆうた",
        role: "lead",
        jp: "了解[りょうかい]、今[いま]メッセージを送[おく]ったよ。じゃあ、エスカレーターのほうへ急[いそ]ごう！",
        romaji:
          "Ryōkai, ima messēji o okutta yo. Jā, esukarētā no hō e isogō!",
        en: "Roger, I just sent the message. Okay, let's hurry toward the escalator!",
        ur: "ٹھیک ہے، ابھی پیغام بھیج دیا ہے۔ چلو اب ایسکیلیٹر کی طرف تیزی سے چلتے ہیں!",
        sd: "ٺيڪ آهي، هينئر پيغام موڪلي ڇڏيو اٿم. هل ته هاڻي ايسڪيليٽر ڏانهن تڪڙا هلون!",
      },
    ],
    vocabNotes: [
      { word: "運転を見合わせる", reading: "うんてんをみあわせる", meaning: "to temporarily suspend train service" },
      { word: "振替輸送", reading: "ふりかえゆそう", meaning: "alternative route transfer during disruption" },
      { word: "行列", reading: "ぎょうれつ", meaning: "queue / long line" },
      { word: "打ち合わせ", reading: "うちあわせ", meaning: "business meeting / briefing" },
      { word: "連絡しておく", reading: "れんらくしておく", meaning: "to contact in advance" },
    ],
    questions: [
      {
        question: "Why did JR East Line suspend operations?",
        options: [
          "Scheduled midnight maintenance",
          "Heavy rain and strong wind",
          "A festival parade near Shinjuku",
          "Power outage at the subway",
        ],
        answerIndex: 1,
        explanation:
          "The announcement states: 強い雨と風の影響により (due to strong rain and wind).",
      },
      {
        question: "Why did Yuta and Haruka skip getting a paper transfer ticket?",
        options: [
          "They forgot their wallets",
          "They wanted to walk instead",
          "The queue was long and using their IC card saves time",
          "The Tozai Line was also closed",
        ],
        answerIndex: 2,
        explanation:
          "Haruka agrees time is more important than 200 yen since a long queue formed at the ticket gate.",
      },
    ],
  },
  {
    id: "c-n4-2",
    level: "N4",
    category: "Part-Time Work",
    durationSec: 61,
    title: "Track 06 · Part-Time Cafe Shift Swap",
    jpLabel: "バイトのシフト相談",
    summary:
      "A university student calls a coworker at a bakery cafe to swap Friday's evening shift and explain closing checklist duties.",
    lines: [
      {
        speaker: "Daiki",
        speakerJp: "だいき",
        role: "lead",
        jp: "もしもし、ミホちゃん？今[いま]、少[すこ]し話[はな]してもいいかな。",
        romaji: "Moshimoshi, Miho-chan? Ima, sukoshi hanashite mo ii kana.",
        en: "Hello, Miho? Is now a good time to talk for a moment?",
        ur: "ہیلو میہو؟ کیا ابھی تھوڑی بات کر سکتے ہیں؟",
        sd: "هيلو ميهو؟ ڇا هينئر ٿوري دير ڳالهائي سگهجي ٿو؟",
      },
      {
        speaker: "Miho",
        speakerJp: "みほ",
        role: "partner",
        jp: "うん、ちょうど休憩[きゅうけい]に入[はい]ったところだよ。どうしたの？",
        romaji: "Un, chōdo kyūkei ni haitta tokoro da yo. Dō shita no?",
        en: "Yeah, I just started my break. What's up?",
        ur: "ہاں، میں ابھی بریک پر ہی آئی ہوں۔ کیا بات ہے؟",
        sd: "ها، بس هينئر ئي وقفي ۾ آئي آهيان. ڇا ڳالھ آهي؟",
      },
      {
        speaker: "Daiki",
        speakerJp: "だいき",
        role: "lead",
        jp: "実[じつ]は、来週[らいしゅう]の金曜日[きんようび]の夜[よる]なんだけど、大学[だいがく]のゼミの発表[はっぴょう]が入[はい]ってしまって…。",
        romaji:
          "Jitsu wa, raishū no kin'yōbi no yoru nan da kedo, daigaku no zemi no happyō ga haitte shimatte...",
        en: "Actually, next Friday evening, a university seminar presentation unexpectedly got scheduled...",
        ur: "دراصل، اگلے جمعہ کی شام یونیورسٹی کے سیمینار کی پریزنٹیشن آ گئی ہے...",
        sd: "اصل ۾، ايندڙ جمعي جي شام يونيورسٽي جي سيمينار جي پريزنٽيشن اچي وئي آهي...",
      },
      {
        speaker: "Miho",
        speakerJp: "みほ",
        role: "partner",
        jp: "ああ、来週[らいしゅう]の金曜[きんよう]ね。たしか五時[ごじ]から九時[くじ]までのシフトだったよね。",
        romaji:
          "Ā, raishū no kin'yō ne. Tashika go-ji kara ku-ji made no shifuto datta yo ne.",
        en: "Ah, next Friday. If I remember right, that's the 5:00 to 9:00 PM shift.",
        ur: "اچھا، اگلا جمعہ۔ غالباً وہ ۵ سے ۹ بجے والی شفٹ تھی نا؟",
        sd: "اڇا، ايندڙ جمعو. خيال اٿم ته ۵ کان ۹ وڳي تائين واري شفٽ هئي نه؟",
      },
      {
        speaker: "Daiki",
        speakerJp: "だいき",
        role: "lead",
        jp: "そう。それで、もし都合[つごう]がよければ、その日[ひ]と次[つぎ]の日曜日[にちようび]を交代[こうたい]してもらえないかな。",
        romaji:
          "Sō. Sore de, moshi tsugō ga yokereba, sono hi to tsugi no nichiyōbi o kōtai shite moraenai kana.",
        en: "Right. So if it works for you, could we swap that day with the following Sunday?",
        ur: "جی۔ تو اگر آپ کو سہولت ہو تو کیا اس دن کو اگلے اتوار سے تبدیل کر سکتی ہیں؟",
        sd: "ها. تنهنڪري جيڪڏهن توهان کي سهولت هجي ته ڇا ان ڏينهن کي ايندڙ آچر سان مٽائي سگهو ٿا؟",
      },
      {
        speaker: "Miho",
        speakerJp: "みほ",
        role: "partner",
        jp: "えっと、金曜日[きんようび]の夜[よる]は空[あ]いているから大丈夫[だいじょうぶ]だよ。ちょうど日曜日[にちようび]は家族[かぞく]と出[で]かけたかったところなんだ。",
        romaji:
          "Etto, kin'yōbi no yoru wa aite iru kara daijōbu da yo. Chōdo nichiyōbi wa kazoku to dekaketakatta tokoro nan da.",
        en: "Let's see, Friday night is open for me so that's fine! I actually wanted to go out with my family on Sunday.",
        ur: "جمعہ کی رات تو میں فارغ ہوں اس لیے کوئی مسئلہ نہیں۔ اتفاق سے اتوار کو مجھے گھر والوں کے ساتھ باہر جانا تھا۔",
        sd: "جمعي جي رات ته آءٌ واندي آهيان تنهنڪري ٺيڪ آهي. اتفاق سان آچر تي مون کي گهر وارن سان ٻاهر وڃڻو هو.",
      },
      {
        speaker: "Daiki",
        speakerJp: "だいき",
        role: "lead",
        jp: "えっ、本当[ほんとう]に？すごく助[たす]かるよ！店長[てんちょう]には僕[ぼく]から説明[せつめい]しておくね。",
        romaji:
          "E', hontō ni? Sugoku tasukaru yo! Tenchō ni wa boku kara setsumei shite oku ne.",
        en: "Really? You're saving me! I'll explain it to the store manager myself.",
        ur: "سچ؟ آپ نے بہت بڑی مشکل آسان کر دی! مینیجر کو میں خود سمجھا دوں گا۔",
        sd: "سچ؟ توهان ته وڏي مدد ڪري ڇڏي! مئنيجر کي آءٌ پاڻ ٻڌائي ڇڏيندس.",
      },
      {
        speaker: "Miho",
        speakerJp: "みほ",
        role: "partner",
        jp: "うん、お願い[ねが]い。ただ、金曜日[きんようび]は閉店[へいてん]前[まえ]にコーヒー豆[まめ]の在庫[ざいこ]をチェックするんだっけ？",
        romaji:
          "Un, onegai. Tada, kin'yōbi wa heiten mae ni kōhī-mame no zaiko o chekku suru ndakke?",
        en: "Sure, please do. Wait, on Fridays do we check the coffee bean inventory before closing?",
        ur: "ٹھیک ہے، کہہ دینا۔ ویسے کیا جمعہ کو دکان بند کرنے سے پہلے کافی بینز کا اسٹاک چیک کرنا ہوتا ہے؟",
        sd: "ٺيڪ آهي، ٻڌائي ڇڏجو. پر ڇا جمعي تي بند ڪرڻ کان اڳ ڪافي جي داڻن جو اسٽاڪ چيڪ ڪرڻو هوندو آهي؟",
      },
      {
        speaker: "Daiki",
        speakerJp: "だいき",
        role: "lead",
        jp: "よく覚[おぼ]えてるね！冷蔵庫[れいぞうこ]の横[よこ]のメモに数[かず]を書[か]けば終[お]わりだよ。",
        romaji:
          "Yoku oboeteru ne! Reizōko no yoko no memo ni kazu o kakeba owari da yo.",
        en: "Good memory! You just write the numbers on the note next to the fridge and you're done.",
        ur: "شاباش، خوب یاد ہے! فریج کے برابر لگے کاغذ پر تعداد لکھ دیں تو کام پورا ہو جاتا ہے۔",
        sd: "واھ، سٺو ياد اٿئي! فرج جي ڀرسان لڳل پرچي تي انگ لکي ڇڏبو آهي بس.",
      },
      {
        speaker: "Miho",
        speakerJp: "みほ",
        role: "partner",
        jp: "了解[りょうかい]。じゃ、ゼミの発表[はっぴょう]がんばってね。また明日[あした]バイトで！",
        romaji:
          "Ryōkai. Ja, zemi no happyō ganbatte ne. Mata ashita baito de!",
        en: "Got it. Good luck with your seminar presentation! See you at work tomorrow.",
        ur: "سمجھ گئی۔ چلو سیمینار کی پریزنٹیشن کے لیے نیک خواہشات! کل کام پر ملتے ہیں۔",
        sd: "ٺيڪ آهي. سيمينار جي پريزنٽيشن لاءِ نيڪ تمنائون! سڀاڻي ڪم تي ملنداسين.",
      },
    ],
    vocabNotes: [
      { word: "ゼミ", reading: "ぜみ", meaning: "university seminar" },
      { word: "都合がいい", reading: "つごうがいい", meaning: "convenient / available" },
      { word: "交代する", reading: "こうたいする", meaning: "to swap / take turns" },
      { word: "在庫", reading: "ざいこ", meaning: "inventory / stock" },
      { word: "閉店", reading: "へいてん", meaning: "closing of a shop" },
    ],
    questions: [
      {
        question: "Why does Daiki want to trade his Friday shift?",
        options: [
          "He has a dentist appointment",
          "He got a university seminar presentation",
          "His family is visiting Tokyo",
          "He wants to attend a concert",
        ],
        answerIndex: 1,
        explanation:
          "Daiki explains: 大学のゼミの発表が入ってしまって (a university seminar presentation was scheduled).",
      },
      {
        question: "What special Friday closing task does Miho ask about?",
        options: [
          "Cleaning the outdoor patio",
          "Counting cash registers",
          "Checking the coffee bean inventory",
          "Baking bread for Saturday",
        ],
        answerIndex: 2,
        explanation:
          "She asks if Friday includes checking coffee bean stock (コーヒー豆の在庫をチェック).",
      },
    ],
  },
  {
    id: "c-n4-3",
    level: "N4",
    category: "Travel & Hospitality",
    durationSec: 63,
    title: "Track 07 · Hakone Ryokan Reservation Call",
    jpLabel: "旅館の予約電話",
    summary:
      "A guest calls a traditional inn in Hakone to adjust check-in time, request a non-seafood meal option, and ask about the shuttle bus.",
    lines: [
      {
        speaker: "Inn Staff",
        speakerJp: "旅館スタッフ",
        role: "partner",
        jp: "お電話[でんわ]ありがとうございます。箱根[はこね]「もみじ旅館[りょかん]」でございます。",
        romaji:
          "O-denwa arigatō gozaimasu. Hakone 'Momiji Ryokan' de gozaimasu.",
        en: "Thank you for calling. This is Momiji Ryokan in Hakone.",
        ur: "کال کرنے کا شکریہ۔ ہاکونے کے مومیجی ریوکان (روایتی ہوٹل) سے بات کر رہے ہیں۔",
        sd: "فون ڪرڻ جي مهرباني. هاڪوني جي موميجي ريوڪان هوٽل مان ڳالهايون پيا.",
      },
      {
        speaker: "Kenta",
        speakerJp: "けんた",
        role: "lead",
        jp: "来月[らいげつ]十日[とおか]に二名[にめい]で予約[よやく]している高橋[たかはし]と申[もう]します。確認[かくにん]をお願い[ねが]いしたいのですが。",
        romaji:
          "Raigetsu tōka ni nimei de yoyaku shite iru Takahashi to mōshimasu. Kakunin o onegai shitai no desu ga.",
        en: "My name is Takahashi, booked for two guests on the 10th of next month. I'd like to confirm a few details.",
        ur: "میرا نام تاکاہاشی ہے، اگلے مہینے کی ۱۰ تاریخ کو دو افراد کی بکنگ ہے۔ کچھ تفصیلات کی تصدیق کرنی تھی۔",
        sd: "منهنجو نالو تاڪاهاشي آهي، ايندڙ مهيني جي ۱۰ تاريخ لاءِ ٻن مهمانن جي بڪنگ آهي. ڪجهه تصديق ڪرڻي هئي.",
      },
      {
        speaker: "Inn Staff",
        speakerJp: "旅館スタッフ",
        role: "partner",
        jp: "高橋様[たかはしさま]ですね。ただいま確認[かくにん]いたしました。チェックインは午後三時[ごごさんじ]のご予定[よてい]ですね。",
        romaji:
          "Takahashi-sama desu ne. Tadaima kakunin itashimashita. Chekku-in wa gogo san-ji no go-yotei desu ne.",
        en: "Mr. Takahashi, yes. I have verified it. Check-in is scheduled for 3:00 PM.",
        ur: "تاکاہاشی صاحب، جی بالکل ریکارڈ مل گیا۔ چیک اِن دوپہر ۳ بجے کا طے ہے نا۔",
        sd: "تاڪاهاشي صاحب، جي بلڪل تصديق ٿي وئي. چيڪ ان منجهند ۳ وڳي مقرر آهي نه.",
      },
      {
        speaker: "Kenta",
        speakerJp: "けんた",
        role: "lead",
        jp: "それが、仕事[しごと]の関係[かんけい]で到着[とうちゃく]が四時[よじ]半[はん]ごろになりそうなんです。大丈夫[だいじょうぶ]でしょうか。",
        romaji:
          "Sore ga, shigoto no kankei de tōchaku ga yo-ji han goro ni narisō nan desu. Daijōbu deshō ka.",
        en: "Actually, due to work, it looks like we will arrive around 4:30. Would that be alright?",
        ur: "بات یہ ہے کہ کام کی وجہ سے شاید ساڑھے چار بجے پہنچیں۔ کیا یہ ٹھیک رہے گا؟",
        sd: "دراصل ڪم سبب شايد ساڍي چار وڳي پهچون. ڇا اهو ٺيڪ رهندو؟",
      },
      {
        speaker: "Inn Staff",
        speakerJp: "旅館スタッフ",
        role: "partner",
        jp: "はい、夕食[ゆうしょく]は六時[ろくじ]からですので、五時[ごじ]までにお越[こ]しいただければ問題[もんだい]ございません。",
        romaji:
          "Hai, yūshoku wa roku-ji kara desu no de, go-ji made ni okoshi itadakereba mondai gozaimasen.",
        en: "Yes, dinner starts at 6:00, so as long as you arrive by 5:00 there is no problem at all.",
        ur: "جی ہاں، رات کا کھانا ۶ بجے سے ہے، تو اگر ۵ بجے تک آ جائیں تو کوئی مسئلہ نہیں۔",
        sd: "ها، رات جي ماني ۶ وڳي کان آهي، تنهنڪري ۵ وڳي تائين اچي وڃو ته ڪو مسئلو ناهي.",
      },
      {
        speaker: "Kenta",
        speakerJp: "けんた",
        role: "lead",
        jp: "よかった。それから、連[つ]れの者[もの]がエビとカニのアレルギーなのですが、別[べつ]の料理[りょうり]に変[か]えられますか。",
        romaji:
          "Yokatta. Sorekara, tsure no mono ga ebi to kani no arerugī na no desu ga, betsu no ryōri ni kaeraremasu ka.",
        en: "Thank goodness. Also, my companion is allergic to shrimp and crab; can those be swapped for another dish?",
        ur: "شکر ہے۔ اس کے علاوہ میرے ساتھی کو جھینگے اور کیکڑے سے الرجی ہے، کیا کھانا تبدیل ہو سکتا ہے؟",
        sd: "شڪر آهي. ان کان سواءِ منهنجي ساٿي کي گينگي ۽ کيڪڙي کان الرجي آهي، ڇا ٻيو کاڌو ملي سگهي ٿو؟",
      },
      {
        speaker: "Inn Staff",
        speakerJp: "旅館スタッフ",
        role: "partner",
        jp: "かしこまりました。事前[じぜん]にご連絡[れんらく]いただけて助[たす]かります。お肉[にく]や野菜中心[やさいちゅうしん]のメニューに変更[へんこう]いたしますね。",
        romaji:
          "Kashikomarimashita. Jizen ni go-renraku itadakete tasukarimasu. Oniku ya yasai chūshin no menyū ni henkō itashimasu ne.",
        en: "Certainly. Letting us know in advance is very helpful. We'll change it to a meat and vegetable menu.",
        ur: "جی ضرور۔ پیشگی اطلاع دینے سے بڑی آسانی ہو گئی۔ ہم گوشت اور سبزیوں والا مینو کر دیں گے۔",
        sd: "جي بلڪل. اڳواٽ ٻڌائڻ سان وڏي آساني ٿي. اسين گوشت ۽ ڀاڄين وارو مينيو ڪري ڇڏينداسين.",
      },
      {
        speaker: "Kenta",
        speakerJp: "けんた",
        role: "lead",
        jp: "ありがとうございます。最後[さいご]に、箱根湯本駅[はこねゆもとえき]からの送迎バスは予約[よやく]が必要[ひつよう]ですか。",
        romaji:
          "Arigatō gozaimasu. Saigo ni, Hakone-Yumoto-eki kara no sōgei basu wa yoyaku ga hitsuyō desu ka.",
        en: "Thank you. Lastly, does the shuttle bus from Hakone-Yumoto Station require a reservation?",
        ur: "شکریہ۔ آخر میں یہ بتائیے کہ ہاکونے یوموتو اسٹیشن سے شٹل بس کے لیے بکنگ ضروری ہے؟",
        sd: "مهرباني. آخر ۾ ٻڌايو ته هاڪوني يوموتو اسٽيشن کان شٽل بس لاءِ بڪنگ گھرجي ڇا؟",
      },
      {
        speaker: "Inn Staff",
        speakerJp: "旅館スタッフ",
        role: "partner",
        jp: "はい、前日[ぜんじつ]までに一本[いっぽん]お電話[でんわ]ください。四時十分発[よじじゅっぷんはつ]のバスでお迎[むか]えにあがります。",
        romaji:
          "Hai, zenjitsu made ni ippon o-denwa kudasai. Yo-ji juppun hatsu no basu de o-mukae ni agarimasu.",
        en: "Yes, please give us a call by the day before. We will pick you up on the 4:10 bus.",
        ur: "جی، ایک دن پہلے تک فون کر دیجیے گا۔ ۴:۱۰ کی بس میں لینے آ جائیں گے۔",
        sd: "ها، هڪ ڏينهن اڳ تائين فون ڪري ڇڏجو. ۴:۱۰ واري بس تي وٺڻ اچي وينداسين.",
      },
      {
        speaker: "Kenta",
        speakerJp: "けんた",
        role: "lead",
        jp: "では前日[ぜんじつ]にまたご連絡[れんらく]します。よろしくお願[ねが]いいたします。",
        romaji:
          "Dewa zenjitsu ni mata go-renraku shimasu. Yoroshiku onegai itashimasu.",
        en: "Then I will contact you again the day before. Thank you very much.",
        ur: "تو پھر ایک دن پہلے دوبارہ رابطہ کروں گا۔ آپ کا بہت شکریہ۔",
        sd: "پوءِ هڪ ڏينهن اڳ وري رابطو ڪندس. تمام گھڻي مهرباني.",
      },
    ],
    vocabNotes: [
      { word: "到着", reading: "とうちゃく", meaning: "arrival" },
      { word: "アレルギー", reading: "あれるぎー", meaning: "allergy" },
      { word: "事前に", reading: "じぜんに", meaning: "in advance / beforehand" },
      { word: "送迎バス", reading: "そうげいばす", meaning: "shuttle / pick-up bus" },
      { word: "前日", reading: "ぜんじつ", meaning: "the day before" },
    ],
    questions: [
      {
        question: "Why must they change the dinner menu for Kenta's companion?",
        options: [
          "The companion is vegetarian",
          "The companion is allergic to shrimp and crab",
          "They do not like spicy food",
          "Dinner is served too late",
        ],
        answerIndex: 1,
        explanation: "Kenta states: 連れの者がエビとカニのアレルギーなのです.",
      },
      {
        question: "What should Kenta do to ride the 4:10 shuttle bus?",
        options: [
          "Buy a ticket from the driver",
          "Call the ryokan by the day before",
          "Wait at the north exit without calling",
          "Check in before 3:00 PM",
        ],
        answerIndex: 1,
        explanation:
          "The staff requests: 前日までに一本お電話ください (please call by the day before).",
      },
    ],
  },
  {
    id: "c-n4-4",
    level: "N4",
    category: "City Library & Study",
    durationSec: 59,
    title: "Track 08 · Library Book Return & Renewal Rules",
    jpLabel: "図書館での返却",
    summary:
      "At the municipal library counter, a reader learns why one overdue book cannot be extended while another can be renewed online.",
    lines: [
      {
        speaker: "Librarian",
        speakerJp: "司書",
        role: "partner",
        jp: "こんにちは。本[ほん]のご返却[へんきゃく]ですか、それとも貸出[かしだし]でしょうか。",
        romaji:
          "Konnichiwa. Hon no go-henkyaku desu ka, soretomo kashidashi deshō ka.",
        en: "Hello. Are you returning books, or checking some out?",
        ur: "ہیلو۔ کیا آپ کتابیں واپس کرنے آئے ہیں یا ادھار لینے؟",
        sd: "سلام. ڇا توهان ڪتاب واپس ڪرڻ آيا آهيو يا وٺڻ لاءِ؟",
      },
      {
        speaker: "Natsuki",
        speakerJp: "なつき",
        role: "lead",
        jp: "えっと、この三冊[さんさつ]のうち、一冊[いっさつ]だけ返[かえ]して、残[のこ]りの二冊[にさつ]を延長[えんちょう]したいのですが。",
        romaji:
          "Etto, kono sansatsu no uchi, issatsu dake kaeshite, nokori no nisatsu o enchō shitai no desu ga.",
        en: "Um, out of these three books, I'd like to return one and extend the remaining two.",
        ur: "جی، ان تین کتابوں میں سے صرف ایک واپس کرنی ہے اور باقی دو کی مدت بڑھوانی ہے۔",
        sd: "جي، هنن ٽن ڪتابن مان رڳو هڪ واپس ڪرڻو آهي ۽ باقي ٻن جي مدت وڌائڻي آهي.",
      },
      {
        speaker: "Librarian",
        speakerJp: "司書",
        role: "partner",
        jp: "ではお調[しら]べしますね。…すみません、こちらの『京都[きょうと]の歴史[れきし]』には次[つぎ]の予約[よやく]が入[はい]っています。",
        romaji:
          "Dewa o-shirabe shimasu ne... Sumimasen, kochira no 'Kyōto no Rekishi' ni wa tsugi no yoyaku ga haitte imasu.",
        en: "Let me check for you... I'm sorry, someone else has a reservation on 'History of Kyoto'.",
        ur: "میں چیک کرتا ہوں... معذرت، اس 'تاریخِ کیوٹو' کتاب پر اگلی بکنگ آ چکی ہے۔",
        sd: "آءٌ چيڪ ڪيان ٿو... معاف ڪجو، هن 'ڪيوٽو جي تاريخ' ڪتاب تي ايندڙ بڪنگ ٿيل آهي.",
      },
      {
        speaker: "Natsuki",
        speakerJp: "なつき",
        role: "lead",
        jp: "ああ、そうですか。予約[よやく]があると延長[えんちょう]できないんですね。",
        romaji: "Ā, sō desu ka. Yoyaku ga aru to enchō dekinai ndesu ne.",
        en: "Oh, really? So if there is a reservation, it cannot be extended.",
        ur: "اچھا! یعنی اگر کوئی بکنگ ہو تو مدت نہیں بڑھ سکتی۔",
        sd: "اڇا! يعني جيڪڏهن بڪنگ هجي ته مدت نٿي وڌي سگهي.",
      },
      {
        speaker: "Librarian",
        speakerJp: "司書",
        role: "partner",
        jp: "はい、その通[とお]りです。今日[きょう]が返却期限[へんきゃくきげん]ですので、こちらの二冊[にさつ]をお預[あず]かりしてもよろしいですか。",
        romaji:
          "Hai, sono tōri desu. Kyō ga henkyaku kigen desu no de, kochira no nisatsu o o-azukari shite mo yoroshii desu ka.",
        en: "Yes, that's right. Since today is the due date, may I collect these two books?",
        ur: "جی بالکل۔ آج واپسی کی آخری تاریخ ہے، تو کیا یہ دونوں کتابیں جمع کر لوں؟",
        sd: "ها، بلڪل. اڄ واپسي جي آخري تاريخ آهي، ته ڇا هي ٻئي ڪتاب جمع ڪري وٺان؟",
      },
      {
        speaker: "Natsuki",
        speakerJp: "なつき",
        role: "lead",
        jp: "はい、お願[ねが]いします。あ、最後[さいご]のページだけスマホで写[うつ]してもいいですか。",
        romaji:
          "Hai, onegai shimasu. A, saigo no pēji dake sumaho de utsushite mo ii desu ka.",
        en: "Yes, please. Oh, may I quickly photograph just the last page with my phone?",
        ur: "جی ہاں، لے لیجیے۔ اوہ، کیا صرف آخری صفحے کی تصویر فون سے کھینچ لوں؟",
        sd: "ها، مهرباني. اڙي، ڇا رڳو آخري صفحي جي تصوير فون سان ڪڍي سگهان ٿي؟",
      },
      {
        speaker: "Librarian",
        speakerJp: "司書",
        role: "partner",
        jp: "館内[かんない]での撮影[さつえい]はご遠慮[えんりょ]いただいておりますが、二階[にかい]のコピー機[き]なら一枚[いちまい]十円[じゅうえん]で使[つか]えますよ。",
        romaji:
          "Kannai de no satsuei wa go-enryo itadaite orimasu ga, nikai no kopī-ki nara ichimai jū-en de tsukaemasu yo.",
        en: "Photography inside the library isn't permitted, but the copy machine on the 2nd floor costs 10 yen per sheet.",
        ur: "لائبریری کے اندر تصویر کھینچنا منع ہے، البتہ دوسری منزل پر فوٹوکاپی مشین ۱۰ ین فی صفحہ دستیاب ہے۔",
        sd: "لائبريري اندر تصوير ڪڍڻ منع آهي، پر ٻي منزل تي فوٽوڪاپي مشين ۱۰ ين في ورق استعمال ڪري سگهو ٿا.",
      },
      {
        speaker: "Natsuki",
        speakerJp: "なつき",
        role: "lead",
        jp: "わかりました。じゃ、その一ページだけコピーしてきます。あと、この一冊[いっさつ]はいつまで延長[えんちょう]できますか。",
        romaji:
          "Wakarimashita. Ja, sono ichi-pēji dake kopī shite kimasu. Ato, kono issatsu wa itsu made enchō dekimasu ka.",
        en: "Understood. Then I'll go copy that one page. Also, until when can this one book be extended?",
        ur: "سمجھ گئی۔ تو وہ ایک صفحہ کاپی کر لاتی ہوں۔ اور یہ ایک کتاب کب تک بڑھائی جا سکتی ہے؟",
        sd: "سمجهي ويس. پوءِ اهو هڪ صفحو ڪاپي ڪري اچان ٿي. ۽ هي هڪ ڪتاب ڪيسين وڌائي سگهجي ٿو؟",
      },
      {
        speaker: "Librarian",
        speakerJp: "司書",
        role: "partner",
        jp: "本日[ほんじつ]からさらに二週間[にしゅうかん]、来月[らいげつ]の五日[いつか]までです。次[つぎ]からはホームページからも手続き[てつづき]できますよ。",
        romaji:
          "Honjitsu kara sarani nishūkan, raigetsu no itsuka made desu. Tsugi kara wa hōmupēji kara mo tetsuzuki dekimasu yo.",
        en: "Another two weeks from today, until the 5th of next month. Next time you can also renew it on our website.",
        ur: "آج سے مزید دو ہفتے یعنی اگلے مہینے کی ۵ تاریخ تک۔ آئندہ آپ ہماری ویب سائٹ سے بھی تجدید کر سکتی ہیں۔",
        sd: "اڄ کان وڌيڪ ٻه هفتا، ايندڙ مهيني جي ۵ تاريخ تائين. آئينده ويب سائيٽ تان به واڌ ڪري سگهو ٿا.",
      },
      {
        speaker: "Natsuki",
        speakerJp: "なつき",
        role: "lead",
        jp: "家[いえ]からできるのは助[たす]かりますね。二階[にかい]へ行[い]ったらすぐ戻[もど]ります。",
        romaji:
          "Ie kara dekiru no wa tasukarimasu ne. Nikai e ittara sugu modorimasu.",
        en: "Being able to do it from home is super helpful. I'll go to the second floor and come right back.",
        ur: "گھر بیٹھے یہ سہولت بہت عمدہ ہے۔ دوسری منزل سے ابھی واپس آتی ہوں۔",
        sd: "گھر ويٺي اهو ڪم ٿي وڃڻ تمام سٺو آهي. ٻي منزل تي وڃي هينئر موٽان ٿي.",
      },
    ],
    vocabNotes: [
      { word: "返却期限", reading: "へんきゃくきげん", meaning: "return due date" },
      { word: "延長する", reading: "えんちょうする", meaning: "to extend / renew" },
      { word: "撮影", reading: "さつえい", meaning: "photography / filming" },
      { word: "手続き", reading: "てつづき", meaning: "procedure / paperwork" },
    ],
    questions: [
      {
        question: "Why can't 'History of Kyoto' be renewed?",
        options: [
          "It is already overdue by a month",
          "Another patron has reserved it",
          "History books can never be renewed",
          "Natsuki lost her library card",
        ],
        answerIndex: 1,
        explanation:
          "The librarian notes: 次の予約が入っています (someone else reserved it).",
      },
      {
        question: "How does Natsuki end up saving the last page?",
        options: [
          "By taking a smartphone photo",
          "By handwriting notes",
          "By using the 10-yen copier on the 2nd floor",
          "By borrowing the book anyway",
        ],
        answerIndex: 2,
        explanation:
          "Photos are disallowed, so she decides to copy that one page on the 2nd floor copier.",
      },
    ],
  },
  {
    id: "c-n3-1",
    level: "N3",
    category: "Workplace & Meetings",
    durationSec: 65,
    title: "Track 09 · Hybrid Schedule & Project Deadline Shift",
    jpLabel: "会議の予定変更",
    summary:
      "Two colleagues discuss moving a client presentation due to delayed survey results, remote attendance, and dividing report slides.",
    lines: [
      {
        speaker: "Sato",
        speakerJp: "佐藤",
        role: "partner",
        jp: "高橋[たかはし]さん、来週火曜日[らいしゅうかようび]の企画会議[きかくかいぎ]の件[けん]なんですが、少[すこ]し相談[そうだん]があります。",
        romaji:
          "Takahashi-san, raishū kayōbi no kikaku kaigi no ken nan desu ga, sukoshi sōdan ga arimasu.",
        en: "Takahashi, regarding next Tuesday's planning meeting, I have something to consult with you about.",
        ur: "تاکاہاشی صاحب، اگلے منگل کی پلاننگ میٹنگ کے سلسلے میں تھوڑا مشورہ کرنا تھا۔",
        sd: "تاڪاهاشي صاحب، ايندڙ اڱاري جي پلاننگ ميٽنگ بابت ٿورو صلاح مشورو ڪرڻو هو.",
      },
      {
        speaker: "Takahashi",
        speakerJp: "高橋",
        role: "lead",
        jp: "はい、何[なん]でしょうか。資料[しりょう]の提出期限[ていしゅつきげん]についてですか。",
        romaji:
          "Hai, nan deshō ka. Shiryō no teishutsu kigen ni tsuite desu ka.",
        en: "Yes, what is it? Is it about the submission deadline for the slides?",
        ur: "جی فرمائیے۔ کیا دستاویزات جمع کرانے کی آخری تاریخ کے بارے میں ہے؟",
        sd: "جي ٻڌايو. ڇا مواد جمع ڪرائڻ جي آخري تاريخ بابت آهي؟",
      },
      {
        speaker: "Sato",
        speakerJp: "佐藤",
        role: "partner",
        jp: "ええ。アンケートの集計結果[しゅうけいけっか]が思[おも]ったより遅[おく]れていて、月曜日[げつようび]の夕方[ゆうがた]まで届[とど]かないそうなんです。",
        romaji:
          "Ee. Ankēto no shūkei kekka ga omotta yori okurete ite, getsuyōbi no yūgata made todokanai sō nan desu.",
        en: "Yes. The survey tally results are slower than expected and apparently won't arrive until Monday evening.",
        ur: "جی ہاں۔ سروے کے نتائج توقع سے زیادہ تاخیر کا شکار ہیں اور پیر کی شام تک نہیں پہنچ سکیں گے۔",
        sd: "ها. سروي جا نتيجا اميد کان وڌيڪ دير سان اچي رهيا آهن ۽ سومر جي شام تائين نه پهچندا.",
      },
      {
        speaker: "Takahashi",
        speakerJp: "高橋",
        role: "lead",
        jp: "なるほど、それだと火曜日[かようび]の朝一[あさいち]に説明[せつめい]するのは厳[きび]しいですね。木曜日[もくようび]に延[の]ばせませんか。",
        romaji:
          "Naruhodo, sore da to kayōbi no asaichi ni setsumei suru no wa kibishii desu ne. Mokuyōbi ni nobasemasen ka.",
        en: "I see, in that case presenting first thing Tuesday morning would be tough. Could we push it to Thursday?",
        ur: "اچھا، تب تو منگل کی صبح پہلی فرصت میں پیش کرنا مشکل ہوگا۔ کیا جمعرات تک آگے بڑھایا جا سکتا ہے؟",
        sd: "اڇا، پوءِ ته اڱاري صبح جو پهرين وڳي پيش ڪرڻ ڏکيو ٿيندو. ڇا خميس تائين وڌائي سگهون ٿا؟",
      },
      {
        speaker: "Sato",
        speakerJp: "佐藤",
        role: "partner",
        jp: "部長[ぶちょう]に確認[かくにん]したところ、木曜日[もくようび]の午後[ごご]二時[にじ]なら大丈夫[だいじょうぶ]だそうです。ただ、大阪支社[おおさかししゃ]はオンライン参加[さんか]になります。",
        romaji:
          "Buchō ni kakunin shita tokoro, mokuyōbi no gogo ni-ji nara daijōbu da sō desu. Tada, Ōsaka shisha wa onrain sanka ni narimasu.",
        en: "I checked with the department head and Thursday at 2:00 PM works. However, the Osaka branch will join online.",
        ur: "میں نے ڈپارٹمنٹ ہیڈ سے پوچھا تھا، جمعرات دوپہر ۲ بجے ٹھیک رہے گا۔ البتہ اوساکا برانچ آن لائن شریک ہوگی۔",
        sd: "مون ڊپارٽمينٽ هيڊ کان پڇيو هو، خميس منجهند ۲ وڳي ٺيڪ رهندو. البت اوساڪا برانچ آن لائن شرڪت ڪندي.",
      },
      {
        speaker: "Takahashi",
        speakerJp: "高橋",
        role: "lead",
        jp: "わかりました。では、私[わたし]はグラフのページを作成[さくせい]しつつ、接続[せつぞく]テストの予約[よやく]も入[い]れておきます。",
        romaji:
          "Wakarimashita. Dewa, watashi wa gurafu no pēji o sakusei shitsutsu, setsuzoku tesuto no yoyaku mo irete okimasu.",
        en: "Got it. Then while building the chart slides, I'll also schedule a connection test.",
        ur: "سمجھ گیا۔ تو میں گراف کے صفحات بناتے ہوئے کنکشن ٹیسٹ کا وقت بھی طے کر لوں گا۔",
        sd: "سمجهي ويس. پوءِ آءٌ گراف وارا صفحا ٺاهيندي ڪنيڪشن ٽيسٽ جي بڪنگ به ڪري ڇڏيندس.",
      },
      {
        speaker: "Sato",
        speakerJp: "佐藤",
        role: "partner",
        jp: "助[たす]かります。そういえば、先週[せんしゅう]共有[きょうゆう]した改善案[かいぜんあん]も今回[こんかい]の発表[はっぴょう]に入[い]れたほうがいいでしょうか。",
        romaji:
          "Tasukarimasu. Sō ieba, senshū kyōyū shita kaizen-an mo konkai no happyō ni ireta hō ga ii deshō ka.",
        en: "Much appreciated. By the way, should we include the improvement proposal shared last week in this presentation too?",
        ur: "بہت شکریہ۔ ویسے کیا پچھلے ہفتے شیئر کی گئی بہتری کی تجویز بھی اس پریزنٹیشن میں شامل کر لیں؟",
        sd: "وڏي مهرباني. باقي ڇا گذريل هفتي شيئر ڪيل بهتري واري تجويز به هن پريزنٽيشن ۾ شامل ڪجي؟",
      },
      {
        speaker: "Takahashi",
        speakerJp: "高橋",
        role: "lead",
        jp: "ええ、そのほうが話[はなし]が具体的[ぐたいてき]になりますね。ただ、時間[じかん]が限[かぎ]られているので、要点[ようてん]だけ三[みっ]つに絞[しぼ]りましょう。",
        romaji:
          "Ee, sono hō ga hanashi ga gutaiteki ni narimasu ne. Tada, jikan ga kagira rete iru no de, yōten dake mittsu ni shiborimashō.",
        en: "Yes, that makes the discussion much more concrete. However, since time is limited, let's narrow it to just three key points.",
        ur: "جی بالکل، اس سے بات زیادہ واضح ہو جائے گی۔ البتہ وقت محدود ہے اس لیے صرف تین اہم نکات تک محدود رکھتے ہیں۔",
        sd: "ها، ان سان ڳالھ وڌيڪ چٽي ٿيندي. البت وقت گھٽ آهي، تنهنڪري رڳو ٽن مکيه نقطن تائين محدود رکون.",
      },
      {
        speaker: "Sato",
        speakerJp: "佐藤",
        role: "partner",
        jp: "賛成[さんせい]です。では水曜日[すいようび]の昼[ひる]までに下書[したが]きを送[おく]りますので、一度[いちど]目[め]を通[とお]していただけますか。",
        romaji:
          "Sansei desu. Dewa suiyōbi no hiru made ni shitagaki o okurimasu no de, ichido me o tōshite itadakemasu ka.",
        en: "Agreed. I'll send the draft by Wednesday noon, so could you please look it over once?",
        ur: "متفق ہوں۔ تو بدھ کی دوپہر تک مسودہ بھیج دوں گا، براہِ کرم ایک نظر دیکھ لیجیے گا۔",
        sd: "بلڪل متفق. پوءِ اربع جي منجهند تائين مسودو موڪليندس، مهرباني ڪري هڪ نظر ڏسي ڇڏجو.",
      },
      {
        speaker: "Takahashi",
        speakerJp: "高橋",
        role: "lead",
        jp: "もちろん、水曜[すいよう]の午後[ごご]にチェックしてすぐ返信[へんしん]します。よろしくお願[ねが]いします。",
        romaji:
          "Mochiron, suiyō no gogo ni chekku shite sugu henshin shimasu. Yoroshiku onegai shimasu.",
        en: "Of course, I'll review it Wednesday afternoon and reply right away. Let's do our best.",
        ur: "بالکل، بدھ کی سہ پہر کو چیک کر کے فوراً جواب دوں گا۔ شکریہ۔",
        sd: "بلڪل، اربع جي منجهند کان پوءِ چيڪ ڪري فوري جواب ڏيندس. مهرباني.",
      },
    ],
    vocabNotes: [
      { word: "集計結果", reading: "しゅうけいけっか", meaning: "compiled / tally results" },
      { word: "改善案", reading: "かいぜんあん", meaning: "improvement proposal" },
      { word: "絞る", reading: "しぼる", meaning: "to narrow down" },
      { word: "目を通す", reading: "めをとおす", meaning: "to look over / skim through" },
      { word: "作成しつつ", reading: "さくせいしつつ", meaning: "while creating (formal)" },
    ],
    questions: [
      {
        question: "Why was the planning meeting moved from Tuesday to Thursday?",
        options: [
          "The department head is on vacation",
          "The survey tally results will not arrive until Monday evening",
          "The Osaka branch office lost internet",
          "Tuesday was a national holiday",
        ],
        answerIndex: 1,
        explanation:
          "Sato says survey tally results won't arrive until Monday evening, leaving no time before Tuesday morning.",
      },
      {
        question: "How will they handle last week's improvement proposal?",
        options: [
          "Skip it completely to save time",
          "Send it only after the meeting",
          "Include it, narrowed down to three key points",
          "Let the Osaka branch present all of it",
        ],
        answerIndex: 2,
        explanation:
          "Takahashi suggests narrowing it down to three key points (要点だけ三つに絞る).",
      },
    ],
  },
  {
    id: "c-n3-2",
    level: "N3",
    category: "Store Announcement & Service",
    durationSec: 64,
    title: "Track 10 · Department Store Lost & Found + Counter Help",
    jpLabel: "百貨店の落とし物案内",
    summary:
      "After an in-store PA message about an umbrella, a shopper visits the service counter to report a misplaced card case and confirm ID checks.",
    lines: [
      {
        speaker: "PA Announcer",
        speakerJp: "館内放送",
        role: "narrator",
        jp: "お客様[きゃくさま]にお知[し]らせいたします。ただいま地下一階[ちかいっかい]の食品売[しょくひんう]り場[ば]にて、黒[くろ]い折[お]りたたみ傘[がさ]をお預[あず]かりしております。",
        romaji:
          "O-kyakusama ni o-shirase itashimasu. Tadaima chika ikkai no shokuhin uriba nite, kuroi oritatamigasa o o-azukari shite orimasu.",
        en: "Attention shoppers. We are currently holding a black folding umbrella found at the B1 food floor.",
        ur: "معزز صارفین، توجہ فرمائیں۔ تہہ خانے کی پہلی منزل فوڈ سیکشن سے ملی ایک کالی فولڈنگ چھتری ہمارے پاس محفوظ ہے۔",
        sd: "معزز خريدار، ڌيان ڏيو. زيرِ زمين پهرين منزل فوڊ سيڪشن مان مليل هڪ ڪاري فولڊنگ ڇٽي اسان وٽ محفوظ آهي.",
      },
      {
        speaker: "PA Announcer",
        speakerJp: "館内放送",
        role: "narrator",
        jp: "お心当[こころあ]たりのある方[かた]は、一階[いっかい]正面入口[しょうめんいりぐち]横[よこ]のサービスカウンターまでお越[こ]しくださいませ。",
        romaji:
          "O-kokoroatari no aru kata wa, ikkai shōmen iriguchi yoko no sābisu kauntā made o-koshi kudasaimase.",
        en: "If this sounds familiar, please come to the service counter next to the 1st-floor main entrance.",
        ur: "اگر کسی کی ہو تو براہِ کرم پہلی منزل کے مرکزی دروازے کے برابر سروس کاؤنٹر پر تشریف لائیں۔",
        sd: "جيڪڏهن ڪنهن جي هجي ته پهرين منزل جي مکيه دروازي ڀرسان سروس ڪائونٽر تي اچو.",
      },
      {
        speaker: "Shopper",
        speakerJp: "客",
        role: "lead",
        jp: "すみません、先[さき]ほど館内放送[かんないほうそう]を聞[き]いたのですが、傘[かさ]ではなく茶色[ちゃいろ]いカードケースを落[お]としてしまって…。",
        romaji:
          "Sumimasen, sakihodo kannai hōsō o kiita no desu ga, kasa de wa naku chairoi kādo kēsu o otoshite shimatte...",
        en: "Excuse me, I heard the announcement earlier, though rather than an umbrella, I dropped a brown card case...",
        ur: "معاف کیجیے، ابھی اعلان سنا تھا لیکن میری چھتری نہیں بلکہ بھورے رنگ کا کارڈ کیس گر گیا ہے۔",
        sd: "معاف ڪجو، هينئر اعلان ٻڌو پر ڇٽي نه بلڪه منهنجو ناسي رنگ جو ڪارڊ ڪيس ڪري پيو آهي.",
      },
      {
        speaker: "Staff",
        speakerJp: "店員",
        role: "partner",
        jp: "それはご心配[しんぱい]ですね。いつごろ、どのあたりでお気[き]づきになりましたか。",
        romaji:
          "Sore wa go-shinpai desu ne. Itsu goro, dono atari de o-kidzuki ni narimashita ka.",
        en: "That must be worrying. Around when and where did you notice it was missing?",
        ur: "یہ تو واقعی تشویش کی بات ہے۔ آپ کو کب اور کس جگہ احساس ہوا کہ وہ گم ہو گیا ہے؟",
        sd: "اهو ته واقعي پريشانيءَ جي ڳالھ آهي. توهان کي ڪڏهن ۽ ڪٿي خبر پئي؟",
      },
      {
        speaker: "Shopper",
        speakerJp: "客",
        role: "lead",
        jp: "三十分[さんじゅっぷん]ほど前[まえ]に、四階[よんかい]の紳士服売[しんしふくう]り場[ば]で会計[かいけい]した時[とき]まではポケットにあったはずです。",
        romaji:
          "Sanjuppun hodo mae ni, yonkai no shinshifuku uriba de kaikei shita toki made wa poketto ni atta hazu desu.",
        en: "About 30 minutes ago, it should still have been in my pocket when I paid on the 4th-floor menswear section.",
        ur: "تقریباً تیس منٹ پہلے چوتھی منزل پر مردانہ ملبوسات کے کاؤنٹر پر ادائیگی کے وقت جیب میں موجود تھا۔",
        sd: "لڳ ڀڳ ٽيھ منٽ اڳ چوٿين منزل تي مرداني ڪپڙن واري حصي ۾ بل ڏيڻ وقت کيسي ۾ هو.",
      },
      {
        speaker: "Staff",
        speakerJp: "店員",
        role: "partner",
        jp: "承知[しょうち]いたしました。今[いま]、四階[よんかい]と三階[さんかい]の休憩スペースに届[とど]いていないか内線[ないせん]で確[たし]かめますね。",
        romaji:
          "Shōchi itashimashita. Ima, yonkai to sankai no kyūkei supēsu ni todoite inai ka naisen de tashikamemasu ne.",
        en: "Understood. Let me call internally to check if it was turned in on the 4th floor or 3rd-floor lounge.",
        ur: "سمجھ گیا۔ میں ابھی انٹرنل فون کر کے چوتھی اور تیسری منزل کے آرام گاہ میں معلوم کرتا ہوں۔",
        sd: "سمجهي ويس. آءٌ هينئر اندروني فون ڪري چوٿين ۽ ٽين منزل جي ويهڻ واري جاءِ تي پڇان ٿو.",
      },
      {
        speaker: "Shopper",
        speakerJp: "客",
        role: "lead",
        jp: "お願[ねが]いします。中[なか]に電鉄[でんてつ]の定期券[ていきけん]と図書館[としょかん]のカードが入[はい]っているんです。",
        romaji:
          "Onegai shimasu. Naka ni dentetsu no teikiken to toshokan no kādo ga haitte iru ndesu.",
        en: "Please do. Inside are my commuter train pass and library card.",
        ur: "مہربانی ہوگی۔ اس کے اندر ٹرین کا ماہانہ پاس اور لائبریری کارڈ رکھا ہے۔",
        sd: "مهرباني ٿيندي. ان اندر ٽرين جو پاس ۽ لائبريري ڪارڊ پيل آهي.",
      },
      {
        speaker: "Staff",
        speakerJp: "店員",
        role: "partner",
        jp: "お待[ま]たせいたしました！四階[よんかい]のレジの横[よこ]で見[み]つかりました。ご本人確認[ほんにんかくにん]のため、お名前[なまえ]のわかるものをお見[み]せいただけますか。",
        romaji:
          "O-matase itashimashita! Yonkai no reji no yoko de mitsukarimashita. Go-honnin kakunin no tame, o-namae no wakaru mono o o-mise itadakemasu ka.",
        en: "Thank you for waiting! It was found next to the 4th-floor register. For identity verification, could you show something with your name?",
        ur: "انتظار کی معذرت! وہ چوتھی منزل کے کیش کاؤنٹر کے پاس مل گیا ہے۔ شناخت کی تصدیق کے لیے کوئی نام والا کارڈ دکھا دیجیے۔",
        sd: "انتظار لاءِ معذرت! اهو چوٿين منزل جي ڪيش ڪائونٽر ڀرسان ملي ويو آهي. سڃاڻپ لاءِ نالي وارو ڪارڊ ڏيکاريندا؟",
      },
      {
        speaker: "Shopper",
        speakerJp: "客",
        role: "lead",
        jp: "よかった！運転免許証[うんてんめんきょしょう]でも構[かま]いませんか。",
        romaji: "Yokatta! Unten menkyoshō de mo kamaimasen ka.",
        en: "What a relief! Would my driver's license be alright?",
        ur: "شکر خدا کا! کیا ڈرائیونگ لائسنس چلے گا؟",
        sd: "شڪر آهي! ڇا ڊرائيونگ لائسنس هلندو؟",
      },
      {
        speaker: "Staff",
        speakerJp: "店員",
        role: "partner",
        jp: "はい、結構[けっこう]です。こちらに届[とど]くまで五分[ごふん]ほどかかりますので、お掛[か]けになってお待[ま]ちください。",
        romaji:
          "Hai, kekkō desu. Kochira ni todoku made go-fun hodo kakarimasu no de, o-kake ni natte o-machi kudasai.",
        en: "Yes, that works fine. It'll take about 5 minutes to be brought down here, so please have a seat.",
        ur: "جی بالکل ٹھیک ہے۔ یہاں پہنچنے میں تقریباً پانچ منٹ لگیں گے، تب تک تشریف رکھیں۔",
        sd: "ها، بلڪل ٺيڪ آهي. هتي پهچڻ ۾ لڳ ڀڳ پنج منٽ لڳندا، تيسين ويهي انتظار ڪريو.",
      },
    ],
    vocabNotes: [
      { word: "お心当たり", reading: "おこころあたり", meaning: "having an idea / ringing a bell" },
      { word: "紳士服", reading: "しんしふく", meaning: "menswear" },
      { word: "内線", reading: "ないせん", meaning: "internal phone extension" },
      { word: "定期券", reading: "ていきけん", meaning: "commuter pass" },
      { word: "ご本人確認", reading: "ごほんにんかくにん", meaning: "identity verification" },
    ],
    questions: [
      {
        question: "What item was announced over the store PA system?",
        options: [
          "A brown card case",
          "A black folding umbrella",
          "A commuter train pass",
          "A red shopping bag",
        ],
        answerIndex: 1,
        explanation:
          "The announcement mentions a black folding umbrella (黒い折りたたみ傘) found on B1.",
      },
      {
        question: "Where was the shopper's brown card case actually found?",
        options: [
          "On the B1 food floor",
          "Next to the 4th-floor register",
          "In the 3rd-floor lounge",
          "Outside the main entrance",
        ],
        answerIndex: 1,
        explanation:
          "The staff reports: 四階のレジの横で見つかりました (found beside the 4th-floor register).",
      },
    ],
  },
  {
    id: "c-n3-3",
    level: "N3",
    category: "Housing & Real Estate",
    durationSec: 63,
    title: "Track 11 · Touring an Apartment Near the Station",
    jpLabel: "駅近アパートの内見",
    summary:
      "A renter inspects a bright second-floor apartment, comparing sunlight, train noise insulation, and initial move-in fees.",
    lines: [
      {
        speaker: "Agent",
        speakerJp: "不動産スタッフ",
        role: "partner",
        jp: "こちらが二階[にかい]のお部屋[へや]になります。南向[みなみむ]きなので、昼間[ひるま]はとても日当[ひあ]たりがいいですよ。",
        romaji:
          "Kochira ga nikai no o-heya ni narimasu. Minamimuki na no de, hiruma wa totemo hiatari ga ii desu yo.",
        en: "This is the second-floor unit. Since it faces south, the daytime sunlight is wonderful.",
        ur: "یہ دوسری منزل کا کمرہ ہے۔ چونکہ رخ جنوب کی طرف ہے اس لیے دن میں دھوپ خوب آتی ہے۔",
        sd: "هي ٻي منزل جو ڪمرو آهي. جيئن ته منهن ڏکڻ طرف آهي، ڏينهن جو اس سٺي اچي ٿي.",
      },
      {
        speaker: "Ren",
        speakerJp: "れん",
        role: "lead",
        jp: "本当[ほんとう]ですね、窓[まど]も大[おお]きくて開放感[かいほうかん]があります。ただ、線路[せんろ]が近[ちか]いようですが音[おと]はどうですか。",
        romaji:
          "Hontō desu ne, mado mo ōkikute kaihōkan ga arimasu. Tada, senro ga chikai yō desu ga oto wa dō desu ka.",
        en: "Indeed, the windows are big and it feels open. Still, the train tracks seem close—how is the noise?",
        ur: "سچ میں، کھڑکیاں بھی بڑی ہیں اور کشادگی محسوس ہوتی ہے۔ لیکن پٹری قریب لگتی ہے، شور کتنا آتا ہے؟",
        sd: "سچ پچ، دريون به وڏيون آهن ۽ کليل لڳي ٿو. پر ريل جي پٽڙي ويجهو لڳي ٿي، آواز ڪيترو اچي ٿو؟",
      },
      {
        speaker: "Agent",
        speakerJp: "不動産スタッフ",
        role: "partner",
        jp: "先月[せんげつ]防音[ぼうおん]の二重[にじゅう]サッシに交換[こうかん]したばかりですので、窓[まど]を閉[し]めればほとんど気[き]になりません。",
        romaji:
          "Sengetsu bōon no nijū sasshi ni kōkan shita bakari desu no de, mado o shimereba hotondo ki ni narimasen.",
        en: "They just upgraded to double-pane soundproof windows last month, so with the window shut you barely notice it.",
        ur: "پچھلے مہینے ہی ساؤنڈ پروف ڈبل شیشے لگوائے گئے ہیں، اس لیے کھڑکی بند کرنے پر آواز بالکل نہ ہونے کے برابر آتی ہے۔",
        sd: "گذريل مهيني ئي سائونڊ پروف ٻٽيون دريون لڳرايون ويون آهن، دري بند ڪرڻ سان آواز تمام گھٽ محسوس ٿئي ٿو.",
      },
      {
        speaker: "Ren",
        speakerJp: "れん",
        role: "lead",
        jp: "なるほど。収納[しゅうのう]スペースや洗濯機置[せんたくきお]き場[ば]は室内[しつない]にありますか。",
        romaji:
          "Naruhodo. Shūnō supēsu ya sentakuki okiba wa shitsunai ni arimasu ka.",
        en: "I see. Are the storage closet and washing machine space located indoors?",
        ur: "اچھا۔ کیا الماری کی جگہ اور واشنگ مشین رکھنے کی جگہ گھر کے اندر ہی ہے؟",
        sd: "اڇا. ڇا سامان رکڻ جي الماري ۽ واشنگ مشين جي جاءِ اندر ئي آهي؟",
      },
      {
        speaker: "Agent",
        speakerJp: "不動産スタッフ",
        role: "partner",
        jp: "はい、廊下[ろうか]の奥[おく]に室内洗濯機置[しつないせんたくきお]き場[ば]がありまして、クローゼットも奥[おく]行[ゆ]きが広[ひろ]めです。",
        romaji:
          "Hai, rōka no oku ni shitsunai sentakuki okiba ga arimashite, kurōzetto mo okuyuki ga hirome desu.",
        en: "Yes, at the back of the hallway there's an indoor laundry space, and the closet has generous depth.",
        ur: "جی ہاں، برآمدے کے آخر میں اندر واشنگ مشین کی جگہ ہے اور الماری بھی خاصی گہری ہے۔",
        sd: "ها، راهداري جي آخر ۾ اندر واشنگ مشين جي جاءِ آهي ۽ الماري به سٺي گهري آهي.",
      },
      {
        speaker: "Ren",
        speakerJp: "れん",
        role: "lead",
        jp: "家賃[やちん]は管理費込[かんりひこ]みで七万五千円[ななまんごせんえん]でしたよね。初期費用[しょきひよう]はどのくらいかかりますか。",
        romaji:
          "Yachin wa kanrihi komi de nanaman gosen-en deshita yo ne. Shoki hiyō wa dono kurai kakarimasu ka.",
        en: "Rent including management fee was 75,000 yen, right? About how much are the upfront move-in costs?",
        ur: "کرایہ مینجمنٹ فیس سمیت ۷۵،۰۰۰ ین تھا نا؟ ابتدائی اخراجات کتنے آئیں گے؟",
        sd: "مسواڙ انتظامي فيس سميت ۷۵،۰۰۰ ين هئي نه؟ شروعاتي خرچ لڳ ڀڳ ڪيترو ايندو؟",
      },
      {
        speaker: "Agent",
        speakerJp: "不動産スタッフ",
        role: "partner",
        jp: "礼金[れいきん]ゼロの物件[ぶっけん]ですので、敷金[しききん]一ヶ月分[いっかげつぶん]と仲介手数料[ちゅうかいてすうりょう]などを合[あ]わせて二十万円前後[にじゅうまんえんぜんご]です。",
        romaji:
          "Reikin zero no bukken desu no de, shikikin ikkagetsu-bun to chūkai tesūryō nado o awasete nijūman-en zengo desu.",
        en: "Since this property has zero key money, combining one month's deposit and agency fees comes to around 200,000 yen.",
        ur: "چونکہ اس مکان میں 'ریکن' (اضافی تحفہ فیس) صفر ہے، اس لیے ایک ماہ کی سیکیورٹی اور کمیشن ملا کر تقریباً ۲ لاکھ ین بنیں گے۔",
        sd: "جيئن ته هن جاءِ تي رييڪن (اضافي فيس) زيرو آهي، هڪ مهيني جي ڊپازٽ ۽ فيس ملائي لڳ ڀڳ ۲ لک ين ٿيندا.",
      },
      {
        speaker: "Ren",
        speakerJp: "れん",
        role: "lead",
        jp: "駅[えき]まで徒歩四分[とほよんふん]でこの条件[じょうけん]ならかなり魅力的[みりょくてき]ですね。インターネットは無料[むりょう]ですか。",
        romaji:
          "Eki made toho yon-fun de kono jōken nara kanari miryokuteki desu ne. Intānetto wa muryō desu ka.",
        en: "A 4-minute walk to the station with these terms is quite attractive. Is the internet free?",
        ur: "اسٹیشن تک چار منٹ کی پیدل مسافت اور ان شرائط کے ساتھ یہ کافی پرکشش ہے۔ کیا انٹرنیٹ مفت ہے؟",
        sd: "اسٽيشن کان چار منٽ پنڌ ۽ انهن شرطن سان هي تمام سٺي آفر آهي. ڇا انٽرنيٽ مفت آهي؟",
      },
      {
        speaker: "Agent",
        speakerJp: "不動産スタッフ",
        role: "partner",
        jp: "はい、光回線[ひかりかいせん]が入[はい]っており、入居[にゅうきょ]の日[ひ]からすぐ利用[りよう]できますよ。",
        romaji:
          "Hai, hikari kaisen ga haitte ori, nyūkyo no hi kara sugu riyō dekimasu yo.",
        en: "Yes, fiber-optic internet is already installed and ready to use from move-in day.",
        ur: "جی ہاں، فائبر آپٹک انٹرنیٹ پہلے سے لگا ہوا ہے اور شفٹ ہونے کے پہلے ہی دن سے چل سکے گا۔",
        sd: "ها، فائبر آپٽڪ انٽرنيٽ اڳي ئي لڳل آهي ۽ رهڻ واري پهرين ڏينهن کان ئي هلي سگهندو.",
      },
      {
        speaker: "Ren",
        speakerJp: "れん",
        role: "lead",
        jp: "わかりました。他[ほか]に一件[いっけん]見[み]てから、今日中[きょうじゅう]にお返事[へんじ]いたします。",
        romaji:
          "Wakarimashita. Hoka ni ikken mite kara, kyōjū ni o-henji itashimasu.",
        en: "Got it. After viewing one more place, I'll get back to you later today.",
        ur: "سمجھ گیا۔ ایک اور جگہ دیکھنے کے بعد آج ہی کے دن جواب دے دوں گا۔",
        sd: "سمجهي ويس. هڪ ٻي جاءِ ڏسڻ کان پوءِ اڄ ئي جواب ڏيندس.",
      },
    ],
    vocabNotes: [
      { word: "日当たり", reading: "ひあたり", meaning: "sunlight exposure" },
      { word: "二重サッシ", reading: "にじゅうさっし", meaning: "double-pane window sash" },
      { word: "敷金・礼金", reading: "しききん・れいきん", meaning: "security deposit & key money" },
      { word: "光回線", reading: "ひかりかいせん", meaning: "fiber-optic internet" },
      { word: "今日中", reading: "きょうじゅう", meaning: "by the end of today" },
    ],
    questions: [
      {
        question: "Why isn't the nearby train noise a major issue?",
        options: [
          "Trains do not run past noon",
          "Double-pane soundproof windows were installed last month",
          "The apartment is underground",
          "Heavy trees block every track",
        ],
        answerIndex: 1,
        explanation:
          "The agent explains: 先月防音の二重サッシに交換したばかり (double-pane soundproof windows were just installed last month).",
      },
      {
        question: "What did Ren decide to do after touring this unit?",
        options: [
          "Sign the contract immediately",
          "Reject it for lacking internet",
          "View one more place, then reply today",
          "Wait until next month",
        ],
        answerIndex: 2,
        explanation:
          "Ren says: 他に一件見てから、今日中にお返事いたします.",
      },
    ],
  },
  {
    id: "c-n3-4",
    level: "N3",
    category: "Community & Culture",
    durationSec: 62,
    title: "Track 12 · Neighborhood Festival Food Stall Prep",
    jpLabel: "地域祭りの準備",
    summary:
      "Volunteers coordinate rain backup tents, ingredient amounts for yakisoba, and cash float preparation for Sunday's local festival.",
    lines: [
      {
        speaker: "Yui",
        speakerJp: "ゆい",
        role: "lead",
        jp: "今週[こんしゅう]の日曜日[にちようび]の夏祭[なつまつ]りですが、屋台[やたい]の準備[じゅんび]は順調[じゅんちょう]に進[すす]んでいますか。",
        romaji:
          "Konshū no nichiyōbi no natsumatsuri desu ga, yatai no junbi wa junchō ni susunde imasu ka.",
        en: "About this Sunday's summer festival, are food stall preparations going smoothly?",
        ur: "اس اتوار کے گرما میلے کے اسٹالز کی تیاریاں ٹھیک جا رہی ہیں نا؟",
        sd: "هن آچر جي اونهاري واري ميلي لاءِ اسٽال جون تياريون ٺيڪ هلي رهيون آهن نه؟",
      },
      {
        speaker: "Koji",
        speakerJp: "こうじ",
        role: "partner",
        jp: "はい、ただ天気図[てんきず]を見[み]ると夕方[ゆうがた]から小雨[こさめ]が降[ふ]るかもしれないので、テントを二張[ふたは]り借[か]りることにしました。",
        romaji:
          "Hai, tada tenkizu o miru to yūgata kara kosame ga furu kamo shirenai no de, tento o futahari kariru koto ni shimashita.",
        en: "Yes, though looking at the weather chart it might drizzle toward evening, so we decided to rent two tents.",
        ur: "جی، البتہ موسم کے نقشے کے مطابق شام کو ہلکی بوندا باندی ہو سکتی ہے، اس لیے دو خیمے کرائے پر لینے کا فیصلہ کیا ہے۔",
        sd: "ها، البت موسم جي نقشي موجب شام جو هلڪي بوندا باندي ٿي سگهي ٿي، تنهنڪري ٻه تنبو ڪرائي تي وٺڻ جو فيصلو ڪيو اٿئون.",
      },
      {
        speaker: "Yui",
        speakerJp: "ゆい",
        role: "lead",
        jp: "さすが、対応[たいおう]が早[はや]いですね。焼[や]きそばの材料[ざいりょう]は何食分[なんしょくぶん]ぐらい注文[ちゅうもん]しましたか。",
        romaji:
          "Sasuga, taiō ga hayai desu ne. Yakisoba no zairyō wa nanshoku-bun gurai chūmon shimashita ka.",
        en: "Nice quick thinking! Roughly how many servings of yakisoba ingredients did you order?",
        ur: "واہ، بڑا بروقت اقدام کیا! یاکی سوبا کا سامان کتنی پلیٹوں کے حساب سے منگوایا ہے؟",
        sd: "واھ، تڪڙو انتظام ڪيو اٿو! ياڪي سوبا جو سامان ڪيترين پليٽن لاءِ گهرايو اٿو؟",
      },
      {
        speaker: "Koji",
        speakerJp: "こうじ",
        role: "partner",
        jp: "去年[きょねん]は二百食[にひゃくしょく]で午後三時[ごごさんじ]に売[う]り切[き]れてしまったので、今年[ことし]は思い切[おもいき]って三百食分[さんびゃくしょくぶん]用意[ようい]しました。",
        romaji:
          "Kyonen wa nihyaku-shoku de gogo san-ji ni urikirete shimatta no de, kotoshi wa omoikitte sanbyaku-shoku-bun yōi shimashita.",
        en: "Last year 200 servings sold out by 3:00 PM, so this year we boldly prepared enough for 300.",
        ur: "پچھلے سال ۲۰۰ پلیٹیں سہ پہر ۳ بجے ہی ختم ہو گئی تھیں، اس لیے اس بار ہمت کر کے ۳۰۰ پلیٹوں کا انتظام کیا ہے۔",
        sd: "گذريل سال ۲۰۰ پليٽون منجهند ۳ وڳي ئي ختم ٿي ويون هيون، تنهنڪري هن ڀيري ۳۰۰ پليٽن جو بندوبست ڪيو آهي.",
      },
      {
        speaker: "Yui",
        speakerJp: "ゆい",
        role: "lead",
        jp: "それなら十分[じゅうぶん]ですね！ところで、鉄板[てっぱん]の運搬[うんぱん]は誰[だれ]が担当[たんとう]しますか。",
        romaji:
          "Sore nara jūbun desu ne! Tokorode, teppan no unpan wa dare ga tantō shimasu ka.",
        en: "That should be plenty! By the way, who is in charge of transporting the iron griddle?",
        ur: "تب تو کافی ہوگا! اچھا، لوہے کا توا (تیپّان) لانے کی ذمہ داری کس کی ہے؟",
        sd: "تڏهن ته ڪافي هوندو! ڀلا، لوهه جو توو (تيپان) کڻي اچڻ جي ذميواري ڪنهن وٽ آهي؟",
      },
      {
        speaker: "Koji",
        speakerJp: "こうじ",
        role: "partner",
        jp: "町内会[ちょうないかい]の鈴木[すずき]さんが軽[けい]トラックで朝八時[あさはちじ]に運[はこ]んでくださる予定[よてい]です。",
        romaji:
          "Chōnaikai no Suzuki-san ga kei torakku de asa hachi-ji ni hakonde kudasaru yotei desu.",
        en: "Mr. Suzuki from the neighborhood association plans to haul it by mini-truck at 8:00 AM.",
        ur: "محلہ کمیٹی کے سوزوکی صاحب صبح ۸ بجے چھوٹے ٹرک میں پہنچا دیں گے۔",
        sd: "پاڙي جي ڪميٽي وارا سوزوڪي صاحب صبح جو ۸ وڳي ننڍي ٽرڪ ۾ کڻي ايندا.",
      },
      {
        speaker: "Yui",
        speakerJp: "ゆい",
        role: "lead",
        jp: "わかりました。私[わたし]はレジ用[よう]の百円玉[ひゃくえんだま]と五百円玉[ごひゃくえんだま]のお釣[つ]りを銀行[ぎんこう]で両替[りょうがえ]してきますね。",
        romaji:
          "Wakarimashita. Watashi wa reji-yō no hyaku-endama to gohyaku-endama no o-tsuri o ginkō de ryōgae shite kimasu ne.",
        en: "Got it. I'll go to the bank to exchange 100-yen and 500-yen coins for cash register change.",
        ur: "ٹھیک ہے۔ میں بینک سے بقایا پیسوں کے لیے ۱۰۰ اور ۵۰۰ ین کے سکے کھلے کروا لاؤں گی۔",
        sd: "ٺيڪ آهي. آءٌ بئنڪ مان ريزگاري لاءِ ۱۰۰ ۽ ۵۰۰ ين جا سڪا مٽائي اچان ٿي.",
      },
      {
        speaker: "Koji",
        speakerJp: "こうじ",
        role: "partner",
        jp: "ぜひお願[ねが]いします！一食[いっしょく]四百円[よんひゃくえん]なので、百円玉[ひゃくえんだま]は多[おお]めにあると安心[あんしん]ですね。",
        romaji:
          "Zehi onegai shimasu! Isshoku yonhyaku-en na no de, hyaku-endama wa ōme ni aru to anshin desu ne.",
        en: "Yes, please! Each serving is 400 yen, so having extra 100-yen coins will be reassuring.",
        ur: "جی ضرور! ہر پلیٹ ۴۰۰ ین کی ہے اس لیے ۱۰۰ ین کے سکے زیادہ ہوں تو آسانی رہے گی۔",
        sd: "جي ضرور! هر پليٽ ۴۰۰ ين جي آهي، تنهنڪري ۱۰۰ ين جا سڪا وڌيڪ هجن ته سولائي رهندي.",
      },
      {
        speaker: "Yui",
        speakerJp: "ゆい",
        role: "lead",
        jp: "了解[りょうかい]。当日[とうじつ]はエプロンと三角巾[さんかくきん]も忘[わす]れないようにグループチャットで呼[よ]びかけましょう。",
        romaji:
          "Ryōkai. Tōjitsu wa epuron to sankakukin mo wasurenai yō ni gurūpu chatto de yobikakemashō.",
        en: "Roger. Let's remind everyone in the group chat not to forget aprons and headscarves on the day.",
        ur: "ٹھیک ہے، تقریب کے دن ایپرن اور سر کا رومال نہ بھولنے کے لیے گروپ چیٹ میں یاد دہانی کروا دیتے ہیں۔",
        sd: "ٺيڪ آهي، تقريب جي ڏينهن ايپرن ۽ مٿي جو رومال نه وسارڻ لاءِ گروپ چيٽ ۾ ياد ڏياري ڇڏيون.",
      },
      {
        speaker: "Koji",
        speakerJp: "こうじ",
        role: "partner",
        jp: "いいね！子供[こども]たちも喜[よろこ]ぶと思[おも]うので、みんなで楽[たの]しいお祭[まつ]りにしましょう。",
        romaji:
          "Ii ne! Kodomotachi mo yorokobu to omou no de, minna de tanoshii o-matsuri ni shimashō.",
        en: "Sounds great! I think the kids will be delighted too—let's make it a fun festival together.",
        ur: "بہت خوب! بچے بھی بہت خوش ہوں گے، چلیے سب مل کر ایک شاندار میلہ مناتے ہیں۔",
        sd: "واھ! ٻار به تمام خوش ٿيندا، اچو ته سڀ گڏجي هڪ مزيدار ميلو ملهايون.",
      },
    ],
    vocabNotes: [
      { word: "順調", reading: "じゅんちょう", meaning: "going smoothly / on schedule" },
      { word: "売り切れる", reading: "うりきれる", meaning: "to sell out" },
      { word: "両替する", reading: "りょうがえする", meaning: "to make change / exchange coins" },
      { word: "町内会", reading: "ちょうないかい", meaning: "neighborhood association" },
      { word: "呼びかける", reading: "よびかける", meaning: "to send out a reminder / appeal" },
    ],
    questions: [
      {
        question: "Why did Koji decide to prepare 300 servings of yakisoba this year?",
        options: [
          "The festival lasts twice as many days",
          "Ingredients were half price at the supermarket",
          "Last year 200 servings sold out by 3:00 PM",
          "They canceled the other food stalls",
        ],
        answerIndex: 2,
        explanation:
          "Koji notes: 去年は二百食で午後三時に売り切れてしまった (200 servings sold out at 3:00 PM last year).",
      },
      {
        question: "What task will Yui take care of at the bank?",
        options: [
          "Paying the tent rental invoice",
          "Getting 100-yen and 500-yen coins for change",
          "Depositing last year's ticket money",
          "Opening a new association account",
        ],
        answerIndex: 1,
        explanation:
          "Yui says she will exchange coins (百円玉と五百円玉のお釣りを銀行で両替).",
      },
    ],
  },
];

export const CHOUKAI_TRACKS: ChoukaiTrack[] =
  RAW_CHOUKAI_TRACKS.map(hydrateTrack);
