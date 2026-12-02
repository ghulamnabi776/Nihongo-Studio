export type JlptLevel = "N5" | "N4";

export type ExplanationLang = "all" | "en" | "ur" | "sd";

export interface GrammarExample {
  jp: string;
  romaji: string;
  en: string;
  ur?: string;
  sd?: string;
}

export interface GrammarQuiz {
  prompt: string;
  promptEn: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RawGrammarRule {
  id: string;
  level: JlptLevel;
  lessonNumber: number;
  unit: string;
  pattern: string;
  kana: string;
  romaji: string;
  meaning: string;
  category: string;
  formation: string;
  explanation: string;
  examples: GrammarExample[];
  quiz: GrammarQuiz;
}

export interface GrammarTranslationUrSd {
  meaningUr: string;
  meaningSd: string;
  explanationEn: string;
  explanationUr: string;
  explanationSd: string;
  tipEn: string;
  tipUr: string;
  tipSd: string;
}

export interface GrammarFormAndExampleTrans {
  verbForm: string;
  examples: Array<{
    ur: string;
    sd: string;
  }>;
}

export interface PureDefinitionEntry {
  en: string;
  ur: string;
  sd: string;
}

export interface EnrichedGrammarRule extends RawGrammarRule {
  meaningUr?: string;
  explanationUr?: string;
  meaningSd?: string;
  explanationSd?: string;
  tip?: string;
  tipUr?: string;
  tipSd?: string;
  verbForm: string;
}
