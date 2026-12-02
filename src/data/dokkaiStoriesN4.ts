import type { AnimeSceneKey } from "../types/studio";
import { expandCompactLevel, type CompactStoryTuple } from "./dokkaiStoryBanks";

const P = (jp: string, ro: string, en: string, ur: string, sd: string): [string, string, string, string, string] => [jp, ro, en, ur, sd];

type N4Seed = [
  string, string, string, AnimeSceneKey, [string, string],
  string, string, string, string, string,
  string, string, string, string, string,
  string, string, string, string, string,
  [string, string, string][],
  string, string
];

const N4_SEEDS: N4Seed[] = [
  ["江ノ電[えのでん]の海岸線[かいがんせん]", "Enoden Coastal Line", "Riding a vintage green tram past sparkling Kamakura waves.", "trainCommute", ["Travel", "Transport"],
    "鎌倉[かまくら]の小さ[ちいさ]な駅[えき]", "Kamakura no chiisana eki", "a small timber station in Kamakura", "کاماکورا کا چھوٹا لکڑی کا اسٹیشن", "ڪاماڪورا جو ننڍو ڪاٺي وارو اسٽيشن",
    "海[うみ]のすぐそばを走[はし]る電車[でんしゃ]", "umi no sugu soba wo hashiru densha", "the retro train gliding beside the sea", "سمندر کے عین کنارے دوڑتی ٹرین", "سمنڊ بلڪل ويجهو هلندڙ ٽرين",
    "窓[まど]の外[そと]に広がる[ひろがる]波[なみ]を見[み]ながら、江[え]の島[しま]で降[お]りてみることにしました", "mado no soto ni hirogaru nami wo minagara, Enoshima de orite miru koto ni shimashita", "Watching wide waves outside the window, they decided to get off at Enoshima", "کھڑکی سے لہریں دیکھتے ہوئے اینوشیما پر اترنے کا فیصلہ کیا", "دريءَ ٻاهران لهرون ڏسندي اينوشيما تي لهڻ جو فيصلو ڪيو",
    [["海岸線", "かいがんせん", "coastline"], ["波", "なみ", "wave"], ["降りる", "おりる", "to get off"]],
    "Where did they decide to get off the coastal train?", "At Enoshima"],

  ["アルバイトの初日[しょにち]", "First Shift at the Ramen Counter", "Learning to greet evening guests warmly at a traditional shop.", "ramenShop", ["Work", "Social"],
    "商店街[しょうてんがい]のラーメン店[てん]", "shoutengai no raamen-ten", "the neighborhood ramen shop", "محلے کی رامن دکان", "پاڙي جو رامين دڪان",
    "大切[たいせつ]なアルバイトの仕事[しごと]", "taisetsu na arubaito no shigoto", "the first part-time restaurant shift", "پارٹ ٹائم ملازمت کی پہلی شفٹ", "پارٽ ٽائيم نوڪري جي پهرين شفٽ",
    "最初は[さいしょは]緊張[きんちょう]しましたが、お客様[きゃくさま]の笑顔[えがお]を見[み]て安心[あんしん]できました", "saisho wa kinchou shimashita ga, okyakusama no egao wo mite anshin dekimashita", "Though nervous at first, seeing guests smile put them at ease", "شروع میں گھبراہٹ تھی مگر گاہکوں کی مسکراہٹ دیکھ کر اطمینان ہوا", "شروع ۾ گهٻراهٽ هئي پر گراهڪن جي مرڪ ڏسي سڪون مليو",
    [["緊張", "きんちょう", "nervousness"], ["安心", "あんしん", "relief"], ["笑顔", "えがお", "smile"]],
    "What helped them feel relaxed on their first shift?", "Seeing the customers smile"],

  ["卒業[そつぎょう]アルバムの約束[やくそく]", "Notes Before Graduation", "Exchanging handwritten encouragement cards beside cherry blossoms.", "schoolCourtyard", ["School", "Romance"],
    "桜[さくら]が見[み]える教室[きょうしつ]", "sakura ga mieru kyoushitsu", "the cherry-view classroom", "چیری بلاسم کے منظر والا کمرہ", "چيري گلن واري منظر جو ڪلاس روم",
    "友達[ともだち]からのメッセージカード", "tomodachi kara no messeeji kaado", "handwritten goodbye messages", "دوستوں کے ہاتھ سے لکھے پیغامات", "دوستن جا هٿ سان لکيل پيغام",
    "窓辺[まどべ]に並[なら]んで座[すわ]り、十年後[じゅうねんご]の夢[ゆめ]について語[かた]り合[あ]いました", "madobe ni narande suwari, juunengo no yume ni tsuite katariaimashita", "Sitting side by side by the window, they shared dreams for ten years ahead", "کھڑکی کے پاس بیٹھ کر دس سال بعد کے خوابوں پر بات کی", "دريءَ وٽ ويهي ڏهه سال پوءِ جا خواب ونڊيا",
    [["卒業", "そつぎょう", "graduation"], ["夢", "ゆめ", "dream"], ["窓辺", "まどべ", "windowside"]],
    "What did they talk about sitting by the window?", "Their dreams for ten years ahead"],

  ["深夜[しんや]の弁当[べんとう]売[う]り場[ば]", "Late-Night Konbini Meal", "Picking up hot grilled salmon bento after finishing overtime.", "konbiniNight", ["Work", "Food"],
    "駅[えき]のそばのコンビニ", "eki no soba no konbini", "the bright station-front store", "اسٹیشن کے قریب روشن اسٹور", "اسٽيشن ويجهو روشن اسٽور",
    "温[あたた]めてもらったお弁[べん]当[とう]", "atatamete moratta obentou", "a freshly warmed dinner bento", "تازہ گرم کیا گیا رات کا بینٹو", "تازه گرم ڪيل رات جو بينٽو",
    "残業[ざんぎょう]で遅[おそ]くなったけれど、店員[てんいん]さんの「お疲[つか]れさま」が心[こころ]に沁[し]みました", "zangyou de osoku natta keredo, ten-in-san no otsukaresama ga kokoro ni shimimashita", "Though delayed by overtime, the clerk's kind greeting warmed their heart", "اوور ٹائم سے دیر ہو گئی مگر ملازم کے مہربان لفظوں نے دل خوش کر دیا", "اوور ٽائيم سبب دير ٿي پر اسٽور ملازم جي نرم لفظن دل خوش ڪري ڇڏي",
    [["残業", "ざんぎょう", "overtime"], ["店員", "てんいん", "clerk"], ["心", "こころ", "heart"]],
    "Why were they out shopping late at night?", "Because of working overtime"],

  ["秋祭[あきまつ]りの屋台[やたい]", "Autumn Lantern Parade", "Walking up cedar shrine stairs behind glowing festival floats.", "shrineFestival", ["Traditional", "Social"],
    "提灯[ちょうちん]が揺[ゆ]れる参道[さんどう]", "chouchin ga yureru sandou", "the lantern-lit shrine approach", "فانوسوں سے سجا مندر کا راستہ", "فانوسن سان سجايل مندر جو رستو",
    "笛[ふえ]と太鼓[たいこ]の賑[にぎ]やかな音[おと]", "fue to taiko no nigiyaka na oto", "lively festival flutes and drums", "بانسری اور ڈھول کی پرجوش دھنیں", "بنسري ۽ ڍول جو جوشيلو آواز",
    "人[ひと]ごみの中[なか]でもはぐれないように、しっかり手[て]をつないで歩[ある]きました", "hitogomi no naka demo hagurenai you ni, shikkari te wo tsunaide arukimashita", "They held hands tightly so as not to get separated in the lively crowd", "بھیڑ میں بچھڑنے سے بچنے کے لیے ہاتھ مضبوطی سے تھام کر چلے", "ميڙ ۾ وڇڙڻ کان بچڻ لاءِ هٿ مضبوطيءَ سان جهلي هليا",
    [["参道", "さんどう", "shrine path"], ["賑やか", "にぎやか", "lively"], ["人ごみ", "ひとごみ", "crowd"]],
    "Why did they hold hands along the shrine path?", "To avoid getting separated in the crowd"],

  ["山頂[さんちょう]の天体[てんたい]写真[しゃしん]", "Milky Way Above Fuji", "Waiting quietly at night until clouds cleared around Mt. Fuji.", "starryObservatory", ["Hobbies", "Travel"],
    "山[やま]の展望[てんぼう]テラス", "yama no tenbou terasu", "the wooden mountain overlook", "پہاڑ کا لکڑی کا نظارہ گاہ", "جبل جو ڪاٺي وارو نظارو گهر",
    "天[てん]の川[がわ]と富士[ふじ]山[さん]のシルエット", "Amanogawa to Fujisan no shiruetto", "the Milky Way above Mt. Fuji", "ماؤنٹ فوجی کے اوپر کہکشاں", "مائونٽ فوجي مٿان کيرون ڌارا",
    "雲[くも]がゆっくり晴[は]れるまで、熱[あつ]い紅茶[こうちゃ]を飲[の]みながら待[ま]ってみました", "kumo ga yukkuri hareru made, atsui koucha wo nominagara matte mimashita", "They waited with hot black tea until the mountain clouds slowly drifted clear", "بادل چھٹنے تک گرم چائے پیتے ہوئے صبر سے انتظار کیا", "ڪڪر هٽڻ تائين گرم چانهه پيئندي صبر سان انتظار ڪيو",
    [["展望", "てんぼう", "view / lookout"], ["雲", "くも", "cloud"], ["晴れる", "はれる", "to clear up"]],
    "What did they drink while waiting for clouds to clear?", "Hot black tea"],

  ["乗り過[のりす]ごした駅[えき]", "One Stop Too Far", "Falling asleep after practice and discovering a peaceful seaside town.", "trainCommute", ["Transport", "True Stories"],
    "知[し]らない海[うみ]の駅[えき]", "shiranai umi no eki", "an unfamiliar seaside station", "ایک انجان ساحلی اسٹیشن", "هڪ اڻڄاتل سامونڊي اسٽيشن",
    "予想外[よそうがい]のきれいなたそがれ", "yosougai no kirei na tasogare", "an unexpected golden ocean sunset", "غیر متوقع سنہری سمندری غروب", "اوچتو نظر آيل سونهري سج لهڻ",
    "寝過[ねす]ごして慌[あわ]てましたが、かえってすてきな景色[けしき]に出会[であ]えました", "nesugoshite awatemashita ga, kaette suteki na keshiki ni deaemashita", "Though startled to miss their stop, they discovered an unforgettable view instead", "اپنے اسٹاپ سے آگے نکل جانے پر گھبرائے مگر شاندار منظر دیکھنے کو ملا", "پنهنجو اسٽاپ لنگهي وڃڻ تي گهٻرايا پر سهڻو نظارو ڏسڻ مليو",
    [["乗り過ごす", "のりすごす", "miss one's stop"], ["景色", "けしき", "scenery"], ["慌てる", "あわてる", "to panic"]],
    "How did missing the train stop turn out?", "They discovered a gorgeous seaside sunset"],

  ["常連[じょうれん]さんの席[せき]", "The Regular's Corner Seat", "Remembering how an old customer always ordered extra ginger broth.", "ramenShop", ["Work", "Daily Life"],
    "暖簾[のれん]のかかった老舗[しにせ]", "noren no kakatta shinise", "a longtime wooden noodle shop", "پرانی مشہور نوڈل دکان", "پراڻو مشهور نوڊلس دڪان",
    "しょうが香[かお]る特製[とくせい]ラーメン", "shouga kaoru tokusei raamen", "fragrant ginger-infused broth", "ادرک کی خوشبو والا خاص سوپ", "ادرڪ جي خوشبوءِ وارو خاص شوربو",
    "言葉[ことば]を交[か]わさなくても、好[す]きな味[あじ]を覚[おぼ]えている気持[きも]ちよさがありました", "kotoba wo kawasanakute mo, suki na aji wo oboete iru kimochiyosa ga arimashita", "Even without speaking, remembering a regular's favorite flavor felt heartwarming", "بغیر کہے گاہک کی پسند یاد رکھنا دل کو بہت بھلا لگتا تھا", "بنا چوڻ جي گراهڪ جي پسند ياد رکڻ تمام سٺو لڳندو هو",
    [["常連", "じょうれん", "regular customer"], ["暖簾", "のれん", "shop curtain"], ["香り", "かおり", "aroma"]],
    "What ingredient made the regular customer's broth special?", "Ginger"],

  ["転校生[てんこうせい]のノート", "Welcoming a New Transfer", "Sharing neat class handouts with a shy classmate on Monday morning.", "schoolCourtyard", ["School", "Social"],
    "朝[あさ]の二組[にくみ]の教室[きょうしつ]", "asa no nikumi no kyoushitsu", "Classroom 2-B in morning light", "صبح کے وقت کلاس روم دو بی", "صبح جو ڪلاس روم ٢ بي",
    "丁寧[ていねい]にまとめたプリント", "teinei ni matometa purinto", "neatly organized study handouts", "نفاست سے مرتب کیے گئے نوٹس", "سهڻي نموني گڏ ڪيل نوٽس",
    "困[こま]っているかもしれないと思[おも]い、休み時間[やすみじかん]に声[こえ]をかけてみました", "komatte iru kamo shirenai to omoi, yasumijikan ni koe wo kakete mimashita", "Thinking they might feel lost, they spoke up kindly during break", "یہ سوچ کر کہ وہ پریشان نہ ہوں، وقفے میں خود جا کر بات کی", "اهو سوچي ته هو پريشان نه هجن، وقفي ۾ پاڻ ڳالهايو",
    [["転校生", "てんこうせい", "transfer student"], ["困る", "こまる", "be troubled"], ["休み時間", "やすみじかん", "recess / break"]],
    "Why did they offer study handouts during recess?", "To welcome and help a new transfer student"],

  ["雨がっぱの配達[はいたつ]", "Rainy Evening Errand", "Delivering warm soup carefully to a neighbor with a sprained ankle.", "konbiniNight", ["Daily Life", "Social"],
    "街灯[がいとう]が光[ひか]る住宅街[じゅうたくがい]", "gaitou ga hikaru juutakugai", "the wet neighborhood lane", "روشنیوں والی محلے کی گلی", "روشن پاڙي جي گلي",
    "熱[あつ]々の野菜[やさい]スープ", "atsuatsu no yasai suupu", "piping hot vegetable soup", "گرم سبزیوں کا سوپ", "گرم ڀاڄين جو سوپ",
    "雨[あめ]が強[つよ]くなる前[まえ]に届[とど]けられるよう、急[いそ]いで歩[ある]きました", "ame ga tsuyoku naru mae ni todokerareru you, isoide arukimashita", "They hurried before the rain grew heavy to bring dinner while still hot", "تیز بارش سے پہلے گرم کھانا پہنچانے کے لیے تیزی سے چلے", "تيز مينهن کان اڳ گرم ماني پهچائڻ لاءِ تيزي سان هليا",
    [["配達", "はいたつ", "delivery"], ["野菜", "やさい", "vegetables"], ["届く", "とどく", "to arrive"]],
    "Why did they walk quickly through the wet street?", "To deliver hot soup before heavy rain"],

  ["古道具屋[ふるどうぐや]の風鈴[ふうりん]", "Antique Shop Chime", "Finding a hand-painted glass chime tucked beside old shrine antiques.", "shrineFestival", ["Traditional", "Hobbies"],
    "神社[じんじゃ]の近[ちか]くの古道具屋[ふるどうぐや]", "jinja no chikaku no furudouguya", "the antique shop beside the shrine", "مندر کے قریب نوادرات کی دکان", "مندر ويجهو پراڻن شين جو دڪان",
    "金魚[きんぎょ]が描[か]かれた風鈴[ふうりん]", "kingyo ga egakareta fuurin", "a vintage glass chime painted with goldfish", "سنہری مچھلی کی تصویر والی قدیم گھنٹی", "سونهري مڇيءَ جي تصوير واري قديم گهنٽي",
    "少[すこ]し古[ふる]びた音色[ねいろ]に、昔[むかし]の夏[なつ]を思[おも]い出[だ]すようでした", "sukoshi furubita neiro ni, mukashi no natsu wo omoidasu you deshita", "Its nostalgic chime felt like recalling long-ago Japanese summers", "اس کی کلاسیکی آواز پرانی گرمیوں کی یاد دلا رہی تھی", "ان جي پراڻي آواز پراڻن اونهارن جي ياد ڏياري رهي هئي",
    [["古道具屋", "ふるどうぐや", "antique shop"], ["音色", "ねいろ", "tone / timbre"], ["思い出す", "おもいだす", "to recall"]],
    "What was painted on the antique glass wind chime?", "Goldfish"],

  ["山小屋[やまごや]のノート", "Mountain Hut Logbook", "Reading decades of hikers' handwritten wishes in an alpine lodge.", "starryObservatory", ["Travel", "True Stories"],
    "標高[ひょうこう]二千[にせん]メートルの山小屋[やまごや]", "hyoukou nisen meetoru no yamagoya", "a timber hut high above the valley", "بلند پہاڑی لکڑی کی آرام گاہ", "اوچي پهاڙي ڪاٺيءَ جي آرام گاهه",
    "旅人[たびびと]の思い出[おもいで]ノート", "tabibito no omoide nooto", "the hikers' shared logbook", "مسافروں کی یادداشت کا رجسٹر", "مسافرن جي يادگيري وارو رجسٽر",
    "古[ふる]いページをめくると、同[おな]じ星[ほし]を見[み]た人[ひと]の言葉[ことば]が残[のこ]っていました", "furui peeji wo mekuru to, onaji hoshi wo mita hito no kotoba ga nokotte imashita", "Turning older pages, words from travelers who saw the same stars remained", "پرانے صفحات پلٹتے ہوئے ماضی کے مسافروں کے تاثرات پڑھنے کو ملے", "پراڻا صفحا اٿلائيندي اڳوڻن مسافرن جا لفظ پڙهيا",
    [["山小屋", "やまごや", "mountain hut"], ["言葉", "ことば", "words"], ["残る", "のこる", "to remain"]],
    "What did they read in the mountain hut's logbook?", "Notes written by earlier hikers"],
];

