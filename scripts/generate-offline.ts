import fs from "node:fs";
import path from "node:path";
import { ALL_GRAMMAR_RULES } from "../src/data/allGrammar";
import { DOKKAI_PASSAGES } from "../src/data/dokkaiStories";
import { CHOUKAI_TRACKS } from "../src/data/studyContent";
import { DEFAULT_PROGRESS } from "../src/types/progress";
import { buildOfflineInteractiveStudioHtml } from "../src/utils/offlineStudioBuilder";

const outPath = path.resolve(process.cwd(), "nihongo-studio-offline.html");

const html = buildOfflineInteractiveStudioHtml({
  rules: ALL_GRAMMAR_RULES,
  passages: DOKKAI_PASSAGES,
  tracks: CHOUKAI_TRACKS,
  progress: DEFAULT_PROGRESS,
  selectedPracticeRuleIds: [],
  isDark: true,
  subappBasePath: "public/subapps/",
});

fs.writeFileSync(outPath, html, "utf8");
console.log(
  `Generated ${path.basename(outPath)} (${Math.round(html.length / 1024)} KB, ${ALL_GRAMMAR_RULES.length} rules, ${DOKKAI_PASSAGES.length} Dokkai stories)`
);
