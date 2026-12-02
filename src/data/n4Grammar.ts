import type { RawGrammarRule } from "../types/grammar";

export const N4_GRAMMAR_RULES: RawGrammarRule[] = [
  {
    "id": "n4-41",
    "level": "N4",
    "lessonNumber": 1,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～やすい (-yasui)",
    "kana": "〜やすい",
    "romaji": "~yasui",
    "meaning": "Easy to do ~",
    "category": "Adjectives & Modifiers",
    "formation": "Verb Stem (ます-stem) + やすい (conjugates like い-adjective)",
    "explanation": "Attaches to a verb's ます-stem to mean 'easy to do ~' or 'tends to ~ naturally'. Once formed, it behaves just like an い-adjective (やすかった, やすくない, やすい Noun).",
    "examples": [
      {
        "jp": "このペンはとても書[か]きやすいです。",
        "romaji": "Kono pen wa totemo kakiyasui desu.",
        "en": "This pen is very easy to write with."
      },
      {
        "jp": "先生[せんせい]の説明[せつめい]は分[わ]かりやすいです。",
        "romaji": "Sensei no setsumei wa wakariyasui desu.",
        "en": "The teacher's explanation is easy to understand."
      }
    ],
    "quiz": {
      "prompt": "この本[ほん]は字[じ]が大[おお]きくて（　　）です。",
      "promptEn": "This book has big letters, so it is easy to read.",
      "options": [
        "読[よ]みやすい",
        "読[よ]むやすい",
        "読[よ]んでやすい",
        "読[よ]みにくい"
      ],
      "correctIndex": 0,
      "explanation": "Drop ます from 読みます to get the stem 読み, then add やすい → 読みやすい."
    }
  },
  {
    "id": "n4-r02",
    "level": "N4",
    "lessonNumber": 2,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～にくい (-nikui)",
    "kana": "〜にくい",
    "romaji": "~nikui",
    "meaning": "Difficult / Hard to do ~",
    "category": "Adjectives & Modifiers",
    "formation": "Verb Stem (ます-stem) + にくい (conjugates like い-adjective)",
    "explanation": "The direct opposite of 〜やすい. Attaches to a verb's ます-stem to show that an action is physically difficult, awkward, or reluctant to happen (e.g. 'hard to read', 'unlikely to break').",
    "examples": [
      {
        "jp": "この漢字[かんじ]は覚[おぼ]えにくいです。",
        "romaji": "Kono kanji wa oboenikui desu.",
        "en": "This kanji is hard to memorize."
      },
      {
        "jp": "その靴[くつ]は少[すこ]し歩[ある]きにくそうですね。",
        "romaji": "Sono kutsu wa sukoshi arukinikusou desu ne.",
        "en": "Those shoes look a bit hard to walk in, don't they?"
      }
    ],
    "quiz": {
      "prompt": "暗[くら]くて道[みち]が（　　）です。",
      "promptEn": "It's dark, so the road is hard to see.",
      "options": [
        "見[み]にくい",
        "見[み]るにくい",
        "見[み]てにくい",
        "見[み]やすい"
      ],
      "correctIndex": 0,
      "explanation": "Verb stem 見 (from 見ます) + にくい = 見にくい (hard to see)."
    }
  },
  {
    "id": "n4-28",
    "level": "N4",
    "lessonNumber": 3,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "かもしれない (kamoshirenai)",
    "kana": "〜かもしれません",
    "romaji": "~ kamoshiremasen",
    "meaning": "Maybe ~ / It is possible that ~",
    "category": "Conjecture & Appearance",
    "formation": "Plain Form (no だ for Noun/な-Adj) + かもしれない",
    "explanation": "Indicates uncertain possibility. Unlike だろう/はずだ, the speaker does not have strong confidence.",
    "examples": [
      {
        "jp": "道[みち]が混[こ]んでいるので、会議[かいぎ]に遅[おく]れるかもしれません。",
        "romaji": "Michi ga konde iru node, kaigi ni okureru kamoshiremasen.",
        "en": "Because the road is congested, I might be late for the meeting."
      },
      {
        "jp": "あの人[ひと]は学生[がくせい]かもしれません。",
        "romaji": "Ano hito wa gakusei kamoshiremasen.",
        "en": "That person might be a student."
      }
    ],
    "quiz": {
      "prompt": "この靴[くつ]は私[わたし]には少し（　　）かもしれません。",
      "promptEn": "These shoes might be a little small for me.",
      "options": [
        "小さいだ",
        "小さい",
        "小さな",
        "小さく"
      ],
      "correctIndex": 1,
      "explanation": "い-adjectives attach directly before かもしれません without だ."
    }
  },
  {
    "id": "n4-66",
    "level": "N4",
    "lessonNumber": 4,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～すぎる (-sugiru)",
    "kana": "〜すぎる（動詞）",
    "romaji": "V-stem + sugiru",
    "meaning": "Overdo ~ / Do ~ too much",
    "category": "Verb Forms & Aspect",
    "formation": "Verb Stem (ます-stem) + すぎる / すぎます",
    "explanation": "Attaches to a verb's ます-stem to show doing an action excessively or beyond a healthy limit ('eat too much', 'work too much'). Often expresses regret or criticism, and conjugates as a Group 2 verb.",
    "examples": [
      {
        "jp": "昨日[きのう]の夜[よる]、お菓子[かし]を食[た]べすぎました。",
        "romaji": "Kinou no yoru, okashi wo tabesugimashita.",
        "en": "Last night, I ate too many sweets."
      },
      {
        "jp": "最近[さいきん]、仕事[しごと]をしすぎているので疲[つか]れました。",
        "romaji": "Saikin, shigoto wo shisugite iru node tsukaremashita.",
        "en": "Recently I've been working too much, so I'm exhausted."
      }
    ],
    "quiz": {
      "prompt": "コーヒーを（　　）、眠[ねむ]れなくなりました。",
      "promptEn": "I drank too much coffee and couldn't sleep.",
      "options": [
        "飲[の]みすぎて",
        "飲[の]むすぎて",
        "飲[の]んですぎて",
        "飲[の]みやすくて"
      ],
      "correctIndex": 0,
      "explanation": "Attach すぎる to the ます-stem 飲み (from 飲みます) → 飲みすぎる (drink too much)."
    }
  },
  {
    "id": "n4-r05",
    "level": "N4",
    "lessonNumber": 5,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～てみる (-te miru)",
    "kana": "〜てみる",
    "romaji": "~te miru",
    "meaning": "Try doing ~ (to see what happens)",
    "category": "Verb Forms & Aspect",
    "formation": "Verb て-form + みる / みます",
    "explanation": "Indicates trying something out to experience or test it (trying food, trying on clothes, attempting a task).",
    "examples": [
      {
        "jp": "このケーキを食[た]べてみてください。",
        "romaji": "Kono keeki o tabete mite kudasai.",
        "en": "Please try eating this cake."
      },
      {
        "jp": "このコートを着[き]てみてもいいですか。",
        "romaji": "Kono kooto o kite mite mo ii desu ka.",
        "en": "May I try on this coat?"
      }
    ],
    "quiz": {
      "prompt": "おもしろそうですから、読[よ]んで（　　）たいです。",
      "promptEn": "Since it looks interesting, I want to try reading it.",
      "options": [
        "み",
        "みる",
        "みて",
        "みた"
      ],
      "correctIndex": 0,
      "explanation": "Combine て-form + み (stem of みる) + たいです → 読んでみたいです."
    }
  },
  {
    "id": "n4-20",
    "level": "N4",
    "lessonNumber": 6,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～ために (-tame ni)",
    "kana": "〜ために",
    "romaji": "~ tame ni",
    "meaning": "In order to ~ / For the sake of ~ / Because of ~",
    "category": "Connectors & Sentence Enders",
    "formation": "Verb Dict Form / Noun + の + ために",
    "explanation": "With intentional verbs, means \"in order to / for the benefit of\". With nouns or past/non-volitional states, can mean \"because of\" (e.g., 台風のために).",
    "examples": [
      {
        "jp": "留学[りゅうがく]するために、お金[かね]を貯[た]めています。",
        "romaji": "Ryuugaku suru tame ni, okane o tamete imasu.",
        "en": "I am saving money in order to study abroad."
      },
      {
        "jp": "家族[かぞく]のために一生懸命[いっしょうけんめい]働[はたら]きます。",
        "romaji": "Kazoku no tame ni isshoukenmei hatarakimasu.",
        "en": "I work hard for the sake of my family."
      }
    ],
    "quiz": {
      "prompt": "日本[にほん]の大学[だいがく]に（　　）ために、毎日[まいにち]勉強[べんきょう]しています。",
      "promptEn": "I study every day in order to enter a Japanese university.",
      "options": [
        "入る",
        "入って",
        "入った",
        "入れる"
      ],
      "correctIndex": 0,
      "explanation": "ために takes the non-potential dictionary form (入る) for an intentional goal."
    }
  },
  {
    "id": "n4-57",
    "level": "N4",
    "lessonNumber": 7,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～てしまう (-te shimau)",
    "kana": "〜てしまう",
    "romaji": "~te shimau",
    "meaning": "Finish doing completely / End up doing (regret)",
    "category": "Verb Forms & Aspect",
    "formation": "Verb て-form + しまう / しまいます",
    "explanation": "Conveys either full completion of an action (\"finished reading\") or an accidental/regrettable outcome (\"accidentally forgot\").",
    "examples": [
      {
        "jp": "この本[ほん]を全部[ぜんぶ]読[よ]んでしまいました。",
        "romaji": "Kono hon o zenbu yonde shimaimashita.",
        "en": "I finished reading this entire book."
      },
      {
        "jp": "電車[でんしゃ]の中[なか]に傘[かさ]を忘[わす]れてしまいました。",
        "romaji": "Densha no naka ni kasa o wasurete shimaimashita.",
        "en": "I accidentally left my umbrella on the train."
      }
    ],
    "quiz": {
      "prompt": "大切[たいせつ]な鍵[かぎ]を（　　）しまいました。",
      "promptEn": "I accidentally lost my important key.",
      "options": [
        "なくして",
        "なくすて",
        "なくし",
        "なくした"
      ],
      "correctIndex": 0,
      "explanation": "なくす → て-form なくして + しまいました."
    }
  },
  {
    "id": "n4-r08",
    "level": "N4",
    "lessonNumber": 8,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～つもり (-tsumori)",
    "kana": "〜つもりです",
    "romaji": "~ tsumori desu",
    "meaning": "Plan to ~ / Intend to ~",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Dictionary Form / ない-form + つもりです",
    "explanation": "Expresses a firm intention or personal plan for the future.",
    "examples": [
      {
        "jp": "来年[らいねん]、大学[だいがく]に入[はい]るつもりです。",
        "romaji": "Rainen, daigaku ni hairu tsumori desu.",
        "en": "I plan to enter university next year."
      },
      {
        "jp": "今日[きょう]はどこへも行[い]かないつもりです。",
        "romaji": "Kyou wa doko e mo ikanai tsumori desu.",
        "en": "I intend not to go anywhere today."
      }
    ],
    "quiz": {
      "prompt": "夏休[なつやす]みは国[くに]へ（　　）つもりです。",
      "promptEn": "I plan to return to my country during summer vacation.",
      "options": [
        "帰る",
        "帰って",
        "帰った",
        "帰り"
      ],
      "correctIndex": 0,
      "explanation": "つもりです follows the dictionary form (帰る) or ない-form."
    }
  },
  {
    "id": "n4-r09",
    "level": "N4",
    "lessonNumber": 9,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "Adjective + すぎる (adjective + sugiru)",
    "kana": "形容詞[けいようし] ＋ すぎる",
    "romaji": "Adjective + sugiru",
    "meaning": "Too [adjective] / Excessively ~",
    "category": "Adjectives & Modifiers",
    "formation": "い-Adj stem (drop い) + すぎる  |  な-Adj stem (drop な) + すぎる",
    "explanation": "Adds the meaning 'too ~' or 'excessively ~' to adjectives. Drop the final い from い-adjectives (高い → 高すぎる) or attach directly to the な-adjective stem (静か → 静かすぎる). Exception: いい becomes よすぎる and ない becomes なさすぎる.",
    "examples": [
      {
        "jp": "このかばんは高[たか]すぎて買[か]えません。",
        "romaji": "Kono kaban wa takasugite kaemasen.",
        "en": "This bag is too expensive, so I can't buy it."
      },
      {
        "jp": "テストの問題[もんだい]が簡単[かんたん]すぎました。",
        "romaji": "Tesuto no mondai ga kantansugimashita.",
        "en": "The test questions were too easy."
      }
    ],
    "quiz": {
      "prompt": "この部屋[へや]は（　　）、夏[なつ]は大変[たいへん]です。",
      "promptEn": "This room is too hot, so summer is tough.",
      "options": [
        "暑[あつ]すぎて",
        "暑[あつ]いすぎて",
        "暑[あつ]くすぎて",
        "暑[あつ]なすぎて"
      ],
      "correctIndex": 0,
      "explanation": "Drop い from 暑い before adding すぎる → 暑すぎる (te-form: 暑すぎて)."
    }
  },
  {
    "id": "n4-34",
    "level": "N4",
    "lessonNumber": 10,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～はじめる (-hajimeru)",
    "kana": "〜はじめる",
    "romaji": "~hajimeru",
    "meaning": "Begin to ~ / Start ~ing",
    "category": "Verb Forms & Aspect",
    "formation": "Verb Stem (ます-stem) + 始める（はじめる / はじめます）",
    "explanation": "Attaches to a verb's ます-stem to indicate that an action or natural phenomenon begins (e.g. 'start raining', 'begin studying'). Emphasizes the initial onset of the action.",
    "examples": [
      {
        "jp": "さっきから雨[あめ]が降[ふ]り始[はじ]めました。",
        "romaji": "Sakki kara ame ga furihajimemashita.",
        "en": "It started raining a little while ago."
      },
      {
        "jp": "来年[らいねん]から日本語[にほんご]を勉強[べんきょう]し始[はじ]めます。",
        "romaji": "Rainen kara nihongo wo benkyou shihajimemasu.",
        "en": "I will start studying Japanese from next year."
      }
    ],
    "quiz": {
      "prompt": "桜[さくら]の花[はな]が（　　）ました。",
      "promptEn": "The cherry blossoms began to bloom.",
      "options": [
        "咲[さ]き始[はじ]め",
        "咲[さ]く始[はじ]め",
        "咲[さ]いて始[はじ]め",
        "咲[さ]き終[お]わり"
      ],
      "correctIndex": 0,
      "explanation": "Take the ます-stem 咲き (from 咲きます) + 始める → 咲き始めました (started blooming)."
    }
  },
  {
    "id": "n4-r11",
    "level": "N4",
    "lessonNumber": 11,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～つづける (-tsuzukeru)",
    "kana": "〜つづける",
    "romaji": "~tsuzukeru",
    "meaning": "Continue to ~ / Keep ~ing",
    "category": "Verb Forms & Aspect",
    "formation": "Verb Stem (ます-stem) + 続ける（つづける / つづけます）",
    "explanation": "Attaches to a verb's ます-stem to show continuing the same action steadily without stopping ('keep running', 'continue working', 'rain nonstop').",
    "examples": [
      {
        "jp": "昨日[きのう]からずっと雪[ゆき]が降[ふ]り続[つづ]けています。",
        "romaji": "Kinou kara zutto yuki ga furitsuzukete imasu.",
        "en": "It has kept snowing continuously since yesterday."
      },
      {
        "jp": "夢[ゆめ]をあきらめないで、練習[れんしゅう]し続[つづ]けました。",
        "romaji": "Yume wo akiramenaide, renshuu shitsuzukemashita.",
        "en": "Without giving up on my dream, I kept practicing."
      }
    ],
    "quiz": {
      "prompt": "毎日[まいにち]３０分[ぷん]（　　）います。",
      "promptEn": "I keep running for 30 minutes every day.",
      "options": [
        "走[はし]り続[つづ]けて",
        "走[はし]る続[つづ]けて",
        "走[はし]って続[つづ]けて",
        "走[はし]り終[お]わって"
      ],
      "correctIndex": 0,
      "explanation": "Use the ます-stem 走り (from 走ります) + 続ける → 走り続けています."
    }
  },
  {
    "id": "n4-r12",
    "level": "N4",
    "lessonNumber": 12,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～おわる (-owaru)",
    "kana": "〜おわる",
    "romaji": "~owaru",
    "meaning": "Finish ~ing / Complete doing ~",
    "category": "Verb Forms & Aspect",
    "formation": "Verb Stem (ます-stem) + 終わる（おわる / おわります）",
    "explanation": "Attaches to a verb's ます-stem to indicate completing an action cleanly from start to finish (e.g. 'finished reading the book', 'finished writing the report'). Unlike 〜てしまう, 〜終わる simply reports neutral completion without regret.",
    "examples": [
      {
        "jp": "やっとこの小説[しょうせつ]を読[よ]み終[お]わりました。",
        "romaji": "Yatto kono shousetsu wo yomiowarimashita.",
        "en": "I finally finished reading this novel."
      },
      {
        "jp": "宿題[しゅくだい]を書[か]き終[お]わったら、遊[あそ]びに行[い]きましょう。",
        "romaji": "Shukudai wo kakiowattara, asobi ni ikimashou.",
        "en": "Once we finish writing homework, let's go hang out."
      }
    ],
    "quiz": {
      "prompt": "ご飯[はん]を（　　）から、お茶[ちゃ]を飲[の]みました。",
      "promptEn": "After finishing eating dinner, I drank tea.",
      "options": [
        "食[た]べ終[お]わって",
        "食[た]べる終[お]わって",
        "食[た]べて終[お]わって",
        "食[た]べ続[つづ]けて"
      ],
      "correctIndex": 0,
      "explanation": "Verb stem 食べ + 終わる → 食べ終わる (finish eating)."
    }
  },
  {
    "id": "n4-06",
    "level": "N4",
    "lessonNumber": 13,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "て form + も (te-form + mo)",
    "kana": "〜ても",
    "romaji": "~ te mo",
    "meaning": "Even if ~ / Even though ~",
    "category": "Conditionals",
    "formation": "Verb て-form + も | い-Adj くても | な-Adj/Noun でも",
    "explanation": "States that the main clause holds true regardless of the condition in the first clause. Negative: 〜なくても.",
    "examples": [
      {
        "jp": "雨[あめ]が降[ふ]っても、試合[しあい]はあります。",
        "romaji": "Ame ga futte mo, shiai wa arimasu.",
        "en": "Even if it rains, the match will be held."
      },
      {
        "jp": "高[たか]くても、この靴[くつ]がほしいです。",
        "romaji": "Takakute mo, kono kutsu ga hoshii desu.",
        "en": "Even if they are expensive, I want these shoes."
      }
    ],
    "quiz": {
      "prompt": "いくら（　　）、わかりませんでした。",
      "promptEn": "No matter how much I thought about it, I couldn’t understand.",
      "options": [
        "考えても",
        "考えるても",
        "考えたら",
        "考えれば"
      ],
      "correctIndex": 0,
      "explanation": "いくら often pairs with 〜ても (\"no matter how much ~\")."
    }
  },
  {
    "id": "n4-86",
    "level": "N4",
    "lessonNumber": 14,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～よてい (-yotei)",
    "kana": "〜よていです",
    "romaji": "~ yotei desu",
    "meaning": "Be scheduled to ~ / Plan to ~",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Dictionary Form / Noun の + 予定です",
    "explanation": "Describes an official schedule, itinerary, or settled plan (less personal/emotional than つもりだ).",
    "examples": [
      {
        "jp": "来月[らいげつ]の十日[とおか]に出張[しゅっちょう]する予定[よてい]です。",
        "romaji": "Raigetsu no tooka ni shucchou suru yotei desu.",
        "en": "I am scheduled to go on a business trip on the 10th of next month."
      },
      {
        "jp": "会議[かいぎ]は三時[さんじ]に終[お]わる予定[よてい]です。",
        "romaji": "Kaigi wa sanji ni owaru yotei desu.",
        "en": "The meeting is scheduled to end at 3 o’clock."
      }
    ],
    "quiz": {
      "prompt": "飛行機[ひこうき]は九時[くじ]に成田[なりた]に（　　）予定[よてい]です。",
      "promptEn": "The airplane is scheduled to arrive at Narita at 9 o’clock.",
      "options": [
        "着く",
        "着いた",
        "着いて",
        "着きます"
      ],
      "correctIndex": 0,
      "explanation": "予定です follows the verb dictionary form (着く)."
    }
  },
  {
    "id": "n4-26",
    "level": "N4",
    "lessonNumber": 15,
    "unit": "Unit 1 · Suffixes, Aspect & Expectations",
    "pattern": "～はず (-hazu)",
    "kana": "〜はずです",
    "romaji": "~ hazu desu",
    "meaning": "Should be ~ / Expected to ~",
    "category": "Conjecture & Appearance",
    "formation": "Verb/い-Adj Plain + はず | な-Adj + なはず | Noun + のはず",
    "explanation": "Expresses strong expectation based on objective logic, schedule, or evidence. Negative: 〜はずがない (\"cannot possibly be ~\").",
    "examples": [
      {
        "jp": "田中[たなか]さんは日本[にほん]人[じん]だから、この漢字[かんじ]が読[よ]めるはずです。",
        "romaji": "Tanaka-san wa Nihonjin dakara, kono kanji ga yomeru hazu desu.",
        "en": "Since Mr. Tanaka is Japanese, he should be able to read this kanji."
      },
      {
        "jp": "鍵[かぎ]をかけたから、泥棒[どろぼう]が入[はい]るはずがありません。",
        "romaji": "Kagi o kaketa kara, dorobou ga hairu hazu ga arimasen.",
        "en": "Because I locked the door, a burglar couldn’t possibly enter."
      }
    ],
    "quiz": {
      "prompt": "昨日[きのう]送[おく]った手紙[てがみ]は、明日[あした]（　　）はずです。",
      "promptEn": "The letter I sent yesterday should arrive tomorrow.",
      "options": [
        "着く",
        "着いて",
        "着いた",
        "着き"
      ],
      "correctIndex": 0,
      "explanation": "Future expectation uses dictionary form (着く) + はずです."
    }
  },
  {
    "id": "n4-51",
    "level": "N4",
    "lessonNumber": 16,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "て form (te-form for \"because\")",
    "kana": "〜て（原因[げんいん]・理由[りゆう]）",
    "romaji": "Te-form (for 'because')",
    "meaning": "Because ~ / Due to ~ (feelings, reactions & natural outcomes)",
    "category": "Connectors & Sentence Enders",
    "formation": "Verb て / なくて  |  い-Adj くて  |  な-Adj / Noun で + Result (feeling/state/apology)",
    "explanation": "The て-form can connect a cause to its natural result — especially emotional reactions ('happy to hear', 'surprised by'), inability ('too busy to go'), or apologies/thanks ('sorry for being late'). The second clause cannot be an intentional command or strong volition.",
    "examples": [
      {
        "jp": "そのニュースを聞[き]いて、とてもびっくりしました。",
        "romaji": "Sono nyuusu wo kiite, totemo bikkuri shimashita.",
        "en": "Because I heard that news, I was very surprised."
      },
      {
        "jp": "仕事[しごと]が忙[いそが]しくて、昼[ひる]ごはんを食[た]べられませんでした。",
        "romaji": "Shigoto ga isogashikute, hirugohan wo taberaremasen deshita.",
        "en": "Because work was busy, I couldn't eat lunch."
      }
    ],
    "quiz": {
      "prompt": "道[みち]が（　　）、約束[やくそく]の時間[じかん]に遅[おく]れてすみません。",
      "promptEn": "Because the road was crowded, I'm sorry for being late for our appointment.",
      "options": [
        "混[こ]んで",
        "混[こ]むて",
        "混[こ]んだので",
        "混[こ]まないから"
      ],
      "correctIndex": 0,
      "explanation": "Verb て-form (混む → 混んで) naturally introduces a reason for an outcome or apology."
    }
  },
  {
    "id": "n4-38",
    "level": "N4",
    "lessonNumber": 17,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "～あいだ (-aida)",
    "kana": "〜あいだ",
    "romaji": "~aida",
    "meaning": "While / During the entire time ~",
    "category": "Time & Sequence",
    "formation": "Verb ている / いない + 間（あいだ）  |  Adj + 間  |  Noun の + 間",
    "explanation": "Expresses that a continuous action or state happens throughout the ENTIRE duration of A ('While I'm away, please water the plants' / 'While the baby is sleeping, I read'). Unlike 〜間に, no に is used because action B lasts the whole period.",
    "examples": [
      {
        "jp": "夏休[なつやす]みの間[あいだ]、ずっと北海道[ほっかいどう]にいました。",
        "romaji": "Natsuyasumi no aida, zutto Hokkaidou ni imashita.",
        "en": "During the entire summer vacation, I stayed in Hokkaido."
      },
      {
        "jp": "私[わたし]が料理[りょうり]を作[つく]っている間[あいだ]、母[はは]はテレビを見[み]ていました。",
        "romaji": "Watashi ga ryouri wo tsukutte iru aida, haha wa terebi wo mite imashita.",
        "en": "The whole time I was cooking, my mother was watching TV."
      }
    ],
    "quiz": {
      "prompt": "父[ちち]が旅行[りょこう]している（　　）、私[わたし]が犬[いぬ]の世話[せわ]をしました。",
      "promptEn": "During the entire time my father was traveling, I took care of the dog.",
      "options": [
        "間[あいだ]",
        "間[あいだ]に",
        "あとで",
        "ながら"
      ],
      "correctIndex": 0,
      "explanation": "Because taking care of the dog continued throughout the whole trip, use 間 (without に)."
    }
  },
  {
    "id": "n4-r18",
    "level": "N4",
    "lessonNumber": 18,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "～あいだに (-aida ni)",
    "kana": "〜あいだに",
    "romaji": "~aida ni",
    "meaning": "While / At some point during ~",
    "category": "Time & Sequence",
    "formation": "Verb ている / いない + 間に（あいだに）  |  Adj + 間に  |  Noun の + 間に",
    "explanation": "Adding に after 間 marks a single point or short action occurring at some moment DURING an ongoing period A ('While the baby was asleep, I finished cleaning' / 'A friend came while I was out').",
    "examples": [
      {
        "jp": "赤[あか]ちゃんが寝[ね]ている間[あいだ]に、掃除[そうじ]をしました。",
        "romaji": "Akachan ga nete iru aida ni, souji wo shimashita.",
        "en": "While the baby was sleeping, I cleaned the room."
      },
      {
        "jp": "留守[るす]の間[あいだ]に、友達[ともだち]が来[き]たそうです。",
        "romaji": "Rusu no aida ni, tomodachi ga kita sou desu.",
        "en": "I heard a friend came by while I was out."
      }
    ],
    "quiz": {
      "prompt": "電車[でんしゃ]に乗[の]っている（　　）、雨[あめ]が降[ふ]ってきました。",
      "promptEn": "While I was riding the train, it started to rain.",
      "options": [
        "間[あいだ]に",
        "間[あいだ]",
        "うちに",
        "ながら"
      ],
      "correctIndex": 0,
      "explanation": "Because rain started at a specific point while riding the train, use 間に."
    }
  },
  {
    "id": "n4-16",
    "level": "N4",
    "lessonNumber": 19,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "～ことにする (-koto ni suru)",
    "kana": "〜ことにする",
    "romaji": "~ koto ni suru",
    "meaning": "Decide to ~ (personal choice)",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Dictionary Form / ない-form + ことにする",
    "explanation": "Indicates a conscious decision made by the subject. 〜ことにしている expresses a self-imposed habit or rule.",
    "examples": [
      {
        "jp": "健康[けんこう]のために、毎日[まいにち]歩[ある]くことにしました。",
        "romaji": "Kenkou no tame ni, mainichi aruku koto ni shimashita.",
        "en": "For my health, I decided to walk every day."
      },
      {
        "jp": "夜[よる]十時[じゅうじ]過[す]ぎには食[た]べないことにしています。",
        "romaji": "Yoru juuji sugi ni wa tabenai koto ni shite imasu.",
        "en": "I make it a rule not to eat past 10 PM."
      }
    ],
    "quiz": {
      "prompt": "来月[らいげつ]から日本語[にほんご]の学校[がっこう]に（　　）ことにしました。",
      "promptEn": "I decided to attend a Japanese language school starting next month.",
      "options": [
        "通う",
        "通って",
        "通った",
        "通い"
      ],
      "correctIndex": 0,
      "explanation": "ことにする attaches to the dictionary form (通う) or ない-form."
    }
  },
  {
    "id": "n4-17",
    "level": "N4",
    "lessonNumber": 20,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "～ことになる (-koto ni naru)",
    "kana": "〜ことになる",
    "romaji": "~ koto ni naru",
    "meaning": "It has been decided that ~ (external decision / outcome)",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Dictionary Form / ない-form + ことになる",
    "explanation": "Indicates a decision made by an organization, circumstances, or another party rather than solely the speaker’s personal will.",
    "examples": [
      {
        "jp": "来月[らいげつ]、東京[とうきょう]へ転勤[てんきん]することになりました。",
        "romaji": "Rainen, Toukyou e tenkin suru koto ni narimashita.",
        "en": "It has been decided that I will transfer to Tokyo next month."
      },
      {
        "jp": "台風[たいふう]で旅行[りょこう]は中止[ちゅうし]することになりました。",
        "romaji": "Taifuu de ryokou wa chuushi suru koto ni narimashita.",
        "en": "Due to the typhoon, it was decided that the trip would be canceled."
      }
    ],
    "quiz": {
      "prompt": "会議[かいぎ]の結果[けっか]、新しいプロジェクトを始[はじ]める（　　）。",
      "promptEn": "As a result of the meeting, it was decided to start a new project.",
      "options": [
        "ことにしました",
        "ことになりました",
        "ようになりました",
        "つもりです"
      ],
      "correctIndex": 1,
      "explanation": "A company/meeting decision uses 〜ことになりました."
    }
  },
  {
    "id": "n4-r21",
    "level": "N4",
    "lessonNumber": 21,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "ことがある (koto ga aru)",
    "kana": "ことがある（辞書形・ない形）",
    "romaji": "V-dict / V-nai + koto ga aru",
    "meaning": "Sometimes ~ / There are times when ~",
    "category": "Verb Forms & Aspect",
    "formation": "Verb Dictionary Form / ない-form + ことがある",
    "explanation": "At N4 level, attaching ことがある to the Dictionary Form or ない-form (instead of the た-form!) means 'sometimes ~' or 'there are times when ~ happens' — describing occasional habits or situations rather than past experience.",
    "examples": [
      {
        "jp": "忙[いそが]しいときは、朝[あさ]ごはんを食[た]べないことがあります。",
        "romaji": "Isogashii toki wa, asagohan wo tabenai koto ga arimasu.",
        "en": "When I'm busy, there are times when I don't eat breakfast."
      },
      {
        "jp": "たまに会社[かいしゃ]に遅[おく]れることがあります。",
        "romaji": "Tamani kaisha ni okureru koto ga arimasu.",
        "en": "Occasionally there are times when I'm late to work."
      }
    ],
    "quiz": {
      "prompt": "週末[しゅうまつ]は、レストランで食事[しょくじ]を（　　）ことがあります。",
      "promptEn": "On weekends, I sometimes eat a meal at a restaurant.",
      "options": [
        "する",
        "した",
        "して",
        "しよう"
      ],
      "correctIndex": 0,
      "explanation": "Use Dictionary Form (する) + ことがある for 'sometimes do ~'. (Past た-form した + ことがある means 'have done before'.)"
    }
  },
  {
    "id": "n4-01",
    "level": "N4",
    "lessonNumber": 22,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "Potential Form (kanoukei)",
    "kana": "〜られる・〜える",
    "romaji": "~ rareru / ~ eru",
    "meaning": "Can ~ / Be able to ~",
    "category": "Desire, Intent & Ability",
    "formation": "Group 1: u → e + る | Group 2: る → られる | する → できる | 来る → こられる",
    "explanation": "Expresses personal ability or circumstantial possibility. Objects of potential verbs are usually marked with が rather than を.",
    "examples": [
      {
        "jp": "日本語[にほんご]の新聞[しんぶん]が読[よ]めますか。",
        "romaji": "Nihongo no shinbun ga yomemasu ka.",
        "en": "Can you read Japanese newspapers?"
      },
      {
        "jp": "今日[きょう]は早[はや]く帰[かえ]られます。",
        "romaji": "Kyou wa hayaku kaeraremasu.",
        "en": "I can go home early today."
      }
    ],
    "quiz": {
      "prompt": "この店[みせ]ではクレジットカードが（　　）。",
      "promptEn": "Credit cards can be used at this shop.",
      "options": [
        "使います",
        "使えます",
        "使われます",
        "使わせます"
      ],
      "correctIndex": 1,
      "explanation": "Potential form of 使う (u → e + る) is 使える → 使えます."
    }
  },
  {
    "id": "n4-49",
    "level": "N4",
    "lessonNumber": 23,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "かどうか (ka dou ka)",
    "kana": "〜かどうか",
    "romaji": "~ ka dou ka",
    "meaning": "Whether ~ or not",
    "category": "Connectors & Sentence Enders",
    "formation": "Plain Form (no だ for Noun/な-Adj) + かどうか",
    "explanation": "Embeds a yes/no question inside a larger sentence (e.g., \"I don’t know whether he will come or not\").",
    "examples": [
      {
        "jp": "田中[たなか]さんが来[く]るかどうか、わかりません。",
        "romaji": "Tanaka-san ga kuru ka dou ka, wakarimasen.",
        "en": "I don’t know whether Mr. Tanaka will come or not."
      },
      {
        "jp": "この水[みず]が飲[の]めるかどうか、聞[き]いてみます。",
        "romaji": "Kono mizu ga nomeru ka dou ka, kiite mimasu.",
        "en": "I’ll try asking whether this water is drinkable or not."
      }
    ],
    "quiz": {
      "prompt": "この料理[りょうり]が（　　）かどうか、食べてみないとわかりません。",
      "promptEn": "I won’t know whether this dish is delicious or not unless I try it.",
      "options": [
        "おいしい",
        "おいしいだ",
        "おいしくて",
        "おいしいな"
      ],
      "correctIndex": 0,
      "explanation": "かどうか follows plain forms directly (おいしい)."
    }
  },
  {
    "id": "n4-50",
    "level": "N4",
    "lessonNumber": 24,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "～か (-ka - embedded question)",
    "kana": "疑問詞＋〜か",
    "romaji": "Question Word + ~ ka",
    "meaning": "Embedded wh-question (\"where ~\", \"what ~\", \"when ~\")",
    "category": "Connectors & Sentence Enders",
    "formation": "Question Word + ... + Plain Form (no だ) + か",
    "explanation": "Turns a wh-question into an embedded noun clause inside verbs like 知る, わかる, 覚える, 聞く.",
    "examples": [
      {
        "jp": "駅[えき]がどこにあるか知[し]っていますか。",
        "romaji": "Eki ga doko ni aru ka shitte imasu ka.",
        "en": "Do you know where the station is?"
      },
      {
        "jp": "テストがいつ始[はじ]まるか忘[わす]れました。",
        "romaji": "Tesuto ga itsu hajimaru ka wasuremashita.",
        "en": "I forgot when the test starts."
      }
    ],
    "quiz": {
      "prompt": "山田[やまだ]さんが何時[なんじ]に（　　）か、教[おし]えてください。",
      "promptEn": "Please tell me what time Mr. Yamada will arrive.",
      "options": [
        "着く",
        "着くだ",
        "着きます",
        "着くの"
      ],
      "correctIndex": 0,
      "explanation": "Embedded questions use plain form (着く) before か."
    }
  },
  {
    "id": "n4-71",
    "level": "N4",
    "lessonNumber": 25,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "という (to iu)",
    "kana": "という",
    "romaji": "to iu",
    "meaning": "Called ~ / Named ~ / Means that ~",
    "category": "Connectors & Sentence Enders",
    "formation": "Name + という + Noun  |  Word + というのは + Explanation + という意味だ",
    "explanation": "Links a specific name, word, or clause to a noun or definition: (1) introducing something unfamiliar ('a town called Kamakura', 'a person named Tanaka'), or (2) defining what a word/sign means ('A means B').",
    "examples": [
      {
        "jp": "これは「おにぎり」という日本[にほん]の食[た]べ物[もの]です。",
        "romaji": "Kore wa 'onigiri' to iu nihon no tabemono desu.",
        "en": "This is a Japanese food called 'onigiri'."
      },
      {
        "jp": "「禁煙[きんえん]」というのは、たばこを吸[す]ってはいけないという意味[いみ]です。",
        "romaji": "'Kin'en' to iu no wa, tabako wo sutte wa ikenai to iu imi desu.",
        "en": "'Kin'en' means that you must not smoke."
      }
    ],
    "quiz": {
      "prompt": "昨日[きのう]、「さくら」（　　）レストランへ行[い]きました。",
      "promptEn": "Yesterday I went to a restaurant called 'Sakura'.",
      "options": [
        "という",
        "といった",
        "というのは",
        "とみえる"
      ],
      "correctIndex": 0,
      "explanation": "Place という between the name and the category noun: 「さくら」というレストラン."
    }
  },
  {
    "id": "n4-r26",
    "level": "N4",
    "lessonNumber": 26,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "しか～ない (shika ~ nai)",
    "kana": "〜しか〜ない",
    "romaji": "~ shika ~ nai",
    "meaning": "Only ~ (with a nuance of \"not enough\")",
    "category": "Comparisons & Degree",
    "formation": "Noun / Counter + しか + Negative Verb",
    "explanation": "Must always pair with a negative verb! Emphasizes insufficiency (\"nothing more than ~\").",
    "examples": [
      {
        "jp": "財布[さいふ]に千円[せんえん]しかありません。",
        "romaji": "Saifu ni sen-en shika arimasen.",
        "en": "I only have 1,000 yen in my wallet."
      },
      {
        "jp": "ひらがなしか書[か]けません。",
        "romaji": "Hiragana shika kakemasen.",
        "en": "I can only write hiragana."
      }
    ],
    "quiz": {
      "prompt": "パンが一つ（　　）残[のこ]っていません。",
      "promptEn": "There is only one piece of bread left.",
      "options": [
        "だけ",
        "しか",
        "ほど",
        "ばかり"
      ],
      "correctIndex": 1,
      "explanation": "Because the predicate is negative (残っていません), use しか."
    }
  },
  {
    "id": "n4-03",
    "level": "N4",
    "lessonNumber": 27,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "たら (-tara - if)",
    "kana": "〜たら（条件[じょうけん]：もし〜）",
    "romaji": "~tara (if / conditional)",
    "meaning": "If ~ (conditional for future/hypothetical events)",
    "category": "Conditionals",
    "formation": "Verb / い-Adj / な-Adj / Noun Plain Past (た-form) + ら",
    "explanation": "Formed by adding ら to the plain past (た-form) of verbs, adjectives, or nouns. Expresses 'If ~ happens' or 'If ~ is the case' for specific situations, invitations, plans, or requests once condition A is satisfied.",
    "examples": [
      {
        "jp": "もし明日[あした]雨[あめ]が降[ふ]ったら、家[いえ]で映画[えいが]を見[み]ます。",
        "romaji": "Moshi ashita ame ga futtara, ie de eiga wo mimasu.",
        "en": "If it rains tomorrow, I will watch a movie at home."
      },
      {
        "jp": "時間[じかん]があったら、ぜひ遊[あそ]びに来[き]てください。",
        "romaji": "Jikan ga attara, zehi asobi ni kite kudasai.",
        "en": "If you have time, please do come visit."
      }
    ],
    "quiz": {
      "prompt": "安[やす]（　　）、そのカメラを買[か]いたいです。",
      "promptEn": "If it is cheap, I want to buy that camera.",
      "options": [
        "かったら",
        "くたら",
        "いったら",
        "だったら"
      ],
      "correctIndex": 0,
      "explanation": "Past form of い-adjective 安い is 安かった; add ら → 安かったら (if it's cheap)."
    }
  },
  {
    "id": "n4-84",
    "level": "N4",
    "lessonNumber": 28,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "たら (-tara - when)",
    "kana": "〜たら（時[とき]：〜たあとで）",
    "romaji": "~tara (when / after ~)",
    "meaning": "When ~ / Once ~ happens (sequence & discovery)",
    "category": "Time & Sequence",
    "formation": "Verb Plain Past (た-form) + ら + Next Action / Past Discovery",
    "explanation": "Besides 'if', 〜たら means 'when / once A finishes, do B' for things certain to occur (like getting home or turning 20), AND describes unexpected past discoveries ('When I opened the window, it was snowing').",
    "examples": [
      {
        "jp": "家[いえ]に帰[かえ]ったら、すぐシャワーを浴[あ]びます。",
        "romaji": "Ie ni kaettara, sugu shawaa wo abimasu.",
        "en": "When I get home, I'll take a shower right away."
      },
      {
        "jp": "朝[あさ]起[お]きたら、外[そと]は真[ま]っ白[しろ]でした。",
        "romaji": "Asa okitara, soto wa masshiro deshita.",
        "en": "When I woke up in the morning, outside was pure white."
      }
    ],
    "quiz": {
      "prompt": "この仕事[しごと]が（　　）、コーヒーを飲[の]みに行[い]きましょう。",
      "promptEn": "When this work finishes, let's go drink coffee.",
      "options": [
        "終[お]わったら",
        "終[お]わると",
        "終[お]わるなら",
        "終[お]われば"
      ],
      "correctIndex": 0,
      "explanation": "Use 〜たら (終わったら) when B happens right after A completes ('when/once A is done, let's do B')."
    }
  },
  {
    "id": "n4-91",
    "level": "N4",
    "lessonNumber": 29,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "Noun が する (noun ga suru)",
    "kana": "〜がする",
    "romaji": "~ ga suru",
    "meaning": "Sense / Smell / Taste / Sound / Feel ~",
    "category": "Verb Forms & Aspect",
    "formation": "Sensory Noun (味 / におい / 音 / 声 / 気) + がする",
    "explanation": "Describes perceiving a sensory impression or feeling (\"smells good\", \"hear a sound\", \"have a feeling that...\").",
    "examples": [
      {
        "jp": "台所[だいどころ]からいいにおいがします。",
        "romaji": "Daidokoro kara ii nioi ga shimasu.",
        "en": "A delicious smell is coming from the kitchen."
      },
      {
        "jp": "今日[きょう]は何[なに]かいいことがありそうな気[き]がします。",
        "romaji": "Kyou wa nanika ii koto ga arisou na ki ga shimasu.",
        "en": "I have a feeling something good will happen today."
      }
    ],
    "quiz": {
      "prompt": "このスープは変[へん]な味[あじ]（　　）します。",
      "promptEn": "This soup has a strange taste.",
      "options": [
        "を",
        "が",
        "に",
        "で"
      ],
      "correctIndex": 1,
      "explanation": "Sensory nouns take が before します."
    }
  },
  {
    "id": "n4-23",
    "level": "N4",
    "lessonNumber": 30,
    "unit": "Unit 2 · Decisions, Potential, Questions & Conditionals",
    "pattern": "そう (-sou - I heard)",
    "kana": "〜そうです（伝聞）",
    "romaji": "~ sou desu (hearsay)",
    "meaning": "I heard that ~ / They say that ~",
    "category": "Conjecture & Appearance",
    "formation": "Plain Form (with だ for Noun/な-Adj) + そうだ",
    "explanation": "Reports information heard from someone else or the news. Attaches to full plain forms (including だ), unlike appearance そうだ.",
    "examples": [
      {
        "jp": "天気予報[てんきよほう]によると、明日[あした]は雪[ゆき]が降[ふ]るそうです。",
        "romaji": "Tenki yohou ni yoru to, ashita wa yuki ga furu sou desu.",
        "en": "According to the weather forecast, it will snow tomorrow."
      },
      {
        "jp": "田中[たなか]さんは来月[らいげつ]結婚[けっこん]するそうです。",
        "romaji": "Tanaka-san wa raigetsu kekkon suru sou desu.",
        "en": "I heard that Mr. Tanaka is getting married next month."
      }
    ],
    "quiz": {
      "prompt": "ニュースによると、あそこのレストランはとても（　　）そうです。",
      "promptEn": "According to the news, that restaurant is very famous.",
      "options": [
        "有名",
        "有名だ",
        "有名な",
        "有名で"
      ],
      "correctIndex": 1,
      "explanation": "Hearsay そうです requires だ after nouns and na-adjectives: 有名だそうです."
    }
  },
  {
    "id": "n4-22",
    "level": "N4",
    "lessonNumber": 31,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "そう (-sou - looks like)",
    "kana": "〜そうです",
    "romaji": "~ sou desu",
    "meaning": "Looks ~ / Seems about to ~",
    "category": "Conjecture & Appearance",
    "formation": "Verb Stem / い-Adj stem / な-Adj + そうだ (Exception: いい → よさそうだ)",
    "explanation": "Expresses a visual impression (\"looks delicious\") or an imminent event (\"looks like it’s about to rain\").",
    "examples": [
      {
        "jp": "このケーキはとてもおいしそうですね。",
        "romaji": "Kono keeki wa totemo oishisou desu ne.",
        "en": "This cake looks very delicious, doesn’t it?"
      },
      {
        "jp": "今[いま]にも雨[あめ]が降[ふ]りそうです。",
        "romaji": "Ima ni mo ame ga furisou desu.",
        "en": "It looks like it could rain any minute now."
      }
    ],
    "quiz": {
      "prompt": "かばんから本[ほん]が（　　）ですよ。",
      "promptEn": "The book looks like it’s about to fall out of your bag!",
      "options": [
        "落ちそう",
        "落ちるそう",
        "落ちたそう",
        "落ちてそう"
      ],
      "correctIndex": 0,
      "explanation": "Appearance 〜そう attaches to the verb stem: 落ち + そう."
    }
  },
  {
    "id": "n4-56",
    "level": "N4",
    "lessonNumber": 32,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "～ておく (-te oku)",
    "kana": "〜ておく",
    "romaji": "~te oku",
    "meaning": "Do ~ in advance / Leave as is",
    "category": "Verb Forms & Aspect",
    "formation": "Verb て-form + おく / おきます",
    "explanation": "Indicates doing something ahead of time in preparation for a future event, or leaving something in a certain state.",
    "examples": [
      {
        "jp": "旅行[りょこう]の前[まえ]にホテルを予約[よやく]しておきます。",
        "romaji": "Ryokou no mae ni hoteru o yoyaku shite okimasu.",
        "en": "I will book a hotel in advance before the trip."
      },
      {
        "jp": "明日[あした]の会議[かいぎ]の資料[しりょう]をコピーしておきました。",
        "romaji": "Ashita no kaigi no shiryou o kopii shite okimashita.",
        "en": "I copied the materials in advance for tomorrow’s meeting."
      }
    ],
    "quiz": {
      "prompt": "お客[きゃく]さんが来[く]る前[まえ]に、部屋[へや]を掃除[そうじ]して（　　）。",
      "promptEn": "Let’s clean the room in advance before the guests arrive.",
      "options": [
        "おきます",
        "います",
        "あります",
        "みます"
      ],
      "correctIndex": 0,
      "explanation": "Preparing ahead of time uses 〜ておきます."
    }
  },
  {
    "id": "n4-69",
    "level": "N4",
    "lessonNumber": 33,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "～てある (-te aru)",
    "kana": "〜てある（N4確認）",
    "romaji": "~te aru",
    "meaning": "Has been done (and remains ready)",
    "category": "Verb Forms & Aspect",
    "formation": "Noun + が + Transitive Verb て-form + ある",
    "explanation": "Contrasts with 〜ている (intransitive state, e.g., 窓が開いている) by implying someone intentionally did it for a purpose (窓が開けてある).",
    "examples": [
      {
        "jp": "冷蔵庫[れいぞうこ]にビールが冷[ひ]やしてあります。",
        "romaji": "Reizouko ni biiru ga hiyashite arimasu.",
        "en": "Beer has been chilled in the refrigerator (ready to drink)."
      },
      {
        "jp": "机[つくえ]の上[うえ]にメモが置[お]いてあります。",
        "romaji": "Tsukue no ue ni memo ga oite arimasu.",
        "en": "A memo has been left on the desk."
      }
    ],
    "quiz": {
      "prompt": "パーティーの準備[じゅんび]はもう（　　）あります。",
      "promptEn": "Preparations for the party have already been made.",
      "options": [
        "して",
        "し",
        "する",
        "した"
      ],
      "correctIndex": 0,
      "explanation": "〜てある requires the て-form of a transitive verb (して)."
    }
  },
  {
    "id": "n4-46",
    "level": "N4",
    "lessonNumber": 34,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "～なさい (-nasai)",
    "kana": "〜なさい",
    "romaji": "~ nasai",
    "meaning": "Do ~ (firm instruction from teacher/parent)",
    "category": "Requests & Obligations",
    "formation": "Verb Stem + なさい",
    "explanation": "A direct command used by parents to children, teachers to students, or on exam instructions. Not used toward superiors.",
    "examples": [
      {
        "jp": "早[はや]く宿題[しゅくだい]をしなさい。",
        "romaji": "Hayaku shukudai o shinasai.",
        "en": "Do your homework right away."
      },
      {
        "jp": "次[つぎ]の質問[しつもん]に答[こた]えなさい。",
        "romaji": "Tsugi no shitsumon ni kotaenasai.",
        "en": "Answer the following questions."
      }
    ],
    "quiz": {
      "prompt": "危[あぶ]ないですから、ここで（　　）なさい。",
      "promptEn": "Because it is dangerous, stop right here.",
      "options": [
        "止まる",
        "止まり",
        "止まって",
        "止まれ"
      ],
      "correctIndex": 1,
      "explanation": "なさい attaches directly to the verb stem (止まり)."
    }
  },
  {
    "id": "n4-105",
    "level": "N4",
    "lessonNumber": 35,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "A は B ほど ～ない (A wa B hodo ~ nai)",
    "kana": "〜ほど〜ない",
    "romaji": "~ hodo ~ nai",
    "meaning": "Not as ~ as",
    "category": "Comparisons & Degree",
    "formation": "A + は + B + ほど + Negative Adj/Verb",
    "explanation": "Compares two things in a negative statement, meaning A is less ~ than B.",
    "examples": [
      {
        "jp": "今年[ことし]の冬[ふゆ]は去年[きょねん]ほど寒[さむ]くないです。",
        "romaji": "Kotoshi no fuyu wa kyonen hodo samukunai desu.",
        "en": "This winter is not as cold as last year."
      },
      {
        "jp": "東京[とうきょう]ほど人[ひと]が多[おお]くないです。",
        "romaji": "Toukyou hodo hito ga ookunai desu.",
        "en": "There aren’t as many people as in Tokyo."
      }
    ],
    "quiz": {
      "prompt": "昨日[きのう]は今日[きょう]（　　）暑[あつ]くなかったです。",
      "promptEn": "Yesterday was not as hot as today.",
      "options": [
        "より",
        "ほど",
        "いちばん",
        "ほう"
      ],
      "correctIndex": 1,
      "explanation": "ほど pairs with negative predicates (暑くなかった) to mean \"not as ~ as\"."
    }
  },
  {
    "id": "n4-05",
    "level": "N4",
    "lessonNumber": 36,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "～なら (-nara)",
    "kana": "〜なら",
    "romaji": "~ nara",
    "meaning": "If it’s about ~ / As for ~ (given that)",
    "category": "Conditionals",
    "formation": "Noun / な-Adj / Plain Verb or い-Adj + なら",
    "explanation": "Picks up a topic or assumption introduced by the listener and gives advice or a recommendation based on it.",
    "examples": [
      {
        "jp": "京都[きょうと]へ行[い]くなら、新幹線[しんかんせん]が便利[べんり]ですよ。",
        "romaji": "Kyouto e iku nara, shinkansen ga benri desu yo.",
        "en": "If you’re going to Kyoto, the bullet train is convenient."
      },
      {
        "jp": "カメラなら、秋葉原[あきはばら]が安[やす]いです。",
        "romaji": "Kamera nara, Akihabara ga yasui desu.",
        "en": "If it’s cameras you want, Akihabara is cheap."
      }
    ],
    "quiz": {
      "prompt": "「日本[にほん]の映画[えいが]を見[み]たいです。」「日本の映画[えいが]（　　）、これがおすすめですよ。」",
      "promptEn": "\"I want to watch a Japanese movie.\" \"If it’s Japanese movies, I recommend this one.\"",
      "options": [
        "たら",
        "なら",
        "と",
        "ば"
      ],
      "correctIndex": 1,
      "explanation": "なら responds to the topic \"Japanese movies\" raised by the speaker."
    }
  },
  {
    "id": "n4-93",
    "level": "N4",
    "lessonNumber": 37,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "Quantity + も (quantity + mo)",
    "kana": "数量詞[すうりょうし] ＋ も",
    "romaji": "Quantity + mo",
    "meaning": "As many as ~ / As much as ~ (surprise at a large amount)",
    "category": "Comparisons & Degree",
    "formation": "Number + Counter + も + Affirmative Verb/Adj",
    "explanation": "Attaching the particle も directly after a number or time duration emphasizes that the speaker feels the quantity is surprisingly large ('read as many as 10 books', 'waited for a whole 2 hours').",
    "examples": [
      {
        "jp": "昨日[きのう]、コーヒーを５杯[はい]も飲[の]みました。",
        "romaji": "Kinou, koohii wo go-hai mo nomimashita.",
        "en": "Yesterday, I drank as many as 5 cups of coffee!"
      },
      {
        "jp": "駅[えき]で友達[ともだち]を２時間[じかん]も待[ま]ちました。",
        "romaji": "Eki de tomodachi wo ni-jikan mo machimashita.",
        "en": "I waited for my friend at the station for a full 2 hours!"
      }
    ],
    "quiz": {
      "prompt": "このかばんは１０万円[まんえん]（　　）しました。",
      "promptEn": "This bag cost as much as 100,000 yen!",
      "options": [
        "も",
        "しか",
        "を",
        "まで"
      ],
      "correctIndex": 0,
      "explanation": "Use も after a quantity with an affirmative verb to show surprise at how big/expensive it is."
    }
  },
  {
    "id": "n4-r38",
    "level": "N4",
    "lessonNumber": 38,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "Noun に する (noun ni suru)",
    "kana": "名詞[めいし] ＋ にする",
    "romaji": "Noun + ni suru",
    "meaning": "Decide on ~ / Choose ~ (order or selection)",
    "category": "Desire, Intent & Ability",
    "formation": "Noun + にします / にする",
    "explanation": "Used to state your choice or decision among options — very common at restaurants when ordering ('I'll have the curry'), shopping ('I'll take the blue one'), or picking a schedule ('Let's set the meeting for Friday').",
    "examples": [
      {
        "jp": "私[わたし]はホットコーヒーにします。",
        "romaji": "Watashi wa hotto koohii ni shimasu.",
        "en": "I'll have a hot coffee. (I choose hot coffee.)"
      },
      {
        "jp": "次[つぎ]の会議[かいぎ]は金曜日[きんようび]にしましょう。",
        "romaji": "Tsugi no kaigi wa kinyoubi ni shimashou.",
        "en": "Let's decide on Friday for the next meeting."
      }
    ],
    "quiz": {
      "prompt": "Ａ：「何[なに]を飲[の]みますか。」 Ｂ：「お茶[ちゃ]（　　）。」",
      "promptEn": "A: 'What will you drink?' B: 'I'll go with tea.'",
      "options": [
        "にします",
        "になります",
        "をします",
        "がします"
      ],
      "correctIndex": 0,
      "explanation": "Noun + にします expresses choosing or ordering an option ('I'll have tea')."
    }
  },
  {
    "id": "n4-12",
    "level": "N4",
    "lessonNumber": 39,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "～ていただけませんか？ (-te itadakemasen ka?)",
    "kana": "〜ていただけませんか",
    "romaji": "~te itadakemasen ka",
    "meaning": "Could you please do ~ for me?",
    "category": "Giving & Receiving",
    "formation": "Verb て-form + いただけませんか / くれませんか",
    "explanation": "Polite way of requesting a favor. 〜ていただけませんか is very polite (to superiors/strangers); 〜てくれませんか is polite-casual (to friends/peers).",
    "examples": [
      {
        "jp": "すみませんが、写真[しゃしん]を撮[と]っていただけませんか。",
        "romaji": "Sumimasen ga, shashin o totte itadakemasen ka.",
        "en": "Excuse me, could you please take a picture for me?"
      },
      {
        "jp": "もう一度[いちど]説明[せつめい]していただけませんか。",
        "romaji": "Mou ichido setsumei shite itadakemasen ka.",
        "en": "Could you explain it one more time, please?"
      }
    ],
    "quiz": {
      "prompt": "社長[しゃちょう]、この書類[しょるい]を見[み]て（　　）か。",
      "promptEn": "Company President, could you please look at this document?",
      "options": [
        "あげません",
        "くれません",
        "いただけません",
        "やりません"
      ],
      "correctIndex": 2,
      "explanation": "Addressing a company president requires the humble/polite 〜ていただけませんか."
    }
  },
  {
    "id": "n4-25",
    "level": "N4",
    "lessonNumber": 40,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "～らしい (-rashii - it seems)",
    "kana": "〜らしい（伝聞[でんぶん]・推量[すいりょう]）",
    "romaji": "~rashii (it seems / I heard)",
    "meaning": "It seems ~ / Apparently ~ (based on rumor or indirect info)",
    "category": "Conjecture & Appearance",
    "formation": "Verb Plain Form / い-Adj / な-Adj Stem / Noun + らしい",
    "explanation": "Expresses conjecture based on hearsay, news, gossip, or indirect clues rather than direct observation ('Apparently the train stopped' / 'I heard Tanaka is quitting'). No だ is used before らしい.",
    "examples": [
      {
        "jp": "天気予報[てんきよほう]によると、明日[あした]は雪[ゆき]が降[ふ]るらしいです。",
        "romaji": "Tenki yohou ni yoru to, ashita wa yuki ga furu rashii desu.",
        "en": "According to the weather forecast, it seems it will snow tomorrow."
      },
      {
        "jp": "田中[たなか]さんは来月[らいげつ]結婚[けっこん]するらしいですよ。",
        "romaji": "Tanaka-san wa raigetsu kekkon suru rashii desu yo.",
        "en": "Apparently Mr. Tanaka is getting married next month."
      }
    ],
    "quiz": {
      "prompt": "この店[みせ]のラーメンはとてもおいしい（　　）です。",
      "promptEn": "Apparently the ramen at this shop is very delicious.",
      "options": [
        "らしい",
        "そうな",
        "ようだ",
        "ばかり"
      ],
      "correctIndex": 0,
      "explanation": "For rumor/reputation you heard from others, attach らしい directly to the い-adjective: おいしいらしい."
    }
  },
  {
    "id": "n4-r41",
    "level": "N4",
    "lessonNumber": 41,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "～らしい (-rashii - typical)",
    "kana": "名詞[めいし] ＋ らしい",
    "romaji": "Noun + rashii (-like / typical)",
    "meaning": "Typical of ~ / Just like a true ~",
    "category": "Adjectives & Modifiers",
    "formation": "Noun + らしい (+ Noun / です)",
    "explanation": "When attached directly to a noun referring to a type of person, season, or thing, らしい means 'typical of ~' or 'fitting the ideal image of ~' (e.g. 'spring-like weather', 'just like Kenji', 'manly/childlike').",
    "examples": [
      {
        "jp": "今日[きょう]は暖[あたた]かくて、春[はる]らしい天気[てんき]ですね。",
        "romaji": "Kyou wa atatakakute, haru rashii tenki desu ne.",
        "en": "Today is warm—really typical spring weather, isn't it?"
      },
      {
        "jp": "彼[かれ]はいつも時間[じかん]に遅[おく]れない、真面目[まじめ]で彼[かれ]らしい人[ひと]だ。",
        "romaji": "Kare wa itsumo jikan ni okurenai, majime de kare rashii hito da.",
        "en": "He is never late—that's so like him."
      }
    ],
    "quiz": {
      "prompt": "この絵[え]はとても（　　）ですね。",
      "promptEn": "This drawing is very childlike (typical of a child), isn't it?",
      "options": [
        "子[こ]どもらしい",
        "子[こ]どもそうな",
        "子[こ]どもだらしい",
        "子[こ]どものよう"
      ],
      "correctIndex": 0,
      "explanation": "Noun + らしい expresses qualities typical of that noun: 子どもらしい (childlike / typical of a kid)."
    }
  },
  {
    "id": "n4-31",
    "level": "N4",
    "lessonNumber": 42,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "～のに (-noni)",
    "kana": "〜のに",
    "romaji": "~ noni",
    "meaning": "Even though ~, unexpectedly ~ (regret/surprise)",
    "category": "Connectors & Sentence Enders",
    "formation": "Plain Form (Noun/な-Adj + な) + のに",
    "explanation": "Connects two clauses when the outcome is contrary to expectations, often carrying surprise, disappointment, or complaint.",
    "examples": [
      {
        "jp": "たくさん勉強[べんきょう]したのに、テストができませんでした。",
        "romaji": "Takusan benkyou shita noni, tesuto ga dekimasen deshita.",
        "en": "Even though I studied a lot, I couldn’t do well on the test."
      },
      {
        "jp": "約束[やくそく]したのに、彼[かれ]は来[き]ませんでした。",
        "romaji": "Yakusoku shita noni, kare wa kimasen deshita.",
        "en": "Despite promising, he didn’t come."
      }
    ],
    "quiz": {
      "prompt": "今日[きょう]は日曜日[にちようび]（　　）、仕事[しごと]に行[い]かなければなりません。",
      "promptEn": "Even though today is Sunday, I have to go to work.",
      "options": [
        "から",
        "ので",
        "なのに",
        "のに"
      ],
      "correctIndex": 2,
      "explanation": "Sunday (日曜日) is a noun, so it requires な before のに → なのに."
    }
  },
  {
    "id": "n4-53",
    "level": "N4",
    "lessonNumber": 43,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "ような / ように (you na / you ni - like/such as)",
    "kana": "〜ような・〜ように",
    "romaji": "~ you na / ~ you ni",
    "meaning": "Like ~ / Similar to ~ / Such as ~",
    "category": "Comparisons & Degree",
    "formation": "Noun + のような + Noun | Noun + のように + Verb/Adj",
    "explanation": "Compares something to a simile or representative example (\"like snow\", \"such as sushi\"). Use ような before nouns and ように before verbs/adjectives.",
    "examples": [
      {
        "jp": "彼女[かのじょ]は天使[てんし]のような笑顔[えがお]です。",
        "romaji": "Kanojo wa tenshi no you na egao desu.",
        "en": "She has a smile like an angel."
      },
      {
        "jp": "日本[にほん]人[じん]のように日本語[にほんご]が話[はな]したいです。",
        "romaji": "Nihonjin no you ni Nihongo ga hanashitai desu.",
        "en": "I want to speak Japanese like a Japanese person."
      }
    ],
    "quiz": {
      "prompt": "魚[さかな]（　　）泳[およ]ぎたいです。",
      "promptEn": "I want to swim like a fish.",
      "options": [
        "のような",
        "のように",
        "みたいな",
        "らしく"
      ],
      "correctIndex": 1,
      "explanation": "Modifying the verb 泳ぐ requires のように."
    }
  },
  {
    "id": "n4-r44",
    "level": "N4",
    "lessonNumber": 44,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "みたいな / みたいに (mitai na / mitai ni - like/such as)",
    "kana": "〜みたいな・〜みたいに",
    "romaji": "mitai na / mitai ni",
    "meaning": "Like ~ / Similar to ~ (conversational)",
    "category": "Adjectives & Modifiers",
    "formation": "Noun + みたいな + Noun  |  Noun / Clause + みたいに + Verb/Adj",
    "explanation": "The conversational equivalent of ような / ように (Lesson 43). Attaches directly to a noun WITHOUT needing の ('a voice like a singer's', 'swim like a fish'). Used widely in daily speech.",
    "examples": [
      {
        "jp": "あの人[ひと]はプロみたいな声[こえ]で歌[うた]います。",
        "romaji": "Ano hito wa puro mitai na koe de utaimasu.",
        "en": "That person sings with a voice like a professional's."
      },
      {
        "jp": "今日[きょう]は夏[なつ]みたいに暑[あつ]いですね。",
        "romaji": "Kyou wa natsu mitai ni atsui desu ne.",
        "en": "Today is hot just like summer, isn't it?"
      }
    ],
    "quiz": {
      "prompt": "子[こ]ども（　　）泣[な]かないでください。",
      "promptEn": "Please don't cry like a child.",
      "options": [
        "みたいに",
        "みたいな",
        "ように",
        "ような"
      ],
      "correctIndex": 0,
      "explanation": "Modifying a verb (泣く) takes みたいに, and nouns attach directly without の: 子どもみたいに."
    }
  },
  {
    "id": "n4-24",
    "level": "N4",
    "lessonNumber": 45,
    "unit": "Unit 3 · Appearance, Preparation, Requests & Resemblance",
    "pattern": "ようだ / みたいだ (you da / mitai da - seems like)",
    "kana": "〜ようだ・〜みたいだ",
    "romaji": "~ you da / ~ mitai da",
    "meaning": "It seems that ~ / Looks like ~ (based on evidence)",
    "category": "Conjecture & Appearance",
    "formation": "Plain Form (Noun+の / な-Adj+な) + ようだ | Plain Form (no だ) + みたいだ",
    "explanation": "Makes a reasoned guess based on sensory clues or situation. みたいだ is the more conversational equivalent of ようだ.",
    "examples": [
      {
        "jp": "外[そと]が濡[ぬ]れているので、夜[よる]の間[あいだ]に雨[あめ]が降[ふ]ったようです。",
        "romaji": "Soto ga nurete iru node, yoru no aida ni ame ga futta you desu.",
        "en": "Since it’s wet outside, it seems it rained during the night."
      },
      {
        "jp": "誰[だれ]もいないみたいですね。",
        "romaji": "Dare mo inai mitai desu ne.",
        "en": "It looks like nobody is here."
      }
    ],
    "quiz": {
      "prompt": "玄関[げんかん]に靴[くつ]がないから、もう（　　）ようです。",
      "promptEn": "Since there are no shoes at the entrance, it seems they have already left.",
      "options": [
        "出かける",
        "出かけた",
        "出かけ",
        "出かけて"
      ],
      "correctIndex": 1,
      "explanation": "Evidence shows they already left, so use past plain form 出かけた + ようです."
    }
  },
  {
    "id": "n4-08",
    "level": "N4",
    "lessonNumber": 46,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "Passive Form (ukemi)",
    "kana": "〜られる・〜れる",
    "romaji": "~ rareru / ~ reru",
    "meaning": "Be ~ed (passive / suffering passive)",
    "category": "Voice (Passive & Causative)",
    "formation": "Group 1: u → a + れる | Group 2: る → られる | する → される | 来る → こられる",
    "explanation": "Marks passive actions (\"was praised by the teacher\") as well as the Japanese \"suffering passive\" for unwelcome events (\"had my foot stepped on\", \"got rained on\").",
    "examples": [
      {
        "jp": "私[わたし]は先生[せんせい]にほめられました。",
        "romaji": "Watashi wa sensei ni homeraremashita.",
        "en": "I was praised by the teacher."
      },
      {
        "jp": "電車[でんしゃ]の中[なか]で足[あし]を踏[ふ]まれました。",
        "romaji": "Densha no naka de ashi o fumaremashita.",
        "en": "I had my foot stepped on inside the train."
      }
    ],
    "quiz": {
      "prompt": "兄[あに]に私[わたし]のパソコンを（　　）しまいました。",
      "promptEn": "My older brother broke my computer (on me).",
      "options": [
        "壊して",
        "壊されて",
        "壊させて",
        "壊れて"
      ],
      "correctIndex": 1,
      "explanation": "兄に marks the agent in a suffering passive: 壊す → 壊される → 壊されて."
    }
  },
  {
    "id": "n4-35",
    "level": "N4",
    "lessonNumber": 47,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～出す (-dasu)",
    "kana": "〜だす",
    "romaji": "~ dasu",
    "meaning": "Suddenly start to ~ / Burst out ~ing",
    "category": "Verb Forms & Aspect",
    "formation": "Verb Stem + 出す",
    "explanation": "Similar to 〜始める, but emphasizes an abrupt, unexpected, or spontaneous start (e.g., burst out laughing, suddenly rain).",
    "examples": [
      {
        "jp": "赤[あか]ちゃんが急[きゅう]に泣[な]き出[だ]しました。",
        "romaji": "Akachan ga kyuu ni nakidashimashita.",
        "en": "The baby suddenly started crying."
      },
      {
        "jp": "みんな一斉[いっせい]に笑[わら]い出[だ]しました。",
        "romaji": "Minna issei ni waraidashimashita.",
        "en": "Everyone burst out laughing at once."
      }
    ],
    "quiz": {
      "prompt": "外[そと]へ出[で]たら、雨[あめ]が（　　）。",
      "promptEn": "As soon as I stepped outside, it suddenly started raining.",
      "options": [
        "降り出しました",
        "降る出しました",
        "降って出しました",
        "降り終わりました"
      ],
      "correctIndex": 0,
      "explanation": "Verb stem 降り + 出しました expresses sudden onset."
    }
  },
  {
    "id": "n4-09",
    "level": "N4",
    "lessonNumber": 48,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "Causative Form (shieki)",
    "kana": "〜させる・〜せる",
    "romaji": "~ saseru / ~ seru",
    "meaning": "Make someone do ~ / Let someone do ~",
    "category": "Voice (Passive & Causative)",
    "formation": "Group 1: u → a + せる | Group 2: る → させる | する → させる | 来る → こさせる",
    "explanation": "Indicates either forcing someone to do something or granting permission to do something. The person caused takes を (for intransitive) or に (for transitive verbs).",
    "examples": [
      {
        "jp": "母[はは]は妹[いもうと]に野菜[やさい]を食[た]べさせました。",
        "romaji": "Haha wa imouto ni yasai o tabesasemashita.",
        "en": "My mother made my younger sister eat vegetables."
      },
      {
        "jp": "私[わたし]にその仕事[しごと]をさせてください。",
        "romaji": "Watashi ni sono shigoto o sasete kudasai.",
        "en": "Please let me do that job."
      }
    ],
    "quiz": {
      "prompt": "部長[ぶちょう]は田中[たなか]さんを大阪[おおさか]へ（　　）。",
      "promptEn": "The department manager sent Mr. Tanaka on a business trip to Osaka.",
      "options": [
        "出張させました",
        "出張されました",
        "出張できました",
        "出張しました"
      ],
      "correctIndex": 0,
      "explanation": "The manager made/had Tanaka go on a business trip: 出張する → 出張させる."
    }
  },
  {
    "id": "n4-r49",
    "level": "N4",
    "lessonNumber": 49,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～させてください (-sasete kudasai)",
    "kana": "〜させてください",
    "romaji": "~sasete kudasai",
    "meaning": "Please let me do ~",
    "category": "Voice (Passive & Causative)",
    "formation": "Causative Verb て-form + ください (させてください / せてください)",
    "explanation": "Combines the Causative て-form with ください to politely ask permission to do something yourself ('Please let me go home early', 'Please allow me to introduce myself'). Very common in workplaces and polite Japanese.",
    "examples": [
      {
        "jp": "体調[たいちょう]が悪[わる]いので、早[はや]く帰[かえ]らせてください。",
        "romaji": "Taichou ga warui node, hayaku kaerasete kudasai.",
        "en": "Since I'm not feeling well, please let me go home early."
      },
      {
        "jp": "少[すこ]し考[かんが]えさせてください。",
        "romaji": "Sukoshi kangaesasete kudasai.",
        "en": "Please let me think about it for a little while."
      }
    ],
    "quiz": {
      "prompt": "大切[たいせつ]な話[はなし]なので、私[わたし]に説明[せつめい]（　　）。",
      "promptEn": "It's an important matter, so please let me explain it.",
      "options": [
        "させてください",
        "されてください",
        "してください",
        "してみてください"
      ],
      "correctIndex": 0,
      "explanation": "Causative of する is させる → て-form させて + ください = させてください ('please let me ~')."
    }
  },
  {
    "id": "n4-45",
    "level": "N4",
    "lessonNumber": 50,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～たらどうですか？ (-tara dou desu ka?)",
    "kana": "〜たらどうですか",
    "romaji": "~ tara dou desu ka",
    "meaning": "Why don’t you ~? (gentle suggestion)",
    "category": "Requests & Obligations",
    "formation": "Verb た-form + らどうですか",
    "explanation": "Offers a polite, gentle suggestion to someone looking for advice (softer than 〜たほうがいい).",
    "examples": [
      {
        "jp": "疲[つか]れているなら、少[すこ]し休[やす]んだらどうですか。",
        "romaji": "Tsukarete iru nara, sukoshi yasundara dou desu ka.",
        "en": "If you’re tired, why don’t you rest a bit?"
      },
      {
        "jp": "先生[せんせい]に相談[そうだん]してみたらどうですか。",
        "romaji": "Sensei ni soudan shite mitara dou desu ka.",
        "en": "Why don’t you try consulting with the teacher?"
      }
    ],
    "quiz": {
      "prompt": "その漢字[かんじ]が読[よ]めないなら、辞書[じしょ]で（　　）どうですか。",
      "promptEn": "If you can’t read that kanji, why don’t you look it up in a dictionary?",
      "options": [
        "調べたら",
        "調べるたら",
        "調べて",
        "調べれば"
      ],
      "correctIndex": 0,
      "explanation": "調べる → た-form 調べた + らどうですか = 調べたらどうですか."
    }
  },
  {
    "id": "n4-90",
    "level": "N4",
    "lessonNumber": 51,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～たらいいですか？ (-tara ii desu ka?)",
    "kana": "〜ばいいですか・〜たらいいですか",
    "romaji": "~ ba ii desu ka / ~ tara ii desu ka",
    "meaning": "What/Where/How should I ~?",
    "category": "Requests & Obligations",
    "formation": "Question Word + Verb ば-form / たら + いいですか",
    "explanation": "Extremely common pattern for asking for instructions or advice (\"What should I do?\", \"Which bus should I take?\").",
    "examples": [
      {
        "jp": "どこで切符[きっぷ]を買[か]えばいいですか。",
        "romaji": "Doko de kippu o kaeba ii desu ka.",
        "en": "Where should I buy a ticket?"
      },
      {
        "jp": "何[なん]と書[か]いたらいいですか。",
        "romaji": "Nan to kaitara ii desu ka.",
        "en": "What should I write?"
      }
    ],
    "quiz": {
      "prompt": "すみません、駅[えき]へはどう（　　）いいですか。",
      "promptEn": "Excuse me, how should I go to the station?",
      "options": [
        "行けば",
        "行くば",
        "行くと",
        "行くなら"
      ],
      "correctIndex": 0,
      "explanation": "Asking for directions/advice uses ば-form: 行く → 行けばいいですか."
    }
  },
  {
    "id": "n4-29",
    "level": "N4",
    "lessonNumber": 52,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～んです / のです (-n desu / no desu)",
    "kana": "〜んです・〜のです",
    "romaji": "~ n desu / ~ no desu",
    "meaning": "The reason is ~ / It is that ~ (seeking or giving explanation)",
    "category": "Connectors & Sentence Enders",
    "formation": "Plain Form (Noun/な-Adj + な) + んです / のです",
    "explanation": "Connects a statement to a visible situation or gives/asks for an explanation (\"Why are you crying? — I hurt my leg [〜んです]\").",
    "examples": [
      {
        "jp": "どうして遅[おく]れたんですか。",
        "romaji": "Doushite okureta n desu ka.",
        "en": "Why is it that you were late?"
      },
      {
        "jp": "頭[あたま]が痛[いた]いんです。",
        "romaji": "Atama ga itai n desu.",
        "en": "It’s because I have a headache."
      }
    ],
    "quiz": {
      "prompt": "「顔色[かおいろ]が悪[わる]いですね。」「ええ、昨日[きのう]よく（　　）んです。」",
      "promptEn": "\"You look pale.\" \"Yes, it’s that I didn’t sleep well yesterday.\"",
      "options": [
        "寝なかった",
        "寝ません",
        "寝ない",
        "寝なかっただ"
      ],
      "correctIndex": 0,
      "explanation": "Before んです, use the plain past negative 寝なかった."
    }
  },
  {
    "id": "n4-15",
    "level": "N4",
    "lessonNumber": 54,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～ようと思っている (-you to omotte iru)",
    "kana": "〜ようとおもっています",
    "romaji": "~ you to omotte imasu",
    "meaning": "I am thinking of doing ~ / I intend to ~",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Volitional Form + と思う / と思っている",
    "explanation": "Expresses a speaker’s intention or decision. Using 〜と思っている conveys a decision held for some time (and can describe third persons too).",
    "examples": [
      {
        "jp": "来年[らいねん]、車[くるま]を買[か]おうと思[おも]っています。",
        "romaji": "Rainen, kuruma o kaou to omotte imasu.",
        "en": "I am thinking of buying a car next year."
      },
      {
        "jp": "日本[にほん]で働[はたら]こうと思[おも]います。",
        "romaji": "Nihon de hatarakou to omoimasu.",
        "en": "I’m thinking of working in Japan."
      }
    ],
    "quiz": {
      "prompt": "夏休[なつやす]みに沖縄[おきなわ]へ（　　）と思[おも]っています。",
      "promptEn": "I am thinking of going to Okinawa during summer vacation.",
      "options": [
        "行く",
        "行こう",
        "行った",
        "行きます"
      ],
      "correctIndex": 1,
      "explanation": "〜と思う for intentions takes the volitional form (行こう)."
    }
  },
  {
    "id": "n4-14",
    "level": "N4",
    "lessonNumber": 55,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～ようとする (-you to suru)",
    "kana": "〜ようとする",
    "romaji": "~you to suru",
    "meaning": "Try to ~ / Be about to ~",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Volitional Form (〜よう / 〜おう) + とする / としている",
    "explanation": "Attaches とする to the verb's Volitional form (Group 1: u→o+う; Group 2: る→よう; する→しよう; 来る→こよう) to show (1) attempting/making an effort to do something, or (2) being right on the verge of doing something when interrupted.",
    "examples": [
      {
        "jp": "電車[でんしゃ]に乗[の]ろうとしたとき、ドアが閉[し]まりました。",
        "romaji": "Densha ni norou to shita toki, doa ga shimarimashita.",
        "en": "Just as I was about to get on the train, the door closed."
      },
      {
        "jp": "何度[なんど]も説明[せつめい]しようとしましたが、分[わ]かってもらえませんでした。",
        "romaji": "Nando mo setsumei shiyou to shimashita ga, wakatte moraemasen deshita.",
        "en": "I tried many times to explain, but they wouldn't understand."
      }
    ],
    "quiz": {
      "prompt": "家[いえ]を出[で]（　　）したら、電話[でんわ]が鳴[な]りました。",
      "promptEn": "Just as I was about to leave the house, the phone rang.",
      "options": [
        "ようと",
        "ると",
        "てと",
        "ないと"
      ],
      "correctIndex": 0,
      "explanation": "Group 2 verb 出る takes volitional 出よう, then add とする → 出ようとしたら."
    }
  },
  {
    "id": "n4-32",
    "level": "N4",
    "lessonNumber": 56,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～し、～し (-shi, -shi)",
    "kana": "〜し、〜し",
    "romaji": "~ shi, ~ shi",
    "meaning": "Not only ~, but also ~ (listing reasons or qualities)",
    "category": "Connectors & Sentence Enders",
    "formation": "Plain Clause 1 + し、Plain Clause 2 + し",
    "explanation": "Lists multiple qualities or reasons supporting a conclusion. Replaces が/を with も when emphasizing accumulation.",
    "examples": [
      {
        "jp": "この店[みせ]は安[やす]いし、おいしいし、よく来[き]ます。",
        "romaji": "Kono mise wa yasui shi, oishii shi, yoku kimasu.",
        "en": "This shop is cheap and delicious, so I come here often."
      },
      {
        "jp": "駅[えき]から近[ちか]いし、家賃[やちん]も安[やす]いし、いい部屋[へや]ですね。",
        "romaji": "Eki kara chikai shi, yachin mo yasui shi, ii heya desu ne.",
        "en": "It’s close to the station and the rent is cheap too—what a nice room."
      }
    ],
    "quiz": {
      "prompt": "彼女[かのじょ]は頭[あたま]もいい（　　）、とても親切[しんせつ]です。",
      "promptEn": "She is smart and also very kind.",
      "options": [
        "し",
        "が",
        "と",
        "のに"
      ],
      "correctIndex": 0,
      "explanation": "し lists multiple positive qualities (\"both smart and kind\")."
    }
  },
  {
    "id": "n4-92",
    "level": "N4",
    "lessonNumber": 57,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "Transitive / Intransitive (tadoushi / jidoushi)",
    "kana": "自動詞・他動詞（〜ている vs 〜てある）",
    "romaji": "Jidoushi / Tadoushi",
    "meaning": "Intransitive (automatic state) vs Transitive (deliberate action)",
    "category": "Verb Forms & Aspect",
    "formation": "Subj が Intransitive ている | Obj を Transitive / Obj が Transitive てある",
    "explanation": "Core N4 grammar: Intransitive + ている describes an observed state (電気がついている \"the light is on\"). Transitive + てある describes an intentional state (電気がつけてある \"someone left the light on\").",
    "examples": [
      {
        "jp": "窓[まど]が開[あ]いていますよ。",
        "romaji": "Mado ga aite imasu yo.",
        "en": "The window is open."
      },
      {
        "jp": "誰[だれ]かが窓[まど]を開[あ]けました。",
        "romaji": "Dareka ga mado o akemashita.",
        "en": "Someone opened the window."
      }
    ],
    "quiz": {
      "prompt": "あ、ドアが（　　）いますよ。閉[し]めましょうか。",
      "promptEn": "Oh, the door is open. Shall I close it?",
      "options": [
        "開いて",
        "開けて",
        "開く",
        "開け"
      ],
      "correctIndex": 0,
      "explanation": "Intransitive 開く (to open on its own / be open) pairs with 〜ています → 開いています."
    }
  },
  {
    "id": "n4-37",
    "level": "N4",
    "lessonNumber": 58,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～たばかり (-ta bakari)",
    "kana": "〜たばかりです",
    "romaji": "~ta bakari desu",
    "meaning": "Just ~ed (feels very recent to speaker)",
    "category": "Time & Sequence",
    "formation": "Verb た-form + ばかりです",
    "explanation": "While 〜たところ means literally seconds/minutes ago, 〜たばかり expresses subjective recency (even weeks or months ago, e.g., \"I just graduated last month\").",
    "examples": [
      {
        "jp": "先月[せんげつ]、日本[にほん]に来[き]たばかりです。",
        "romaji": "Sengetsu, Nihon ni kita bakari desu.",
        "en": "I just came to Japan last month."
      },
      {
        "jp": "さっき起[お]きたばかりで、まだ眠[ねむ]いです。",
        "romaji": "Sakki okita bakari de, mada nemui desu.",
        "en": "I just woke up a moment ago, so I’m still sleepy."
      }
    ],
    "quiz": {
      "prompt": "この靴[くつ]は昨日[きのう]（　　）ばかりなのに、もう汚[よご]れました。",
      "promptEn": "Even though I just bought these shoes yesterday, they’re already dirty.",
      "options": [
        "買う",
        "買った",
        "買って",
        "買い"
      ],
      "correctIndex": 1,
      "explanation": "ばかり attaches to the past plain form (買った)."
    }
  },
  {
    "id": "n4-42",
    "level": "N4",
    "lessonNumber": 59,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～がる (-garu)",
    "kana": "〜たがる・〜がる",
    "romaji": "~ tagaru / ~ garu",
    "meaning": "Shows signs of wanting to ~ / Seems to feel ~",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Stem + たがる | い-Adj stem / な-Adj + がる",
    "explanation": "Because たい, ほしい, 寂しい, and 怖い describe internal feelings, Japanese uses 〜がる (usually 〜がっている) to report how a third person appears to feel.",
    "examples": [
      {
        "jp": "妹[いもうと]は新[あたら]しいスマートフォンを欲[ほ]しがっています。",
        "romaji": "Imouto wa atarashii sumaatofon o hoshigatte imasu.",
        "en": "My younger sister wants a new smartphone."
      },
      {
        "jp": "犬[いぬ]が外[そと]に出[で]たがっています。",
        "romaji": "Inu ga soto ni detagatte imasu.",
        "en": "The dog wants to go outside."
      }
    ],
    "quiz": {
      "prompt": "弟[おとうと]は今年[ことし]の夏[なつ]、富士山[ふじさん]に（　　）。",
      "promptEn": "My younger brother wants to climb Mt. Fuji this summer.",
      "options": [
        "登りたいです",
        "登りたがっています",
        "登りやすいです",
        "登りそうです"
      ],
      "correctIndex": 1,
      "explanation": "For a third person’s desire (弟), use Verb stem + たがっています."
    }
  },
  {
    "id": "n4-103",
    "level": "N4",
    "lessonNumber": 60,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～ていく (-te iku)",
    "kana": "〜ていく（動作の継続・移動）",
    "romaji": "~te iku (spatial/away)",
    "meaning": "Do ~ and go / Go away doing ~",
    "category": "Verb Forms & Aspect",
    "formation": "Verb て-form + いく",
    "explanation": "Indicates doing an action and then moving away, or moving away while continuing an action (e.g., \"The bird flew away\").",
    "examples": [
      {
        "jp": "お弁当[べんとう]を買[か]っていきます。",
        "romaji": "Obentou o katte ikimasu.",
        "en": "I’ll buy a bento and take it with me."
      },
      {
        "jp": "鳥[とり]が空[そら]へ飛[と]んでいきました。",
        "romaji": "Tori ga sora e tonde ikimashita.",
        "en": "The bird flew away into the sky."
      }
    ],
    "quiz": {
      "prompt": "雨[あめ]が降[ふ]りそうですから、傘[かさ]を（　　）いきなさい。",
      "promptEn": "It looks like it will rain, so take an umbrella with you.",
      "options": [
        "持って",
        "持ち",
        "持つ",
        "持った"
      ],
      "correctIndex": 0,
      "explanation": "持って + いく means \"take along with you\"."
    }
  },
  {
    "id": "n4-104",
    "level": "N4",
    "lessonNumber": 61,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～てくる (-te kuru)",
    "kana": "〜てくる（往復）",
    "romaji": "~te kuru (round trip)",
    "meaning": "Go do ~ and come back",
    "category": "Verb Forms & Aspect",
    "formation": "Verb て-form + くる",
    "explanation": "Indicates stepping out briefly to perform an action and returning to the starting point.",
    "examples": [
      {
        "jp": "ちょっとコンビニで飲[の]み物[もの]を買[か]ってきます。",
        "romaji": "Chotto konbini de nomimono o katte kimasu.",
        "en": "I’ll run to the convenience store to buy a drink and come right back."
      },
      {
        "jp": "手[て]を洗[あら]ってきますね。",
        "romaji": "Te o aratte kimasu ne.",
        "en": "I’ll go wash my hands and be right back."
      }
    ],
    "quiz": {
      "prompt": "ちょっと郵便局[ゆうびんきょく]へ手紙[てがみ]を（　　）きます。",
      "promptEn": "I’ll go mail this letter at the post office and come right back.",
      "options": [
        "出して",
        "出し",
        "出す",
        "出した"
      ],
      "correctIndex": 0,
      "explanation": "出してきます expresses going to do something and coming back."
    }
  },
  {
    "id": "n4-36",
    "level": "N4",
    "lessonNumber": 62,
    "unit": "Unit 4 · Voice (Passive/Causative), Volition & Change",
    "pattern": "～ところ (-tokoro)",
    "kana": "〜ところです",
    "romaji": "~ tokoro desu",
    "meaning": "Just about to ~ / Currently ~ing / Just finished ~ing",
    "category": "Time & Sequence",
    "formation": "Verb Dict (about to) / ている (middle of) / た-form (just did) + ところだ",
    "explanation": "Pinpoints the exact moment in the timeline of an action: 食べる (about to eat), 食べている (in the middle of eating), 食べた (just finished eating).",
    "examples": [
      {
        "jp": "今[いま]から昼[ひる]ごはんを食[た]べるところです。",
        "romaji": "Ima kara hirugohan o taberu tokoro desu.",
        "en": "I am just about to eat lunch now."
      },
      {
        "jp": "たった今[いま]、空港[くうこう]に着[つ]いたところです。",
        "romaji": "Tatta ima, kuukou ni tsuita tokoro desu.",
        "en": "I just arrived at the airport right this second."
      }
    ],
    "quiz": {
      "prompt": "「田中[たなか]さん、もう帰[かえ]りましたか。」「いいえ、今[いま]（　　）ところです。」",
      "promptEn": "\"Did Mr. Tanaka go home yet?\" \"No, he is just about to leave right now.\"",
      "options": [
        "帰る",
        "帰った",
        "帰らない",
        "帰って"
      ],
      "correctIndex": 0,
      "explanation": "Since he hasn’t left yet (\"about to go home\"), use dictionary form 帰る + ところです."
    }
  },
  {
    "id": "n4-r63",
    "level": "N4",
    "lessonNumber": 63,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "なかなか～ない (nakanaka ~ nai)",
    "kana": "なかなか〜ない",
    "romaji": "nakanaka ~ nai",
    "meaning": "Not easily ~ / Cannot seem to ~ (even though expected)",
    "category": "Comparisons & Degree",
    "formation": "なかなか + Verb Negative (ない / ません / られない)",
    "explanation": "Paired with a negative verb, なかなか expresses that something does not happen easily or quickly despite waiting or trying — conveying frustration or surprise ('The bus won't come', 'I can't seem to memorize kanji').",
    "examples": [
      {
        "jp": "朝[あさ]早[はや]く起[お]きるのがなかなかできません。",
        "romaji": "Asa hayaku okiru no ga nakanaka dekimasen.",
        "en": "I just can't seem to wake up early in the morning."
      },
      {
        "jp": "バスがなかなか来[き]ませんね。",
        "romaji": "Basu ga nakanaka kimasen ne.",
        "en": "The bus sure is taking a long time to come, isn't it?"
      }
    ],
    "quiz": {
      "prompt": "この病気[びょうき]はなかなか（　　）。",
      "promptEn": "This illness won't heal easily.",
      "options": [
        "治[なお]りません",
        "治[なお]ります",
        "治[なお]りました",
        "治[なお]ってください"
      ],
      "correctIndex": 0,
      "explanation": "なかなか with the meaning 'not easily / taking forever' MUST take a negative verb: 治りません."
    }
  },
  {
    "id": "n4-30",
    "level": "N4",
    "lessonNumber": 64,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "～ので (-node)",
    "kana": "〜ので",
    "romaji": "~ node",
    "meaning": "Because ~, so ~ (soft, objective cause)",
    "category": "Connectors & Sentence Enders",
    "formation": "Plain Form (Noun/な-Adj + な) + ので",
    "explanation": "Expresses cause and effect more objectively and politely than から. Often used when making excuses or polite requests.",
    "examples": [
      {
        "jp": "用事[ようじ]があるので、先[さき]に帰[かえ]ります。",
        "romaji": "Youji ga aru node, saki ni kaerimasu.",
        "en": "Since I have an errand, I will go home first."
      },
      {
        "jp": "ここは静[しず]かなので、勉強[べんきょう]しやすいです。",
        "romaji": "Koko wa shizuka na node, benkyou shiyasui desu.",
        "en": "Because it is quiet here, it is easy to study."
      }
    ],
    "quiz": {
      "prompt": "明日[あした]は試験[しけん]（　　）ので、早[はや]く寝[ね]ます。",
      "promptEn": "Since there is an exam tomorrow, I will go to bed early.",
      "options": [
        "だ",
        "な",
        "の",
        "で"
      ],
      "correctIndex": 1,
      "explanation": "Nouns and na-adjectives take な before ので."
    }
  },
  {
    "id": "n4-95",
    "level": "N4",
    "lessonNumber": 65,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "～のは～です (-no wa ~ desu)",
    "kana": "〜のは〜です",
    "romaji": "~no wa ~ desu",
    "meaning": "What / The one who ~ is ... (cleft focus sentence)",
    "category": "Connectors & Sentence Enders",
    "formation": "[Plain Clause] + のは + [Focused Item / Reason / Place / Time] + です",
    "explanation": "Nominalizes an entire verb/adjective clause with のは as the topic, placing emphasis on the specific answer right before です ('The one who broke it was me', 'Where I want to go is Kyoto', 'Why I study Japanese is for work').",
    "examples": [
      {
        "jp": "私[わたし]が行[い]きたいのは京都[きょうと]です。",
        "romaji": "Watashi ga ikitai no wa Kyouto desu.",
        "en": "The place I want to go is Kyoto."
      },
      {
        "jp": "このケーキを作[つく]ったのは母[はは]です。",
        "romaji": "Kono keeki wo tsukutta no wa haha desu.",
        "en": "The one who made this cake is my mother."
      }
    ],
    "quiz": {
      "prompt": "日本[にほん]へ来[き]た（　　）、来年[らいねん]の春[はる]です。",
      "promptEn": "When I came to Japan was last/next spring (Focus: Spring).",
      "options": [
        "のは",
        "のが",
        "のを",
        "ことに"
      ],
      "correctIndex": 0,
      "explanation": "Use のは to frame the background clause and highlight the key info right before です."
    }
  },
  {
    "id": "n4-04",
    "level": "N4",
    "lessonNumber": 66,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "ば Form (ba-form)",
    "kana": "〜ば",
    "romaji": "~ ba",
    "meaning": "If ~ (general/logical condition)",
    "category": "Conditionals",
    "formation": "Verb: u → e + ば | い-Adj: い → ければ | な-Adj/Noun: なら(ば)",
    "explanation": "Expresses a general condition (\"if condition A is met, B follows\"). Also used for giving advice (〜ばいい) and proverbs.",
    "examples": [
      {
        "jp": "もっと練習[れんしゅう]すれば、上手[じょうず]になりますよ。",
        "romaji": "Motto renshuu sureba, jouzu ni narimasu yo.",
        "en": "If you practice more, you will become good at it."
      },
      {
        "jp": "安[やす]ければ、買[か]いたいです。",
        "romaji": "Yasukereba, kaitai desu.",
        "en": "If it is cheap, I want to buy it."
      }
    ],
    "quiz": {
      "prompt": "薬[くすり]を（　　）、すぐ良[よ]くなります。",
      "promptEn": "If you take medicine, you will get better soon.",
      "options": [
        "飲めば",
        "飲むば",
        "飲めれば",
        "飲んだば"
      ],
      "correctIndex": 0,
      "explanation": "飲む (Group 1) → 飲め + ば = 飲めば."
    }
  },
  {
    "id": "n4-55",
    "level": "N4",
    "lessonNumber": 67,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "～ばかり (-bakari)",
    "kana": "〜ばかり",
    "romaji": "~bakari",
    "meaning": "Nothing but ~ / Only ~ / Keep doing ~",
    "category": "Comparisons & Degree",
    "formation": "Noun + ばかり  |  Verb て-form + ばかりいる",
    "explanation": "Expresses that something is overly concentrated on one thing or action — often with mild annoyance or surprise: (1) Noun + ばかり ('nothing but meat'), (2) Vて + ばかりいる ('do nothing but play games'), or (3) Number + ばかり ('about/around').",
    "examples": [
      {
        "jp": "弟[おとうと]は毎日[まいにち]ゲームをしてばかりいます。",
        "romaji": "Otouto wa mainichi geemu wo shite bakari imasu.",
        "en": "My little brother does nothing but play games every day."
      },
      {
        "jp": "肉[にく]ばかり食[た]べないで、野菜[やさい]も食[た]べなさい。",
        "romaji": "Niku bakari tabenaide, yasai mo tabenasai.",
        "en": "Don't eat nothing but meat—eat vegetables too!"
      }
    ],
    "quiz": {
      "prompt": "最近[さいきん]、甘[あま]いもの（　　）食[た]べています。",
      "promptEn": "Recently I've been eating nothing but sweet things.",
      "options": [
        "ばかり",
        "しか",
        "ほど",
        "ずつ"
      ],
      "correctIndex": 0,
      "explanation": "Noun + ばかり means 'only / nothing but ~' (with an affirmative verb, often implying too much of one thing)."
    }
  },
  {
    "id": "n4-85",
    "level": "N4",
    "lessonNumber": 68,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "まで / までに (made / made ni)",
    "kana": "まで vs までに",
    "romaji": "made vs made ni",
    "meaning": "Until (continuous) vs By (deadline)",
    "category": "Time & Sequence",
    "formation": "Time / Verb Dictionary Form + まで (until) vs までに (by deadline)",
    "explanation": "A vital JLPT contrast: まで shows an action or state continues non-stop UNTIL a time ('study until 5:00'), while までに sets a strict DEADLINE by which a one-time action must finish ('submit the report by 5:00').",
    "examples": [
      {
        "jp": "毎日[まいにち]、夕方[ゆうがた]の５時[じ]まで図書館[としょかん]で勉強[べんきょう]します。",
        "romaji": "Mainichi, yuugata no go-ji made toshokan de benkyou shimasu.",
        "en": "Every day, I study at the library until 5 p.m."
      },
      {
        "jp": "レポートは金曜日[きんようび]までに提出[ていしゅつ]してください。",
        "romaji": "Repooto wa kinyoubi made ni teishutsu shite kudasai.",
        "en": "Please submit the report by Friday."
      }
    ],
    "quiz": {
      "prompt": "この本[ほん]は来週[らいしゅう]の水曜日[すいようび]（　　）返[かえ]さなければなりません。",
      "promptEn": "You must return this book by next Wednesday.",
      "options": [
        "までに",
        "まで",
        "から",
        "ごろ"
      ],
      "correctIndex": 0,
      "explanation": "Returning a book is a single action with a deadline → use までに ('by next Wednesday')."
    }
  },
  {
    "id": "n4-40",
    "level": "N4",
    "lessonNumber": 69,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "～まま (-mama)",
    "kana": "〜まま",
    "romaji": "~ mama",
    "meaning": "With ~ still in that state / Leaving ~ as is",
    "category": "Verb Forms & Aspect",
    "formation": "Verb た-form / ない-form / い-Adj / な-Adj+な / Noun+の + まま",
    "explanation": "Describes an action occurring while an unchanged condition persists (often something unexpected or undesirable, like sleeping with glasses on).",
    "examples": [
      {
        "jp": "テレビをつけたまま、寝[ね]てしまいました。",
        "romaji": "Terebi o tsuketa mama, nete shimaimashita.",
        "en": "I fell asleep with the TV left on."
      },
      {
        "jp": "靴[くつ]を履[は]いたまま部屋[へや]に入[はい]らないでください。",
        "romaji": "Kutsu o haita mama heya ni hairanaide kudasai.",
        "en": "Please don’t enter the room with your shoes still on."
      }
    ],
    "quiz": {
      "prompt": "窓[まど]を（　　）まま出[で]かけてしまいました。",
      "promptEn": "I went out leaving the window open.",
      "options": [
        "開ける",
        "開けた",
        "開けて",
        "開け"
      ],
      "correctIndex": 1,
      "explanation": "まま follows the Verb た-form (開けた) for a resulting state left unchanged."
    }
  },
  {
    "id": "n4-19",
    "level": "N4",
    "lessonNumber": 70,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "～ようにする (-you ni suru)",
    "kana": "〜ようにする",
    "romaji": "~ you ni suru",
    "meaning": "Try to ~ / Make sure to ~",
    "category": "Desire, Intent & Ability",
    "formation": "Verb Dictionary / ない-form + ようにする",
    "explanation": "Expresses making a conscious effort or adopting a habit to achieve or avoid something.",
    "examples": [
      {
        "jp": "毎日[まいにち]野菜[やさい]を食[た]べるようにしています。",
        "romaji": "Mainichi yasai o taberu you ni shite imasu.",
        "en": "I try to eat vegetables every day."
      },
      {
        "jp": "遅刻[ちこく]しないようにしてください。",
        "romaji": "Chikoku shinai you ni shite kudasai.",
        "en": "Please make sure not to be late."
      }
    ],
    "quiz": {
      "prompt": "風邪[かぜ]をひかないように、手[て]を（　　）しています。",
      "promptEn": "I make a habit of washing my hands so I don’t catch a cold.",
      "options": [
        "洗うように",
        "洗うことに",
        "洗えるように",
        "洗ったように"
      ],
      "correctIndex": 0,
      "explanation": "Making an ongoing effort uses 〜ようにしています."
    }
  },
  {
    "id": "n4-18",
    "level": "N4",
    "lessonNumber": 71,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "～ようになる (-you ni naru)",
    "kana": "〜ようになる",
    "romaji": "~ you ni naru",
    "meaning": "Reach the point where ~ / Come to ~ (gradual change)",
    "category": "Verb Forms & Aspect",
    "formation": "Verb Dictionary / Potential / ない-form + ようになる",
    "explanation": "Describes a gradual shift in ability or habit (e.g., couldn’t speak Japanese before, now can).",
    "examples": [
      {
        "jp": "やっと自転車[じてんしゃ]に乗[の]れるようになりました。",
        "romaji": "Yatto jitensha ni noreru you ni narimashita.",
        "en": "I have finally become able to ride a bicycle."
      },
      {
        "jp": "最近[さいきん]、早[はや]く起[お]きられるようになりました。",
        "romaji": "Saikin, hayaku okirareru you ni narimashita.",
        "en": "Recently, I have become able to wake up early."
      }
    ],
    "quiz": {
      "prompt": "毎日[まいにち]練習[れんしゅう]したので、漢字[かんじ]が（　　）なりました。",
      "promptEn": "Because I practiced every day, I became able to write kanji.",
      "options": [
        "書けるように",
        "書くように",
        "書けることに",
        "書いたように"
      ],
      "correctIndex": 0,
      "explanation": "Acquiring a new ability uses Potential Verb + ようになる."
    }
  },
  {
    "id": "n4-r72",
    "level": "N4",
    "lessonNumber": 72,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "～といい (-to ii)",
    "kana": "〜といい",
    "romaji": "~to ii",
    "meaning": "I hope ~ / It would be nice if ~",
    "category": "Desire, Intent & Ability",
    "formation": "Plain Form (Verb Dict / ない / Adj / Noun だ) + といい(ですね / なあ)",
    "explanation": "Literally 'if ~ happens, that's good', used to express a warm hope or wish for yourself or others ('I hope it doesn't rain tomorrow', 'I hope you pass the exam'). Often ends with ですね (for others) or なあ (to yourself).",
    "examples": [
      {
        "jp": "明日[あした]も晴[は]れるといいですね。",
        "romaji": "Ashita mo hareru to ii desu ne.",
        "en": "I hope it will be sunny tomorrow too!"
      },
      {
        "jp": "日本語[にほんご]の試験[しけん]に合格[ごうかく]できるといいなあ。",
        "romaji": "Nihongo no shiken ni goukaku dekiru to ii naa.",
        "en": "I really hope I can pass the Japanese exam."
      }
    ],
    "quiz": {
      "prompt": "早[はや]く元気[げんき]に（　　）といいですね。",
      "promptEn": "I hope you get well soon.",
      "options": [
        "なる",
        "なって",
        "なろう",
        "なった"
      ],
      "correctIndex": 0,
      "explanation": "Put the plain non-past verb (なる) before といい(ですね) to express a hope for the future."
    }
  },
  {
    "id": "n4-21",
    "level": "N4",
    "lessonNumber": 73,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "～ように (-you ni - so that)",
    "kana": "〜ように",
    "romaji": "~ you ni",
    "meaning": "So that ~ (non-volitional / potential goal)",
    "category": "Connectors & Sentence Enders",
    "formation": "Verb Potential / Dictionary (non-volitional) / ない-form + ように",
    "explanation": "Unlike ために (which takes volitional verbs with the same subject), ように takes potential verbs, negative verbs (ない), or verbs with different subjects to express \"so that\".",
    "examples": [
      {
        "jp": "忘[わす]れないように、メモを書[か]きました。",
        "romaji": "Wasurenai you ni, memo o kakimashita.",
        "en": "I wrote a memo so that I wouldn’t forget."
      },
      {
        "jp": "後ろの人[ひと]にも聞[き]こえるように、大[おお]きい声[こえ]で話[はな]しました。",
        "romaji": "Ushiro no hito ni mo kikoeru you ni, ookii koe de hanashimashita.",
        "en": "I spoke in a loud voice so that the people in the back could hear too."
      }
    ],
    "quiz": {
      "prompt": "電車[でんしゃ]に遅[おく]れない（　　）、早[はや]く家[いえ]を出[で]ました。",
      "promptEn": "I left home early so that I wouldn’t be late for the train.",
      "options": [
        "ために",
        "ように",
        "そうに",
        "らしい"
      ],
      "correctIndex": 1,
      "explanation": "Negative goal (遅れない) requires ように, not ために."
    }
  },
  {
    "id": "n4-10",
    "level": "N4",
    "lessonNumber": 74,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "～させられる (-saserareru - causative-passive)",
    "kana": "〜させられる",
    "romaji": "~ saserareru",
    "meaning": "Be forced to do ~ (unwillingly)",
    "category": "Voice (Passive & Causative)",
    "formation": "Group 1: u → a + せられる (or される) | Group 2: る → させられる | する → させられる",
    "explanation": "Combines causative + passive to express being made to do something against one’s will. Group 1 verbs (except す-ending) frequently contract to 〜される (e.g., 書かされる).",
    "examples": [
      {
        "jp": "子[こ]どもの時[とき]、嫌[きら]いなピーマンを食[た]べさせられました。",
        "romaji": "Kodomo no toki, kirai na piiman o tabesaseraremashita.",
        "en": "When I was a child, I was forced to eat bell peppers I hated."
      },
      {
        "jp": "パーティーで歌[うた]を歌[うた]わされました。",
        "romaji": "Paatii de uta o utawasaremashita.",
        "en": "I was made to sing a song at the party."
      }
    ],
    "quiz": {
      "prompt": "先輩[せんぱい]にお酒[さけ]をたくさん（　　）。",
      "promptEn": "I was forced by my senior colleague to drink a lot of alcohol.",
      "options": [
        "飲ませました",
        "飲まれました",
        "飲まされました",
        "飲めました"
      ],
      "correctIndex": 2,
      "explanation": "飲む → causative-passive 飲ませられる / 飲まされる → 飲まされました."
    }
  },
  {
    "id": "n4-r75",
    "level": "N4",
    "lessonNumber": 75,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "と Conditional (to conditional)",
    "kana": "〜と",
    "romaji": "~ to",
    "meaning": "Whenever ~ / If ~ (inevitable result)",
    "category": "Conditionals",
    "formation": "Verb Dictionary / ない-form + と + Result",
    "explanation": "Used for natural laws, machine operations, and directions where B inevitably follows A.",
    "examples": [
      {
        "jp": "このボタンを押[お]すと、お釣[つ]りが出[で]ます。",
        "romaji": "Kono botan o osu to, otsuri ga demasu.",
        "en": "When you press this button, change comes out."
      },
      {
        "jp": "まっすぐ行[い]くと、右[みぎ]に駅[えき]があります。",
        "romaji": "Massugu iku to, migi ni eki ga arimasu.",
        "en": "If you go straight, the station is on your right."
      }
    ],
    "quiz": {
      "prompt": "冬[ふゆ]に（　　）と、日が短[みじか]くなります。",
      "promptEn": "When winter comes, the days become shorter.",
      "options": [
        "なって",
        "なる",
        "なった",
        "なります"
      ],
      "correctIndex": 1,
      "explanation": "Conditional と requires the plain dictionary form (なる)."
    }
  },
  {
    "id": "n4-11",
    "level": "N4",
    "lessonNumber": 76,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "てあげる / てもらう / てくれる (-te ageru / -te morau / -te kureru)",
    "kana": "〜てあげる・〜てくれる・〜てもらう",
    "romaji": "~te ageru / ~te kureru / ~te morau",
    "meaning": "Do ~ for someone / Do ~ for me / Have someone do ~",
    "category": "Giving & Receiving",
    "formation": "Verb て-form + あげる / くれる / もらう",
    "explanation": "Expresses favors and actions done for others: 〜てあげる (I do for others), 〜てくれる (someone does for me), 〜てもらう (I receive the favor of someone doing ~).",
    "examples": [
      {
        "jp": "友[とも]だちが引[ひ]っ越[こ]しを手伝[てつだ]ってくれました。",
        "romaji": "Tomodachi ga hikkoshi o tetsudatte kuremashita.",
        "en": "My friend helped me with my move."
      },
      {
        "jp": "先生[せんせい]に作文[さくぶん]を直[なお]してもらいました。",
        "romaji": "Sensei ni sakubun o naoshite moraimashita.",
        "en": "I had the teacher correct my essay."
      }
    ],
    "quiz": {
      "prompt": "道[みち]がわからなかったので、親切[しんせつ]な人[ひと]に駅[えき]まで案内[あんない]して（　　）。",
      "promptEn": "Since I didn’t know the way, I had a kind person guide me to the station.",
      "options": [
        "あげました",
        "くれました",
        "もらいました",
        "やりました"
      ],
      "correctIndex": 2,
      "explanation": "親切な人に marks the person from whom the speaker received the favor → もらいました."
    }
  },
  {
    "id": "n4-61",
    "level": "N4",
    "lessonNumber": 77,
    "unit": "Unit 5 · Conditionals, Clauses, Favors & Keigo",
    "pattern": "お（ご）～します (o (go) ~ shimasu)",
    "kana": "お〜します・ご〜します",
    "romaji": "o ~ shimasu / go ~ shimasu",
    "meaning": "Humble action (lowering oneself to show respect)",
    "category": "Honorific & Humble",
    "formation": "お + Verb Stem + する | ご + する-Noun + する",
    "explanation": "Humble (Kenjougo) pattern used when the speaker does something for a superior, teacher, or customer.",
    "examples": [
      {
        "jp": "お荷物[にもつ]をお持[も]ちしましょうか。",
        "romaji": "Onimotsu o omochi shimashou ka.",
        "en": "Shall I carry your luggage?"
      },
      {
        "jp": "明日[あした]またご連絡[れんらく]いたします。",
        "romaji": "Ashita mata gorenraku itashimasu.",
        "en": "I will contact you again tomorrow."
      }
    ],
    "quiz": {
      "prompt": "駅[えき]まで車[くるま]でお（　　）します。",
      "promptEn": "I will take you to the station by car.",
      "options": [
        "送り",
        "送る",
        "送って",
        "送られ"
      ],
      "correctIndex": 0,
      "explanation": "Humble form uses お + Verb stem (送り) + します."
    }
  }
];