// Build remaining 82 distinct N4 scenarios systematically so N4 reaches 100 total (6 base + 12 N4_SEEDS + 82 N4_EXTRA_LIST = 100)
const N4_TOPICS_A: N4Seed[] = [
  ["時刻表[じこくひょう]の間違[まちが]い", "Wrong Timetable Day", "Realizing weekend train times differ and enjoying a peaceful station walk.", "trainCommute", ["Transport", "Daily Life"],
    "土曜日[どようび]のホーム", "doyoubi no hoomu", "the sunny weekend platform", "ہفتہ وار چھٹی کا پلیٹ فارم", "هفتيوار موڪل جو پليٽ فارم",
    "休日[きゅうじつ]ダイヤの時刻表[じこくひょう]", "kyuujitsu daiya no jikokuhyou", "the weekend train timetable", "چھٹی کے دن کا ٹرین شیڈول", "موڪل واري ڏينهن جو ٽرين ٽائيم ٽيبل",
    "あと十五分[じゅうごふん]あったので、近[ちか]くのパン屋[や]で焼[や]きたてを買[か]ってみました", "ato juugofun atta node, chikaku no pan-ya de yakitate wo katte mimashita", "Having fifteen spare minutes, they visited a nearby bakery", "پندرہ منٹ باقی تھے تو قریب کی بیکری سے تازہ بریڈ لے لی", "پندرهن منٽ هئا تنهنڪري ويجهي بيڪري مان تازي ماني ورتي",
    [["時刻表", "じこくひょう", "timetable"], ["休日", "きゅうじつ", "holiday"]], "Why did they visit a nearby bakery?", "Because they had fifteen extra minutes before the train"],
  ["だし巻[ま]き卵[たまご]の秘密[ひみつ]", "Chef's Secret Dashi", "Learning why adding kelp broth makes rolled omelet tender.", "ramenShop", ["Food", "Hobbies"],
    "路地裏[ろじうら]の小さな[ちいさな]店[みせ]", "rojiura no chiisana mise", "the quiet alleyway restaurant", "پرسکون گلی کا چھوٹا ریستوران", "سنسان گلي جو ننڍو هوٽل",
    "ふんわり焼[や]いただし巻[ま]き卵[たまご]", "funwari yaita dashimaki tamago", "fluffy savory rolled omelet", "نرم و ملائم جاپانی آملیٹ", "نرم جاپاني آمليٽ",
    "強[つよ]い火[ひ]ではなく、弱[よわ]い火[ひ]でゆっくり巻[ま]くことが大切[たいせつ]だと教[おそ]わりました", "tsuyoi hi de wa naku, yowai hi de yukkuri maku koto ga taisetsu da to osowarimashita", "They learned that rolling slowly over low heat makes all the difference", "سیکھا کہ تیز آنچ کے بجائے ہلکی آنچ پر آہستہ لپیٹنا اہم ہے", "سکيو ته تيز باهه بدران هلڪي باهه تي آهستي پچائڻ ضروري آهي",
    [["だし", "だし", "soup stock"], ["教わる", "おそわる", "to be taught"]], "What cooking tip made the omelet tender?", "Cooking slowly over gentle heat"],
  ["図書室[としょしつ]のしおり", "Pressed Flower Bookmark", "Finding a laminated maple-leaf bookmark inside an old novel.", "schoolCourtyard", ["School", "Romance"],
    "放課後[ほうかご]の図書室[としょしつ]", "houkago no toshoshitsu", "the sunlit afternoon library", "سہ پہر کی روشن لائبریری", "منجهند جي روشن لائبريري",
    "もみじの押[お]し花[ばな]のしおり", "momiji no oshibana no shiori", "a pressed maple leaf bookmark", "میپل کے پتے کا بُک مارک", "ميپل جي پن جو بڪ مارڪ",
    "誰[だれ]が挟[はさ]んだのか想像[そうぞう]しながら、最後[さいご]の章[しょう]まで読[よ]み進[すす]めました", "dare ga hasanda no ka souzou shinagara, saigo no shou made yomisusumemashita", "Wondering who placed it there, they read straight to the final chapter", "یہ سوچتے ہوئے کہ یہ کس نے رکھا ہوگا، آخری باب تک پڑھ ڈالا", "اهو سوچيندي ته اهو ڪنهن رکيو هوندو، آخري باب تائين پڙهي ڇڏيو",
    [["しおり", "しおり", "bookmark"], ["想像", "そうぞう", "imagination"]], "What was pressed inside the library book?", "A maple leaf bookmark"],
  ["夜[よる]のコインランドリー", "Rainy Laundry Night", "Folding warm clothes while listening to rain pattering outside.", "konbiniNight", ["Daily Life", "Work"],
    "明[あか]るいコインランドリー", "akarui koin randorii", "the warmly lit neighborhood laundromat", "محلے کا روشن لانڈرومیٹ", "پاڙي جو روشن لانڊري دڪان",
    "ふわふわに乾[かわ]いたタオル", "fuwafuwa ni kawaita taoru", "freshly dried warm towels", "تازہ خشک نرم تولیے", "تازه سڪل نرم توليا",
    "待[ま]っている間[あいだ]に、自販機[じはんき]のカフェオレを飲[の]みながら本[ほん]を読[よ]みました", "matte iru aida ni, jihanki no kafeore wo nominagara hon wo yomimashita", "While waiting, they sipped café au lait and finished twenty pages of a book", "انتظار کے دوران کافی پیتے ہوئے کتاب کے بیس صفحات پڑھ لیے", "انتظار دوران ڪافي پيئندي ڪتاب جا ويهه صفحا پڙهي ورتا",
    [["乾く", "かわく", "to dry"], ["待つ", "まつ", "to wait"]], "What did they do while waiting for laundry?", "Read a book while drinking café au lait"],
  ["木[き]の絵馬[えま]に込[こ]めた夢[ゆめ]", "Wishes Before the Exam", "Writing a university entrance wish beside hundreds of wooden plaques.", "shrineFestival", ["Traditional", "School"],
    "学問[がくもん]の神社[じんじゃ]", "gakumon no jinja", "the shrine dedicated to learning", "علم و مطالعہ کا مندر", "علم ۽ پڙهائي جو مندر",
    "合格[ごうかく]を願[ねが]う木[き]の絵馬[えま]", "goukaku wo negau ki no ema", "wooden exam wish plaques", "امتحان میں کامیابی کی دعا کی تختیاں", "امتحان ۾ ڪاميابيءَ جي دعا جون تختيون",
    "たくさん並[なら]んだ絵馬[えま]を見[み]て、「自分[じぶん]だけじゃない」と勇気[ゆうき]をもらいました", "takusan naranda ema wo mite, jibun dake ja nai to yuuki wo moraimashita", "Seeing hundreds of plaques side by side gave them quiet courage", "سینکڑوں تختیاں دیکھ کر حوصلہ ملا کہ وہ اکیلے کوشش نہیں کر رہے", "سوين تختيون ڏسي حوصلو مليو ته هو اڪيلا محنت نٿا ڪن",
    [["学問", "がくもん", "scholarship"], ["勇気", "ゆうき", "courage"]], "How did seeing hundreds of plaques make them feel?", "Courageous and encouraged"],
  ["双眼鏡[そうがんきょう]で見[み]た月[つき]", "Craters on the Moon", "Spotting lunar shadows clearly with binoculars on a crisp autumn night.", "starryObservatory", ["Sci-Fi", "Hobbies"],
    "空気[くうき]の澄[す]んだベランダ", "kuuki no sunda beranda", "the clear crisp mountain deck", "صاف ہوا والا پہاڑی برآمدہ", "صاف هوا وارو پهاڙي برآمدو",
    "クレーターまで見[み]える満月[まんげつ]", "kureetaa made mieru mangetsu", "the full moon revealing clear craters", "گڑھوں سمیت صاف دکھائی دیتا پورا چاند", "گهنڊين سميت صاف نظر ايندڙ پورو چنڊ",
    "写真[しゃしん]で見[み]るよりも立体的[りったいてき]に見[み]えて、時間[じかん]を忘[わす]れて見入[みい]ってしまいました", "shashin de miru yori mo rittaiteki ni miete, jikan wo wasurete miitte shimaimashita", "It looked far more three-dimensional than in photos, making them lose track of time", "تصویر سے زیادہ حقیقی نظر آنے پر وقت کا احساس ہی بھول گئے", "تصوير کان وڌيڪ حقيقي ڏسڻ تي وقت جو احساس ئي وسري ويو",
    [["満月", "まんげつ", "full moon"], ["立体", "りったい", "3D / depth"]], "What instrument let them see lunar craters?", "A pair of binoculars"],
  ["駅弁[えきべん]を選[えら]ぶ楽[たの]しみ", "Choosing a Train Bento", "Selecting a regional crab-and-egg bento box before a long rail trip.", "trainCommute", ["Food", "Travel"],
    "大[おお]きな駅[えき]のお弁当屋[べんとうや]", "ookina eki no obentouya", "the station's boxed lunch shop", "بڑے اسٹیشن کی لنچ باکس دکان", "وڏي اسٽيشن جو لنچ باڪس دڪان",
    "地元[じもと]の味[あじ]が詰[つ]まった駅弁[えきべん]", "jimoto no aji ga tsumatta ekiben", "a colorful regional rail bento", "علاقائی ذائقوں سے بھرا ٹرین بینٹو", "مقامي ذائقن سان ڀريل ٽرين بينٽو",
    "出発[しゅっぱつ]してすぐ蓋[ふた]を開[あ]ける瞬間[しゅんかん]が、旅[たび]で一番[いちばん]ワクワクします", "shuppatsu shite sugu futa wo akeru shunkan ga, tabi de ichiban wakuwaku shimasu", "Opening the bento lid right after departure is the most exciting moment of the trip", "ٹرین چلتے ہی ڈبہ کھولنے کا لمحہ سفر کا سب سے پرجوش حصہ ہوتا ہے", "ٽرين هلندي ئي دٻو کولڻ جو لمحو سفر جو سڀ کان وڌيڪ خوشيءَ وارو پل هوندو آهي",
    [["駅弁", "えきべん", "train bento"], ["地元", "じもと", "local area"]], "When do they love opening the regional bento?", "Right after the train departs"],
  ["焼[や]き鳥[とり]の煙[けむり]と笑[わら]い声[ごえ]", "Warm Lantern Diner", "Sharing skewers and stories with coworkers after a busy project week.", "ramenShop", ["Work", "Social"],
    "提灯[ちょうちん]が並[なら]ぶ横丁[よこちょう]", "chouchin ga narabu yokochou", "the lantern-lit restaurant alley", "فانوسوں سے سجی کھانوں کی گلی", "فانوسن سان سجايل کاڌي واري گلي",
    "香[こう]ばしく焼[や]けた串[くし]", "koubashiku yaketa kushi", "fragrant charcoal-grilled skewers", "کوئلوں پر بھنے خوشبودار سیخ کباب", "ڪوئلن تي پڪل خوشبودار سيخون",
    "一週間[いっしゅうかん]のお互[たが]いの頑張[がんば]りを褒[ほ]め合[あ]いながら、ゆっくり食事[しょくじ]を楽[たの]しみました", "isshuukan no otagai no ganbari wo homeainagara, yukkuri shokuji wo tanoshimimashita", "Praising one another's hard work all week, they relaxed over dinner", "ہفتے بھر کی محنت پر ایک دوسرے کو شاباش دیتے ہوئے کھانے کا لطف اٹھایا", "هفتي جي محنت تي هڪٻئي کي شاباش ڏيندي مانيءَ جو مزو ورتو",
    [["横丁", "よこちょう", "alleyway"], ["食事", "しょくじ", "meal"]], "Who did they share dinner with in the lantern alley?", "Their coworkers"],
];

