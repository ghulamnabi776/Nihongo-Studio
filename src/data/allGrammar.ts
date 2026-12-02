import { N4_FORMS_AND_EXAMPLES } from "./examplesAndFormsN4";
import { N5_FORMS_AND_EXAMPLES } from "./examplesAndFormsN5";
import { N4_GRAMMAR_RULES } from "./n4Grammar";
import { N5_GRAMMAR_RULES } from "./n5Grammar";
import { PURE_DEFINITIONS_N4 } from "./pureDefinitionsN4";
import { PURE_DEFINITIONS_N5 } from "./pureDefinitionsN5";
import { N4_TRANSLATIONS_UR_SD } from "./translationsN4UrSd";
import { N5_TRANSLATIONS_UR_SD } from "./translationsN5UrSd";
import type {
  EnrichedGrammarRule,
  GrammarFormAndExampleTrans,
  GrammarTranslationUrSd,
  PureDefinitionEntry,
  RawGrammarRule,
} from "../types/grammar";

const ALL_TRANSLATIONS: Record<string, GrammarTranslationUrSd> = {
  ...N5_TRANSLATIONS_UR_SD,
  ...N4_TRANSLATIONS_UR_SD,
};

const ALL_FORMS_AND_EXAMPLES: Record<string, GrammarFormAndExampleTrans> = {
  ...N5_FORMS_AND_EXAMPLES,
  ...N4_FORMS_AND_EXAMPLES,
};

const ALL_PURE_DEFINITIONS: Record<string, PureDefinitionEntry> = {
  ...PURE_DEFINITIONS_N5,
  ...PURE_DEFINITIONS_N4,
};

function enrichWithTranslations(rules: RawGrammarRule[]): EnrichedGrammarRule[] {
  return rules.map((rule) => {
    const tr = ALL_TRANSLATIONS[rule.id];
    const extra = ALL_FORMS_AND_EXAMPLES[rule.id];
    const pure = ALL_PURE_DEFINITIONS[rule.id];

    return {
      ...rule,
      explanation: pure?.en ?? tr?.explanationEn ?? rule.explanation,
      meaningUr: tr?.meaningUr,
      explanationUr: pure?.ur ?? tr?.explanationUr,
      meaningSd: tr?.meaningSd,
      explanationSd: pure?.sd ?? tr?.explanationSd,
      tip: tr?.tipEn,
      tipUr: tr?.tipUr,
      tipSd: tr?.tipSd,
      verbForm: extra?.verbForm ?? rule.formation,
      examples: rule.examples.map((ex, idx) => ({
        ...ex,
        ur: extra?.examples[idx]?.ur,
        sd: extra?.examples[idx]?.sd,
      })),
    };
  });
}

export const ENRICHED_N5_RULES: EnrichedGrammarRule[] =
  enrichWithTranslations(N5_GRAMMAR_RULES);

export const ENRICHED_N4_RULES: EnrichedGrammarRule[] =
  enrichWithTranslations(N4_GRAMMAR_RULES);

export const ALL_GRAMMAR_RULES: EnrichedGrammarRule[] = [
  ...ENRICHED_N5_RULES,
  ...ENRICHED_N4_RULES,
];

export const GRAMMAR_CATEGORIES: string[] = [
  "Particles",
  "Copula & Existence",
  "Verb Forms & Aspect",
  "Adjectives & Modifiers",
  "Requests & Obligations",
  "Desire, Intent & Ability",
  "Conditionals",
  "Conjecture & Appearance",
  "Giving & Receiving",
  "Time & Sequence",
  "Comparisons & Degree",
  "Voice (Passive & Causative)",
  "Honorific & Humble",
  "Connectors & Sentence Enders",
];
