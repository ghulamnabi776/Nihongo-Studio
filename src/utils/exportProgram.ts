import type { EnrichedGrammarRule } from "../types/grammar";
import type { PracticeStat, StudyProgress } from "../types/progress";
import type { ChoukaiTrack, DokkaiPassage } from "../types/studio";
import {
  buildCategorizedPackageFiles,
  buildOfflineInteractiveStudioHtml,
  type OfflineStudioPayload,
} from "./offlineStudioBuilder";
import {
  PROGRESS_STORAGE_KEY,
  SELECTED_RULES_STORAGE_KEY,
} from "./settingsTheme";
import { formatCleanPattern } from "./speech";

export function resolvePublicUrl(relPath: string): string {
  const base = import.meta.env?.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  return `${cleanBase}${relPath.replace(/^\/+/, "")}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function convertFuriganaToRubyHtml(text: string): string {
  const regex =
    /([^\s\u3040-\u309F\u3000-\u303F「」（）、。！？・]+)\[([^\]]+)\]/g;
  let result = "";
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(text.slice(lastIndex, match.index));
    }
    const base = escapeHtml(match[1]);
    const reading = escapeHtml(match[2]);
    result += `<ruby>${base}<rp>(</rp><rt>${reading}</rt><rp>)</rp></ruby>`;
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    result += escapeHtml(text.slice(lastIndex));
  }
  return result;
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 2500);
}

export function buildOfflineStudyBookHtml(
  rules: EnrichedGrammarRule[],
  title = "Bunpou Studio — Complete JLPT N5 & N4 Grammar Book"
): string {
  const cardsHtml = rules
    .map((rule, idx) => {
      const cleanPattern = formatCleanPattern(rule.pattern);
      const examplesHtml = rule.examples
        .map(
          (ex) => `
          <div class="example">
            <div class="ex-jp">${convertFuriganaToRubyHtml(ex.jp)}</div>
            <div class="ex-romaji">${escapeHtml(ex.romaji)}</div>
            <div class="ex-en">${escapeHtml(ex.en)}</div>
            ${ex.ur ? `<div class="ex-rtl" dir="rtl" lang="ur"><span class="tag-ur">اردو:</span> ${escapeHtml(ex.ur)}</div>` : ""}
            ${ex.sd ? `<div class="ex-rtl" dir="rtl" lang="sd"><span class="tag-sd">سنڌي:</span> ${escapeHtml(ex.sd)}</div>` : ""}
          </div>`
        )
        .join("");

      return `
      <article class="rule-card">
        <div class="rule-meta">
          <span>#${idx + 1} · JLPT ${escapeHtml(rule.level)} · Lesson ${String(rule.lessonNumber).padStart(2, "0")} · ${escapeHtml(rule.category)}</span>
        </div>
        <div class="rule-head">
          <h2>${escapeHtml(cleanPattern)}</h2>
          <div class="rule-sub">${escapeHtml(rule.kana)} · ${escapeHtml(rule.romaji)}</div>
        </div>
        <div class="meaning-en">${escapeHtml(rule.meaning)}</div>
        ${rule.meaningUr ? `<div class="meaning-rtl" dir="rtl" lang="ur"><span class="tag-ur">اردو:</span> ${escapeHtml(rule.meaningUr)}</div>` : ""}
        ${rule.meaningSd ? `<div class="meaning-rtl" dir="rtl" lang="sd"><span class="tag-sd">سنڌي:</span> ${escapeHtml(rule.meaningSd)}</div>` : ""}
        <div class="section">
          <div class="sec-label">Explanation &amp; Use</div>
          <p class="exp-en">${escapeHtml(rule.explanation)}</p>
          ${rule.explanationUr ? `<p class="exp-rtl" dir="rtl" lang="ur"><span class="tag-ur">اردو:</span> ${escapeHtml(rule.explanationUr)}</p>` : ""}
          ${rule.explanationSd ? `<p class="exp-rtl" dir="rtl" lang="sd"><span class="tag-sd">سنڌي:</span> ${escapeHtml(rule.explanationSd)}</p>` : ""}
        </div>
        <div class="meta-grid">
          <div class="meta-box">
            <div class="sec-label">Form of Verb</div>
            <div class="jp-val">${escapeHtml(rule.verbForm || rule.formation)}</div>
          </div>
          <div class="meta-box">
            <div class="sec-label">Grammar Pattern</div>
            <div class="jp-val">${escapeHtml(rule.formation)}</div>
          </div>
        </div>
        <div class="section">
          <div class="sec-label">Examples (${rule.examples.length})</div>
          ${examplesHtml}
        </div>
      </article>`;
    })
    .join("\n");

  return `<!doctype html><html lang="en"><head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 32px 20px 60px;
      background: #F3ECE0;
      color: #1F1A17;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans JP", sans-serif;
      line-height: 1.6;
    }
    .container { max-width: 960px; margin: 0 auto; }
    header {
      border-bottom: 2px solid #DFD3BE;
      padding-bottom: 20px;
      margin-bottom: 28px;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 13px;
      font-weight: 600;
      color: #B9382C;
    }
    .seal {
      border: 1.5px solid #B9382C;
      padding: 2px 7px;
      border-radius: 6px;
      background: rgba(185, 56, 44, 0.08);
    }
    h1 { margin: 10px 0 6px; font-size: 28px; color: #1F1A17; }
    .subtitle { margin: 0; font-size: 14px; color: #5E5245; }
    .rule-card {
      background: #FAF4E8;
      border: 1px solid #DFD3BE;
      border-radius: 16px;
      padding: 22px 24px;
      margin-bottom: 20px;
      break-inside: avoid;
    }
    .rule-meta { font-size: 12px; color: #5E5245; font-weight: 600; }
    .rule-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 12px; margin-top: 8px; }
    .rule-head h2 { margin: 0; font-size: 26px; color: #1F1A17; }
    .rule-sub { font-size: 14px; color: #5E5245; }
    .meaning-en { margin-top: 10px; font-size: 16px; font-weight: 600; color: #1D3557; }
    .meaning-rtl, .exp-rtl, .ex-rtl {
      text-align: right;
      font-size: 16px;
      line-height: 1.95;
      margin-top: 6px;
      font-family: "Noto Naskh Arabic", Tahoma, Arial, sans-serif;
    }
    .tag-ur { color: #1D3557; font-weight: 700; font-size: 12px; margin-left: 6px; }
    .tag-sd { color: #B9382C; font-weight: 700; font-size: 12px; margin-left: 6px; }
    .section { margin-top: 16px; padding-top: 14px; border-top: 1px solid #E6DAC5; }
    .sec-label { font-size: 12px; font-weight: 700; color: #5E5245; margin-bottom: 6px; }
    .exp-en { margin: 0 0 8px; font-size: 14.5px; color: #332B24; }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
      margin-top: 14px;
    }
    .meta-box {
      background: #F5EDE0;
      border: 1px solid #E6DAC5;
      border-radius: 12px;
      padding: 12px 14px;
    }
    .jp-val { font-size: 14px; font-weight: 600; color: #1F1A17; }
    .example { padding: 10px 0; border-bottom: 1px dashed #E6DAC5; }
    .example:last-child { border-bottom: none; padding-bottom: 0; }
    .ex-jp { font-size: 18px; font-weight: 500; color: #1F1A17; }
    ruby rt { font-size: 0.56em; color: #5E5245; }
    .ex-romaji { font-size: 12px; color: #7A6B5C; margin-top: 2px; }
    .ex-en { font-size: 14px; color: #332B24; margin-top: 4px; }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .rule-card { break-inside: avoid; }
    }
  </style>
</head><body>
  <div class="container">
    <header>
      <div class="brand"><span class="seal">文法</span> <span>Bunpou Studio · Offline Study Guide</span></div>
      <h1>${escapeHtml(title)}</h1>
      <p class="subtitle">${rules.length} Grammar Rules · English · اردو · سنڌي · Exported on ${new Date().toLocaleDateString()}</p>
    </header>
    ${cardsHtml}
  </div>
</body></html>`;
}

export function downloadOfflineStudyBook(
  rules: EnrichedGrammarRule[],
  title = "Bunpou Studio — Complete JLPT N5 & N4 Grammar Book",
  filename = "bunpou-studio-grammar-book.html"
): void {
  const html = buildOfflineStudyBookHtml(rules, title);
  triggerBlobDownload(
    new Blob([html], { type: "text/html;charset=utf-8" }),
    filename
  );
}

export function buildStudyBackupPayload(
  rules: EnrichedGrammarRule[],
  progress: StudyProgress,
  selectedPracticeRuleIds: string[]
) {
  return {
    app: "Nihongo Studio",
    exportedAt: new Date().toISOString(),
    totalRules: rules.length,
    selectedPracticeRuleIds,
    progress,
    rules,
  };
}

export function downloadStudyBackupJson(
  rules: EnrichedGrammarRule[],
  progress: StudyProgress,
  selectedPracticeRuleIds: string[]
): void {
  const payload = buildStudyBackupPayload(
    rules,
    progress,
    selectedPracticeRuleIds
  );
  triggerBlobDownload(
    new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    }),
    "bunpou-studio-backup.json"
  );
}

export function parseAndRestoreBackupJson(jsonText: string): {
  progress: StudyProgress;
  selectedPracticeRuleIds: string[];
  restoredCount: number;
} {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Invalid backup file format.");
  }

  const rawProgress = parsed.progress || {};
  const cleanPracticed: Record<string, PracticeStat> = {};
  if (
    rawProgress.practicedCounts &&
    typeof rawProgress.practicedCounts === "object" &&
    !Array.isArray(rawProgress.practicedCounts)
  ) {
    for (const [k, v] of Object.entries(
      rawProgress.practicedCounts as Record<string, unknown>
    )) {
      if (v && typeof v === "object" && !Array.isArray(v)) {
        const obj = v as Record<string, unknown>;
        const attempts =
          typeof obj.attempts === "number" &&
          Number.isFinite(obj.attempts) &&
          obj.attempts >= 0
            ? Math.floor(obj.attempts)
            : 0;
        const correct =
          typeof obj.correct === "number" &&
          Number.isFinite(obj.correct) &&
          obj.correct >= 0
            ? Math.floor(obj.correct)
            : 0;
        cleanPracticed[k] = { attempts, correct };
      }
    }
  }

  const nextProgress: StudyProgress = {
    masteredIds: Array.isArray(rawProgress.masteredIds)
      ? rawProgress.masteredIds.filter((id: unknown) => typeof id === "string")
      : [],
    bookmarkedIds: Array.isArray(rawProgress.bookmarkedIds)
      ? rawProgress.bookmarkedIds.filter(
          (id: unknown) => typeof id === "string"
        )
      : [],
    practicedCounts: cleanPracticed,
    totalQuizzesCompleted:
      typeof rawProgress.totalQuizzesCompleted === "number" &&
      Number.isFinite(rawProgress.totalQuizzesCompleted) &&
      rawProgress.totalQuizzesCompleted >= 0
        ? Math.floor(rawProgress.totalQuizzesCompleted)
        : 0,
    bestStreak:
      typeof rawProgress.bestStreak === "number" &&
      Number.isFinite(rawProgress.bestStreak) &&
      rawProgress.bestStreak >= 0
        ? Math.floor(rawProgress.bestStreak)
        : 0,
  };

  const nextSelectedIds = Array.isArray(parsed.selectedPracticeRuleIds)
    ? parsed.selectedPracticeRuleIds.filter(
        (id: unknown): id is string => typeof id === "string"
      )
    : [];

  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(nextProgress));
  localStorage.setItem(
    SELECTED_RULES_STORAGE_KEY,
    JSON.stringify(nextSelectedIds)
  );

  return {
    progress: nextProgress,
    selectedPracticeRuleIds: nextSelectedIds,
    restoredCount:
      nextProgress.masteredIds.length +
      nextProgress.bookmarkedIds.length +
      nextSelectedIds.length,
  };
}

/**
 * Pure client-side ZIP archive builder (store method + IEEE CRC-32)
 * so exports never depend on a server endpoint.
 */
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function createZipBlob(
  entries: Array<{ name: string; data: Uint8Array }>
): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const crc = crc32(entry.data);
    const size = entry.data.length;

    const localHeader = new ArrayBuffer(30 + nameBytes.length);
    const ldv = new DataView(localHeader);
    ldv.setUint32(0, 0x04034b50, true);
    ldv.setUint16(4, 20, true);
    ldv.setUint16(6, 0x0800, true);
    ldv.setUint16(8, 0, true);
    ldv.setUint16(10, 0, true);
    ldv.setUint16(12, 0x5421, true);
    ldv.setUint32(14, crc, true);
    ldv.setUint32(18, size, true);
    ldv.setUint32(22, size, true);
    ldv.setUint16(26, nameBytes.length, true);
    ldv.setUint16(28, 0, true);
    new Uint8Array(localHeader, 30).set(nameBytes);

    const localBytes = new Uint8Array(localHeader);
    localParts.push(localBytes, entry.data);

    const centralHeader = new ArrayBuffer(46 + nameBytes.length);
    const cdv = new DataView(centralHeader);
    cdv.setUint32(0, 0x02014b50, true);
    cdv.setUint16(4, 20, true);
    cdv.setUint16(6, 20, true);
    cdv.setUint16(8, 0x0800, true);
    cdv.setUint16(10, 0, true);
    cdv.setUint16(12, 0, true);
    cdv.setUint16(14, 0x5421, true);
    cdv.setUint32(16, crc, true);
    cdv.setUint32(20, size, true);
    cdv.setUint32(24, size, true);
    cdv.setUint16(28, nameBytes.length, true);
    cdv.setUint16(30, 0, true);
    cdv.setUint16(32, 0, true);
    cdv.setUint16(34, 0, true);
    cdv.setUint16(36, 0, true);
    cdv.setUint32(38, 0, true);
    cdv.setUint32(42, offset, true);
    new Uint8Array(centralHeader, 46).set(nameBytes);

    centralParts.push(new Uint8Array(centralHeader));
    offset += localBytes.length + size;
  }

  const centralSize = centralParts.reduce((acc, part) => acc + part.length, 0);
  const eocd = new ArrayBuffer(22);
  const edv = new DataView(eocd);
  edv.setUint32(0, 0x06054b50, true);
  edv.setUint16(4, 0, true);
  edv.setUint16(6, 0, true);
  edv.setUint16(8, entries.length, true);
  edv.setUint16(10, entries.length, true);
  edv.setUint32(12, centralSize, true);
  edv.setUint32(16, offset, true);
  edv.setUint16(20, 0, true);

  return new Blob(
    [
      ...(localParts as BlobPart[]),
      ...(centralParts as BlobPart[]),
      new Uint8Array(eocd),
    ],
    { type: "application/zip" }
  );
}

async function fetchHtmlAssetText(relPath: string): Promise<string | null> {
  try {
    const res = await fetch(resolvePublicUrl(relPath));
    if (!res.ok) return null;
    const ct = res.headers.get("content-type") || "";
    const text = await res.text();
    if (
      !ct.includes("html") &&
      !text.trimStart().toLowerCase().startsWith("<!doctype")
    ) {
      return null;
    }
    return text;
  } catch {
    return null;
  }
}

export async function downloadOfflineInteractiveHtmlApp(
  payload: OfflineStudioPayload
): Promise<string> {
  const html = buildOfflineInteractiveStudioHtml(payload);
  triggerBlobDownload(
    new Blob([html], { type: "text/html;charset=utf-8" }),
    "nihongo-studio-offline.html"
  );
  return `Offline interactive app saved (${payload.rules.length} rules, Quiz, Flashcards, Dokkai & Choukai).`;
}

export async function downloadProgramPackageZip(
  rules: EnrichedGrammarRule[],
  passages: DokkaiPassage[],
  tracks: ChoukaiTrack[],
  progress: StudyProgress,
  selectedPracticeRuleIds: string[],
  isDark: boolean
): Promise<string> {
  const encoder = new TextEncoder();
  const entries: Array<{ name: string; data: Uint8Array }> = [];

  const subappFiles = [
    { name: "subapps/bunpou-studio.html", path: "subapps/bunpou-studio.html" },
    { name: "subapps/kanjikaku.html", path: "subapps/kanjikaku.html" },
    { name: "subapps/core2000.html", path: "subapps/core2000.html" },
  ];

  const results = await Promise.all(
    subappFiles.map(async (item) => ({
      name: item.name,
      text: await fetchHtmlAssetText(item.path),
    }))
  );
  const includedSubapps = results.filter((res) => Boolean(res.text));

  const payload: OfflineStudioPayload = {
    rules,
    passages,
    tracks,
    progress,
    selectedPracticeRuleIds,
    isDark,
    subappBasePath: includedSubapps.length > 0 ? "subapps/" : undefined,
  };

  const categorized = buildCategorizedPackageFiles(payload);
  const offlineHtml = buildOfflineInteractiveStudioHtml(payload);

  const readme = [
    "NIHONGO STUDIO — CATEGORIZED OFFLINE PACKAGE",
    `Exported: ${new Date().toISOString()}`,
    `Rules included: ${rules.length}`,
    "",
    "Categorized Web Folder Structure:",
    "- index.html                      : Main web entry page linking css/studio.css & js/studio.js",
    "- css/studio.css                  : All Nihongo Studio theme & component styles",
    "- js/studio.js                    : All interactive grammar, quiz, flashcards, reading & listening logic + data",
    "- nihongo-studio-offline.html     : Single-file portable interactive app (open in any browser)",
    "- bunpou-studio-grammar-book.html : Printable JLPT N5 & N4 grammar reference (English, Urdu, Sindhi)",
    "- bunpou-studio-backup.json       : Full structured grammar rules & your study progress",
    ...(includedSubapps.length > 0
      ? [
          "- subapps/bunpou-studio.html      : Standalone Bunpo Studio sub-app",
          "- subapps/kanjikaku.html          : Standalone KanjiKaku stroke studio sub-app",
          "- subapps/core2000.html           : Standalone Core 2000 Lexicon sub-app",
        ]
      : []),
  ].join("\n");

  entries.push({ name: "README.txt", data: encoder.encode(readme) });
  entries.push({ name: "index.html", data: encoder.encode(categorized.indexHtml) });
  entries.push({
    name: "css/studio.css",
    data: encoder.encode(categorized.studioCss),
  });
  entries.push({
    name: "js/studio.js",
    data: encoder.encode(categorized.studioJs),
  });
  entries.push({
    name: "nihongo-studio-offline.html",
    data: encoder.encode(offlineHtml),
  });
  entries.push({
    name: "bunpou-studio-grammar-book.html",
    data: encoder.encode(buildOfflineStudyBookHtml(rules)),
  });
  entries.push({
    name: "bunpou-studio-backup.json",
    data: encoder.encode(
      JSON.stringify(
        buildStudyBackupPayload(rules, progress, selectedPracticeRuleIds),
        null,
        2
      )
    ),
  });

  for (const res of includedSubapps) {
    if (res.text) {
      entries.push({ name: res.name, data: encoder.encode(res.text) });
    }
  }

  const zipBlob = createZipBlob(entries);
  triggerBlobDownload(zipBlob, "nihongo-studio-program.zip");
  return "Complete categorized package downloaded (nihongo-studio-program.zip).";
}