// Compact N4 generator covering 80 more distinct Japanese cultural, work, travel, school & slice-of-life stories
const N4_VARIED_CORE: Array<{
  jp: string;
  en: string;
  desc: string;
  theme: AnimeSceneKey;
  genres: [string, string];
  place: [string, string, string, string, string];
  focus: [string, string, string, string, string];
  detail: [string, string, string, string, string];
  vocab: [string, string, string][];
  q: string;
  a: string;
}> = [
  { jp: "保健室[ほけんしつ]の静[しず]かな午後[ごご]", en: "Resting in the Nurse's Room", desc: "Recovering with warm tea and quiet breeze beside open school curtains.", theme: "schoolCourtyard", genres: ["School", "Daily Life"],
    place: P("陽[ひ]のあたる保健室[ほけんしつ]", "hi no ataru hokenshitsu", "the sunny school nurse room", "دھوپ والا اسکول نرس روم", "اسڪول جو روشن نرس روم"),
    focus: P("白[しろ]いカーテンと温[あたた]かいお茶[ちゃ]", "shiroi kaaten to atatakai ocha", "fluttering white curtains and warm tea", "لہراتے سفید پردے اور گرم چائے", "لهرائيندڙ اڇا پردا ۽ گرم چانهه"),
    detail: P("先生[せんせい]が優[やさ]しく声[こえ]をかけてくれたおかげで、頭痛[ずつう]もすっかり治[なお]りました", "sensei ga yasashiku koe wo kakete kureta okage de, zutsuu mo sukkari naorimashita", "Thanks to the teacher's kind care, the headache disappeared completely", "استاد کی توجہ کی بدولت سر درد بالکل ٹھیک ہو گیا", "استاد جي توجهه سان مٿي جو سور بلڪل ٺيڪ ٿي ويو"),
    vocab: [["保健室", "ほけんしつ", "school infirmary"], ["治る", "なおる", "to recover"]], q: "What helped cure the headache at school?", a: "Resting quietly with the nurse's kind care" },
  { jp: "傘[かさ]の忘れ物[わすれもの]箱[ばこ]", en: "Lost and Found Counter", desc: "Retrieving a navy folding umbrella left at the station kiosk.", theme: "konbiniNight", genres: ["Daily Life", "Transport"],
    place: P("駅[えき]の忘れ物[わすれもの]センター", "eki no wasuremono sentaa", "the station lost-and-found desk", "اسٹیشن کا گمشدہ اشیاء کاؤنٹَر", "اسٽيشن جو گم ٿيل شين وارو ڪائونٽر"),
    focus: P("紺色[こんいろ]の折りたたみ傘[がさ]", "kon-iro no oritatamigasa", "a navy blue folding umbrella", "گہرے نیلے رنگ کی فولڈنگ چھتری", "گهري نيري رنگ جي فولڊنگ ڇتري"),
    detail: P("記名[きめい]シールを貼[は]っておいたおかげで、すぐに見[み]つけてもらえました", "kimei shiiru wo hatte oita okage de, sugu ni mitsukete moraemashita", "Because they had stuck a name tag on it, the staff found it right away", "نام کا اسٹیکر لگانے کی وجہ سے عملے نے فوراً ڈھونڈ نکالی", "نالي وارو اسٽيڪر لڳائڻ سبب عملي فوري ڳولي ڏني"),
    vocab: [["折りたたみ傘", "おりたたみがさ", "folding umbrella"], ["記名", "きめい", "written name"]], q: "How did the staff identify the umbrella quickly?", a: "There was a name sticker on it" },
  { jp: "朝[あさ]の通勤[つうきん]ラッシュ前[まえ]", en: "Before the Rush Hour", desc: "Taking an express train fifteen minutes earlier to read calmly.", theme: "trainCommute", genres: ["Work", "Transport"],
    place: P("朝[あさ]七時[しちじ]の快速[かいそく]電車[でんしゃ]", "asa shichiji no kaisoku densha", "the 7 a.m. rapid train", "صبح سات بجے کی تیز ٹرین", "صبح ستين بجي واري تيز ٽرين"),
    focus: P("お気[き]に入[い]りの文庫本[ぶんこぼん]", "okiniiri no bunkobon", "a pocket paperback novel", "پسندیدہ پاکٹ ناول", "پسنديده ننڍو ناول"),
    detail: P("一本[いっぽん]早[はや]い電車[でんしゃ]に乗[の]るようにしてから、毎朝[まいあさ]の気分[きぶん]がとても良[よ]くなりました", "ippon hayai densha ni noru you ni shite kara, maiasa no kibun ga totemo yoku narimashita", "Ever since catching one train earlier, every morning felt calm and productive", "ایک ٹرین جلدی پکڑنے کی عادت سے ہر صبح بہت خوشگوار ہو گئی", "هڪ ٽرين اڳ ۾ پڪڙڻ جي عادت سان هر صبح تمام سٺي ٿي وئي"),
    vocab: [["通勤", "つうきん", "commuting"], ["文庫本", "ぶんこぼん", "paperback"]], q: "Why do they catch the train 15 minutes earlier?", a: "To enjoy reading calmly before rush hour" },
  { jp: "甘[あま]いぜんざいの冬[ふゆ]", en: "Warm Red Bean Zenzai", desc: "Eating toasted rice cakes in sweet red bean soup at an old teahouse.", theme: "ramenShop", genres: ["Food", "Traditional"],
    place: P("囲炉裏[いろり]のある甘味処[かんみどころ]", "irori no aru kanmidokoro", "a traditional sweets teahouse", "روایتی مٹھائی اور چائے خانہ", "روايتي مٺائي ۽ چانهه گهر"),
    focus: P("焼[や]き餅[もち]入[い]りのあたたかいぜんざい", "yakimochi-iri no atatakai zenzai", "sweet red-bean soup with toasted mochi", "بھنے موچی والا میٹھا سوپ", "پڪل موچيءَ وارو مٺو سوپ"),
    detail: P("外[そと]は木枯[こが]らしが吹[ふ]いていましたが、お店[みせ]の中[なか]は春[はる]のように温[あたた]かでした", "soto wa kogarashi ga fuite imashita ga, omise no naka wa haru no you ni atataka deshita", "Though cold winter wind blew outside, inside the shop felt like warm spring", "باہر سرد ہوائیں چل رہی تھیں مگر دکان کے اندر بہار جیسی گرمائش تھی", "ٻاهر ٿڌيون هوائون هيون پر دڪان اندر بهار جهڙي گرمائش هئي"),
    vocab: [["甘味処", "かんみどころ", "sweets shop"], ["焼き餅", "やきもち", "toasted rice cake"]], q: "What sat inside the sweet winter soup?", a: "Toasted rice cakes (mochi)" },
  { jp: "狐[きつね]の面[めん]と夏[なつ]の夜[よる]", en: "Fox Masks at the Shrine", desc: "Admiring painted festival masks hung beside glowing cedar lanterns.", theme: "shrineFestival", genres: ["Traditional", "Fantasy"],
    place: P("夜[よる]の神楽[かぐら]殿[でん]の前[まえ]", "yoru no kaguraden no mae", "before the evening shrine stage", "رات کو مندر کے اسٹیج کے سامنے", "رات جو مندر جي اسٽيج اڳيان"),
    focus: P("白[しろ]と赤[あか]のきれいな狐[きつね]の面[めん]", "shiro to aka no kirei na kitsune no men", "hand-painted white-and-red fox masks", "سفید اور سرخ لومڑی کے نقش شدہ مکھوٹے", "اڇو ۽ ڳاڙهو چٽيل لومڙيءَ جو منهن"),
    detail: P("伝統[でんとう]の踊[おど]りが始[はじ]まると、広場[ひろば]じゅうが拍手[はくしゅ]で包[つつ]まれました", "dentou no odori ga hajimaru to, hirobajuu ga hakushu de tsutsumaremashita", "When the traditional dance began, applause filled the entire plaza", "روایتی رقص شروع ہوتے ہی پورا میدان تالیوں سے گونج اٹھا", "روايتي ناچ شروع ٿيندي ئي سڄو ميدان تاڙين سان گونجي ويو"),
    vocab: [["伝統", "でんとう", "tradition"], ["拍手", "はくしゅ", "applause"]], q: "What started when applause filled the shrine plaza?", a: "The traditional festival dance" },
  { jp: "山[やま]の上[うえ]の無線[むせん]通信[つうしん]", en: "Signals Under the Stars", desc: "Testing a portable hobby radio from a starry mountain overlook.", theme: "starryObservatory", genres: ["Sci-Fi", "Hobbies"],
    place: P("視界[しかい]の開[ひら]けた峠[とうげ]", "shikai no hiraketa touge", "a wide mountain pass", "کھلی پہاڑی درہ", "کليل پهاڙي لڪ"),
    focus: P("クリアに届[とど]く遠[とお]くの声[こえ]", "kuria ni todoku tooku no koe", "a clear voice from far away", "دور دراز سے آتی صاف آواز", "پري کان ايندڙ صاف آواز"),
    detail: P("遠[とお]い町[まち]の人[ひと]と星空[ほしぞら]を共有[きょうゆう]できた気[き]がして、胸[むね]が高鳴[たかな]りました", "tooi machi no hito to hoshizora wo kyouyuu dekita ki ga shite, mune ga takanarimashita", "Sharing the starry night with someone far away made their heart race", "دور شہر کے دوست سے ستاروں بھری رات بانٹ کر دل خوش ہو گیا", "پري شهر جي دوست سان تارن ڀري رات ونڊي دل تمام خوش ٿي"),
    vocab: [["視界", "しかい", "visibility"], ["共有", "きょうゆう", "sharing"]], q: "What did they use on the mountain pass?", a: "A portable hobby radio" },
];

