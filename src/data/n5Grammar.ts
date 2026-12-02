import type { RawGrammarRule } from "../types/grammar";

export const N5_GRAMMAR_RULES: RawGrammarRule[] = [
  {
    "id": "n5-01",
    "level": "N5",
    "lessonNumber": 1,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "X は Y です (X wa Y desu)",
    "kana": "〜は〜です",
    "romaji": "X wa Y desu",
    "meaning": "X is Y (basic polite sentence)",
    "category": "Copula & Existence",
    "formation": "Noun (X) + は + Noun (Y) + です",
    "explanation": "The foundational Japanese sentence structure. は (pronounced 'wa') marks the topic X, and です politely equates X with Y ('As for X, it is Y').",
    "examples": [
      {
        "jp": "私[わたし]は学生[がくせい]です。",
        "romaji": "Watashi wa gakusei desu.",
        "en": "I am a student."
      },
      {
        "jp": "田中[たなか]さんは会社員[かいしゃいん]です。",
        "romaji": "Tanaka-san wa kaishain desu.",
        "en": "Mr./Ms. Tanaka is an office worker."
      }
    ],
    "quiz": {
      "prompt": "私[わたし]（　　）日本人[にほんじん]です。",
      "promptEn": "I am Japanese.",
      "options": [
        "は",
        "を",
        "に",
        "で"
      ],
      "correctIndex": 0,
      "explanation": "は marks the topic X in X は Y です."
    }
  },
  {
    "id": "n5-14",
    "level": "N5",
    "lessonNumber": 2,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "X は Y です (Advanced)",
    "kana": "〜ではありません・でした",
    "romaji": "X wa Y dewa arimasen / deshita",
    "meaning": "X is not Y / X was Y / X was not Y",
    "category": "Copula & Existence",
    "formation": "Noun + ではありません (じゃありません) / でした / ではありませんでした",
    "explanation": "Expands X は Y です to negative (ではありません / casual-polite じゃありません), past (でした), and past negative (ではありませんでした).",
    "examples": [
      {
        "jp": "ここは図書館[としょかん]ではありません。",
        "romaji": "Koko wa toshokan dewa arimasen.",
        "en": "This is not a library."
      },
      {
        "jp": "昨日[きのう]は雨[あめ]でした。",
        "romaji": "Kinou wa ame deshita.",
        "en": "Yesterday was rainy."
      }
    ],
    "quiz": {
      "prompt": "いいえ、それは私[わたし]のかばん（　　）。",
      "promptEn": "No, that is not my bag.",
      "options": [
        "です",
        "でした",
        "ではありません",
        "ませんか"
      ],
      "correctIndex": 2,
      "explanation": "Present negative of です is ではありません (or じゃありません)."
    }
  },
  {
    "id": "n5-12",
    "level": "N5",
    "lessonNumber": 3,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "か (ka - question particle)",
    "kana": "か",
    "romaji": "ka",
    "meaning": "Sentence-ending question marker; or (between nouns)",
    "category": "Particles",
    "formation": "Sentence + か / Noun A + か + Noun B",
    "explanation": "Placed at the end of a sentence to turn it into a question (no question mark needed in formal Japanese). Between nouns, it means \"A or B\".",
    "examples": [
      {
        "jp": "お名前[なまえ]は何[なん]ですか。",
        "romaji": "Onamae wa nan desu ka.",
        "en": "What is your name?"
      },
      {
        "jp": "お茶[ちゃ]かコーヒーを飲[の]みますか。",
        "romaji": "Ocha ka koohii o nomimasu ka.",
        "en": "Will you drink tea or coffee?"
      }
    ],
    "quiz": {
      "prompt": "土曜日[どようび]（　　）日曜日[にちようび]に会いましょう。",
      "promptEn": "Let’s meet on Saturday or Sunday.",
      "options": [
        "か",
        "を",
        "が",
        "も"
      ],
      "correctIndex": 0,
      "explanation": "か between two nouns expresses \"or\"."
    }
  },
  {
    "id": "n5-03",
    "level": "N5",
    "lessonNumber": 4,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "を (wo particle)",
    "kana": "を",
    "romaji": "o / wo",
    "meaning": "Marks the direct object of a transitive verb",
    "category": "Particles",
    "formation": "Noun + を + Transitive Verb",
    "explanation": "Indicates the noun directly acted upon by a verb. Also used with motion verbs like 歩く (walk) or 渡る (cross) to mark the space passed through.",
    "examples": [
      {
        "jp": "朝[あさ]ごはんを食[た]べます。",
        "romaji": "Asagohan o tabemasu.",
        "en": "I eat breakfast."
      },
      {
        "jp": "公園[こうえん]を散歩[さんぽ]します。",
        "romaji": "Kouen o sanpo shimasu.",
        "en": "I take a walk through the park."
      }
    ],
    "quiz": {
      "prompt": "毎日[まいにち]コーヒー（　　）飲[の]みます。",
      "promptEn": "I drink coffee every day.",
      "options": [
        "が",
        "に",
        "を",
        "で"
      ],
      "correctIndex": 2,
      "explanation": "コーヒー is the direct object of the verb 飲みます (to drink), so use を."
    }
  },
  {
    "id": "n5-r05",
    "level": "N5",
    "lessonNumber": 5,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "を (wo particle with verbs)",
    "kana": "〜を + 動詞",
    "romaji": "wo + verbs",
    "meaning": "Direct objects & places passed/left with を",
    "category": "Particles",
    "formation": "Object + を + Transitive Verb  |  Place + を + Motion Verb (出ます・歩きます・渡ります)",
    "explanation": "Beyond basic noun objects, を pairs with specific everyday verbs and also marks a place you walk along, cross, or depart from (公園を散歩します, 家を出ます).",
    "examples": [
      {
        "jp": "毎朝[まいあさ]公園[こうえん]を散歩[さんぽ]します。",
        "romaji": "Maiasa kouen o sanpo shimasu.",
        "en": "I take a walk through the park every morning."
      },
      {
        "jp": "七時[しちじ]に家[いえ]を出[で]ます。",
        "romaji": "Shichiji ni ie o demasu.",
        "en": "I leave home at 7 o'clock."
      }
    ],
    "quiz": {
      "prompt": "この橋[はし]（　　）渡[わた]ってください。",
      "promptEn": "Please cross this bridge.",
      "options": [
        "に",
        "を",
        "で",
        "へ"
      ],
      "correctIndex": 1,
      "explanation": "Movement verbs like 渡る (cross), 歩く (walk along), 出る (exit) take を for the place traversed or exited."
    }
  },
  {
    "id": "n5-21",
    "level": "N5",
    "lessonNumber": 6,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "～ました / ～ません / ～ませんでした (Past & negative verb forms)",
    "kana": "〜ます・ません・ました・ませんでした",
    "romaji": "~mashita / ~masen / ~masen deshita",
    "meaning": "Polite present, past & negative verb endings",
    "category": "Verb Forms & Aspect",
    "formation": "Verb Stem + ます (pres) / ません (neg) / ました (past) / ませんでした (past neg)",
    "explanation": "The 4 core polite verb endings: 〜ます (do/will do), 〜ません (don't/won't), 〜ました (did), and 〜ませんでした (didn't).",
    "examples": [
      {
        "jp": "昨日[きのう]テレビを見[み]ませんでした。",
        "romaji": "Kinou terebi o mimasen deshita.",
        "en": "I did not watch TV yesterday."
      },
      {
        "jp": "今朝[けさ]コーヒーを飲[の]みました。",
        "romaji": "Kesa koohii o nomimashita.",
        "en": "I drank coffee this morning."
      }
    ],
    "quiz": {
      "prompt": "きのう、宿題[しゅくだい]をし（　　）。",
      "promptEn": "Yesterday, I did not do my homework.",
      "options": [
        "ます",
        "ません",
        "ました",
        "ませんでした"
      ],
      "correctIndex": 3,
      "explanation": "Past negative polite verb ending is 〜ませんでした."
    }
  },
  {
    "id": "n5-04",
    "level": "N5",
    "lessonNumber": 7,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "に (ni particle)",
    "kana": "に",
    "romaji": "ni",
    "meaning": "At (specific time), to (destination), in (existence)",
    "category": "Particles",
    "formation": "Time / Place / Person + に",
    "explanation": "Marks specific points in time (7時に), static location of existence with いる/ある, destination of movement, and the indirect object (giving/receiving).",
    "examples": [
      {
        "jp": "七時[しちじ]に起[お]きます。",
        "romaji": "Shichiji ni okimasu.",
        "en": "I wake up at 7 o’clock."
      },
      {
        "jp": "机[つくえ]の上[うえ]に本[ほん]があります。",
        "romaji": "Tsukue no ue ni hon ga arimasu.",
        "en": "There is a book on the desk."
      }
    ],
    "quiz": {
      "prompt": "来月[らいげつ]の十日[とおか]（　　）東京[とうきょう]へ行[い]きます。",
      "promptEn": "I will go to Tokyo on the 10th of next month.",
      "options": [
        "で",
        "を",
        "に",
        "は"
      ],
      "correctIndex": 2,
      "explanation": "Specific calendar dates and clock times require に."
    }
  },
  {
    "id": "n5-r08",
    "level": "N5",
    "lessonNumber": 8,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "に vs を",
    "kana": "に と を の違[ちが]い",
    "romaji": "ni vs wo",
    "meaning": "Target/destination (に) vs direct object/path (を)",
    "category": "Particles",
    "formation": "Target / Arrival / Location + に  vs  Object / Exit / Path + を",
    "explanation": "Clear distinction between に and を: に marks a destination, target, or point of arrival/boarding (電車に乗ります, 学校に行きます), whereas を marks what you act upon or exit/traverse (電車を降ります, 本を読みます).",
    "examples": [
      {
        "jp": "駅[えき]で電車[でんしゃ]に乗[の]ります。",
        "romaji": "Eki de densha ni norimasu.",
        "en": "I get on the train at the station."
      },
      {
        "jp": "次[つぎ]の駅[えき]で電車[でんしゃ]を降[お]ります。",
        "romaji": "Tsugi no eki de densha o orimasu.",
        "en": "I get off the train at the next station."
      }
    ],
    "quiz": {
      "prompt": "朝[あさ]、バス（　　）乗[の]って学校[がっこう]へ行[い]きます。",
      "promptEn": "In the morning, I get on the bus and go to school.",
      "options": [
        "を",
        "に",
        "で",
        "が"
      ],
      "correctIndex": 1,
      "explanation": "乗る (get on / board) takes に, whereas 降りる (get off) takes を."
    }
  },
  {
    "id": "n5-05",
    "level": "N5",
    "lessonNumber": 9,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "で (de particle)",
    "kana": "で（場所[ばしょ]）",
    "romaji": "de (place of action)",
    "meaning": "At / In (where an action happens)",
    "category": "Particles",
    "formation": "Place + で + Action Verb",
    "explanation": "Marks the location where an active action takes place (studying at the library, eating at a restaurant). Unlike に (static existence), で highlights where someone DOES an action.",
    "examples": [
      {
        "jp": "図書館[としょかん]で日本語[にほんご]を勉強[べんきょう]します。",
        "romaji": "Toshokan de nihongo wo benkyou shimasu.",
        "en": "I study Japanese at the library."
      },
      {
        "jp": "昨日[きのう]、レストランで昼[ひる]ごはんを食[た]べました。",
        "romaji": "Kinou, resutoran de hirugohan wo tabemashita.",
        "en": "Yesterday, I ate lunch at a restaurant."
      }
    ],
    "quiz": {
      "prompt": "部屋[へや]（　　）音楽[おんがく]を聞[き]きます。",
      "promptEn": "I listen to music in my room.",
      "options": [
        "で",
        "に",
        "を",
        "へ"
      ],
      "correctIndex": 0,
      "explanation": "Listening to music is an active event taking place in the room, so use で."
    }
  },
  {
    "id": "n5-r10",
    "level": "N5",
    "lessonNumber": 10,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "で (de particle for means)",
    "kana": "〜で (手段[しゅだん]・道具[どうぐ])",
    "romaji": "de (means / tool / language)",
    "meaning": "By means of (transport, tool, language)",
    "category": "Particles",
    "formation": "Transport / Tool / Language / Material + で + Verb",
    "explanation": "Indicates the means, instrument, vehicle, or language used to perform an action ('by train', 'with chopsticks', 'in Japanese').",
    "examples": [
      {
        "jp": "毎日[まいにち]バスで会社[かいしゃ]へ行[い]きます。",
        "romaji": "Mainichi basu de kaisha e ikimasu.",
        "en": "I go to the office by bus every day."
      },
      {
        "jp": "日本語[にほんご]でレポートを書[か]きました。",
        "romaji": "Nihongo de repooto o kakimashita.",
        "en": "I wrote the report in Japanese."
      }
    ],
    "quiz": {
      "prompt": "はし（　　）ごはんを食[た]べます。",
      "promptEn": "I eat rice with chopsticks.",
      "options": [
        "に",
        "を",
        "で",
        "へ"
      ],
      "correctIndex": 2,
      "explanation": "で marks the tool or instrument used (はしで = with chopsticks)."
    }
  },
  {
    "id": "n5-68",
    "level": "N5",
    "lessonNumber": 11,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "で (de particle review)",
    "kana": "〜で (総まとめ)",
    "romaji": "de (complete review)",
    "meaning": "Review of で: place, means, group, price & time limit",
    "category": "Particles",
    "formation": "Place / Means / Number of people / Price / Duration + で",
    "explanation": "Consolidates all N5 uses of で: (1) Place of action (図書館で), (2) Tool/transport/language (電車で), (3) Group size (3人で), (4) Total cost (500円で), and (5) Time taken (1時間で).",
    "examples": [
      {
        "jp": "友達[ともだち]と二人[ふたり]で映画[えいが]を見[み]ました。",
        "romaji": "Tomodachi to futari de eiga o mimashita.",
        "en": "I watched a movie together as two with my friend."
      },
      {
        "jp": "一時間[いちじかん]で家[いえ]に帰[かえ]れます。",
        "romaji": "Ichijikan de ie ni kaeremasu.",
        "en": "I can get home in one hour."
      }
    ],
    "quiz": {
      "prompt": "このりんごは三[みっ]つ（　　）五百円[ごひゃくえん]です。",
      "promptEn": "These apples are 500 yen for three.",
      "options": [
        "に",
        "で",
        "を",
        "へ"
      ],
      "correctIndex": 1,
      "explanation": "で marks a grouped quantity or total scope (三つで = for three)."
    }
  },
  {
    "id": "n5-51",
    "level": "N5",
    "lessonNumber": 12,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "副詞 (fukushi / adverbs)",
    "kana": "副詞[ふくし]（頻度[ひんど]・程度[ていど]）",
    "romaji": "fukushi (adverbs part 1)",
    "meaning": "Frequency & degree adverbs (いつも, よく, とても, 少し)",
    "category": "Adjectives & Modifiers",
    "formation": "Adverb + Verb / Adjective (usually placed before the predicate)",
    "explanation": "Common adverbs of frequency and degree paired with affirmative predicates: いつも (always), よく (often / well), ときどき (sometimes), とても (very), 少し (a little).",
    "examples": [
      {
        "jp": "私[わたし]はいつも七時[しちじ]に起[お]きます。",
        "romaji": "Watashi wa itsumo shichiji ni okimasu.",
        "en": "I always wake up at 7 o'clock."
      },
      {
        "jp": "日本語[にほんご]が少し[すこし]わかります。",
        "romaji": "Nihongo ga sukoshi wakarimasu.",
        "en": "I understand a little Japanese."
      }
    ],
    "quiz": {
      "prompt": "この料理[りょうり]は（　　）おいしいです。",
      "promptEn": "This dish is very delicious.",
      "options": [
        "あまり",
        "ぜんぜん",
        "とても",
        "まだ"
      ],
      "correctIndex": 2,
      "explanation": "とても ('very') pairs with affirmative adjectives; あまり and ぜんぜん require negative verbs/adjectives."
    }
  },
  {
    "id": "n5-52",
    "level": "N5",
    "lessonNumber": 13,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "副詞 (fukushi / adverbs Part 2)",
    "kana": "副詞[ふくし]パート2（否定[ひてい]と使[つか]う）",
    "romaji": "fukushi (adverbs part 2)",
    "meaning": "Negative adverbs (あまり〜ない, ぜんぜん〜ない)",
    "category": "Adjectives & Modifiers",
    "formation": "あまり / ぜんぜん + Negative Verb / 〜くない / 〜ではない",
    "explanation": "Adverbs that strictly require a negative ending: あまり〜ません ('not very / not much') and ぜんぜん〜ません ('not at all').",
    "examples": [
      {
        "jp": "最近[さいきん]、テレビをあまり見[み]ません。",
        "romaji": "Saikin, terebi o amari mimasen.",
        "en": "Lately, I don't watch TV very much."
      },
      {
        "jp": "辛[から]い料理[りょうり]はぜんぜん食[た]べません。",
        "romaji": "Karai ryouri wa zenzen tabemasen.",
        "en": "I don't eat spicy food at all."
      }
    ],
    "quiz": {
      "prompt": "このテストはぜんぜん（　　）。",
      "promptEn": "This test wasn't difficult at all.",
      "options": [
        "難[むずか]しいです",
        "難[むずか]しかったです",
        "難[むずか]しくなかったです",
        "あまり難[むずか]しい"
      ],
      "correctIndex": 2,
      "explanation": "ぜんぜん must pair with a negative predicate (難しくなかったです)."
    }
  },
  {
    "id": "n5-80",
    "level": "N5",
    "lessonNumber": 14,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "副詞 (fukushi / adverbs Part 3)",
    "kana": "副詞[ふくし]パート3（時間[じかん]・量[りょう]・様子[ようす]）",
    "romaji": "fukushi (adverbs part 3)",
    "meaning": "Quantity, time & manner adverbs (もう, まだ, たくさん, ゆっくり)",
    "category": "Adjectives & Modifiers",
    "formation": "もう / まだ / いっしょに / たくさん / すぐ / ゆっくり + Verb",
    "explanation": "Essential everyday N5 adverbs for timing, quantity, and manner: もう (already), まだ (still/not yet), いっしょに (together), たくさん (many/a lot), すぐ (right away), ゆっくり (slowly/leisurely).",
    "examples": [
      {
        "jp": "日曜[にちよう]日にゆっくり休[やす]みました。",
        "romaji": "Nichiyoubi ni yukkuri yasumimashita.",
        "en": "I rested leisurely on Sunday."
      },
      {
        "jp": "テーブルの上[うえ]に本[ほん]がたくさんあります。",
        "romaji": "Teeburu no ue ni hon ga takusan arimasu.",
        "en": "There are many books on the table."
      }
    ],
    "quiz": {
      "prompt": "もうすぐ始[はじ]まりますから、（　　）来[き]てください。",
      "promptEn": "It's starting soon, so please come right away.",
      "options": [
        "ぜんぜん",
        "すぐ",
        "まだ",
        "あまり"
      ],
      "correctIndex": 1,
      "explanation": "すぐ means 'right away / immediately'."
    }
  },
  {
    "id": "n5-22",
    "level": "N5",
    "lessonNumber": 15,
    "unit": "Unit 1 · Core Sentences, Particles & Adverbs",
    "pattern": "～ましょう (-mashou)",
    "kana": "〜ましょう",
    "romaji": "~mashou",
    "meaning": "Let's ~ (warm suggestion or agreement)",
    "category": "Requests & Obligations",
    "formation": "Verb Stem + ましょう",
    "explanation": "Expresses an enthusiastic 'Let's do ~!' or agrees warmly to an invitation.",
    "examples": [
      {
        "jp": "ちょっと休[やす]みましょう。",
        "romaji": "Chotto yasumimashou.",
        "en": "Let's take a short rest."
      },
      {
        "jp": "いっしょに昼[ひる]ごはんを食[た]べましょう。",
        "romaji": "Issho ni hirugohan o tabemashou.",
        "en": "Let's eat lunch together."
      }
    ],
    "quiz": {
      "prompt": "もう五時[ごじ]ですね。そろそろ帰り（　　）。",
      "promptEn": "It's already 5 o'clock. Let's head home soon.",
      "options": [
        "ますか",
        "ましょう",
        "ません",
        "ました"
      ],
      "correctIndex": 1,
      "explanation": "Verb stem + ましょう expresses 'Let's ~'."
    }
  },
  {
    "id": "n5-65",
    "level": "N5",
    "lessonNumber": 16,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "～ましょうか (-mashou ka)",
    "kana": "〜ましょうか",
    "romaji": "~ mashou ka",
    "meaning": "Shall I ~? (offer help) / Shall we ~?",
    "category": "Requests & Obligations",
    "formation": "Verb Stem + ましょうか",
    "explanation": "Used either to offer assistance (\"Shall I carry that?\") or invite a joint activity (\"Shall we go?\").",
    "examples": [
      {
        "jp": "荷物[にもつ]を持[も]ちましょうか。",
        "romaji": "Nimotsu o mochimashou ka.",
        "en": "Shall I carry your luggage?"
      },
      {
        "jp": "駅[えき]まで迎[むか]えに行[い]きましょうか。",
        "romaji": "Eki made mukae ni ikimashou ka.",
        "en": "Shall I come pick you up at the station?"
      }
    ],
    "quiz": {
      "prompt": "「寒[さむ]いですね。窓[まど]を（　　）か。」「ええ、お願いします。」",
      "promptEn": "\"It’s cold, isn’t it? Shall I close the window?\" \"Yes, please.\"",
      "options": [
        "閉めましょう",
        "閉めます",
        "閉めて",
        "閉めません"
      ],
      "correctIndex": 0,
      "explanation": "Offering to do something for the listener uses 〜ましょうか."
    }
  },
  {
    "id": "n5-09",
    "level": "N5",
    "lessonNumber": 17,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "と (to particle)",
    "kana": "と",
    "romaji": "to",
    "meaning": "And (exhaustive list), with (person)",
    "category": "Particles",
    "formation": "Noun A + と + Noun B / Person + と + Verb",
    "explanation": "Connects an exhaustive list of nouns (\"A and B\") or indicates doing an action together with someone.",
    "examples": [
      {
        "jp": "パンと卵[たまご]を買[か]いました。",
        "romaji": "Pan to tamago o kaimashita.",
        "en": "I bought bread and eggs."
      },
      {
        "jp": "家族[かぞく]と旅行[りょこう]します。",
        "romaji": "Kazoku to ryokou shimasu.",
        "en": "I travel with my family."
      }
    ],
    "quiz": {
      "prompt": "日曜日[にちようび]に姉[あね]（　　）買[か]い物[もの]に行[い]きました。",
      "promptEn": "On Sunday, I went shopping with my older sister.",
      "options": [
        "と",
        "を",
        "へ",
        "が"
      ],
      "correctIndex": 0,
      "explanation": "と marks the person accompanying the action."
    }
  },
  {
    "id": "n5-r18",
    "level": "N5",
    "lessonNumber": 18,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "～ませんか (-masenka)",
    "kana": "〜ませんか",
    "romaji": "~masenka",
    "meaning": "Won't you ~? / Would you like to ~? (polite invitation)",
    "category": "Requests & Obligations",
    "formation": "Verb Stem + ませんか",
    "explanation": "A gentle, polite way to invite someone to do something together, giving them room to decline gracefully.",
    "examples": [
      {
        "jp": "土曜日[どようび]に映画[えいが]を見[み]ませんか。",
        "romaji": "Doyoubi ni eiga o mimasen ka.",
        "en": "Would you like to watch a movie on Saturday?"
      },
      {
        "jp": "いっしょにお茶[ちゃ]を飲[の]みませんか。",
        "romaji": "Issho ni ocha o nomimasen ka.",
        "en": "Won't you have some tea with me?"
      }
    ],
    "quiz": {
      "prompt": "明日[あした]、テニスをし（　　）。",
      "promptEn": "Won't you play tennis tomorrow?",
      "options": [
        "ませんか",
        "ましょう",
        "ません",
        "ましたか"
      ],
      "correctIndex": 0,
      "explanation": "Verb stem + ませんか is a polite invitation ('Won't you ~?')."
    }
  },
  {
    "id": "n5-r19",
    "level": "N5",
    "lessonNumber": 19,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "時間 + に (time + ni)",
    "kana": "時間[じかん] ＋ に",
    "romaji": "time + ni",
    "meaning": "Specific point in time (at ~ o'clock / on ~ date)",
    "category": "Time & Sequence",
    "formation": "Specific Time / Day of Week / Date + に + Action Verb",
    "explanation": "Marks a specific point in time when an event or action happens ('at 7:00', 'on Monday', 'on April 5th').",
    "examples": [
      {
        "jp": "毎朝[まいあさ]六時[ろくじ]半[はん]に起[お]きます。",
        "romaji": "Maiasa rokuji han ni okimasu.",
        "en": "I wake up at 6:30 every morning."
      },
      {
        "jp": "来年[らいねん]の四月[しがつ]に日本[にほん]へ行[い]きます。",
        "romaji": "Rainen no shigatsu ni Nihon e ikimasu.",
        "en": "I am going to Japan next April."
      }
    ],
    "quiz": {
      "prompt": "夜[よる]十一時[じゅういちじ]（　　）寝[ね]ます。",
      "promptEn": "I go to sleep at 11 PM.",
      "options": [
        "を",
        "に",
        "で",
        "へ"
      ],
      "correctIndex": 1,
      "explanation": "Specific clock times (十一時) take に."
    }
  },
  {
    "id": "n5-r20",
    "level": "N5",
    "lessonNumber": 20,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "曜日 (youbi / days of the week)",
    "kana": "曜日[ようび]（月〜日[にち]）",
    "romaji": "youbi (days of the week)",
    "meaning": "Days of the week (Monday through Sunday)",
    "category": "Time & Sequence",
    "formation": "月・火・水・木・金・土・日曜日 (+ に) / 何曜日 (なんようび)",
    "explanation": "The 7 days of the week: 月曜日 (Mon), 火曜日 (Tue), 水曜日 (Wed), 木曜日 (Thu), 金曜日 (Fri), 土曜日 (Sat), 日曜日 (Sun), plus question word 何曜日 (what day).",
    "examples": [
      {
        "jp": "今日[きょう]は何曜日[なんようび]ですか。— 火曜日[かようび]です。",
        "romaji": "Kyou wa nan'youbi desu ka. — Kayoubi desu.",
        "en": "What day is today? — It is Tuesday."
      },
      {
        "jp": "毎週[まいしゅう]金曜日[きんようび]に日本語[にほんご]を勉強[べんきょう]します。",
        "romaji": "Maishuu kinyoubi ni Nihongo o benkyou shimasu.",
        "en": "I study Japanese every Friday."
      }
    ],
    "quiz": {
      "prompt": "水曜日[すいようび]の次[つぎ]は（　　）です。",
      "promptEn": "The day after Wednesday is Thursday.",
      "options": [
        "火曜日[かようび]",
        "木曜日[もくようび]",
        "金曜日[きんようび]",
        "土曜日[どようび]"
      ],
      "correctIndex": 1,
      "explanation": "After 水曜日 (Wednesday) comes 木曜日 (Thursday)."
    }
  },
  {
    "id": "n5-r21",
    "level": "N5",
    "lessonNumber": 21,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "月・日 (tsuki / hi / months and dates)",
    "kana": "月[がつ]・日[にち]（カレンダーの読[よ]み方[かた]）",
    "romaji": "tsuki / hi (months & dates)",
    "meaning": "Months (〜月) and calendar dates (1日〜31日)",
    "category": "Time & Sequence",
    "formation": "Number + 月 (がつ)  +  Date (ついたち〜さんじゅういちにち)  |  何月何日",
    "explanation": "Months take 〜月 (note 4月 しがつ, 7月 しちがつ, 9月 くがつ). Calendar days 1st–10th, 14th, 20th, and 24th use special native Japanese readings (ついたち, ふつか, みっか... はつか).",
    "examples": [
      {
        "jp": "誕生日[たんじょうび]は五月[ごがつ]五日[いつか]です。",
        "romaji": "Tanjoubi wa gogatsu itsuka desu.",
        "en": "My birthday is May 5th."
      },
      {
        "jp": "今日[きょう]は四月[しがつ]一日[ついたち]です。",
        "romaji": "Kyou wa shigatsu tsuitachi desu.",
        "en": "Today is April 1st."
      }
    ],
    "quiz": {
      "prompt": "「20日」の正[ただ]しい読[よ]み方[かた]はどれですか。",
      "promptEn": "What is the correct reading of the 20th day of the month?",
      "options": [
        "にじゅうにち",
        "はつか",
        "ふつか",
        "とおか"
      ],
      "correctIndex": 1,
      "explanation": "The 20th day of the month (20日) has the special reading はつか (hatsuka)."
    }
  },
  {
    "id": "n5-r22",
    "level": "N5",
    "lessonNumber": 22,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "に (ni omitted in time expressions)",
    "kana": "時間[じかん]の「に」の省略[しょうりゃく]",
    "romaji": "ni omitted in time expressions",
    "meaning": "Relative time words that do NOT take に (今日, 明日, 毎日)",
    "category": "Time & Sequence",
    "formation": "今日・昨日・明日・毎日・今週・来週・来年 + (NO に) + Verb",
    "explanation": "Relative or recurring time expressions whose meaning depends on 'today' or 'every' do NOT take に (e.g., 今日行きます, 毎日勉強します, 来年日本へ行きます).",
    "examples": [
      {
        "jp": "今日[きょう]、友達[ともだち]が家[いえ]に来[き]ます。",
        "romaji": "Kyou, tomodachi ga ie ni kimasu.",
        "en": "My friend is coming to my house today."
      },
      {
        "jp": "毎週[まいしゅう]日曜[にちよう]日にスーパーへ行[い]きます。",
        "romaji": "Maishuu nichiyoubi ni suupaa e ikimasu.",
        "en": "I go to the supermarket every Sunday."
      }
    ],
    "quiz": {
      "prompt": "（　　）図書館[としょかん]で勉強[べんきょう]しました。",
      "promptEn": "I studied at the library yesterday.",
      "options": [
        "昨日[きのう]に",
        "昨日[きのう]",
        "昨日[きのう]を",
        "昨日[きのう]で"
      ],
      "correctIndex": 1,
      "explanation": "Relative time nouns like 昨日 (yesterday) do NOT take に."
    }
  },
  {
    "id": "n5-r23",
    "level": "N5",
    "lessonNumber": 23,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "時間 (duration)",
    "kana": "期間[きかん]（〜時間[じかん]・〜日間[かかん]・〜週間[しゅうかん]）",
    "romaji": "jikan / kikan (duration)",
    "meaning": "Expressing duration (〜時間, 〜日間, 〜週間, 〜か月, 〜年)",
    "category": "Time & Sequence",
    "formation": "Duration (一時間・二日間・三週間・一年) + Verb (NO に)",
    "explanation": "States how long an action or state lasts using duration counters without the particle に (一時間勉強しました = studied for 1 hour). Add ぐらい for 'about'.",
    "examples": [
      {
        "jp": "毎日[まいにち]二時間[にじかん]ぐらい日本語[にほんご]を勉強[べんきょう]します。",
        "romaji": "Mainichi nijikan gurai Nihongo o benkyou shimasu.",
        "en": "I study Japanese for about two hours every day."
      },
      {
        "jp": "京都[きょうと]に三日間[みっかかん]います。",
        "romaji": "Kyouto ni mikkakan imasu.",
        "en": "I will be in Kyoto for three days."
      }
    ],
    "quiz": {
      "prompt": "飛行機[ひこうき]で日本[にほん]まで（　　）かかります。",
      "promptEn": "It takes 7 hours to Japan by plane.",
      "options": [
        "七時[しちじ]",
        "七時間[ななじかん]",
        "七時間[ななじかん]に",
        "七日[なのか]"
      ],
      "correctIndex": 1,
      "explanation": "Duration takes 〜時間 (without に), not point-in-time 〜時."
    }
  },
  {
    "id": "n5-11",
    "level": "N5",
    "lessonNumber": 24,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "時間表現 (time expressions review)",
    "kana": "時間表現[じかんひょうげん]（〜から〜まで・ごろ・ぐらい）",
    "romaji": "jikan hyougen (time expressions review)",
    "meaning": "From ~ to ~ (から〜まで) & approx time (ごろ vs ぐらい)",
    "category": "Time & Sequence",
    "formation": "Time₁ + から + Time₂ + まで  |  Point in time + ごろ  |  Duration + ぐらい",
    "explanation": "Brings all N5 time expressions together: から〜まで ('from ~ until ~'), 〜ごろ ('around [clock time]', no に needed), and 〜ぐらい ('about [duration/quantity]').",
    "examples": [
      {
        "jp": "銀行[ぎんこう]は九時[くじ]から三時[さんじ]までです。",
        "romaji": "Ginkou wa kuji kara sanji made desu.",
        "en": "The bank is open from 9:00 to 3:00."
      },
      {
        "jp": "毎晩[まいばん]十一時[じゅういちじ]ごろ寝[ね]ます。",
        "romaji": "Maiban juuichiji goro nemasu.",
        "en": "I go to bed around 11 o'clock every night."
      }
    ],
    "quiz": {
      "prompt": "昼休[ひるやす]みは十二時[じゅうにじ]（　　）一時[いちじ]までです。",
      "promptEn": "Lunch break is from 12:00 to 1:00.",
      "options": [
        "に",
        "から",
        "で",
        "ごろ"
      ],
      "correctIndex": 1,
      "explanation": "から ('from') pairs with まで ('until') for time spans."
    }
  },
  {
    "id": "n5-19",
    "level": "N5",
    "lessonNumber": 25,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "あります / います (arimasu / imasu)",
    "kana": "あります・います",
    "romaji": "arimasu / imasu",
    "meaning": "There is / There are (inanimate vs animate existence)",
    "category": "Copula & Existence",
    "formation": "Place + に + Thing が あります (non-living)  |  Place + に + Person/Animal が います (living)",
    "explanation": "Japanese splits 'there is / exists' into two verbs: あります for non-living things, plants, and events (plain: ある), and います for people and animals that move on their own (plain: いる).",
    "examples": [
      {
        "jp": "机[つくえ]の上[うえ]に日本語[にほんご]の本[ほん]があります。",
        "romaji": "Tsukue no ue ni nihongo no hon ga arimasu.",
        "en": "There is a Japanese book on the desk."
      },
      {
        "jp": "公園[こうえん]に犬[いぬ]と子どもがいます。",
        "romaji": "Kouen ni inu to kodomo ga imasu.",
        "en": "There is a dog and children in the park."
      }
    ],
    "quiz": {
      "prompt": "教室[きょうしつ]の中[なか]に先生[せんせい]が（　　）。",
      "promptEn": "There is a teacher inside the classroom.",
      "options": [
        "います",
        "あります",
        "です",
        "します"
      ],
      "correctIndex": 0,
      "explanation": "Because a teacher (先生) is a living person, use います (not あります)."
    }
  },
  {
    "id": "n5-20",
    "level": "N5",
    "lessonNumber": 26,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "あります / います (arimasu / imasu advanced)",
    "kana": "ありません・いません（否定[ひてい]・過去[かこ]・助数詞[じょすうし]）",
    "romaji": "arimasu / imasu (advanced)",
    "meaning": "Negative, past & counters with あります / います",
    "category": "Copula & Existence",
    "formation": "Place に Noun は ありません / いません  |  Noun が [Counter] あります / います",
    "explanation": "Expands existence verbs to negative (ありません / いません), past (ありました / いました), topicalized order (XはPlaceにいます), and counting people/items with counters.",
    "examples": [
      {
        "jp": "冷蔵庫[れいぞうこ]の中[なか]に牛乳[ぎゅうにゅう]がありません。",
        "romaji": "Reizouko no naka ni gyuunyuu ga arimasen.",
        "en": "There is no milk in the fridge."
      },
      {
        "jp": "教室[きょうしつ]に学生[がくせい]が五人[ごにん]います。",
        "romaji": "Kyoushitsu ni gakusei ga gonin imasu.",
        "en": "There are five students in the classroom."
      }
    ],
    "quiz": {
      "prompt": "きのう、公園[こうえん]にだれも（　　）。",
      "promptEn": "There was nobody in the park yesterday.",
      "options": [
        "ありませんでした",
        "いませんでした",
        "いません",
        "ありました"
      ],
      "correctIndex": 1,
      "explanation": "Nobody (だれも) refers to people (animate) in the past, so いませんでした."
    }
  },
  {
    "id": "n5-r27",
    "level": "N5",
    "lessonNumber": 27,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "あります / います (arimasu / imasu other uses)",
    "kana": "あります・います（所有[しょゆう]・予定[よてい]）",
    "romaji": "arimasu / imasu (other uses)",
    "meaning": "Other uses: having (time/family/money) & events occurring",
    "category": "Copula & Existence",
    "formation": "Person は Noun が あります / います  |  Place で Event が あります",
    "explanation": "Beyond physical location, あります/います mean 'to have' (時間があります 'have time', 姉がいます 'have an older sister'), and Place で Event があります means an event/meeting/party takes place there.",
    "examples": [
      {
        "jp": "今週[こんしゅう]の土曜日[どようび]にパーティーがあります。",
        "romaji": "Konshuu no doyoubi ni paatii ga arimasu.",
        "en": "There is a party this Saturday."
      },
      {
        "jp": "私[わたし]は兄[あに]が二人[ふたり]います。",
        "romaji": "Watashi wa ani ga futari imasu.",
        "en": "I have two older brothers."
      }
    ],
    "quiz": {
      "prompt": "明日[あした]、学校[がっこう]（　　）テストがあります。",
      "promptEn": "Tomorrow, there is a test at school.",
      "options": [
        "に",
        "で",
        "を",
        "へ"
      ],
      "correctIndex": 1,
      "explanation": "When あります means an event/test/party takes place at a venue, the place takes で (not に)."
    }
  },
  {
    "id": "n5-08",
    "level": "N5",
    "lessonNumber": 28,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "も (mo particle)",
    "kana": "も",
    "romaji": "mo",
    "meaning": "Also, too, as well (or neither in negative)",
    "category": "Particles",
    "formation": "Noun + も (replaces は / が / を)",
    "explanation": "Replaces は, が, or を to indicate \"also/too\". When paired with an interrogative + negative verb (e.g., だれも〜ない), it means \"no one / nothing\".",
    "examples": [
      {
        "jp": "私[わたし]も会社員[かいしゃいん]です。",
        "romaji": "Watashi mo kaishain desu.",
        "en": "I am also an office worker."
      },
      {
        "jp": "何[なに]も食[た]べませんでした。",
        "romaji": "Nani mo tabemasen deshita.",
        "en": "I didn’t eat anything."
      }
    ],
    "quiz": {
      "prompt": "兄[あに]は医者[いしゃ]です。姉[あね]（　　）医者[いしゃ]です。",
      "promptEn": "My older brother is a doctor. My older sister is also a doctor.",
      "options": [
        "は",
        "も",
        "と",
        "の"
      ],
      "correctIndex": 1,
      "explanation": "も replaces は to express \"also / as well\"."
    }
  },
  {
    "id": "n5-r29",
    "level": "N5",
    "lessonNumber": 29,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "位置 (location words)",
    "kana": "位置[いち]（上[うえ]・下[した]・前[まえ]・後[うし]ろ・中[なか]・外[そと]）",
    "romaji": "ichi (location words)",
    "meaning": "Core position words (on, under, in front, behind, inside, next to)",
    "category": "Copula & Existence",
    "formation": "Reference Noun + の + Position Word + に + あります / います",
    "explanation": "Location nouns describe relative position: 上 (on/above), 下 (under/below), 前 (in front), 後ろ (behind), 中 (inside), 外 (outside), 隣 (next to), 近く (near).",
    "examples": [
      {
        "jp": "机[つくえ]の上[うえ]にカメラがあります。",
        "romaji": "Tsukue no ue ni kamera ga arimasu.",
        "en": "There is a camera on top of the desk."
      },
      {
        "jp": "かばんの中[なか]に財布[さいふ]が入[はい]っています。",
        "romaji": "Kaban no naka ni saifu ga haitte imasu.",
        "en": "My wallet is inside the bag."
      }
    ],
    "quiz": {
      "prompt": "いすの（　　）に猫[ねこ]がいます。",
      "promptEn": "There is a cat under the chair.",
      "options": [
        "上[うえ]",
        "下[した]",
        "中[なか]",
        "前[まえ]"
      ],
      "correctIndex": 1,
      "explanation": "下 (した) means 'under / below'."
    }
  },
  {
    "id": "n5-r30",
    "level": "N5",
    "lessonNumber": 30,
    "unit": "Unit 2 · Invitations, Time, Existence & Locations",
    "pattern": "位置 (location words advanced)",
    "kana": "位置[いち]（右[みぎ]・左[ひだり]・間[あいだ]・向[む]かい・そば）",
    "romaji": "ichi (location words advanced)",
    "meaning": "Advanced location (right, left, between A and B, across from)",
    "category": "Copula & Existence",
    "formation": "Noun の 右 / 左 / そば / 向かい  |  A と B の 間",
    "explanation": "Additional spatial expressions: 右 (right), 左 (left), そば (beside/near), 向かい (across from), and AとBの間 (between A and B), plus chaining multiple location links.",
    "examples": [
      {
        "jp": "郵便局[ゆうびんきょく]は銀行[ぎんこう]と図書館[としょかん]の間[あいだ]にあります。",
        "romaji": "Yuubinkyoku wa ginkou to toshokan no aida ni arimasu.",
        "en": "The post office is between the bank and the library."
      },
      {
        "jp": "交差点[こうさてん]を右[みぎ]に曲[ま]がってください。",
        "romaji": "Kousaten o migi ni magatte kudasai.",
        "en": "Please turn right at the intersection."
      }
    ],
    "quiz": {
      "prompt": "ポストは駅[えき]（　　）本屋[ほんや]の間[あいだ]にあります。",
      "promptEn": "The mailbox is between the station and the bookstore.",
      "options": [
        "の",
        "と",
        "に",
        "で"
      ],
      "correctIndex": 1,
      "explanation": "'Between A and B' always uses A と B の 間."
    }
  },
  {
    "id": "n5-07",
    "level": "N5",
    "lessonNumber": 31,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "の (no particle)",
    "kana": "の",
    "romaji": "no",
    "meaning": "Of, ’s (connects nouns)",
    "category": "Particles",
    "formation": "Noun 1 + の + Noun 2",
    "explanation": "Links two nouns where the first modifies, owns, or specifies the second. Can also replace a previously mentioned noun (like \"one\" in English).",
    "examples": [
      {
        "jp": "これは私[わたし]の傘[かさ]です。",
        "romaji": "Kore wa watashi no kasa desu.",
        "en": "This is my umbrella."
      },
      {
        "jp": "日本語[にほんご]の本[ほん]を読[よ]みます。",
        "romaji": "Nihongo no hon o yomimasu.",
        "en": "I read a Japanese book."
      }
    ],
    "quiz": {
      "prompt": "あれは山田[やまだ]さん（　　）車[くるま]です。",
      "promptEn": "That is Mr. Yamada’s car.",
      "options": [
        "は",
        "に",
        "の",
        "と"
      ],
      "correctIndex": 2,
      "explanation": "の shows possession between 山田さん and 車."
    }
  },
  {
    "id": "n5-16",
    "level": "N5",
    "lessonNumber": 32,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "これ / それ / あれ / どれ (kore / sore / are / dore)",
    "kana": "これ・それ・あれ・どれ",
    "romaji": "kore / sore / are / dore",
    "meaning": "This one, that one, that one over there, which one",
    "category": "Copula & Existence",
    "formation": "Standalone pronoun (followed by particle)",
    "explanation": "Demonstrative pronouns that stand alone without a following noun: これ (near speaker), それ (near listener), あれ (far from both), どれ (which one of 3+).",
    "examples": [
      {
        "jp": "これはいくらですか。",
        "romaji": "Kore wa ikura desu ka.",
        "en": "How much is this?"
      },
      {
        "jp": "あなたのペンはどれですか。",
        "romaji": "Anata no pen wa dore desu ka.",
        "en": "Which one is your pen?"
      }
    ],
    "quiz": {
      "prompt": "（遠くの建物を見て）（　　）は何[なん]ですか。",
      "promptEn": "(Looking at a distant building) What is that over there?",
      "options": [
        "これ",
        "それ",
        "あれ",
        "あの"
      ],
      "correctIndex": 2,
      "explanation": "あれ stands alone as a pronoun for something distant from both speakers."
    }
  },
  {
    "id": "n5-17",
    "level": "N5",
    "lessonNumber": 33,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "この / その / あの / どの (kono / sono / ano / dono)",
    "kana": "この・その・あの・どの",
    "romaji": "kono / sono / ano / dono",
    "meaning": "This ~, that ~, that ~ over there, which ~",
    "category": "Adjectives & Modifiers",
    "formation": "この / その / あの / どの + Noun",
    "explanation": "Demonstrative determiners that must always precede a noun immediately.",
    "examples": [
      {
        "jp": "この本[ほん]はとてもおもしろいです。",
        "romaji": "Kono hon wa totemo omoshiroi desu.",
        "en": "This book is very interesting."
      },
      {
        "jp": "どの人[ひと]が田中[たなか]さんですか。",
        "romaji": "Dono hito ga Tanaka-san desu ka.",
        "en": "Which person is Mr. Tanaka?"
      }
    ],
    "quiz": {
      "prompt": "（　　）時計[とけい]はだれのですか。",
      "promptEn": "Whose watch is that?",
      "options": [
        "それ",
        "その",
        "ここ",
        "どれ"
      ],
      "correctIndex": 1,
      "explanation": "Because 時計 (watch) follows immediately, use the modifier その."
    }
  },
  {
    "id": "n5-18",
    "level": "N5",
    "lessonNumber": 34,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "ここ / そこ / あそこ / どこ (koko / soko / asoko / doko)",
    "kana": "ここ・そこ・あそこ・どこ",
    "romaji": "koko / soko / asoko / doko",
    "meaning": "Here, there, over there, where",
    "category": "Copula & Existence",
    "formation": "Location pronoun + particle",
    "explanation": "Demonstratives indicating physical places. Polite equivalents are こちら / そちら / あちら / どちら.",
    "examples": [
      {
        "jp": "トイレはどこですか。",
        "romaji": "Toire wa doko desu ka.",
        "en": "Where is the restroom?"
      },
      {
        "jp": "あそこに銀行[ぎんこう]があります。",
        "romaji": "Asoko ni ginkou ga arimasu.",
        "en": "There is a bank over there."
      }
    ],
    "quiz": {
      "prompt": "受付[うけつけ]は（　　）ですか。",
      "promptEn": "Where is the reception desk?",
      "options": [
        "だれ",
        "どれ",
        "どこ",
        "どの"
      ],
      "correctIndex": 2,
      "explanation": "どこ asks \"where\" for a location."
    }
  },
  {
    "id": "n5-23",
    "level": "N5",
    "lessonNumber": 35,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "い-形容詞 (i-adjective)",
    "kana": "〜い / 〜くない / 〜かった",
    "romaji": "~i / ~kunai / ~katta",
    "meaning": "Conjugating i-adjectives (present, negative, past)",
    "category": "Adjectives & Modifiers",
    "formation": "い-Adj stem + い / くないです / かったです / くなかったです",
    "explanation": "Drop the final い to attach くない (negative), かった (past), くなかった (past negative). Exception: いい (good) conjugates from よ- (よくない, よかった).",
    "examples": [
      {
        "jp": "昨日[きのう]の映画[えいが]はとてもおもしろかったです。",
        "romaji": "Kinou no eiga wa totemo omoshirokatta desu.",
        "en": "Yesterday’s movie was very interesting."
      },
      {
        "jp": "このテストは難[むずか]しくないです。",
        "romaji": "Kono tesuto wa muzukashikunai desu.",
        "en": "This test is not difficult."
      }
    ],
    "quiz": {
      "prompt": "先週[せんしゅう]はあまり（　　）です。",
      "promptEn": "Last week was not very cold.",
      "options": [
        "寒くない",
        "寒かった",
        "寒くなかった",
        "寒いじゃなかった"
      ],
      "correctIndex": 2,
      "explanation": "Past negative of 寒い (cold) is 寒くなかった."
    }
  },
  {
    "id": "n5-24",
    "level": "N5",
    "lessonNumber": 36,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "な-形容詞 (na-adjective)",
    "kana": "〜な / 〜じゃない / 〜だった",
    "romaji": "~na / ~ja nai / ~datta",
    "meaning": "Conjugating na-adjectives (modifying nouns & predicates)",
    "category": "Adjectives & Modifiers",
    "formation": "な-Adj + な + Noun / な-Adj + です・ではありません・でした",
    "explanation": "Unlike i-adjectives, na-adjectives require な when directly modifying a noun (静かな町) and conjugate like nouns at the end of a sentence.",
    "examples": [
      {
        "jp": "奈良[なら]は静[しず]かな町[まち]です。",
        "romaji": "Nara wa shizuka na machi desu.",
        "en": "Nara is a quiet town."
      },
      {
        "jp": "昨日[きのう]は暇[ひま]ではありませんでした。",
        "romaji": "Kinou wa hima dewa arimasen deshita.",
        "en": "I was not free yesterday."
      }
    ],
    "quiz": {
      "prompt": "この町[まち]は（　　）人[ひと]が多[おお]いです。",
      "promptEn": "There are many kind people in this town.",
      "options": [
        "親切",
        "親切な",
        "親切い",
        "親切の"
      ],
      "correctIndex": 1,
      "explanation": "親切 is a na-adjective, so it requires な before a noun (人)."
    }
  },
  {
    "id": "n5-r37",
    "level": "N5",
    "lessonNumber": 37,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "形容詞 (adjective modification)",
    "kana": "形容詞[けいようし]の修飾[しゅうしょく]",
    "romaji": "adjective modification",
    "meaning": "Modifying nouns with い-adjectives & な-adjectives",
    "category": "Adjectives & Modifiers",
    "formation": "い-Adj + Noun  |  な-Adj + な + Noun  |  どんな + Noun",
    "explanation": "To describe a noun, い-adjectives attach directly (大きい犬), while な-adjectives MUST keep な before the noun (有名な人). Negative/past modifiers stay in plain form before the noun.",
    "examples": [
      {
        "jp": "京都[きょうと]は静[しず]かで有名[ゆうめい]な町[まち]です。",
        "romaji": "Kyouto wa shizuka de yuumei na machi desu.",
        "en": "Kyoto is a quiet and famous town."
      },
      {
        "jp": "昨日[きのう]、面白[おもしろ]い本[ほん]を買[か]いました。",
        "romaji": "Kinou, omoshiroi hon o kaimashita.",
        "en": "Yesterday I bought an interesting book."
      }
    ],
    "quiz": {
      "prompt": "親切[しんせつ]（　　）先生[せんせい]に教[おし]えてもらいました。",
      "promptEn": "A kind teacher taught me.",
      "options": [
        "い",
        "な",
        "の",
        "だ"
      ],
      "correctIndex": 1,
      "explanation": "親切 (kind) is a な-adjective, so it takes な before a noun (親切な先生)."
    }
  },
  {
    "id": "n5-02",
    "level": "N5",
    "lessonNumber": 38,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "名詞 が 形容詞 (noun ga adjective)",
    "kana": "名詞[めいし] ＋ が ＋ 形容詞[けいようし]",
    "romaji": "noun ga adjective",
    "meaning": "Noun が Adjective (preferences, skills & attributes)",
    "category": "Particles",
    "formation": "Topic は + Noun が + 好き / 嫌い / 上手 / 下手 / ほしい / 形容詞",
    "explanation": "In Japanese, adjectives of liking (好き・嫌い), skill (上手・下手), and personal attributes (背が高い, 目が大きい) mark their target noun with が rather than を.",
    "examples": [
      {
        "jp": "私[わたし]は音楽[おんがく]が好[す]きです。",
        "romaji": "Watashi wa ongaku ga suki desu.",
        "en": "I like music."
      },
      {
        "jp": "ゾウは鼻[はな]が長[なが]いです。",
        "romaji": "Zou wa hana ga nagai desu.",
        "en": "Elephants have long trunks."
      }
    ],
    "quiz": {
      "prompt": "鈴木[すずき]さんはテニス（　　）上手[じょうず]です。",
      "promptEn": "Suzuki-san is good at tennis.",
      "options": [
        "を",
        "に",
        "が",
        "で"
      ],
      "correctIndex": 2,
      "explanation": "Adjectives of skill and preference like 上手 (good at) and 好き (like) take が."
    }
  },
  {
    "id": "n5-46",
    "level": "N5",
    "lessonNumber": 39,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "から / ので (reason / \"because\")",
    "kana": "〜から・〜ので",
    "romaji": "kara / node",
    "meaning": "Because ~, so ~ (reason & cause)",
    "category": "Connectors & Sentence Enders",
    "formation": "Clause + から / ので (な-Adj/Noun + なので) + Result",
    "explanation": "Both connect a reason to a result. から states personal/subjective reasons freely; ので is softer, polite, and objective (requiring な after Nouns/な-adjectives).",
    "examples": [
      {
        "jp": "雨[あめ]が降[ふ]っていますから、傘[かさ]を持[も]っていきます。",
        "romaji": "Ame ga futte imasu kara, kasa o motte ikimasu.",
        "en": "Because it is raining, I'll take an umbrella."
      },
      {
        "jp": "今日[きょう]は日曜日[にちようび]なので、学校[がっこう]は休[やす]みです。",
        "romaji": "Kyou wa nichiyoubi nanode, gakkou wa yasumi desu.",
        "en": "Since today is Sunday, school is closed."
      }
    ],
    "quiz": {
      "prompt": "時間[じかん]がない（　　）、タクシーで行[い]きましょう。",
      "promptEn": "Since there is no time, let's go by taxi.",
      "options": [
        "ので",
        "のに",
        "ても",
        "ながら"
      ],
      "correctIndex": 0,
      "explanation": "ので attaches to plain form ない to mean 'since / because'."
    }
  },
  {
    "id": "n5-25",
    "level": "N5",
    "lessonNumber": 40,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "～て form (te-form)",
    "kana": "〜て形[けい]（動詞[どうし]の活用[かつよう]）",
    "romaji": "~te form",
    "meaning": "Te-form verb conjugation rules (Group 1, 2 & 3)",
    "category": "Verb Forms & Aspect",
    "formation": "Grp 1: うつる→って, むぶぬ→んで, く→いて, ぐ→いで, す→して (例外 行く→行って) | Grp 2: る→て | Grp 3: する→して, くる→きて",
    "explanation": "The essential て-form transformation chart used for requests (てください), ongoing actions (ている), permission (てもいい), and chaining verbs.",
    "examples": [
      {
        "jp": "辞書[じしょ]を買[か]って、日本語[にほんご]を勉強[べんきょう]します。",
        "romaji": "Jisho o katte, Nihongo o benkyou shimasu.",
        "en": "I'll buy a dictionary and study Japanese."
      },
      {
        "jp": "明日[あした]、早[はや]く起[お]きてください。",
        "romaji": "Ashita, hayaku okite kudasai.",
        "en": "Please wake up early tomorrow."
      }
    ],
    "quiz": {
      "prompt": "動詞[どうし]「行[い]く」のて形[けい]はどれですか。",
      "promptEn": "What is the te-form of 行く (iku)?",
      "options": [
        "いいて",
        "いって",
        "いんで",
        "いして"
      ],
      "correctIndex": 1,
      "explanation": "行く is the famous exception for く verbs: 行く → 行って (not いいて)."
    }
  },
  {
    "id": "n5-27",
    "level": "N5",
    "lessonNumber": 41,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "～てください (-te kudasai)",
    "kana": "〜てください",
    "romaji": "~te kudasai",
    "meaning": "Please do ~",
    "category": "Requests & Obligations",
    "formation": "Verb て-form + ください",
    "explanation": "Makes a polite request asking someone to perform an action.",
    "examples": [
      {
        "jp": "ここに名前[なまえ]を書[か]いてください。",
        "romaji": "Koko ni namae o kaite kudasai.",
        "en": "Please write your name here."
      },
      {
        "jp": "もう少[すこ]しゆっくり話[はな]してください。",
        "romaji": "Mou sukoshi yukkuri hanashite kudasai.",
        "en": "Please speak a little more slowly."
      }
    ],
    "quiz": {
      "prompt": "暑[あつ]いですから、窓[まど]を（　　）ください。",
      "promptEn": "Since it is hot, please open the window.",
      "options": [
        "開ける",
        "開けて",
        "開けって",
        "開いた"
      ],
      "correctIndex": 1,
      "explanation": "開ける is an Ichidan (ru-verb), so its te-form is 開けて."
    }
  },
  {
    "id": "n5-29",
    "level": "N5",
    "lessonNumber": 42,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "～ています (-te imasu - present continuous)",
    "kana": "〜ています（進行中[しんこうちゅう]）",
    "romaji": "~te imasu (present continuous)",
    "meaning": "Is currently ~ing (action happening right now)",
    "category": "Verb Forms & Aspect",
    "formation": "Verb て-form + います (polite) / いる (plain)",
    "explanation": "Expresses an ongoing action actively taking place at the moment of speaking ('is eating', 'is raining', 'is studying right now').",
    "examples": [
      {
        "jp": "今[いま]、外[そと]で雨[あめ]が降[ふ]っています。",
        "romaji": "Ima, soto de ame ga futte imasu.",
        "en": "It is raining outside right now."
      },
      {
        "jp": "兄[あに]は部屋[へや]で音楽[おんがく]を聞[き]いています。",
        "romaji": "Ani wa heya de ongaku o kiite imasu.",
        "en": "My older brother is listening to music in his room."
      }
    ],
    "quiz": {
      "prompt": "すみません、田中[たなか]さんは今[いま]電話[でんわ]で（　　）。",
      "promptEn": "Excuse me, Tanaka-san is talking on the phone right now.",
      "options": [
        "話[はな]します",
        "話[はな]しています",
        "話[はな]しました",
        "話[はな]してください"
      ],
      "correctIndex": 1,
      "explanation": "An action happening right now uses Verbて + います (話しています)."
    }
  },
  {
    "id": "n5-r43",
    "level": "N5",
    "lessonNumber": 43,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "Vて、Vます (V-te, V-masu)",
    "kana": "Vて、Vます（動作[どうさ]の連続[れんぞく]）",
    "romaji": "V-te, V-masu",
    "meaning": "Chaining consecutive verb actions (do A, then B)",
    "category": "Verb Forms & Aspect",
    "formation": "Verb₁ て-form、Verb₂ て-form、Verb₃ ます / ました",
    "explanation": "Links multiple actions in strict chronological order. The tense (present, past, or request) is carried only by the final verb at the end of the sentence.",
    "examples": [
      {
        "jp": "毎朝[まいあさ]六時[ろくじ]に起[お]きて、シャワーを浴[あ]びて、朝[あさ]ごはんを食[た]べます。",
        "romaji": "Maiasa rokuji ni okite, shawaa o abite, asagohan o tabemasu.",
        "en": "Every morning I wake up at 6, take a shower, and eat breakfast."
      },
      {
        "jp": "昨日[きのう]は図書館[としょかん]へ行[い]って、本[ほん]を借[か]りました。",
        "romaji": "Kinou wa toshokan e itte, hon o karimashita.",
        "en": "Yesterday I went to the library and borrowed a book."
      }
    ],
    "quiz": {
      "prompt": "スーパーで野菜[やさい]を（　　）、うちへ帰[かえ]りました。",
      "promptEn": "I bought vegetables at the supermarket and went home.",
      "options": [
        "買[か]います",
        "買[か]った",
        "買[か]って",
        "買[か]う"
      ],
      "correctIndex": 2,
      "explanation": "Sequential verbs before the final verb use the て-form (買って)."
    }
  },
  {
    "id": "n5-30",
    "level": "N5",
    "lessonNumber": 44,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "～てもいい / ～てはいけない (-te mo ii / -te wa ikenai)",
    "kana": "〜てもいい・〜てはいけない",
    "romaji": "~te mo ii / ~te wa ikenai",
    "meaning": "Permission ('may I ~?') & prohibition ('must not ~')",
    "category": "Requests & Obligations",
    "formation": "Permission: Vて + もいいですか  |  Prohibition: Vて + はいけません",
    "explanation": "Pairs asking/giving permission ('You may ~ / Is it okay if I ~?') with strict prohibition ('You must not ~ / No ~ allowed').",
    "examples": [
      {
        "jp": "ここで写真[しゃしん]を撮[と]ってもいいですか。",
        "romaji": "Koko de shashin o totte mo ii desu ka.",
        "en": "May I take photos here?"
      },
      {
        "jp": "教室[きょうしつ]でたばこを吸[す]ってはいけません。",
        "romaji": "Kyoushitsu de tabako o sutte wa ikemasen.",
        "en": "You must not smoke in the classroom."
      }
    ],
    "quiz": {
      "prompt": "このペンを使[つか]っ（　　）いいですか。",
      "promptEn": "May I use this pen?",
      "options": [
        "ては",
        "ても",
        "たり",
        "てから"
      ],
      "correctIndex": 1,
      "explanation": "Vて + もいいですか asks permission ('May I ~?')."
    }
  },
  {
    "id": "n5-62",
    "level": "N5",
    "lessonNumber": 45,
    "unit": "Unit 3 · Demonstratives, Adjectives & Te-Form",
    "pattern": "もう～ました / まだ～ (mou ~mashita / mada ~)",
    "kana": "もう〜ました・まだ〜ていません",
    "romaji": "mou ~mashita / mada ~te imasen",
    "meaning": "Already did ~ (もう〜ました) vs Not yet (まだ〜ていません)",
    "category": "Time & Sequence",
    "formation": "もう + Vました (already done)  |  まだ + Vていません / まだです (not yet)",
    "explanation": "Asks and answers whether a task is completed: もう〜ましたか ('Have you already ~?') -> はい、もう〜ました ('Yes, already') or いいえ、まだです / まだ〜ていません ('No, not yet').",
    "examples": [
      {
        "jp": "もう昼[ひる]ごはんを食[た]べましたか。— いいえ、まだ食[た]べていません。",
        "romaji": "Mou hirugohan o tabemashita ka. — Iie, mada tabete imasen.",
        "en": "Have you eaten lunch yet? — No, I haven't eaten yet."
      },
      {
        "jp": "レポートはもう出[だ]しました。",
        "romaji": "Repooto wa mou dashimashita.",
        "en": "I have already submitted the report."
      }
    ],
    "quiz": {
      "prompt": "もう荷物[にもつ]を送[おく]りましたか。— いいえ、（　　）送[おく]っていません。",
      "promptEn": "Have you sent the package yet? — No, I haven't sent it yet.",
      "options": [
        "もう",
        "まだ",
        "よく",
        "とても"
      ],
      "correctIndex": 1,
      "explanation": "いいえ、まだ〜ていません means 'No, I haven't ~ yet'."
    }
  },
  {
    "id": "n5-r46",
    "level": "N5",
    "lessonNumber": 46,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～ています (-te imasu - resultant state)",
    "kana": "〜ています（結果[けっか]の状態[じょうたい]）",
    "romaji": "~te imasu (resultant state)",
    "meaning": "Ongoing state resulting from a past action (know, live, married, wearing)",
    "category": "Verb Forms & Aspect",
    "formation": "State/Change Verb て-form + います (知っています・住んでいます・結婚しています)",
    "explanation": "With verbs of state or change, 〜ています expresses a current ongoing condition rather than an action in progress: 'is married' (結婚しています), 'lives in' (住んでいます), 'knows' (知っています), 'is wearing' (着ています・かけています).",
    "examples": [
      {
        "jp": "姉[あね]は東京[とうきょう]に住[す]んでいます。",
        "romaji": "Ane wa Toukyou ni sunde imasu.",
        "en": "My older sister lives in Tokyo."
      },
      {
        "jp": "山田[やまだ]さんは眼鏡[めがね]をかけています。",
        "romaji": "Yamada-san wa megane o kakete imasu.",
        "en": "Mr. Yamada is wearing glasses."
      }
    ],
    "quiz": {
      "prompt": "この人[ひと]の名前[なまえ]を（　　）か。— はい、知[し]っています。",
      "promptEn": "Do you know this person's name? — Yes, I know it.",
      "options": [
        "知[し]ります",
        "知[し]っています",
        "知[し]りました",
        "知[し]って"
      ],
      "correctIndex": 1,
      "explanation": "'To know' as a current state is 知っています (negative: 知りません)."
    }
  },
  {
    "id": "n5-42",
    "level": "N5",
    "lessonNumber": 47,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～てから (-te kara)",
    "kana": "〜てから",
    "romaji": "~te kara",
    "meaning": "After doing ~ / Since doing ~",
    "category": "Time & Sequence",
    "formation": "Verb て-form + から",
    "explanation": "Emphasizes that the second action happens strictly after the completion of the first action.",
    "examples": [
      {
        "jp": "仕事[しごと]が終[お]わってから、飲[の]みに行[い]きましょう。",
        "romaji": "Shigoto ga owatte kara, nomi ni ikimashou.",
        "en": "Let’s go for a drink after work finishes."
      },
      {
        "jp": "家[いえ]に帰[かえ]ってから、宿題[しゅくだい]をしました。",
        "romaji": "Ie ni kaette kara, shukudai o shimashita.",
        "en": "After returning home, I did my homework."
      }
    ],
    "quiz": {
      "prompt": "手[て]を（　　）から、ごはんを食[た]べます。",
      "promptEn": "I eat after washing my hands.",
      "options": [
        "洗う",
        "洗った",
        "洗って",
        "洗うて"
      ],
      "correctIndex": 2,
      "explanation": "〜てから attaches to the verb te-form (洗って)."
    }
  },
  {
    "id": "n5-36",
    "level": "N5",
    "lessonNumber": 48,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "Verb Stem + に 行く (verb stem + ni iku)",
    "kana": "〜にいく・くる・かえる",
    "romaji": "~ ni iku / kuru / kaeru",
    "meaning": "Go / come / return in order to ~",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Stem (or Noun) + に + 行く / 来る / 帰る",
    "explanation": "States the purpose of moving to a place. Can attach to a verb stem (見に行く) or an action noun (買い物に行く).",
    "examples": [
      {
        "jp": "デパートへ靴[くつ]を買[か]いに行[い]きます。",
        "romaji": "Depaato e kutsu o kai ni ikimasu.",
        "en": "I am going to the department store to buy shoes."
      },
      {
        "jp": "友[とも]だちの家[いえ]へ遊[あそ]びに行[い]きました。",
        "romaji": "Tomodachi no ie e asobi ni ikimashita.",
        "en": "I went to my friend’s house to hang out."
      }
    ],
    "quiz": {
      "prompt": "週末[しゅうまつ]、映画[えいが]を（　　）行[い]きます。",
      "promptEn": "This weekend I am going to see a movie.",
      "options": [
        "見に",
        "見るに",
        "見てに",
        "見たに"
      ],
      "correctIndex": 0,
      "explanation": "Verb stem of 見る is 見, followed by に + 行きます."
    }
  },
  {
    "id": "n5-26",
    "level": "N5",
    "lessonNumber": 49,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～て form (te-form of adjectives and nouns)",
    "kana": "〜くて・〜で",
    "romaji": "~kute / ~de",
    "meaning": "And (joining two adjectives or nouns)",
    "category": "Adjectives & Modifiers",
    "formation": "い-Adj stem + くて / な-Adj & Noun + で",
    "explanation": "Connects multiple descriptions in one clause. Drop い and add くて for i-adjectives; add で for na-adjectives and nouns.",
    "examples": [
      {
        "jp": "この部屋[へや]は広[ひろ]くて明[あか]るいです。",
        "romaji": "Kono heya wa hirokute akarui desu.",
        "en": "This room is spacious and bright."
      },
      {
        "jp": "田中[たなか]さんは親切[しんせつ]で元気[げんき]です。",
        "romaji": "Tanaka-san wa shinsetsu de genki desu.",
        "en": "Mr. Tanaka is kind and energetic."
      }
    ],
    "quiz": {
      "prompt": "このりんごは（　　）おいしいです。",
      "promptEn": "This apple is cheap and delicious.",
      "options": [
        "安いで",
        "安くて",
        "安い",
        "安く"
      ],
      "correctIndex": 1,
      "explanation": "To connect the i-adjective 安い to another adjective, replace い with くて."
    }
  },
  {
    "id": "n5-54",
    "level": "N5",
    "lessonNumber": 50,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～のが 好き (-no ga suki)",
    "kana": "〜のがすき・じょうず・へた",
    "romaji": "~ no ga suki / jouzu / heta",
    "meaning": "Like / good at / bad at doing ~",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Dictionary Form + のが + 好き / 上手 / 下手",
    "explanation": "Turns a verb phrase into a noun using の so it can be described as liked, disliked, skillful, or clumsy.",
    "examples": [
      {
        "jp": "私[わたし]は料理[りょうり]を作[つく]るのが好[す]きです。",
        "romaji": "Watashi wa ryouri o tsukuru no ga suki desu.",
        "en": "I like making food (cooking)."
      },
      {
        "jp": "彼[かれ]は絵[え]を描[か]くのがとても上手[じょうず]です。",
        "romaji": "Kare wa e o kaku no ga totemo jouzu desu.",
        "en": "He is very good at drawing pictures."
      }
    ],
    "quiz": {
      "prompt": "マリアさんは歌[うた]を（　　）のが上手[じょうず]です。",
      "promptEn": "Maria is good at singing songs.",
      "options": [
        "歌って",
        "歌い",
        "歌う",
        "歌った"
      ],
      "correctIndex": 2,
      "explanation": "Nominalizer の follows the verb dictionary form (歌う)."
    }
  },
  {
    "id": "n5-r51",
    "level": "N5",
    "lessonNumber": 51,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "何か / 何も (something / anything)",
    "kana": "何[なに]か・何[なに]も（不定詞[ふていし]）",
    "romaji": "nanika / nanimo (something / anything)",
    "meaning": "Something/someone/somewhere (〜か) vs Nothing/nobody (〜も〜ない)",
    "category": "Particles",
    "formation": "何か・だれか・どこか (affirmative/question)  |  何も・だれも・どこも + Negative",
    "explanation": "Question word + か creates indefinites ('something', 'someone', 'somewhere'). Question word + も with a negative verb means 'nothing', 'nobody', or 'nowhere' ('not ~ anything').",
    "examples": [
      {
        "jp": "おなかがすきましたから、何[なに]か食[た]べたいです。",
        "romaji": "Onaka ga sukimashita kara, nanika tabetai desu.",
        "en": "I'm hungry, so I want to eat something."
      },
      {
        "jp": "朝[あさ]、時間[じかん]がなくて何[なに]も食[た]べませんでした。",
        "romaji": "Asa, jikan ga nakute nanimo tabemasen deshita.",
        "en": "I didn't have time this morning, so I didn't eat anything."
      }
    ],
    "quiz": {
      "prompt": "日曜日[にちようび]は（　　）行[い]きませんでした。",
      "promptEn": "I didn't go anywhere on Sunday.",
      "options": [
        "どこか",
        "どこへも",
        "だれか",
        "なにか"
      ],
      "correctIndex": 1,
      "explanation": "Negative sentences use どこへも / どこにも ('not anywhere / nowhere')."
    }
  },
  {
    "id": "n5-64",
    "level": "N5",
    "lessonNumber": 52,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～かた (-kata)",
    "kana": "〜かた",
    "romaji": "~ kata",
    "meaning": "How to ~ / Way of ~ing",
    "category": "Verb Forms & Aspect",
    "formation": "Verb Stem + 方",
    "explanation": "Attaches to a verb stem to turn it into a noun meaning \"the way of doing ~\". Preceding objects connect with の.",
    "examples": [
      {
        "jp": "この漢字[かんじ]の読[よ]み方[かた]を教[おし]えてください。",
        "romaji": "Kono kanji no yomikata o oshiete kudasai.",
        "en": "Please teach me how to read this kanji."
      },
      {
        "jp": "おすしの作[つく]り方[かた]がわかりますか。",
        "romaji": "Osushi no tsukurikata ga wakarimasu ka.",
        "en": "Do you know how to make sushi?"
      }
    ],
    "quiz": {
      "prompt": "切符[きっぷ]の（　　）がわかりません。",
      "promptEn": "I don’t know how to buy a ticket.",
      "options": [
        "買う方",
        "買い方",
        "買って方",
        "買った方"
      ],
      "correctIndex": 1,
      "explanation": "方 attaches to the verb stem: 買い + 方 = 買い方."
    }
  },
  {
    "id": "n5-r53",
    "level": "N5",
    "lessonNumber": 53,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～ない form (nai-form)",
    "kana": "〜ない形[けい]（動詞[どうし]の普通形否定[ふつうけいひてい]）",
    "romaji": "~nai form",
    "meaning": "Plain negative verb conjugation (ない-form)",
    "category": "Verb Forms & Aspect",
    "formation": "Grp 1: う→わ + ない, く→かない, す→さない | Grp 2: drop る + ない | Grp 3: する→しない, くる→こない (ある→ない)",
    "explanation": "The plain present negative form of verbs, required as the building block for 〜ないでください, 〜ないといけない, and 〜なくてもいい.",
    "examples": [
      {
        "jp": "今日[きょう]はお酒[さけ]を飲[の]まない。",
        "romaji": "Kyou wa osake o nomanai.",
        "en": "I won't drink alcohol today (plain)."
      },
      {
        "jp": "明日[あした]、彼[かれ]は来[こ]ないと思います。",
        "romaji": "Ashita, kare wa konai to omoimasu.",
        "en": "I think he won't come tomorrow."
      }
    ],
    "quiz": {
      "prompt": "動詞[どうし]「買[か]う」のない形[けい]はどれですか。",
      "promptEn": "What is the nai-form of 買う (kau)?",
      "options": [
        "かいない",
        "かわない",
        "かあない",
        "からない"
      ],
      "correctIndex": 1,
      "explanation": "Group 1 verbs ending in う change to わ + ない (買う → 買わない, NOT 買あない)."
    }
  },
  {
    "id": "n5-28",
    "level": "N5",
    "lessonNumber": 54,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～ないでください (-nai de kudasai)",
    "kana": "〜ないでください",
    "romaji": "~naide kudasai",
    "meaning": "Please do not ~",
    "category": "Requests & Obligations",
    "formation": "Verb ない-form + でください",
    "explanation": "Politely asks someone to refrain from doing an action.",
    "examples": [
      {
        "jp": "ここで写真[しゃしん]を撮[と]らないでください。",
        "romaji": "Koko de shashin o toranaide kudasai.",
        "en": "Please do not take photos here."
      },
      {
        "jp": "心配[しんぱい]しないでください。",
        "romaji": "Shinpai shinaide kudasai.",
        "en": "Please don’t worry."
      }
    ],
    "quiz": {
      "prompt": "テストの時[とき]、辞書[じしょ]を（　　）ください。",
      "promptEn": "During the test, please do not use a dictionary.",
      "options": [
        "使わないで",
        "使わなくて",
        "使わなて",
        "使いません"
      ],
      "correctIndex": 0,
      "explanation": "Negative request uses the ない-form + でください: 使わないでください."
    }
  },
  {
    "id": "n5-79",
    "level": "N5",
    "lessonNumber": 55,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～ないで (-nai de)",
    "kana": "〜ないで",
    "romaji": "~nai de",
    "meaning": "Without doing A, do B / Instead of doing A",
    "category": "Verb Forms & Aspect",
    "formation": "Verb ない-form + で + Verb₂",
    "explanation": "Indicates doing the second action without doing the first ('went out without eating breakfast', 'wrote it without looking at a dictionary').",
    "examples": [
      {
        "jp": "朝[あさ]ごはんを食[た]べないで学校[がっこう]へ行[い]きました。",
        "romaji": "Asagohan o tabenaide gakkou e ikimashita.",
        "en": "I went to school without eating breakfast."
      },
      {
        "jp": "辞書[じしょ]を見[み]ないで漢字[かんじ]を書[か]きました。",
        "romaji": "Jisho o minaide kanji o kakimashita.",
        "en": "I wrote the kanji without looking at a dictionary."
      }
    ],
    "quiz": {
      "prompt": "傘[かさ]を（　　）、出[で]かけてしまいました。",
      "promptEn": "I went out without taking an umbrella.",
      "options": [
        "持[も]たないで",
        "持[も]って",
        "持[も]つないで",
        "持[も]たなくて"
      ],
      "correctIndex": 0,
      "explanation": "Verb ない-form (持たない) + で expresses 'without doing ~'."
    }
  },
  {
    "id": "n5-32",
    "level": "N5",
    "lessonNumber": 56,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～ないといけない (-nai to ikenai)",
    "kana": "〜ないといけない（〜なければならない）",
    "romaji": "~nai to ikenai",
    "meaning": "Must do ~ / Have to do ~",
    "category": "Requests & Obligations",
    "formation": "Verb ない-form + といけない / なくてはいけない / なければならない",
    "explanation": "Expresses obligation or necessity ('have to do ~ / must ~'). 〜ないといけない is very natural in everyday conversation; 〜なければならない is more formal.",
    "examples": [
      {
        "jp": "明日[あした]テストがありますから、勉強[べんきょう]しないといけません。",
        "romaji": "Ashita tesuto ga arimasu kara, benkyou shinai to ikemasen.",
        "en": "I have a test tomorrow, so I have to study."
      },
      {
        "jp": "もう九時[くじ]ですから、家[いえ]に帰[かえ]らないといけません。",
        "romaji": "Mou kuji desu kara, ie ni kaeranai to ikemasen.",
        "en": "It's already 9 o'clock, so I have to go home."
      }
    ],
    "quiz": {
      "prompt": "薬[くすり]を（　　）いけません。",
      "promptEn": "I have to take my medicine.",
      "options": [
        "飲[の]まない",
        "飲[の]まないと",
        "飲[の]むと",
        "飲[の]んで"
      ],
      "correctIndex": 1,
      "explanation": "Verb ない-form + と + いけません means 'must / have to'."
    }
  },
  {
    "id": "n5-45",
    "level": "N5",
    "lessonNumber": 57,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～ながら (-nagara)",
    "kana": "〜ながら",
    "romaji": "~ nagara",
    "meaning": "While doing A, do B (simultaneous actions)",
    "category": "Time & Sequence",
    "formation": "Verb 1 Stem + ながら + Verb 2",
    "explanation": "Expresses two actions performed simultaneously by the same person. Verb 2 is the primary action.",
    "examples": [
      {
        "jp": "音楽[おんがく]を聞[き]きながら勉強[べんきょう]します。",
        "romaji": "Ongaku o kikinagara benkyou shimasu.",
        "en": "I study while listening to music."
      },
      {
        "jp": "テレビを見[み]ながらごはんを食[た]べないでください。",
        "romaji": "Terebi o minagara gohan o tabenaide kudasai.",
        "en": "Please don’t eat while watching TV."
      }
    ],
    "quiz": {
      "prompt": "コーヒーを（　　）新聞[しんぶん]を読[よ]みました。",
      "promptEn": "I read the newspaper while drinking coffee.",
      "options": [
        "飲むながら",
        "飲みながら",
        "飲んでながら",
        "飲んだながら"
      ],
      "correctIndex": 1,
      "explanation": "ながら attaches directly to the verb stem (飲み)."
    }
  },
  {
    "id": "n5-33",
    "level": "N5",
    "lessonNumber": 58,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "～なくてもいい (-nakute mo ii)",
    "kana": "〜なくてもいいです",
    "romaji": "~nakute mo ii desu",
    "meaning": "Don’t have to ~ / Need not ~",
    "category": "Requests & Obligations",
    "formation": "Verb ない-stem + くてもいいです",
    "explanation": "Indicates lack of obligation (\"you don’t need to\"). Often used as the negative answer to \"Must I ~?\".",
    "examples": [
      {
        "jp": "明日[あした]は来[こ]なくてもいいです。",
        "romaji": "Ashita wa konakute mo ii desu.",
        "en": "You don’t have to come tomorrow."
      },
      {
        "jp": "靴[くつ]を脱[ぬ]がなくてもいいですよ。",
        "romaji": "Kutsu o nuganakute mo ii desu yo.",
        "en": "You don’t need to take off your shoes."
      }
    ],
    "quiz": {
      "prompt": "「今[いま]、お金[かね]を払[はら]わなければなりませんか。」「いいえ、今[いま]（　　）いいです。」",
      "promptEn": "\"Do I have to pay now?\" \"No, you don’t have to pay now.\"",
      "options": [
        "払わなくても",
        "払わなければ",
        "払っても",
        "払わないで"
      ],
      "correctIndex": 0,
      "explanation": "払わなくてもいいです means \"you don’t have to pay\"."
    }
  },
  {
    "id": "n5-48",
    "level": "N5",
    "lessonNumber": 59,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "A は B より ～ (A wa B yori ~)",
    "kana": "A は B より 〜",
    "romaji": "A wa B yori ~",
    "meaning": "A is more ~ than B",
    "category": "Comparisons & Degree",
    "formation": "Noun A + は + Noun B + より + Adjective です",
    "explanation": "Standard comparison: states that A has more of a quality than B ('The Shinkansen is faster than the bus').",
    "examples": [
      {
        "jp": "新幹線[しんかんせん]はバスより速[はや]いです。",
        "romaji": "Shinkansen wa basu yori hayai desu.",
        "en": "The Shinkansen is faster than the bus."
      },
      {
        "jp": "今日[きょう]は昨日[きのう]より暖[あたた]かいです。",
        "romaji": "Kyou wa kinou yori atatakai desu.",
        "en": "Today is warmer than yesterday."
      }
    ],
    "quiz": {
      "prompt": "東京[とうきょう]は京都[きょうと]（　　）大[おお]きいです。",
      "promptEn": "Tokyo is bigger than Kyoto.",
      "options": [
        "ほど",
        "より",
        "から",
        "いちばん"
      ],
      "correctIndex": 1,
      "explanation": "A は B より Adjective means 'A is more ~ than B'."
    }
  },
  {
    "id": "n5-72",
    "level": "N5",
    "lessonNumber": 60,
    "unit": "Unit 4 · Verb Expressions, Nai-Form & Comparisons",
    "pattern": "A のほうが B より ～ (A no hou ga B yori ~)",
    "kana": "A のほうが B より 〜",
    "romaji": "A no hou ga B yori ~",
    "meaning": "A is the one that is more ~ than B (and asking 'which?')",
    "category": "Comparisons & Degree",
    "formation": "A のほうが B より Adj  |  A と B と どちらが Adj ですか → A のほうが Adj です",
    "explanation": "Emphasizes choice between two items ('A rather than B is more ~') and directly answers questions asked with どちらが (which of the two).",
    "examples": [
      {
        "jp": "バスより電車[でんしゃ]のほうが速[はや]いです。",
        "romaji": "Basu yori densha no hou ga hayai desu.",
        "en": "The train is faster than the bus."
      },
      {
        "jp": "夏[なつ]と冬[ふゆ]とどちらが好[す]きですか。— 冬[ふゆ]のほうが好[す]きです。",
        "romaji": "Natsu to fuyu to dochira ga suki desu ka. — Fuyu no hou ga suki desu.",
        "en": "Which do you like better, summer or winter? — I like winter better."
      }
    ],
    "quiz": {
      "prompt": "コーヒーと紅茶[こうちゃ]とどちらが好きですか。— コーヒー（　　）好きです。",
      "promptEn": "Which do you prefer, coffee or black tea? — I prefer coffee.",
      "options": [
        "より",
        "のほうが",
        "がいちばん",
        "ほど"
      ],
      "correctIndex": 1,
      "explanation": "Answering a どちらが comparison question uses 〜のほうが."
    }
  },
  {
    "id": "n5-49",
    "level": "N5",
    "lessonNumber": 61,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "名詞 が いちばん ～ (noun ga ichiban ~)",
    "kana": "〜のなかで〜がいちばん",
    "romaji": "~ no naka de ~ ga ichiban",
    "meaning": "Among ~, X is the most ~",
    "category": "Comparisons & Degree",
    "formation": "Category + (の中)で + Item + が + いちばん + Adj",
    "explanation": "Expresses the superlative (\"best / most / #1\"). Use どこ / だれ / いつ / 何 to ask \"which is the most ~?\".",
    "examples": [
      {
        "jp": "スポーツの中[なか]でサッカーがいちばん好[す]きです。",
        "romaji": "Supootsu no naka de sakkaa ga ichiban suki desu.",
        "en": "Among sports, I like soccer the most."
      },
      {
        "jp": "一年[いちねん]でいつがいちばん寒[さむ]いですか。",
        "romaji": "Ichinen de itsu ga ichiban samui desu ka.",
        "en": "When is it coldest in the year?"
      }
    ],
    "quiz": {
      "prompt": "果物[くだもの]の中[なか]でりんご（　　）いちばん好[す]きです。",
      "promptEn": "Among fruits, I like apples the most.",
      "options": [
        "は",
        "を",
        "が",
        "に"
      ],
      "correctIndex": 2,
      "explanation": "が marks the superlative subject before いちばん."
    }
  },
  {
    "id": "n5-66",
    "level": "N5",
    "lessonNumber": 62,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "Adjective + の (adjective + no)",
    "kana": "〜の",
    "romaji": "~ no",
    "meaning": "The one that ~ (replaces noun)",
    "category": "Adjectives & Modifiers",
    "formation": "Adjective / Verb Phrase + の",
    "explanation": "Replaces a previously understood noun (\"the red one\", \"a small one\").",
    "examples": [
      {
        "jp": "赤[あか]いのを三[みっ]つください。",
        "romaji": "Akai no o mittsu kudasai.",
        "en": "Please give me three red ones."
      },
      {
        "jp": "もっと安[やす]いのはありませんか。",
        "romaji": "Motto yasui no wa arimasen ka.",
        "en": "Don’t you have a cheaper one?"
      }
    ],
    "quiz": {
      "prompt": "このかばんは大[おお]きいです。もっと（　　）がほしいです。",
      "promptEn": "This bag is big. I want a smaller one.",
      "options": [
        "小さい",
        "小さいの",
        "小さな",
        "小さくの"
      ],
      "correctIndex": 1,
      "explanation": "の replaces the noun かばん after the adjective 小さい."
    }
  },
  {
    "id": "n5-34",
    "level": "N5",
    "lessonNumber": 63,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "～たい form (-tai form)",
    "kana": "〜たいです",
    "romaji": "~tai desu",
    "meaning": "I want to ~ (speaker’s desire)",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Stem + たいです (conjugates like い-adjective)",
    "explanation": "Expresses the speaker’s desire to perform an action (or asks the listener directly). Object can take が or を. Past is たかった, negative is たくない.",
    "examples": [
      {
        "jp": "日本[にほん]のおすしが食[た]べたいです。",
        "romaji": "Nihon no osushi ga tabetai desu.",
        "en": "I want to eat Japanese sushi."
      },
      {
        "jp": "今日[きょう]はどこへも行[い]きたくないです。",
        "romaji": "Kyou wa doko e mo ikitakunai desu.",
        "en": "I don’t want to go anywhere today."
      }
    ],
    "quiz": {
      "prompt": "夏休[なつやす]みに海[うみ]へ（　　）です。",
      "promptEn": "I want to go to the beach during summer vacation.",
      "options": [
        "行くたい",
        "行きたい",
        "行きたく",
        "行ってたい"
      ],
      "correctIndex": 1,
      "explanation": "Verb stem of 行く is 行き, plus たいです → 行きたいです."
    }
  },
  {
    "id": "n5-r64",
    "level": "N5",
    "lessonNumber": 64,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "～た form (ta-form)",
    "kana": "〜た形[けい]（動詞[どうし]の普通形過去[ふつうけいかこ]）",
    "romaji": "~ta form",
    "meaning": "Plain past verb conjugation (た-form)",
    "category": "Verb Forms & Aspect",
    "formation": "Identical sound changes as て-form, replacing て/で with た/だ (行って→行った, 読んで→読んだ)",
    "explanation": "Conjugates any verb into the plain past form (た-form), which serves both for casual past statements and as the stem for 〜たことがある, 〜たり〜たりする, 〜たあとで, and 〜たほうがいい.",
    "examples": [
      {
        "jp": "昨日[きのう]の夜[よる]、早[はや]く寝[ね]た。",
        "romaji": "Kinou no yoru, hayaku neta.",
        "en": "Last night, I went to bed early (plain)."
      },
      {
        "jp": "友達[ともだち]からもらったケーキを食[た]べました。",
        "romaji": "Tomodachi kara moratta keeki o tabemashita.",
        "en": "I ate the cake I got from my friend."
      }
    ],
    "quiz": {
      "prompt": "動詞[どうし]「飲[の]む」のた形[けい]はどれですか。",
      "promptEn": "What is the ta-form of 飲む (nomu)?",
      "options": [
        "のんだ",
        "のんた",
        "のみた",
        "のった"
      ],
      "correctIndex": 0,
      "explanation": "飲む → 飲んで in te-form, so its ta-form is 飲んだ (nonda)."
    }
  },
  {
    "id": "n5-38",
    "level": "N5",
    "lessonNumber": 65,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "～たことがある (-ta koto ga aru)",
    "kana": "〜たことがあります",
    "romaji": "~ta koto ga arimasu",
    "meaning": "Have had the experience of ~ing",
    "category": "Verb Forms & Aspect",
    "formation": "Verb た-form + ことがあります",
    "explanation": "Expresses whether someone has ever experienced something in their life. Negative: たことがありません (have never ~).",
    "examples": [
      {
        "jp": "富士山[ふじさん]に登[のぼ]ったことがあります。",
        "romaji": "Fujisan ni nobotta koto ga arimasu.",
        "en": "I have climbed Mt. Fuji before."
      },
      {
        "jp": "納豆[なっとう]を食[た]べたことがありません。",
        "romaji": "Nattou o tabeta koto ga arimasen.",
        "en": "I have never eaten natto."
      }
    ],
    "quiz": {
      "prompt": "日本[にほん]へ（　　）ことがありますか。",
      "promptEn": "Have you ever been to Japan?",
      "options": [
        "行く",
        "行って",
        "行った",
        "行かない"
      ],
      "correctIndex": 2,
      "explanation": "Past experience uses the た-form (行った) + ことがあります."
    }
  },
  {
    "id": "n5-39",
    "level": "N5",
    "lessonNumber": 66,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "～たり、～たりする (-tari, -tari suru)",
    "kana": "〜たり〜たりします",
    "romaji": "~tari ~tari shimasu",
    "meaning": "Do things like A and B",
    "category": "Verb Forms & Aspect",
    "formation": "Verb1 た-form + り + Verb2 た-form + り + します",
    "explanation": "Gives representative examples of actions without implying strict chronological order. The final する carries the tense.",
    "examples": [
      {
        "jp": "日曜日[にちようび]は本[ほん]を読[よ]んだり、音楽[おんがく]を聞[き]いたりします。",
        "romaji": "Nichiyoubi wa hon o yondari, ongaku o kiitari shimasu.",
        "en": "On Sundays, I do things like reading books and listening to music."
      },
      {
        "jp": "昨日[きのう]は掃除[そうじ]したり、洗濯[せんたく]したりしました。",
        "romaji": "Kinou wa souji shitari, sentaku shitari shimashita.",
        "en": "Yesterday I did cleaning, laundry, and things like that."
      }
    ],
    "quiz": {
      "prompt": "休[やす]みの日[ひ]は映画[えいが]を（　　）、買[か]い物[もの]をしたりします。",
      "promptEn": "On my days off, I watch movies, go shopping, and so on.",
      "options": [
        "見て",
        "見たり",
        "見るたり",
        "見った"
      ],
      "correctIndex": 1,
      "explanation": "た-form of 見る is 見た, adding り gives 見たり."
    }
  },
  {
    "id": "n5-r67",
    "level": "N5",
    "lessonNumber": 67,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "～ほうがいい (-hou ga ii)",
    "kana": "〜ほうがいい",
    "romaji": "~hou ga ii",
    "meaning": "You'd better do ~ / should not ~ (advice)",
    "category": "Requests & Obligations",
    "formation": "Verb た-form + ほうがいい (should do)  |  Verb ない-form + ほうがいい (should not)",
    "explanation": "Gives friendly or helpful advice ('It is better to ~' / 'You should ~'). Affirmative advice normally uses past た-form (休んだほうがいい); negative advice uses ない-form (行かないほうがいい).",
    "examples": [
      {
        "jp": "風邪[かぜ]ですから、早[はや]く寝[ね]たほうがいいですよ。",
        "romaji": "Kaze desu kara, hayaku neta hou ga ii desu yo.",
        "en": "Since you have a cold, you'd better go to bed early."
      },
      {
        "jp": "夜[よる]遅[おそ]くコーヒーを飲[の]まないほうがいいです。",
        "romaji": "Yoru osoku koohii o nomanai hou ga ii desu.",
        "en": "You shouldn't drink coffee late at night."
      }
    ],
    "quiz": {
      "prompt": "毎日[まいにち]、野菜[やさい]をもっと（　　）ほうがいいです。",
      "promptEn": "You should eat more vegetables every day.",
      "options": [
        "食[た]べて",
        "食[た]べた",
        "食[た]べます",
        "食[た]べるの"
      ],
      "correctIndex": 1,
      "explanation": "Giving advice uses Verb た-form (食べた) + ほうがいい."
    }
  },
  {
    "id": "n5-44",
    "level": "N5",
    "lessonNumber": 68,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "～とき (-toki)",
    "kana": "〜とき",
    "romaji": "~ toki",
    "meaning": "When ~ / At the time of ~",
    "category": "Time & Sequence",
    "formation": "Verb / い-Adj + 時 | な-Adj + な時 | Noun + の時",
    "explanation": "Connects a clause specifying the time or situation when the main action happens. Dictionary form vs た-form before 時 shows before vs after the event.",
    "examples": [
      {
        "jp": "日本[にほん]へ行[い]く時[とき]、カメラを買[か]いました。",
        "romaji": "Nihon e iku toki, kamera o kaimashita.",
        "en": "When going to Japan (before leaving), I bought a camera."
      },
      {
        "jp": "暇[ひま]な時[とき]、よく本[ほん]を読[よ]みます。",
        "romaji": "Hima na toki, yoku hon o yomimasu.",
        "en": "When I am free, I often read books."
      }
    ],
    "quiz": {
      "prompt": "子[こ]どもの（　　）、よく川[かわ]で泳[およ]ぎました。",
      "promptEn": "When I was a child, I often swam in the river.",
      "options": [
        "時",
        "の時",
        "な時",
        "だった"
      ],
      "correctIndex": 1,
      "explanation": "子ども is a noun, so it connects to 時 with の (子どもの時)."
    }
  },
  {
    "id": "n5-10",
    "level": "N5",
    "lessonNumber": 69,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "A や B (A ya B)",
    "kana": "や",
    "romaji": "ya",
    "meaning": "And (non-exhaustive list, \"things like A and B\")",
    "category": "Particles",
    "formation": "Noun A + や + Noun B (+ など)",
    "explanation": "Lists representative examples rather than every item, often paired with など (etc.) at the end.",
    "examples": [
      {
        "jp": "かばんの中[なか]にペンやノートなどがあります。",
        "romaji": "Kaban no naka ni pen ya nooto nado ga arimasu.",
        "en": "Inside the bag there are pens, notebooks, and such."
      },
      {
        "jp": "休[やす]みの日[ひ]に映画[えいが]や音楽[おんがく]を楽[たの]しみます。",
        "romaji": "Yasumi no hi ni eiga ya ongaku o tanoshimimasu.",
        "en": "On days off, I enjoy movies, music, and things like that."
      }
    ],
    "quiz": {
      "prompt": "部屋[へや]にテレビ（　　）机[つくえ]などがあります。",
      "promptEn": "In the room there is a TV, a desk, and so on.",
      "options": [
        "と",
        "や",
        "の",
        "に"
      ],
      "correctIndex": 1,
      "explanation": "や pairs naturally with など for a partial list of examples."
    }
  },
  {
    "id": "n5-40",
    "level": "N5",
    "lessonNumber": 70,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "なる (naru)",
    "kana": "〜になる・〜くなる",
    "romaji": "~ ni naru / ~ku naru",
    "meaning": "To become ~ (change of state)",
    "category": "Verb Forms & Aspect",
    "formation": "Noun / な-Adj + になる | い-Adj stem + くなる",
    "explanation": "Expresses a natural or gradual change in state. Use に before なる for nouns and na-adjectives; replace い with く for i-adjectives.",
    "examples": [
      {
        "jp": "春[はる]になって、暖[あたた]かくなりました。",
        "romaji": "Haru ni natte, atatakaku narimashita.",
        "en": "Spring has come and it has become warm."
      },
      {
        "jp": "将来[しょうらい]、医者[いしゃ]になりたいです。",
        "romaji": "Shourai, isha ni naritai desu.",
        "en": "In the future, I want to become a doctor."
      }
    ],
    "quiz": {
      "prompt": "日本語[にほんご]がだんだん（　　）なりましたね。",
      "promptEn": "Your Japanese has gradually become skillful, hasn’t it?",
      "options": [
        "上手",
        "上手に",
        "上手くて",
        "上手な"
      ],
      "correctIndex": 1,
      "explanation": "上手 is a na-adjective, so it takes に before なります."
    }
  },
  {
    "id": "n5-55",
    "level": "N5",
    "lessonNumber": 71,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "～と思います (-to omoimasu)",
    "kana": "〜とおもいます",
    "romaji": "~ to omoimasu",
    "meaning": "I think that ~",
    "category": "Conjecture & Appearance",
    "formation": "Plain Form Clause + と思います",
    "explanation": "Expresses an opinion or guess. The clause before と must be in plain form (for nouns/na-adjectives, include だ: きれいだと思います).",
    "examples": [
      {
        "jp": "明日[あした]は雨[あめ]が降[ふ]ると思[おも]います。",
        "romaji": "Ashita wa ame ga furu to omoimasu.",
        "en": "I think it will rain tomorrow."
      },
      {
        "jp": "この本[ほん]はとてもいいと思[おも]います。",
        "romaji": "Kono hon wa totemo ii to omoimasu.",
        "en": "I think this book is very good."
      }
    ],
    "quiz": {
      "prompt": "田中[たなか]さんはもう家[いえ]に（　　）と思[おも]います。",
      "promptEn": "I think Mr. Tanaka has already gone home.",
      "options": [
        "帰ります",
        "帰った",
        "帰って",
        "帰り"
      ],
      "correctIndex": 1,
      "explanation": "Before と思います, verbs must be in plain form (帰った)."
    }
  },
  {
    "id": "n5-41",
    "level": "N5",
    "lessonNumber": 72,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "～前に (-mae ni)",
    "kana": "〜まえに",
    "romaji": "~ mae ni",
    "meaning": "Before ~",
    "category": "Time & Sequence",
    "formation": "Verb Dictionary Form + 前に | Noun + の + 前に",
    "explanation": "Indicates an action performed prior to another action or event. Note that the verb before 前に is always in the dictionary form, even in past tense sentences.",
    "examples": [
      {
        "jp": "寝[ね]る前[まえ]に歯[は]を磨[みが]きます。",
        "romaji": "Neru mae ni ha o migakimasu.",
        "en": "I brush my teeth before going to sleep."
      },
      {
        "jp": "食事[しょくじ]の前[まえ]に手[て]を洗[あら]いました。",
        "romaji": "Shokuji no mae ni te o araimashita.",
        "en": "I washed my hands before the meal."
      }
    ],
    "quiz": {
      "prompt": "日本[にほん]へ（　　）前[まえ]に、少[すこ]し日本語[にほんご]を勉強[べんきょう]しました。",
      "promptEn": "Before coming to Japan, I studied a little Japanese.",
      "options": [
        "来た",
        "来る",
        "来て",
        "来ます"
      ],
      "correctIndex": 1,
      "explanation": "前に always takes the verb dictionary form (来る), regardless of sentence tense."
    }
  },
  {
    "id": "n5-43",
    "level": "N5",
    "lessonNumber": 73,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "～あとで (-ato de)",
    "kana": "〜たあとで",
    "romaji": "~ta ato de",
    "meaning": "After ~ (verb or noun)",
    "category": "Time & Sequence",
    "formation": "Verb た-form + あとで | Noun + の + あとで",
    "explanation": "Means \"after ~\", used with past-form verbs (even for future plans) or nouns followed by の.",
    "examples": [
      {
        "jp": "映画[えいが]を見[み]たあとで、晩[ばん]ごはんを食[た]べました。",
        "romaji": "Eiga o mita ato de, bangohan o tabemashita.",
        "en": "After watching the movie, I ate dinner."
      },
      {
        "jp": "授業[じゅぎょう]のあとで、先生[せんせい]に質問[しつもん]します。",
        "romaji": "Jugyou no ato de, sensei ni shitsumon shimasu.",
        "en": "After class, I will ask the teacher a question."
      }
    ],
    "quiz": {
      "prompt": "テストが（　　）あとで、みんなでお茶[ちゃ]を飲[の]みましょう。",
      "promptEn": "After the test finishes, let’s all drink tea together.",
      "options": [
        "終わる",
        "終わって",
        "終わった",
        "終わります"
      ],
      "correctIndex": 2,
      "explanation": "あとで requires the Verb た-form (終わった)."
    }
  },
  {
    "id": "n5-r74",
    "level": "N5",
    "lessonNumber": 74,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "V + N (verb modifying noun)",
    "kana": "動詞[どうし]の名詞修飾[めいししゅうしょく]（V＋N）",
    "romaji": "V + N (verb modifying noun)",
    "meaning": "Relative clause: verb phrase modifying a noun",
    "category": "Adjectives & Modifiers",
    "formation": "[Plain-form Verb Clause] + Noun (+ は / が / を...)",
    "explanation": "In Japanese, descriptive verb clauses come BEFORE the noun with NO linking word like 'who/which/that'. Use plain form (辞書形, ない形, た形, ている) right before the noun.",
    "examples": [
      {
        "jp": "これは母[はは]が作[つく]ったケーキです。",
        "romaji": "Kore wa haha ga tsukutta keeki desu.",
        "en": "This is a cake that my mother made."
      },
      {
        "jp": "眼鏡[めがね]をかけている人[ひと]が田中[たなか]さんです。",
        "romaji": "Megane o kakete iru hito ga Tanaka-san desu.",
        "en": "The person wearing glasses is Mr. Tanaka."
      }
    ],
    "quiz": {
      "prompt": "昨日[きのう]（　　）本[ほん]はとても面白[おもしろ]かったです。",
      "promptEn": "The book I read yesterday was very interesting.",
      "options": [
        "読[よ]みました",
        "読[よ]んで",
        "読[よ]んだ",
        "読[よ]みます"
      ],
      "correctIndex": 2,
      "explanation": "A verb modifying a noun MUST be in plain form (読んだ本, never 読みました本)."
    }
  },
  {
    "id": "n5-37",
    "level": "N5",
    "lessonNumber": 75,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "できます (dekimasu)",
    "kana": "できます（可能[かのう]・能力[のうりょく]）",
    "romaji": "dekimasu",
    "meaning": "Can do [Noun] / Can do [Verb] (ability & availability)",
    "category": "Desire, Intent & Ability",
    "formation": "Noun が できます  |  Verb 辞書形 + ことができます",
    "explanation": "Expresses ability or capability using できます ('can do'): attach directly to a noun with が (日本語ができます 'can speak Japanese'), or nominalize any verb with こと (漢字を読むことができます 'can read kanji').",
    "examples": [
      {
        "jp": "私[わたし]は日本語[にほんご]が少し[すこし]できます。",
        "romaji": "Watashi wa Nihongo ga sukoshi dekimasu.",
        "en": "I can speak a little Japanese."
      },
      {
        "jp": "ここで切符[きっぷ]を買[か]うことができます。",
        "romaji": "Koko de kippu o kau koto ga dekimasu.",
        "en": "You can buy tickets here."
      }
    ],
    "quiz": {
      "prompt": "私[わたし]はピアノ（　　）できます。",
      "promptEn": "I can play the piano.",
      "options": [
        "を",
        "に",
        "が",
        "で"
      ],
      "correctIndex": 2,
      "explanation": "できます always takes the particle が (ピアノができます)."
    }
  },
  {
    "id": "n5-57",
    "level": "N5",
    "lessonNumber": 76,
    "unit": "Unit 5 · Desire, Ta-Form, Clauses & Ability",
    "pattern": "でしょう (deshou)",
    "kana": "〜でしょう",
    "romaji": "deshou",
    "meaning": "Probably ~ / ..., right? (conjecture & soft confirmation)",
    "category": "Conjecture & Appearance",
    "formation": "Verb/い-Adj Plain Form + でしょう  |  な-Adj Stem / Noun + でしょう",
    "explanation": "With falling intonation, expresses probability ('Probably ~', especially in weather forecasts or guesses). With rising intonation, asks for confirmation ('right? / isn't it?').",
    "examples": [
      {
        "jp": "明日[あした]はたぶん晴[は]れるでしょう。",
        "romaji": "Ashita wa tabun hareru deshou.",
        "en": "Tomorrow will probably be sunny."
      },
      {
        "jp": "この映画[えいが]、とても面白[おもしろ]かったでしょう？",
        "romaji": "Kono eiga, totemo omoshirokatta deshou?",
        "en": "This movie was really interesting, wasn't it?"
      }
    ],
    "quiz": {
      "prompt": "夜[よる]はたぶん（　　）でしょう。",
      "promptEn": "It will probably be cold tonight.",
      "options": [
        "寒[さむ]いだ",
        "寒[さむ]い",
        "寒[さむ]いに",
        "寒[さむ]く"
      ],
      "correctIndex": 1,
      "explanation": "でしょう attaches directly to い-adjectives and nouns without だ (寒いでしょう)."
    }
  }
];