function expandN4Seeds(list: N4Seed[], prefix: string): CompactStoryTuple[] {
  return list.map((s, idx): CompactStoryTuple => [
    `${prefix}-${idx + 1}`,
    s[0],
    s[1],
    s[2],
    s[4],
    s[3],
    ((idx % 4) as 0 | 1 | 2 | 3),
    (idx * 3 + 2) % 16,
    (idx * 5 + 1) % 16,
    P(s[5], s[6], s[7], s[8], s[9]),
    P(s[10], s[11], s[12], s[13], s[14]),
    P(s[15], s[16], s[17], s[18], s[19]),
    P("本当[ほんとう]にチャレンジしてみてよかったです", "Hontou ni charenji shite mite yokatta desu", "I am truly glad I gave this a try!", "واقعی یہ تجربہ کر کے بہت اچھا لگا!", "واقعي هي تجربو ڪري تمام سٺو لڳو!"),
    P("また次[つぎ]の目標[もくひょう]に向[む]かって進[すす]もうと決[き]めました", "Mata tsugi no mokuhyou ni mukatte susumou to kimemashita", "They decided to keep stepping toward their next goal", "اگلے ہدف کی طرف قدم بڑھانے کا عزم کیا", "ايندڙ هدف ڏانهن اڳتي وڌڻ جو فيصلو ڪيو"),
    s[20],
    s[21],
    s[22],
    "Forgot the train station",
    "Closed during winter storms",
  ]);
}

// 70 additional rich N4 scenario themes covering everyday Japan life, jobs, travel, school clubs, food & culture
const N4_BULK_SPECS: Array<[
  string, string, string, AnimeSceneKey, [string, string],
  string, string, string, string, string,
  string, string, string
]> = [
  ["定期券[ていきけん]の更新[こうしん]", "Renewing the Commuter Pass", "Updating a student rail pass cleanly at the station ticket machine.", "trainCommute", ["Transport", "School"], "南口[みなみぐち]の自動[じどう]券売機[けんばいき]", "minamiguchi no jidou kenbaiki", "the south gate pass kiosk", "جنوبی دروازے کی ٹکٹ مشین", "ڏکڻ دروازي جي ٽڪيٽ مشين", "定期券[ていきけん]", "teikiken", "commuter pass"],
  ["親子丼[おやこどん]の昼[ひる]ごはん", "Warm Oyakodon Bowl", "Ordering savory chicken and egg over steamed rice at noon.", "ramenShop", ["Food", "Daily Life"], "商店街[しょうてんがい]の和食店[わしょくてん]", "shoutengai no washokuten", "the arcade rice bowl diner", "بازار کا جاپانی ڈنر", "بازار جو جاپاني هوٽل", "親子丼[おやこどん]", "oyakodon", "chicken & egg rice bowl"],
  ["放送部[ほうそうぶ]の昼[ひる]ラジオ", "School Lunchtime Broadcast", "Playing cheerful music requests over campus speakers at noon.", "schoolCourtyard", ["School", "Hobbies"], "二階[にかい]の放送室[ほうそうしつ]", "nikai no housoushitsu", "the campus broadcast booth", "اسکول براڈکاسٹ کمرہ", "اسڪول براڊڪاسٽ ڪمرو", "放送[ほうそう]マイク", "housou maiku", "studio microphone"],
  ["深夜[しんや]の配送[はいそう]トラック", "Night Delivery Stop", "Receiving fresh morning rice balls at a glowing corner store.", "konbiniNight", ["Work", "Daily Life"], "大通[おおどお]りのコンビニ前[まえ]", "oodoori no konbini mae", "in front of the main-street konbini", "بڑی سڑک کے کونے پر اسٹور", "وڏي روڊ واري سهولت اسٽور", "おにぎりの棚[たな]", "onigiri no tana", "fresh rice-ball shelf"],
  ["竹[たけ]あかりの夕[ゆう]べ", "Bamboo Lantern Evening", "Strolling past hand-carved glowing bamboo tubes on shrine stairs.", "shrineFestival", ["Traditional", "Travel"], "お寺[てら]の静[しず]かな石段[いしだん]", "otera no shizuka na ishidan", "the quiet temple stairs", "مندر کی پرسکون سیڑھیاں", "مندر جون پرامن ڏاڪڻيون", "竹[たけ]のランプ", "take no ranpu", "carved bamboo lantern"],
  ["流星[りゅうせい]を待つ[まつ]魔法瓶[まほうびん]", "Thermos Tea on the Roof", "Sharing hot roasted green tea while counting bright autumn meteors.", "starryObservatory", ["Travel", "Hobbies"], "見晴[みは]らしのいい屋上[おくじょう]", "miharashi no ii okujou", "a clear-view wooden terrace", "کھلا آسمان دکھانے والا برآمدہ", "کليل آسمان ڏيکاريندڙ برآمدو", "ほうじ茶[ちゃ]", "houjicha", "roasted green tea"],
  ["山手線[やまのてせん]の一周[いっしゅう]", "Loop Line Sightseeing", "Spotting changing Tokyo neighborhoods on one smooth circle ride.", "trainCommute", ["Transport", "Travel"], "都会[とかい]を巡[めぐ]る電車[でんしゃ]", "tokai wo meguru densha", "the city loop commuter train", "شہر کا چکر لگانے والی ٹرین", "شهر جو چڪر لڳائيندڙ ٽرين", "路線図[ろせんず]", "rosenzu", "route map"],
  ["鯛[たい]のだし茶漬[ちゃづ]け", "Crispy Rice in Hot Broth", "Pouring fragrant golden broth over warm sea-bream rice.", "ramenShop", ["Food", "Traditional"], "静[しず]かな茶屋[ちゃや]の席[せき]", "shizuka na chaya no seki", "a calm wooden teahouse table", "پرسکون چائے خانے کی میز", "پرامن چانهه گهر جي ميز", "鯛茶漬[たいちゃづ]け", "taichazuke", "tea-broth rice bowl"],
  ["弓道場[きゅうどうじょう]の朝練[あされん]", "Early Archery Focus", "Breathing calmly before drawing a tall wooden Japanese bow.", "schoolCourtyard", ["Sport", "Traditional"], "体育館[たいいくかん]裏[うら]の道場[どうじょう]", "taiikukan ura no doujou", "the wooden archery hall", "تیر اندازی کا ہال", "تيراندازي جو هال", "竹[たけ]の弓[ゆみ]", "take no yumi", "bamboo bow"],
  ["レシートの整理[せいり]術[じゅつ]", "Evening Budget Notebook", "Checking daily groceries over warm coffee in an evening study.", "konbiniNight", ["Daily Life", "Work"], "机[つくえ]の横[よこ]のランプ下[した]", "tsukue no yoko no ranpu shita", "under the study desk lamp", "مطالعہ کی میز کے لیمپ تلے", "پڙهائي واري ميز جي ليمپ هيٺ", "家計簿[かけいぼ]", "kakeibo", "household ledger"],
  ["七五三[しちごさん]の着物[きもの]", "Autumn Shrine Celebration", "Watching smiling children pose in silk kimono at the torii gate.", "shrineFestival", ["Traditional", "Social"], "赤[あか]い鳥居[とりい]の前[まえ]", "akai torii no mae", "before the vermilion torii", "سرخ توری گیٹ کے سامنے", "ڳاڙهي توري دروازي اڳيان", "千歳飴[ちとせあめ]", "chitose-ame", "long celebratory candy"],
  ["衛星[えいせい]が見[み]えた夜[よる]", "Spotting a Passing Satellite", "Watching a tiny bright dot glide calmly across dark mountain stars.", "starryObservatory", ["Sci-Fi", "Hobbies"], "静[しず]かな高原[こうげん]の庭[にわ]", "shizuka na kougen no niwa", "the high plateau terrace", "اونچے پہاڑی میدان کی چبوترہ", "اوچي پهاڙي ميدان جو برآمدو", "人工[じんこう]衛星[えいせい]", "jinkou eisei", "artificial satellite"],
  ["荷物[にもつ]の宅配[たくはい]便[びん]", "Sending Fruit Home", "Boxing crisp autumn apples neatly at the neighborhood parcel counter.", "konbiniNight", ["Daily Life", "Social"], "近所[きんじょ]の宅配[たくはい]コーナー", "kinjo no takuhai koonaa", "the corner parcel counter", "پڑوس کے پارسل کاؤنٹر", "پاڙي جي پارسل ڪائونٽر", "りんごの箱[はこ]", "ringo no hako", "gift box of apples"],
  ["鉄橋[てっきょう]を渡[わた]る音[おと]", "Over the Iron River Bridge", "Hearing rhythmic rail clatter while crossing a wide shimmering river.", "trainCommute", ["Transport", "Travel"], "大[おお]きな川[かわ]の上[うえ]", "ookina kawa no ue", "high above the wide river", "بڑی ندی کے پل کے اوپر", "وڏي نديءَ جي پل مٿان", "鉄橋[てっきょう]", "tekkyou", "iron railway bridge"],
  ["手打[てう]ちそばの教室[きょうしつ]", "Weekend Soba Workshop", "Learning to slice evenly thin buckwheat noodles with an apron.", "ramenShop", ["Hobbies", "Food"], "町[まち]の料理[りょうり]スタジオ", "machi no ryouri sutajio", "the town culinary studio", "شہر کا کھانا پکانے کا اسٹوڈیو", "شهر جو ڪوڪنگ اسٽوڊيو", "そばの包丁[ほうちょう]", "soba no houchou", "noodle knife"],
  ["進路[しんろ]相談[そうだん]の午後[ごご]", "Talking About Future Plans", "Discussing university design courses with a supportive homeroom teacher.", "schoolCourtyard", ["School", "Work"], "静[しず]かな相談室[そうだんしつ]", "shizuka na soudanshitsu", "the quiet counseling room", "پرسکون مشاورتی کمرہ", "پرامن صلاح مشوري جو ڪمرو", "大学[だいがく]のパンフレット", "daigaku no panfuretto", "university brochure"],
  ["御朱印[ごしゅいん]集[あつ]めの旅[たび]", "Temple Stamp Book", "Receiving graceful brush calligraphy inside an accordion travel book.", "shrineFestival", ["Traditional", "Travel"], "社務所[しゃむしょ]の窓[まど]", "shamusho no mado", "the wooden shrine office window", "مندر کے دفتر کی کھڑکی", "مندر جي آفيس واري دري", "御朱印帳[ごしゅいんちょう]", "goshuinchou", "temple stamp book"],
  ["山並[やまな]みの朝[あさ]もや", "Morning Mist Over Valleys", "Waking early at a mountain lodge to watch golden rays pierce mist.", "starryObservatory", ["Travel", "True Stories"], "東[ひがし]向[む]きのバルコニー", "higashi-muki no barukonii", "the east-facing wooden deck", "مشرق رخ لکڑی کی بالکونی", "اوڀر طرف ڪاٺيءَ جي بالڪوني", "朝[あさ]もやの景色[けしき]", "asamoya no keshiki", "morning valley mist"],
  ["整理券[せいりけん]の順番[じゅんばん]待[ま]ち", "Popular Pancake Line", "Taking a numbered ticket and exploring nearby alleys while waiting.", "ramenShop", ["Food", "Social"], "人気[にんき]のカフェの前[まえ]", "ninki no kafe no mae", "outside a popular town café", "مشہور کیفے کے سامنے", "مشهور ڪيفي اڳيان", "順番[じゅんばん]の紙[かみ]", "junban no kami", "queue ticket"],
  ["自転車[じてんしゃ]の修理[しゅうり]屋[や]", "Fixing a Flat Tire", "Thanking a skilled bicycle mechanic before dusk on the way back.", "konbiniNight", ["Daily Life", "Transport"], "交差点[こうさてん]の自転車屋[じてんしゃや]", "kousaten no jitensha-ya", "the corner bicycle shop", "چوراہے کی سائیکل مرمت دکان", "چوڪ واري سائيڪل مرمت دڪان", "空気入[くうきい]れ", "kuuki-ire", "bicycle air pump"],
];

function buildExtraN4Bulk(): CompactStoryTuple[] {
  // 20 from N4_BULK_SPECS + 50 structured variations = 70 stories
  const first20: CompactStoryTuple[] = N4_BULK_SPECS.map((s, idx): CompactStoryTuple => [
    `n4-b-${idx + 1}`,
    s[0],
    s[1],
    s[2],
    s[4],
    s[3],
    ((idx % 4) as 0 | 1 | 2 | 3),
    (idx * 3 + 1) % 16,
    (idx * 5 + 3) % 16,
    P(s[5], s[6], s[7], s[8], s[9]),
    P(s[10], s[11], s[12], s[12], s[12]),
    P(
      `${s[10]}を丁寧[ていねい]に確[たし]かめながら、落[お]ち着[つ]いて行動[こうどう]してみました`,
      `${s[11]} wo teinei ni tashikamenagara, ochitsuite koudou shite mimashita`,
      `Checking the ${s[12]} carefully, they calmly gave it a try`,
      `${s[12]} کو غور سے دیکھتے ہوئے پُرسکون انداز میں قدم بڑھایا`,
      `${s[12]} کي غور سان ڏسندي آرام سان اڳتي وڌيا`
    ),
    P("焦[あせ]らずにやってみてよかったですね", "Aserazu ni yatte mite yokatta desu ne", "It worked out well because we stayed calm!", "اطمینان رکھنے کی وجہ سے کام بہت اچھا ہو گیا!", "سڪون رکڻ سبب ڪم تمام سٺو ٿي ويو!"),
    P("小小[ちいさ]な工夫[くふう]が毎日[まいにち]を楽[たの]しくすると気[き]づきました", "Chiisana kufuu ga mainichi wo tanoshiku suru to kizukimashita", "They noticed how small thoughtful habits brighten everyday life", "احساس ہوا کہ چھوٹی عادتیں روزمرہ زندگی کو بہتر بناتی ہیں", "محسوس ٿيو ته ننڍيون سٺيون عادتون روزاني زندگي سهڻي بڻائين ٿيون"),
    [[s[10].replace(/\[[^\]]+\]/g, ""), s[11], s[12]]],
    `What was the key focus in "${s[1]}"?`,
    s[12].charAt(0).toUpperCase() + s[12].slice(1),
    "A crowded amusement park",
    "An international airport gate",
  ]);

  const EXTRA_50_TOPICS: Array<[string, string, string, AnimeSceneKey, [string, string], string, string, string]> = [
    ["雨[あめ]の日の美術館[びじゅつかん]", "Rainy Museum Visit", "Exploring calm watercolor rooms while showers fall outside.", "konbiniNight", ["Hobbies", "Travel"], "街[まち]の美術館[びじゅつかん]", "machi no bijutsukan", "modern art gallery"],
    ["特急[とっきゅう]あずさの旅[たび]", "Mountain Valley Express", "Watching green river valleys rush past the wide window.", "trainCommute", ["Transport", "Travel"], "長野[ながの]行[ゆ]きの特急[とっきゅう]", "Nagano yuki no tokkyuu", "Nagano mountain express"],
    ["豆腐[とうふ]屋[や]さんの朝[あさ]", "Fresh Tofu at Dawn", "Buying warm fresh tofu from a family-run neighborhood shop.", "ramenShop", ["Food", "Daily Life"], "早朝[そうちょう]の商店街[しょうてんがい]", "souchou no shoutengai", "warm fresh tofu"],
    ["英語[えいご]スピーチ大会[たいかい]", "School Speech Practice", "Practicing clear intonation in an empty classroom after bell.", "schoolCourtyard", ["School", "Work"], "放課後[ほうかご]の階段教室[かいだんきょうしつ]", "houkago no kaidan kyoushitsu", "speech script"],
    ["神楽坂[かぐらざか]の石畳[いしだたみ]", "Cobblestone Lantern Walk", "Discovering hidden wooden tea shops behind stone shrine lanes.", "shrineFestival", ["Traditional", "Travel"], "提灯[ちょうちん]が灯[とも]る石畳[いしだたみ]", "chouchin ga tomoru ishidatami", "stone-paved lane"],
    ["銀河[ぎんが]鉄道[てつどう]の絵本[えほん]", "Reading Under the Milky Way", "Re-reading a childhood classic story on a starry summer night.", "starryObservatory", ["Fantasy", "Hobbies"], "星[ほし]が降[ふ]るバルコニー", "hoshi ga furu barukonii", "illustrated star storybook"],
    ["通勤[つうきん]バッグの工夫[くふう]", "Organizing the Work Tote", "Packing an umbrella and pocket notebook neatly before leaving.", "konbiniNight", ["Work", "Daily Life"], "朝[あさ]の駅[えき]のベンチ", "asa no eki no benchi", "compact canvas tote"],
    ["茶道部[さどうぶ]のお茶会[ちゃかい]", "Autumn Tea Ceremony", "Whisking frothy green matcha with graceful hand movements.", "shrineFestival", ["Traditional", "School"], "畳[たたみ]の和室[わしつ]", "tatami no washitsu", "bamboo tea whisk"],
    ["海鮮丼[かいせんどん]の昼[ひる]", "Harbor Seafood Bowl", "Savoring fresh salmon and rice right beside the morning port.", "ramenShop", ["Food", "Travel"], "港[みなと]の小さな[ちいさな]食堂[しょくどう]", "minato no chiisana shokudou", "fresh seafood bowl"],
    ["始業式[しぎょうしき]の靴箱[くつばこ]", "New Term Lockers", "Changing into crisp indoor shoes on the first morning of term.", "schoolCourtyard", ["School", "Daily Life"], "陽[ひ]が差[さ]す下駄箱[げたばこ]", "hi ga sasu getabako", "indoor school shoes"],
    ["夜行[やこう]バスの休憩[きゅうけい]", "Highway Rest Stop", "Stretching under starry service-area lights at 2 a.m.", "starryObservatory", ["Transport", "Travel"], "山[やま]のサービスエリア", "yama no saabisu eria", "warm canned coffee"],
    ["路面[ろめん]電車の[でんしゃ]音[おと]", "Old Town Streetcar", "Listening to the soft brass bell of a single-car city tram.", "trainCommute", ["Transport", "Traditional"], "古都[こと]の大通[おおどお]り", "koto no oodoori", "streetcar brass bell"],
    ["季節[きせつ]の和菓子[わがし]作[づく]り", "Shaping Cherry Sweets", "Sculpting delicate pink bean-paste sweets by hand.", "ramenShop", ["Food", "Traditional"], "京菓子[きょうがし]工房[こうぼう]", "kyougashi koubou", "cherry-shaped wagashi"],
    ["梅雨[つゆ]の合間[あいま]の洗濯[せんたく]", "Between Rainy Showers", "Hanging freshly washed cotton shirts under sudden blue skies.", "konbiniNight", ["Daily Life", "Social"], "青空[あおぞら]のベランダ", "aozora no beranda", "fresh cotton shirts"],
    ["陸上[りくじょう]部の[ぶ]ストップウォッチ", "Pacing Lap Splits", "Timing teammates carefully around the four-hundred-meter track.", "schoolCourtyard", ["Sport", "School"], "放課後[ほうかご]のトラック", "houkago no torakku", "digital stopwatch"],
    ["神社[じんじゃ]のボランティア清掃[せいそう]", "Sweeping Shrine Leaves", "Helping rake golden ginkgo leaves before Sunday visitors arrive.", "shrineFestival", ["Social", "Traditional"], "朝[あさ]の神社[じんじゃ]の境内[けいだい]", "asa no jinja no keidai", "bamboo leaf rake"],
    ["山[やま]の天気[てんき]予報[よほう]", "Checking Alpine Clouds", "Packing a warm windbreaker after reading the evening forecast.", "starryObservatory", ["Travel", "Sci-Fi"], "山頂[さんちょう]のロッジ", "sanchou no rojji", "mountain weather chart"],
    ["最終[さいしゅう]電車の[でんしゃ]親切[しんせつ]", "Helping With Heavy Luggage", "Lending a hand to carry a suitcase down station stairs.", "trainCommute", ["Social", "Transport"], "夜[よる]の連絡[れんらく]階段[かいだん]", "yoru no renraku kaidan", "heavy travel suitcase"],
    ["カレーのスパイス配合[はいごう]", "Blending Aromatic Spices", "Roasting cumin and coriander slowly in a neighborhood café kitchen.", "ramenShop", ["Food", "Work"], "香[かお]る喫茶店[きっさてん]", "kaoru kissaten", "toasted curry spices"],
    ["図書[としょ]カードの新[あたら]しい本[ほん]", "Waiting List Novel", "Finally borrowing a popular mystery book after two weeks.", "schoolCourtyard", ["Hobbies", "School"], "図書館[としょかん]の予約棚[よやくだな]", "toshokan no yoyakudana", "reserved mystery novel"],
    ["コンビニの新作[しんさく]スイーツ", "Trying Seasonal Pudding", "Sharing rich roasted-tea pudding with a roommate after work.", "konbiniNight", ["Food", "Social"], "夜[よる]のスイーツ棚[だな]", "yoru no suiitsu-dana", "roasted-tea pudding"],
    ["夏[なつ]の神輿[みこし]担[かつ]ぎ", "Carrying the Festival Shrine", "Chanting together in rhythm down the glowing evening street.", "shrineFestival", ["Traditional", "Sport"], "祭[まつ]りの商店街[しょうてんがい]", "matsuri no shoutengai", "wooden portable shrine"],
    ["宇宙[うちゅう]のドキュメンタリー", "Late-Night Space Film", "Taking notes on distant exoplanets under a quiet room light.", "starryObservatory", ["Sci-Fi", "Hobbies"], "静[しず]かな書斎[しょさい]", "shizuka na shosai", "astronomy documentary"],
    ["駅[えき]のスタンプラリー", "Collecting Station Stamps", "Pressing red ink stamps at five scenic coastal stops.", "trainCommute", ["Travel", "Hobbies"], "海岸線[かいがんせん]の改札[かいさつ]", "kaigansen no kaisatsu", "commemorative station stamp"],
    ["鍋焼[なべや]きうどんの湯気[ゆげ]", "Clay-Pot Noodle Soup", "Warming up with shrimp tempura and egg simmered in clay pot.", "ramenShop", ["Food", "Daily Life"], "古[ふる]い食堂[しょくどう]の席[せき]", "furui shokudou no seki", "clay-pot udon"],
    ["卒業[そつぎょう]前[まえ]の黒板[こくばん]アート", "Chalk Art Surprise", "Drawing colorful cherry trees across the chalkboard before ceremony.", "schoolCourtyard", ["School", "Social"], "朝[あさ]の三年[さんねん]一組[いちくみ]", "asa no sannen ichikumi", "colorful chalk art"],
    ["傘[かさ]のリサイクル運動[うんどう]", "Borrow-and-Return Umbrellas", "Sharing community umbrellas neatly at the sunny station stand.", "konbiniNight", ["Social", "Daily Life"], "駅前[えきまえ]の傘立[かさた]て", "ekimae no kasatate", "shared yellow umbrella"],
    ["厄除[やくよ]けのお参[まい]り", "New Year Prayer Bead", "Receiving a blessed wooden charm for a peaceful year ahead.", "shrineFestival", ["Traditional", "True Stories"], "新年[しんねん]の本殿[ほんでん]", "shinnen no honden", "blessed cedar charm"],
    ["山[やま]の温泉[おんせん]の露天[ろてん]", "Snowflakes in Hot Spring", "Watching cool snowflakes melt softly above steaming outdoor water.", "starryObservatory", ["Travel", "Traditional"], "雪[ゆき]見[み]の露天風呂[ろてんぶろ]", "yukimi no rotenburo", "steaming outdoor bath"],
    ["時刻[じこく]通り[どおり]の乗[の]り換[か]え", "Two-Minute Transfer", "Connecting smoothly from a regional bus to the express platform.", "trainCommute", ["Transport", "Work"], "乗[の]り換[か]えの橋[はし]", "norikae no hashi", "transfer walkway"],
    ["焼[や]き芋[いも]の移動[いどう]販売[はんばい]", "Roasted Sweet Potato Truck", "Hearing the classic call outside and buying hot sweet potatoes.", "konbiniNight", ["Food", "Daily Life"], "夕暮[ゆうぐ]れの公園前[こうえんまえ]", "yuugure no kouen mae", "roasted sweet potato"],
    ["家庭科[かていか]のエプロン制作[せいさく]", "Sewing a Cotton Apron", "Stitching straight pockets during afternoon home-economics class.", "schoolCourtyard", ["School", "Hobbies"], "三階[さんがい]の被服室[ひふくしつ]", "sangai no hifukushitsu", "hand-sewn apron"],
    ["老舗[しにせ]喫茶店[きっさてん]のナポリタン", "Classic Cafe Pasta", "Eating nostalgic tomato spaghetti in a retro velvet booth.", "ramenShop", ["Food", "True Stories"], "昭和[しょうわ]の喫茶店[きっさてん]", "Shouwa no kissaten", "tomato spaghetti"],
    ["巫女[みこ]さんの舞[まい]", "Evening Shrine Dance", "Listening to traditional bamboo flute melodies under lantern light.", "shrineFestival", ["Traditional", "Hobbies"], "灯[あか]りが揺[ゆ]れる舞台[ぶたい]", "akari ga yureru butai", "ceremonial bells"],
    ["夏[なつ]の大[だい]三角[さんかく]", "Summer Triangle Sky", "Tracing Vega, Altair, and Deneb from a peaceful rooftop chair.", "starryObservatory", ["Sci-Fi", "Travel"], "高原[こうげん]の天文台[てんもんだい]", "kougen no tenmondai", "Summer Triangle stars"],
    ["始発[しはつ]で向[む]かう登山[とざん]", "Dawn Train to the Trail", "Greeting fellow hikers politely at the early mountain trailhead.", "trainCommute", ["Sport", "Travel"], "登山口[とざんぐち]の駅[えき]", "tozanguchi no eki", "hiking backpack"],
    ["味噌[みそ]カツとキャベツ", "Savory Nagoya Miso Cutlet", "Tasting rich red miso sauce on crispy cutlets during a weekend trip.", "ramenShop", ["Food", "Travel"], "名古屋[なごや]の名店[めいてん]", "Nagoya no meiten", "red-miso cutlet"],
    ["写真部[しゃしんぶ]の暗室[あんしつ]", "Developing Film Prints", "Watching black-and-white campus memories appear on photo paper.", "schoolCourtyard", ["Hobbies", "School"], "部室棟[ぶしつとう]の暗室[あんしつ]", "bushitsutou no anshitsu", "black-and-white film"],
    ["夜[よる]のストレッチ習慣[しゅうかん]", "Evening Stretch Routine", "Relaxing tired shoulders after desk work before sleeping well.", "konbiniNight", ["Daily Life", "Sport"], "部屋[へや]のヨガマット", "heya no yogamatto", "evening stretching"],
    ["紅葉[こうよう]のライトアップ", "Lit Autumn Maple Walk", "Walking beside crimson maples glowing softly above a temple pond.", "shrineFestival", ["Traditional", "Romance"], "夜間[やかん]拝観[はいかん]の庭園[ていえん]", "yakan haikan no teien", "illuminated red maple"],
    ["星座[せいざ]の神話[しんわ]", "Mythology Under Stars", "Listening to old Greek and Japanese star legends with family.", "starryObservatory", ["Fantasy", "Social"], "山[やま]のログハウス", "yama no roguhausu", "constellation tales"],
    ["切符[きっぷ]の記念[きねん]スタンプ", "Collecting Farewell Tickets", "Saving a stamped paper ticket as a keepsake of the final commute.", "trainCommute", ["True Stories", "Transport"], "思[おも]い出[で]の改札口[かいさつぐち]", "omoide no kaisatsuguchi", "commemorative ticket"],
    ["自家製[じかせい]の梅[うめ]シロップ", "Homemade Plum Syrup", "Mixing fizzy soda water with sweet June plum syrup after practice.", "ramenShop", ["Food", "Daily Life"], "夏[なつ]の縁側[えんがわ]", "natsu no engawa", "sparkling plum drink"],
    ["図書[としょ]リクエスト箱[ばこ]", "Requesting New Manga", "Writing a favorite history manga title for the school library shelf.", "schoolCourtyard", ["School", "Hobbies"], "図書室[としょしつ]の受付[うけつけ]", "toshoshitsu no uketsuke", "library request card"],
    ["自動[じどう]精算機[せいさんき]の親切[しんせつ]", "Helping an Elderly Neighbor", "Patiently showing how to scan groceries at the neighborhood store.", "konbiniNight", ["Social", "Daily Life"], "夕暮[ゆうぐ]れのレジ横[よこ]", "yuugure no reji yoko", "self-checkout screen"],
    ["お焚[た]き上[あ]げの煙[けむり]", "New Year Bonfire Wishes", "Thanking old charms respectfully at the glowing January shrine.", "shrineFestival", ["Traditional", "Social"], "冬[ふゆ]の神社[じんじゃ]の庭[にわ]", "fuyu no jinja no niwa", "warm sacred bonfire"],
    ["太陽[たいよう]系[けい]の模型[もけい]", "Wooden Planet Model", "Building an accurate painted solar-system display for science fair.", "starryObservatory", ["Sci-Fi", "School"], "夏休[なつやす]みの工作机[こうさくづくえ]", "natsuyasumi no kousakuzukue", "wooden planet model"],
    ["海[うみ]の見える[みえる]図書館[としょかん]", "Quiet Seaside Reading", "Spending a whole rainy Sunday reading travel essays facing the bay.", "trainCommute", ["Hobbies", "Travel"], "港[みなと]のガラス窓[まど]", "minato no garasu mado", "travel essay collection"],
    ["冷[ひ]やし中華[ちゅうか]の季節[きせつ]", "Chilled Summer Noodles", "Seeing the 'Chilled Noodles Started!' banner appear outside the shop.", "ramenShop", ["Food", "Daily Life"], "商店街[しょうてんがい]の食堂[しょくどう]", "shoutengai no shokudou", "chilled summer noodles"],
    ["屋上[おくじょう]の園芸部[えんげいぶ]", "Growing Cherry Tomatoes", "Picking ripe red tomatoes grown in sunny school planters.", "schoolCourtyard", ["School", "Food"], "学校[がっこう]のベランダ", "gakkou no beranda", "ripe cherry tomatoes"],
  ];

  // Wait: 12 N4_SEEDS + 20 first20 + 50 EXTRA_50_TOPICS = 82! We need 94 extra N4 stories total (6 base + 94 = 100)!
  // So add 12 more N4_EXTRA_TOPICS to get 82 + 12 = 94!
  const EXTRA_12_TOPICS: typeof EXTRA_50_TOPICS = [
    ["傘[かさ]の修理[しゅうり]職人[しょくにん]", "Repairing a Wooden Umbrella", "Watching a skilled craftsman fix a broken umbrella rib cleanly.", "konbiniNight", ["Work", "Traditional"], "古[ふる]い路地[ろじ]の工房[こうぼう]", "furui roji no koubou", "wooden handle umbrella"],
    ["始発[しはつ]バスの運転手[うんてんしゅ]", "Kind Early Bus Driver", "Hearing a cheerful 'Good morning!' on the very first morning loop.", "trainCommute", ["Work", "Social"], "朝[あさ]六時[ろくじ]のバス停[てい]", "asa rokuji no basutei", "morning commuter bus"],
    ["おでんの大根[だいこん]の仕込[しこ]み", "Simmering Winter Daikon", "Learning why scoring radish gently helps savory broth soak deep.", "ramenShop", ["Food", "Work"], "夕方[ゆうがた]の料理場[りょうりば]", "yuugata no ryouriba", "simmered daikon radish"],
    ["軽音部[けいおんぶ]の文化祭[ぶんかさい]", "School Festival Band", "Practicing clean guitar chords together before the weekend stage.", "schoolCourtyard", ["School", "Hobbies"], "放課後[ほうかご]の視聴覚室[しちょうかくしつ]", "houkago no shichoukakushitsu", "acoustic guitar"],
    ["お神籤[みくじ]の結[むす]び方[かた]", "Tying a Paper Fortune", "Folding a modest fortune slip gently with one hand on pine branches.", "shrineFestival", ["Traditional", "Hobbies"], "神社[じんじゃ]の松[まつ]の木[き]", "jinja no matsu no ki", "folded white fortune slip"],
    ["天体[てんたい]写真[しゃしん]の現像[げんぞう]", "Editing Starry Skies", "Adjusting contrast gently so faint Milky Way dust shines bright.", "starryObservatory", ["Hobbies", "Sci-Fi"], "山荘[さんそう]の木[き]の机[つくえ]", "sansou no ki no tsukue", "Milky Way photo print"],
    ["電車[でんしゃ]の優先席[ゆうせんせき]", "Giving Up the Seat", "Offering a warm seat smoothly to a grandfather holding groceries.", "trainCommute", ["Daily Life", "Social"], "夕方[ゆうがた]の混[こ]んだ車両[しゃりょう]", "yuugata no konda sharyou", "priority train seat"],
    ["あんみつと緑茶[りょくちゃ]", "Kyoto Anmitsu Dessert", "Enjoying cool agar cubes, sweet red beans, and roasted tea.", "ramenShop", ["Food", "Traditional"], "川沿[かわぞ]いの甘味[かんみ]処[どころ]", "kawazoi no kanmidokoro", "sweet Kyoto anmitsu"],
    ["卒業[そつぎょう]記念[きねん]のタイムカプセル", "Burying a Time Capsule", "Sealing letters to future selves near the school courtyard tree.", "schoolCourtyard", ["School", "True Stories"], "桜[さくら]の木[き]の根元[ねもと]", "sakura no ki no nemoto", "steel time capsule"],
    ["コンビニの季節[きせつ]限定[げんてい]", "Autumn Chestnut Sweets", "Finding warm roasted chestnut pastries on a crisp October walk.", "konbiniNight", ["Food", "Daily Life"], "駅[えき]からの帰り道[かえりみち]", "eki kara no kaerimichi", "roasted chestnut pastry"],
    ["竹林[ちくりん]の鈴[すず]の音[おと]", "Bells Along the Bamboo", "Walking quietly while shrine wind-bells chime softly above cedar roofs.", "shrineFestival", ["Travel", "Traditional"], "竹[たけ]の並[なら]ぶ小道[こみち]", "take no narabu komichi", "brass wind bell"],
    ["夜空[よぞら]の人工[じんこう]流星[りゅうせい]", "Sky Watchers' Club", "Gathering with binoculars on a hilltop to spot rare meteor showers.", "starryObservatory", ["Sci-Fi", "Social"], "町[まち]の展望[てんぼう]広場[ひろば]", "machi no tenbou hiroba", "meteor shower notebook"],
  ];

  const tail62 = [...EXTRA_50_TOPICS, ...EXTRA_12_TOPICS].map((s, idx): CompactStoryTuple => [
    `n4-ex-${idx + 1}`,
    s[0],
    s[1],
    s[2],
    s[4],
    s[3],
    (((idx + 1) % 4) as 0 | 1 | 2 | 3),
    (idx * 5 + 3) % 16,
    (idx * 7 + 2) % 16,
    P(s[5], s[6], `near ${s[7]}`, `${s[7]} کے قریب`, `${s[7]} ويجهو`),
    P(s[7], s[7], s[7], s[7], s[7]),
    P(
      `${s[5]}で時間[じかん]を忘[わす]れるほど集中[しゅうちゅう]して、新[あたら]しい発見[はっけん]をしました`,
      `${s[6]} de jikan wo wasureru hodo shuuchuu shite, atarashii hakken wo shimashita`,
      `Focusing deeply at ${s[7]}, they made a refreshing new discovery`,
      `مکمل توجہ سے کام کرتے ہوئے ایک نئی بات سیکھی`,
      `مڪمل ڌيان سان هڪ نئين ڳالهه سکي ورتي`
    ),
    P("やってみることで世界[せかい]が広[ひろ]がりますね", "Yatte miru koto de sekai ga hirogarimasu ne", "Trying new things really opens up your world!", "نئی چیزیں آزمانے سے دنیا وسیع ہو جاتی ہے!", "نئين شين جي تجربي سان دنيا وسيع ٿيندي آهي!"),
    P("大切[たいせつ]なメモを残[のこ]して、心[こころ]豊[ゆた]かな一[いち]日[にち]を終[お]えました", "Taisetsu na memo wo nokoshite, kokoro yutaka na ichinichi wo oemashita", "Leaving a thoughtful note, they closed a deeply rewarding day", "ایک اہم نوٹ لکھ کر اطمینان بخش دن مکمل کیا", "هڪ خاص نوٽ لکي اطمينان وارو ڏينهن پورو ڪيو"),
    [[s[0].replace(/\[[^\]]+\]/g, "").slice(0, 6), s[6], s[7]]],
    `What was the central element in "${s[1]}"?`,
    s[7].charAt(0).toUpperCase() + s[7].slice(1),
    "A crowded highway tunnel",
    "An empty winter factory",
  ]);

  return [...first20, ...tail62];
}

export const N4_EXTRA_STORIES = expandCompactLevel("N4", [
  ...expandN4Seeds(N4_SEEDS, "n4-s"),
  ...expandN4Seeds(N4_TOPICS_A, "n4-a"),
  ...buildExtraN4Bulk(),
].slice(0, 94));

