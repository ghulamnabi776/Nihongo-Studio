import type { EnrichedGrammarRule } from "../types/grammar";
import type { StudyProgress } from "../types/progress";
import type { ChoukaiTrack, DokkaiPassage } from "../types/studio";

export interface OfflineStudioPayload {
  rules: EnrichedGrammarRule[];
  passages: DokkaiPassage[];
  tracks: ChoukaiTrack[];
  progress: StudyProgress;
  selectedPracticeRuleIds: string[];
  isDark: boolean;
  subappBasePath?: string;
}

export interface CategorizedPackageFiles {
  indexHtml: string;
  studioCss: string;
  studioJs: string;
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function serializeForInlineScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function buildCompactDataset(payload: OfflineStudioPayload) {
  return {
    exportedAt: new Date().toISOString(),
    defaultTheme: payload.isDark ? "dark" : "light",
    rules: payload.rules.map((r) => ({
      id: r.id,
      level: r.level,
      lessonNumber: r.lessonNumber,
      category: r.category,
      pattern: r.pattern,
      kana: r.kana,
      romaji: r.romaji,
      meaning: r.meaning,
      meaningUr: r.meaningUr || "",
      meaningSd: r.meaningSd || "",
      explanation: r.explanation,
      explanationUr: r.explanationUr || "",
      explanationSd: r.explanationSd || "",
      formation: r.formation,
      verbForm: r.verbForm || "",
      examples: r.examples,
    })),
    subappBasePath: payload.subappBasePath || "subapps/",
    passages: payload.passages.map((p) => ({
      id: p.id,
      level: p.level,
      titleJp: p.titleJp,
      titleEn: p.titleEn,
      description: p.description || "",
      genres: p.genres || [],
      animeTheme: p.animeTheme || "shrineFestival",
      pages: p.pages || [{ pageNumber: 1, sentences: p.sentences, vocabNotes: [] }],
      sentences: p.sentences,
      question: p.question,
      options: p.options,
      answerIndex: p.answerIndex,
    })),
    tracks: payload.tracks,
    progress: payload.progress,
    selectedPracticeRuleIds: payload.selectedPracticeRuleIds,
  };
}

const OFFLINE_STUDIO_CSS = `
:root {
  --bg: #F3ECE0;
  --surface: #FAF4E8;
  --surface-alt: #F1E8D8;
  --border: #DFD3BE;
  --text: #1F1A17;
  --muted: #5E5245;
  --accent: #B9382C;
  --accent-soft: rgba(185, 56, 44, 0.1);
  --indigo: #1D3557;
  --green: #2A6B4E;
  --shadow: 0 10px 28px rgba(31, 26, 23, 0.08);
}

html.dark {
  --bg: #101726;
  --surface: #172033;
  --surface-alt: #131B2C;
  --border: #28354F;
  --text: #F4EFE6;
  --muted: #B4C0D4;
  --accent: #E86F68;
  --accent-soft: rgba(232, 111, 104, 0.14);
  --indigo: #7AA7F9;
  --green: #4CC38A;
  --shadow: 0 14px 34px rgba(0, 0, 0, 0.34);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans JP", "Hiragino Sans", sans-serif;
  line-height: 1.6;
}

.ns-header {
  position: sticky;
  top: 0;
  z-index: 30;
  background: var(--surface-alt);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(8px);
}

.ns-wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 16px;
}

.ns-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
}

.ns-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ns-seal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1.5px solid var(--accent);
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 700;
  font-size: 14px;
}

.ns-brand-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.ns-brand-sub {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
}

.ns-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ns-tab,
.ns-btn {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  padding: 8px 13px;
  border-radius: 10px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 150ms ease, border-color 150ms ease, transform 120ms ease;
}

.ns-tab:hover,
.ns-btn:hover {
  border-color: var(--accent);
}

.ns-tab.is-active,
.ns-btn.is-primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #FFFFFF;
}

.ns-main {
  padding: 20px 0 56px;
}

.ns-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 14px;
  margin-bottom: 18px;
  box-shadow: var(--shadow);
}

.ns-input,
.ns-select {
  border: 1px solid var(--border);
  background: var(--surface-alt);
  color: var(--text);
  border-radius: 10px;
  padding: 9px 12px;
  font-size: 13px;
}

.ns-input {
  flex: 1 1 240px;
  min-width: 180px;
}

.ns-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 10px;
  margin-bottom: 18px;
}

.ns-stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px 14px;
}

.ns-stat-label {
  font-size: 11px;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.ns-stat-val {
  font-size: 20px;
  font-weight: 700;
  margin-top: 2px;
}

.ns-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 14px;
}

.ns-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 16px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ns-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  color: var(--muted);
  font-weight: 600;
}

.ns-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
}

.ns-pattern {
  margin: 0;
  font-size: 21px;
  font-weight: 700;
}

.ns-sub {
  font-size: 12.5px;
  color: var(--muted);
}

.ns-meaning {
  font-size: 15px;
  font-weight: 600;
  color: var(--indigo);
}

.ns-rtl {
  text-align: right;
  font-family: "Noto Naskh Arabic", Tahoma, Arial, sans-serif;
  font-size: 15.5px;
  line-height: 1.9;
}

.ns-box {
  background: var(--surface-alt);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 12px;
  font-size: 13px;
}

.ns-ex {
  border-top: 1px dashed var(--border);
  padding-top: 8px;
  margin-top: 6px;
}

.ns-ex-jp {
  font-size: 16px;
  font-weight: 500;
}

ruby rt {
  font-size: 0.58em;
  color: var(--muted);
}

.ns-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
  padding-top: 6px;
}

.ns-btn-sm {
  border: 1px solid var(--border);
  background: var(--surface-alt);
  color: var(--text);
  border-radius: 9px;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ns-btn-sm.is-on {
  background: var(--green);
  border-color: var(--green);
  color: #FFFFFF;
}

.ns-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 20px;
  box-shadow: var(--shadow);
  margin-bottom: 16px;
}

.ns-quiz-opt {
  width: 100%;
  text-align: left;
  padding: 11px 14px;
  border-radius: 11px;
  border: 1px solid var(--border);
  background: var(--surface-alt);
  color: var(--text);
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  margin-top: 8px;
}

.ns-quiz-opt.is-correct {
  border-color: var(--green);
  background: rgba(76, 195, 138, 0.16);
}

.ns-quiz-opt.is-wrong {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.ns-subapp-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.ns-subapp-card {
  display: block;
  text-decoration: none;
  color: inherit;
  background: var(--surface-alt);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 14px;
}

.ns-subapp-card:hover {
  border-color: var(--accent);
}

.ns-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.ns-chip {
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ns-chip.is-active {
  background: var(--accent);
  border-color: var(--accent);
  color: #FFFFFF;
}

.ns-story-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
}

.ns-story-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 14px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  transition: transform 160ms ease, border-color 160ms ease, box-shadow 180ms ease;
}

.ns-story-card:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
}

.ns-story-card.is-memorized {
  background: linear-gradient(135deg, #111d3c 0%, #172f66 55%, #123e63 100%);
  border-color: rgba(96, 165, 250, 0.55);
  color: #eef5ff;
  box-shadow: 0 12px 26px -8px rgba(15, 42, 94, 0.52), 0 0 14px rgba(56, 189, 248, 0.18);
}

html:not(.dark) .ns-story-card.is-memorized {
  background: linear-gradient(135deg, #e5effc 0%, #d2e4fa 55%, #c1daf7 100%);
  border-color: #3b82f6;
  color: #0f2557;
}

.ns-story-card.is-memorized .ns-sub {
  color: #bfd8f8;
}

html:not(.dark) .ns-story-card.is-memorized .ns-sub {
  color: #1e40af;
}

.ns-c2k-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ns-c2k-rank {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--muted);
}

.ns-story-card.is-memorized .ns-c2k-rank {
  color: #bfd8f8;
}

html:not(.dark) .ns-story-card.is-memorized .ns-c2k-rank {
  color: #1e40af;
}

.ns-mini-btn {
  border: 1px solid var(--border);
  background: var(--surface-alt);
  color: var(--muted);
  border-radius: 7px;
  padding: 4px 8px;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
}

.ns-mini-btn.is-saved {
  color: #f59e0b;
  border-color: rgba(245, 158, 11, 0.55);
}

.ns-tick-btn {
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  border: 2px solid var(--border);
  background: var(--surface-alt);
  color: var(--muted);
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

.ns-tick-btn.checked {
  background: linear-gradient(135deg, #38bdf8 0%, #3b82f6 52%, #2563eb 100%);
  border-color: rgba(191, 219, 254, 0.95);
  color: #ffffff;
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.45);
}

.ns-progress-track {
  width: 100%;
  height: 7px;
  border-radius: 9999px;
  background: var(--surface-alt);
  border: 1px solid var(--border);
  overflow: hidden;
  margin: 10px 0 14px;
}

.ns-progress-fill {
  height: 100%;
  border-radius: 9999px;
  background: linear-gradient(90deg, #38bdf8 0%, #3b82f6 52%, #2563eb 100%);
}

.ns-story-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--border);
  font-size: 11.5px;
  color: var(--muted);
}

.ns-story-cover {
  position: relative;
  height: 148px;
  border-radius: 12px;
  overflow: hidden;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #F4EFE6;
  cursor: pointer;
}

.ns-story-cover > svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.ns-story-cover-top,
.ns-story-cover-bot {
  position: relative;
  z-index: 1;
}

.ns-story-cover-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ns-pill-dark {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(8, 12, 24, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 700;
}

.ns-genre-tag {
  border: 1px solid var(--border);
  background: transparent;
  color: var(--muted);
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
}

.ns-reader-wrap {
  max-width: 700px;
  margin: 0 auto;
}

.ns-reader-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 26px;
  box-shadow: var(--shadow);
  margin-bottom: 16px;
}

.ns-reader-jp {
  font-size: 23px;
  line-height: 2.35;
  font-weight: 500;
}

.ns-reader-jp ruby rt {
  color: #2DD4BF;
  font-weight: 600;
  font-size: 0.52em;
}

.ns-reader-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 18px;
  margin-top: 20px;
  border-top: 1px solid var(--border);
}

.ns-pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--border);
  background: var(--surface-alt);
  color: var(--text);
  border-radius: 999px;
  padding: 8px 16px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.ns-pill-btn:hover {
  border-color: #2DD4BF;
}

.ns-lvl-n5 {
  background: rgba(6, 78, 59, 0.9);
  border-color: rgba(16, 185, 129, 0.55);
  color: #A7F3D0;
}

.ns-lvl-n4 {
  background: rgba(69, 26, 3, 0.9);
  border-color: rgba(245, 158, 11, 0.55);
  color: #FDE68A;
}

.ns-lvl-n3 {
  background: rgba(12, 45, 72, 0.9);
  border-color: rgba(56, 189, 248, 0.55);
  color: #BAE6FD;
}

.ns-hidden {
  display: none !important;
}
`;

const OFFLINE_STUDIO_JS_BODY = `
(function () {
  var DATA = window.__NIHONGO_STUDIO_DATA__ || {
    rules: [],
    passages: [],
    tracks: [],
    progress: { masteredIds: [], bookmarkedIds: [], practicedCounts: {}, totalQuizzesCompleted: 0, bestStreak: 0 },
    selectedPracticeRuleIds: [],
    defaultTheme: "dark"
  };

  var STORAGE_PROGRESS = "bunpou_studio_progress_v1";
  var STORAGE_SELECTED = "bunpou_studio_selected_rules_v1";
  var STORAGE_THEME = "bunpou_studio_theme_v1";

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  var state = {
    tab: "bunpo",
    mode: "browse",
    search: "",
    level: "ALL",
    lang: "all",
    furigana: true,
    dark: (function () {
      try {
        var saved = localStorage.getItem(STORAGE_THEME);
        if (saved === "light") return false;
        if (saved === "dark") return true;
      } catch (e) {}
      return DATA.defaultTheme !== "light";
    })(),
    progress: (function () {
      var saved = readJson(STORAGE_PROGRESS, null);
      if (saved && Array.isArray(saved.masteredIds)) return saved;
      return DATA.progress || { masteredIds: [], bookmarkedIds: [], practicedCounts: {}, totalQuizzesCompleted: 0, bestStreak: 0 };
    })(),
    selectedIds: (function () {
      var saved = readJson(STORAGE_SELECTED, null);
      if (Array.isArray(saved)) return saved;
      return Array.isArray(DATA.selectedPracticeRuleIds) ? DATA.selectedPracticeRuleIds : [];
    })(),
    flashIdx: 0,
    flashFlipped: false,
    quizItem: null,
    quizChosen: null,
    quizScore: 0,
    quizTotal: 0,
    quizStreak: 0,
    dokkaiLevel: "ALL",
    dokkaiGenre: "ALL",
    dokkaiSearch: "",
    dokkaiLimit: 24,
    dokkaiStoryId: null,
    dokkaiPageIdx: 0,
    dokkaiShowTrans: false,
    dokkaiMarkedIds: readJson("nihongo_dokkai_completed_v1", []),
    dokkaiSavedIds: readJson("nihongo_dokkai_saved_v1", []),
    dokkaiAnswers: {},
    choukaiLevel: "ALL",
    choukaiTrackId: null,
    choukaiSpeed: 1.0,
    choukaiShowScript: false,
    choukaiPlaying: false,
    choukaiLineIdx: -1,
    choukaiAnswers: {}
  };

  function applyTheme() {
    document.documentElement.classList.toggle("dark", state.dark);
    try { localStorage.setItem(STORAGE_THEME, state.dark ? "dark" : "light"); } catch (e) {}
    var themeBtn = document.getElementById("ns-theme-btn");
    if (themeBtn) themeBtn.textContent = state.dark ? "Light Mode" : "Dark Mode";
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripFurigana(text) {
    return String(text || "").replace(/\\[[^\\]]+\\]/g, "");
  }

  function formatRuby(text, showFurigana) {
    var src = String(text || "");
    if (!showFurigana) return esc(stripFurigana(src));
    var re = /([^\\s\\u3040-\\u309F\\u3000-\\u303F「」（）、。！？・]+)\\[([^\\]]+)\\]/g;
    var out = "";
    var last = 0;
    var m;
    while ((m = re.exec(src)) !== null) {
      if (m.index > last) out += esc(src.slice(last, m.index));
      out += "<ruby>" + esc(m[1]) + "<rp>(</rp><rt>" + esc(m[2]) + "</rt><rp>)</rp></ruby>";
      last = re.lastIndex;
    }
    if (last < src.length) out += esc(src.slice(last));
    return out;
  }

  var seqToken = 0;
  var seqTimer = null;

  function stopJpSpeech() {
    seqToken += 1;
    if (seqTimer) {
      clearTimeout(seqTimer);
      seqTimer = null;
    }
    state.choukaiPlaying = false;
    state.choukaiLineIdx = -1;
    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function speakJp(text, rateOverride) {
    try {
      stopJpSpeech();
      if (!("speechSynthesis" in window)) return;
      var u = new SpeechSynthesisUtterance(stripFurigana(text));
      u.lang = "ja-JP";
      u.rate = rateOverride || 0.94;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function speakChoukaiSequence(track, startIdx) {
    stopJpSpeech();
    if (!track || !track.lines || !track.lines.length) return;
    var token = seqToken;
    var lines = track.lines;
    var rate = state.choukaiSpeed || 1.0;
    state.choukaiPlaying = true;

    function playAt(idx) {
      if (token !== seqToken) return;
      if (idx >= lines.length) {
        state.choukaiPlaying = false;
        state.choukaiLineIdx = -1;
        render();
        return;
      }
      state.choukaiLineIdx = idx;
      render();
      var line = lines[idx];
      if (!("speechSynthesis" in window)) {
        seqTimer = setTimeout(function () { playAt(idx + 1); }, 2500);
        return;
      }
      try {
        var u = new SpeechSynthesisUtterance(stripFurigana(line.jp));
        u.lang = "ja-JP";
        u.rate = rate;
        u.pitch = line.role === "partner" ? 0.94 : (line.role === "narrator" ? 1.02 : 1.06);
        var done = false;
        var next = function () {
          if (done || token !== seqToken) return;
          done = true;
          seqTimer = setTimeout(function () { playAt(idx + 1); }, 320);
        };
        u.onend = next;
        u.onerror = next;
        window.speechSynthesis.speak(u);
      } catch (e) {
        seqTimer = setTimeout(function () { playAt(idx + 1); }, 2200);
      }
    }

    playAt(startIdx || 0);
  }

  function filteredRules() {
    var q = state.search.trim().toLowerCase();
    return DATA.rules.filter(function (r) {
      if (state.level !== "ALL" && r.level !== state.level) return false;
      if (!q) return true;
      return (
        stripFurigana(r.pattern).toLowerCase().includes(q) ||
        String(r.kana || "").toLowerCase().includes(q) ||
        String(r.romaji || "").toLowerCase().includes(q) ||
        String(r.meaning || "").toLowerCase().includes(q) ||
        String(r.explanation || "").toLowerCase().includes(q)
      );
    });
  }

  function isMastered(id) {
    return state.progress.masteredIds.indexOf(id) !== -1;
  }

  function isPracticeSelected(id) {
    return state.selectedIds.indexOf(id) !== -1;
  }

  function toggleMastered(id) {
    var idx = state.progress.masteredIds.indexOf(id);
    if (idx === -1) state.progress.masteredIds.push(id);
    else state.progress.masteredIds.splice(idx, 1);
    writeJson(STORAGE_PROGRESS, state.progress);
    render();
  }

  function togglePractice(id) {
    var idx = state.selectedIds.indexOf(id);
    if (idx === -1) state.selectedIds.push(id);
    else state.selectedIds.splice(idx, 1);
    writeJson(STORAGE_SELECTED, state.selectedIds);
    render();
  }

  function buildQuizQuestion() {
    var pool = filteredRules();
    if (pool.length < 4) pool = DATA.rules;
    if (!pool.length) {
      state.quizItem = null;
      return;
    }
    var target = pool[Math.floor(Math.random() * pool.length)];
    var distractors = [];
    var shuffled = pool.slice().sort(function () { return Math.random() - 0.5; });
    for (var i = 0; i < shuffled.length && distractors.length < 3; i++) {
      if (shuffled[i].id !== target.id && shuffled[i].meaning !== target.meaning) {
        distractors.push(shuffled[i]);
      }
    }
    var options = [target].concat(distractors).sort(function () { return Math.random() - 0.5; });
    state.quizItem = {
      target: target,
      options: options,
      correctIdx: options.findIndex(function (o) { return o.id === target.id; })
    };
    state.quizChosen = null;
  }

  function renderRuleCard(r, idx) {
    var cleanPat = stripFurigana(r.pattern);
    var mastered = isMastered(r.id);
    var selected = isPracticeSelected(r.id);
    var showEn = state.lang === "all" || state.lang === "en";
    var showUr = state.lang === "all" || state.lang === "ur";
    var showSd = state.lang === "all" || state.lang === "sd";

    var exHtml = (r.examples || []).map(function (ex, exIdx) {
      return (
        '<div class="ns-ex">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">' +
            '<div class="ns-ex-jp">' + formatRuby(ex.jp, state.furigana) + '</div>' +
            '<button type="button" class="ns-btn-sm" data-speak="' + esc(stripFurigana(ex.jp)) + '" title="Listen">Audio</button>' +
          '</div>' +
          '<div class="ns-sub">' + esc(ex.romaji) + '</div>' +
          (showEn ? '<div style="font-size:13px;margin-top:2px;">' + esc(ex.en) + '</div>' : '') +
          (showUr && ex.ur ? '<div class="ns-rtl" dir="rtl" lang="ur">' + esc(ex.ur) + '</div>' : '') +
          (showSd && ex.sd ? '<div class="ns-rtl" dir="rtl" lang="sd">' + esc(ex.sd) + '</div>' : '') +
        '</div>'
      );
    }).join("");

    return (
      '<article class="ns-card">' +
        '<div class="ns-card-top">' +
          '<span class="ns-badge">' + esc(r.level) + ' · L' + String(r.lessonNumber).padStart(2, "0") + '</span>' +
          '<span>#' + (idx + 1) + ' · ' + esc(r.category) + '</span>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
          '<div>' +
            '<h3 class="ns-pattern">' + esc(cleanPat) + '</h3>' +
            '<div class="ns-sub">' + esc(r.kana) + ' · ' + esc(r.romaji) + '</div>' +
          '</div>' +
          '<button type="button" class="ns-btn-sm" data-speak="' + esc(cleanPat) + '">Listen</button>' +
        '</div>' +
        (showEn ? '<div class="ns-meaning">' + esc(r.meaning) + '</div>' : '') +
        (showUr && r.meaningUr ? '<div class="ns-rtl" dir="rtl" lang="ur">' + esc(r.meaningUr) + '</div>' : '') +
        (showSd && r.meaningSd ? '<div class="ns-rtl" dir="rtl" lang="sd">' + esc(r.meaningSd) + '</div>' : '') +
        '<div class="ns-box">' +
          '<div><strong>Form:</strong> ' + esc(r.verbForm || r.formation) + '</div>' +
          '<div><strong>Pattern:</strong> ' + esc(r.formation) + '</div>' +
          (showEn ? '<p style="margin:6px 0 0;">' + esc(r.explanation) + '</p>' : '') +
          (showUr && r.explanationUr ? '<p class="ns-rtl" dir="rtl" lang="ur" style="margin:4px 0 0;">' + esc(r.explanationUr) + '</p>' : '') +
          (showSd && r.explanationSd ? '<p class="ns-rtl" dir="rtl" lang="sd" style="margin:4px 0 0;">' + esc(r.explanationSd) + '</p>' : '') +
        '</div>' +
        '<div>' + exHtml + '</div>' +
        '<div class="ns-actions">' +
          '<button type="button" class="ns-btn-sm ' + (mastered ? 'is-on' : '') + '" data-master="' + esc(r.id) + '">' + (mastered ? 'Mastered' : 'Mark Mastered') + '</button>' +
          '<button type="button" class="ns-btn-sm ' + (selected ? 'is-on' : '') + '" data-practice="' + esc(r.id) + '">' + (selected ? 'In My Practice' : '+ My Practice') + '</button>' +
        '</div>' +
      '</article>'
    );
  }

  function renderBunpo(root) {
    var list = filteredRules();
    var modeBar =
      '<div class="ns-toolbar">' +
        '<input id="ns-search" class="ns-input" type="search" placeholder="Search grammar, kana, romaji, or meaning..." value="' + esc(state.search) + '" />' +
        '<select id="ns-level" class="ns-select">' +
          '<option value="ALL"' + (state.level === "ALL" ? " selected" : "") + '>All Levels (' + DATA.rules.length + ')</option>' +
          '<option value="N5"' + (state.level === "N5" ? " selected" : "") + '>JLPT N5</option>' +
          '<option value="N4"' + (state.level === "N4" ? " selected" : "") + '>JLPT N4</option>' +
        '</select>' +
        '<select id="ns-lang" class="ns-select">' +
          '<option value="all"' + (state.lang === "all" ? " selected" : "") + '>EN + UR + SD</option>' +
          '<option value="en"' + (state.lang === "en" ? " selected" : "") + '>English Only</option>' +
          '<option value="ur"' + (state.lang === "ur" ? " selected" : "") + '>Urdu Only</option>' +
          '<option value="sd"' + (state.lang === "sd" ? " selected" : "") + '>Sindhi Only</option>' +
        '</select>' +
        '<button type="button" id="ns-furi-btn" class="ns-btn">' + (state.furigana ? 'Furigana: ON' : 'Furigana: OFF') + '</button>' +
        '<button type="button" data-mode="browse" class="ns-tab ' + (state.mode === "browse" ? "is-active" : "") + '">Directory (' + list.length + ')</button>' +
        '<button type="button" data-mode="flash" class="ns-tab ' + (state.mode === "flash" ? "is-active" : "") + '">Flashcards</button>' +
        '<button type="button" data-mode="quiz" class="ns-tab ' + (state.mode === "quiz" ? "is-active" : "") + '">Quiz</button>' +
      '</div>';

    var stats =
      '<div class="ns-stats">' +
        '<div class="ns-stat-card"><div class="ns-stat-label">Total Grammar Rules</div><div class="ns-stat-val">' + DATA.rules.length + '</div></div>' +
        '<div class="ns-stat-card"><div class="ns-stat-label">Mastered</div><div class="ns-stat-val">' + state.progress.masteredIds.length + '</div></div>' +
        '<div class="ns-stat-card"><div class="ns-stat-label">My Practice</div><div class="ns-stat-val">' + state.selectedIds.length + '</div></div>' +
        '<div class="ns-stat-card"><div class="ns-stat-label">Quiz Score</div><div class="ns-stat-val">' + state.quizScore + ' / ' + state.quizTotal + '</div></div>' +
      '</div>';

    if (state.mode === "flash") {
      if (!list.length) {
        root.innerHTML = modeBar + stats + '<div class="ns-panel">No grammar rules match this filter.</div>';
        return;
      }
      var idx = ((state.flashIdx % list.length) + list.length) % list.length;
      var card = list[idx];
      var pat = stripFurigana(card.pattern);
      root.innerHTML = modeBar + stats +
        '<div class="ns-panel" style="max-width:680px;margin:0 auto;">' +
          '<div class="ns-card-top"><span>Card ' + (idx + 1) + ' of ' + list.length + '</span><span class="ns-badge">' + esc(card.level) + '</span></div>' +
          '<h2 style="font-size:30px;margin:14px 0 4px;">' + esc(pat) + '</h2>' +
          '<div class="ns-sub">' + esc(card.kana) + ' · ' + esc(card.romaji) + '</div>' +
          (state.flashFlipped
            ? '<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">' +
                '<div class="ns-meaning">' + esc(card.meaning) + '</div>' +
                (card.meaningUr ? '<div class="ns-rtl" dir="rtl" lang="ur">' + esc(card.meaningUr) + '</div>' : '') +
                (card.meaningSd ? '<div class="ns-rtl" dir="rtl" lang="sd">' + esc(card.meaningSd) + '</div>' : '') +
                '<p style="margin:10px 0 0;font-size:13.5px;">' + esc(card.explanation) + '</p>' +
              '</div>'
            : '<p class="ns-sub" style="margin-top:18px;">Click Reveal Answer to check meaning & explanation.</p>') +
          '<div class="ns-actions" style="margin-top:18px;">' +
            '<button type="button" id="ns-flash-prev" class="ns-btn">Previous</button>' +
            '<button type="button" id="ns-flash-flip" class="ns-btn is-primary">' + (state.flashFlipped ? 'Hide Answer' : 'Reveal Answer') + '</button>' +
            '<button type="button" class="ns-btn" data-speak="' + esc(pat) + '">Listen</button>' +
            '<button type="button" id="ns-flash-next" class="ns-btn">Next</button>' +
          '</div>' +
        '</div>';
      return;
    }

    if (state.mode === "quiz") {
      if (!state.quizItem) buildQuizQuestion();
      var q = state.quizItem;
      if (!q) {
        root.innerHTML = modeBar + stats + '<div class="ns-panel">Not enough rules for quiz mode.</div>';
        return;
      }
      var qPat = stripFurigana(q.target.pattern);
      var optsHtml = q.options.map(function (opt, idx) {
        var cls = "ns-quiz-opt";
        if (state.quizChosen !== null) {
          if (idx === q.correctIdx) cls += " is-correct";
          else if (idx === state.quizChosen) cls += " is-wrong";
        }
        return '<button type="button" class="' + cls + '" data-quiz-opt="' + idx + '">' + esc(opt.meaning) + '</button>';
      }).join("");

      root.innerHTML = modeBar + stats +
        '<div class="ns-panel" style="max-width:680px;margin:0 auto;">' +
          '<div class="ns-card-top"><span>Streak: ' + state.quizStreak + '</span><span class="ns-badge">' + esc(q.target.level) + '</span></div>' +
          '<h2 style="font-size:28px;margin:12px 0 4px;">' + esc(qPat) + '</h2>' +
          '<div class="ns-sub">' + esc(q.target.kana) + ' · ' + esc(q.target.romaji) + '</div>' +
          '<div style="margin-top:12px;">' + optsHtml + '</div>' +
          '<div class="ns-actions" style="margin-top:16px;">' +
            '<button type="button" class="ns-btn" data-speak="' + esc(qPat) + '">Listen</button>' +
            '<button type="button" id="ns-quiz-next" class="ns-btn is-primary">Next Question</button>' +
          '</div>' +
        '</div>';
      return;
    }

    root.innerHTML =
      modeBar +
      stats +
      (list.length
        ? '<div class="ns-grid">' + list.map(renderRuleCard).join("") + '</div>'
        : '<div class="ns-panel">No grammar rules match your search query.</div>');
  }

  function levelPillClass(lvl) {
    if (lvl === "N5") return "ns-pill-dark ns-lvl-n5";
    if (lvl === "N4") return "ns-pill-dark ns-lvl-n4";
    return "ns-pill-dark ns-lvl-n3";
  }

  function themeCoverSvg(theme) {
    if (theme === "trainCommute") {
      return '<svg viewBox="0 0 320 180" preserveAspectRatio="none"><defs><linearGradient id="gTrain" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#172554"/><stop offset="60%" stop-color="#2563eb"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><rect width="320" height="180" fill="url(#gTrain)"/><circle cx="255" cy="52" r="24" fill="#fde68a" opacity="0.72"/><rect x="0" y="118" width="320" height="62" fill="#0f172a" opacity="0.68"/><rect x="34" y="102" width="180" height="30" rx="6" fill="#e2e8f0" opacity="0.9"/><rect x="44" y="108" width="26" height="14" rx="2" fill="#38bdf8"/><rect x="78" y="108" width="26" height="14" rx="2" fill="#38bdf8"/><rect x="112" y="108" width="26" height="14" rx="2" fill="#38bdf8"/></svg>';
    }
    if (theme === "ramenShop") {
      return '<svg viewBox="0 0 320 180" preserveAspectRatio="none"><defs><linearGradient id="gRamen" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#451a03"/><stop offset="60%" stop-color="#9a3412"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><rect width="320" height="180" fill="url(#gRamen)"/><circle cx="95" cy="48" r="14" fill="#ef4444"/><circle cx="145" cy="48" r="14" fill="#f97316"/><path d="M90 120 Q160 156 230 120 Z" fill="#fef3c7" opacity="0.9"/><rect x="0" y="138" width="320" height="42" fill="#1c1917" opacity="0.7"/></svg>';
    }
    if (theme === "schoolCourtyard") {
      return '<svg viewBox="0 0 320 180" preserveAspectRatio="none"><defs><linearGradient id="gSchool" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="65%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#fbcfe8"/></linearGradient></defs><rect width="320" height="180" fill="url(#gSchool)"/><circle cx="62" cy="54" r="34" fill="#f9a8d4" opacity="0.78"/><circle cx="265" cy="60" r="28" fill="#f472b6" opacity="0.72"/><rect x="92" y="92" width="136" height="58" fill="#f8fafc" opacity="0.78"/><rect x="0" y="142" width="320" height="38" fill="#0f172a" opacity="0.45"/></svg>';
    }
    if (theme === "konbiniNight") {
      return '<svg viewBox="0 0 320 180" preserveAspectRatio="none"><defs><linearGradient id="gKonbini" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#090d16"/><stop offset="65%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><rect width="320" height="180" fill="url(#gKonbini)"/><rect x="44" y="72" width="232" height="68" rx="6" fill="#0ea5e9" opacity="0.34"/><rect x="44" y="68" width="232" height="10" fill="#22c55e" opacity="0.85"/><rect x="74" y="92" width="90" height="48" fill="#fef08a" opacity="0.78"/><rect x="0" y="142" width="320" height="38" fill="#020617" opacity="0.8"/></svg>';
    }
    if (theme === "starryObservatory") {
      return '<svg viewBox="0 0 320 180" preserveAspectRatio="none"><defs><linearGradient id="gStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#020617"/><stop offset="65%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#0f766e"/></linearGradient></defs><rect width="320" height="180" fill="url(#gStar)"/><circle cx="60" cy="34" r="2" fill="#fff"/><circle cx="130" cy="24" r="2" fill="#bae6fd"/><circle cx="210" cy="40" r="2.5" fill="#fde68a"/><circle cx="270" cy="28" r="2" fill="#fff"/><polygon points="50,152 160,78 270,152" fill="#0f172a" opacity="0.82"/><polygon points="138,94 160,78 182,94 168,90 152,92" fill="#e2e8f0" opacity="0.85"/></svg>';
    }
    return '<svg viewBox="0 0 320 180" preserveAspectRatio="none"><defs><linearGradient id="gShrine" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="60%" stop-color="#7f1d1d"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs><rect width="320" height="180" fill="url(#gShrine)"/><rect x="96" y="72" width="128" height="10" rx="3" fill="#ef4444"/><rect x="116" y="82" width="12" height="72" fill="#dc2626"/><rect x="192" y="82" width="12" height="72" fill="#dc2626"/><rect x="0" y="144" width="320" height="36" fill="#0f172a" opacity="0.72"/></svg>';
  }

  function toggleStoryMark(id) {
    var idx = state.dokkaiMarkedIds.indexOf(id);
    if (idx === -1) state.dokkaiMarkedIds.push(id);
    else state.dokkaiMarkedIds.splice(idx, 1);
    writeJson("nihongo_dokkai_completed_v1", state.dokkaiMarkedIds);
    render();
  }

  function toggleStorySave(id) {
    var idx = state.dokkaiSavedIds.indexOf(id);
    if (idx === -1) state.dokkaiSavedIds.push(id);
    else state.dokkaiSavedIds.splice(idx, 1);
    writeJson("nihongo_dokkai_saved_v1", state.dokkaiSavedIds);
    render();
  }

  function renderDokkai(root) {
    if (state.dokkaiStoryId) {
      var story = DATA.passages.find(function (p) { return p.id === state.dokkaiStoryId; });
      if (story) {
        var pages = (story.pages && story.pages.length) ? story.pages : [{ pageNumber: 1, sentences: story.sentences || [], vocabNotes: [] }];
        var pIdx = Math.max(0, Math.min(pages.length - 1, state.dokkaiPageIdx || 0));
        var curPage = pages[pIdx];
        var isLast = pIdx === pages.length - 1;
        var chosen = state.dokkaiAnswers[story.id];
        var isMarked = state.dokkaiMarkedIds.indexOf(story.id) !== -1;
        var pageText = curPage.sentences.map(function (s) { return stripFurigana(s.jp); }).join(" ");

        var topBar =
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<button type="button" id="ns-dokkai-back" class="ns-pill-btn">Stories</button>' +
              '<span class="ns-pill-dark">PAGE ' + (pIdx + 1) + ' / ' + pages.length + '</span>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<span class="' + levelPillClass(story.level) + '">' + esc(story.level) + '</span>' +
              '<button type="button" id="ns-dokkai-mark" class="ns-pill-btn">' + (isMarked ? 'Marked Read' : 'Mark Read') + '</button>' +
            '</div>' +
          '</div>';

        var coverBanner =
          '<div class="ns-story-cover" style="height:170px;margin-bottom:16px;cursor:default;">' +
            themeCoverSvg(story.animeTheme || "shrineFestival") +
            '<div class="ns-story-cover-top"><span class="' + levelPillClass(story.level) + '">' + esc(story.level) + '</span><span class="ns-pill-dark">' + esc((story.genres || []).join(" · ")) + '</span></div>' +
            '<div class="ns-story-cover-bot" style="background:linear-gradient(to top,rgba(8,12,24,0.86),transparent);padding:10px 8px 4px;margin:0 -8px -4px;"><div style="font-size:19px;font-weight:700;">' + esc(story.titleEn) + ' — ' + esc(story.titleJp) + '</div><div style="font-size:12.5px;color:#CBD5E1;margin-top:2px;">' + esc(curPage.heading || '') + '</div></div>' +
          '</div>';

        var paragraphHtml = curPage.sentences.map(function (s) {
          return '<span style="cursor:pointer;" data-speak="' + esc(stripFurigana(s.jp)) + '">' + formatRuby(s.jp, state.furigana) + '</span>';
        }).join(" ");

        var transHtml = state.dokkaiShowTrans
          ? '<div class="ns-box" style="margin-top:16px;">' +
              curPage.sentences.map(function (s, idx) {
                return '<div style="' + (idx > 0 ? 'margin-top:10px;padding-top:10px;border-top:1px dashed var(--border);' : '') + '">' +
                  '<div class="ns-sub" style="margin-bottom:4px;">' + esc(s.romaji) + '</div>' +
                  '<div>' + esc(s.en) + '</div>' +
                  (s.ur ? '<div class="ns-rtl" dir="rtl" lang="ur">' + esc(s.ur) + '</div>' : '') +
                  (s.sd ? '<div class="ns-rtl" dir="rtl" lang="sd">' + esc(s.sd) + '</div>' : '') +
                '</div>';
              }).join("") +
            '</div>'
          : '';

        var readerCard =
          '<div class="ns-reader-card">' +
            '<div class="ns-reader-jp">' + paragraphHtml + '</div>' +
            transHtml +
            '<div class="ns-reader-pills">' +
              '<button type="button" id="ns-furi-btn" class="ns-pill-btn"><span style="color:#2DD4BF;font-weight:700;">あ</span> ' + (state.furigana ? 'Hide furigana' : 'Show furigana') + '</button>' +
              '<button type="button" id="ns-dokkai-trans" class="ns-pill-btn">' + (state.dokkaiShowTrans ? 'Hide translation' : 'Show translation') + '</button>' +
              '<button type="button" class="ns-pill-btn" data-speak="' + esc(pageText) + '">Read page</button>' +
            '</div>' +
          '</div>';

        var quizHtml = "";
        if (isLast) {
          var opts = story.options.map(function (opt, idx) {
            var cls = "ns-quiz-opt";
            if (typeof chosen === "number") {
              if (idx === story.answerIndex) cls += " is-correct";
              else if (idx === chosen) cls += " is-wrong";
            }
            return '<button type="button" class="' + cls + '" data-dokkai="' + esc(story.id) + '" data-opt="' + idx + '">' + esc(opt) + '</button>';
          }).join("");
          quizHtml =
            '<div class="ns-panel">' +
              '<strong>Comprehension Check: ' + esc(story.question) + '</strong>' +
              opts +
            '</div>';
        }

        var pager =
          '<div class="ns-toolbar">' +
            '<button type="button" id="ns-dokkai-prev" class="ns-btn"' + (pIdx === 0 ? ' disabled' : '') + '>Previous</button>' +
            '<span>Page ' + (pIdx + 1) + ' / ' + pages.length + '</span>' +
            '<button type="button" id="ns-dokkai-next" class="ns-btn is-primary">' + (isLast ? 'Finish & Mark' : 'Next') + '</button>' +
          '</div>';

        root.innerHTML = '<div class="ns-reader-wrap">' + topBar + coverBanner + readerCard + quizHtml + pager + '</div>';
        return;
      }
    }

    var allGenres = [];
    DATA.passages.forEach(function (p) {
      (p.genres || []).forEach(function (g) {
        if (allGenres.indexOf(g) === -1) allGenres.push(g);
      });
    });

    var counts = {
      ALL: DATA.passages.length,
      N5: DATA.passages.filter(function (p) { return p.level === "N5"; }).length,
      N4: DATA.passages.filter(function (p) { return p.level === "N4"; }).length,
      N3: DATA.passages.filter(function (p) { return p.level === "N3"; }).length,
      N5M: DATA.passages.filter(function (p) { return p.level === "N5" && state.dokkaiMarkedIds.indexOf(p.id) !== -1; }).length,
      N4M: DATA.passages.filter(function (p) { return p.level === "N4" && state.dokkaiMarkedIds.indexOf(p.id) !== -1; }).length,
      N3M: DATA.passages.filter(function (p) { return p.level === "N3" && state.dokkaiMarkedIds.indexOf(p.id) !== -1; }).length
    };

    var pctTotal = counts.ALL ? Math.round((state.dokkaiMarkedIds.length / counts.ALL) * 100) : 0;

    var levelBtns = [
      { id: "ALL", label: "All (" + counts.ALL + ")" },
      { id: "N5", label: "N5 · " + counts.N5M + "/" + counts.N5 },
      { id: "N4", label: "N4 · " + counts.N4M + "/" + counts.N4 },
      { id: "N3", label: "N3 · " + counts.N3M + "/" + counts.N3 },
      { id: "SAVED", label: "Saved ★ (" + state.dokkaiSavedIds.length + ")" },
      { id: "MARKED", label: "Read (" + state.dokkaiMarkedIds.length + ")" }
    ].map(function (lvl) {
      return '<button type="button" class="ns-tab ' + (state.dokkaiLevel === lvl.id ? 'is-active' : '') + '" data-dokkai-lvl="' + lvl.id + '">' + lvl.label + '</button>';
    }).join("");

    var genreBtns = '<button type="button" class="ns-chip ' + (state.dokkaiGenre === "ALL" ? 'is-active' : '') + '" data-dokkai-genre="ALL">All Genres</button>' +
      allGenres.map(function (g) {
        return '<button type="button" class="ns-chip ' + (state.dokkaiGenre === g ? 'is-active' : '') + '" data-dokkai-genre="' + esc(g) + '">' + esc(g) + '</button>';
      }).join("");

    var qStr = state.dokkaiSearch.trim().toLowerCase();
    var filtered = DATA.passages.map(function (p, i) { return { p: p, rank: i + 1 }; }).filter(function (row) {
      var p = row.p;
      if (state.dokkaiLevel === "MARKED") {
        if (state.dokkaiMarkedIds.indexOf(p.id) === -1) return false;
      } else if (state.dokkaiLevel === "SAVED") {
        if (state.dokkaiSavedIds.indexOf(p.id) === -1) return false;
      } else if (state.dokkaiLevel !== "ALL" && p.level !== state.dokkaiLevel) {
        return false;
      }
      if (state.dokkaiGenre !== "ALL" && (!p.genres || p.genres.indexOf(state.dokkaiGenre) === -1)) return false;
      if (!qStr) return true;
      return (p.titleEn || "").toLowerCase().indexOf(qStr) !== -1 ||
             (p.titleJp || "").toLowerCase().indexOf(qStr) !== -1 ||
             (p.description || "").toLowerCase().indexOf(qStr) !== -1;
    });

    var shown = filtered.slice(0, state.dokkaiLimit);
    var cardsHtml = shown.map(function (row) {
      var p = row.p;
      var pagesCount = (p.pages && p.pages.length) ? p.pages.length : 1;
      var marked = state.dokkaiMarkedIds.indexOf(p.id) !== -1;
      var saved = state.dokkaiSavedIds.indexOf(p.id) !== -1;

      return (
        '<article class="ns-story-card ' + (marked ? 'is-memorized' : '') + '">' +
          '<div>' +
            '<div class="ns-c2k-top" style="margin-bottom:8px;">' +
              '<span class="ns-c2k-rank">#' + String(row.rank).padStart(3, "0") + ' · ' + esc(p.level) + '</span>' +
              '<div style="display:flex;gap:5px;">' +
                '<button type="button" class="ns-mini-btn" data-speak="' + esc(stripFurigana(p.titleJp)) + '">Audio</button>' +
                '<button type="button" class="ns-mini-btn ' + (saved ? 'is-saved' : '') + '" data-save-story="' + esc(p.id) + '">' + (saved ? '★' : '☆') + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="ns-story-cover" data-open-story="' + esc(p.id) + '">' +
              themeCoverSvg(p.animeTheme || "shrineFestival") +
              '<div class="ns-story-cover-top">' +
                '<span class="' + levelPillClass(p.level) + '">' + esc(p.level) + '</span>' +
                '<span class="ns-pill-dark">' + pagesCount + ' pages</span>' +
              '</div>' +
              '<div class="ns-story-cover-bot" style="background:linear-gradient(to top,rgba(8,12,24,0.82),transparent);padding:8px 6px 2px;margin:0 -6px -2px;font-size:16px;font-weight:700;">' + esc(stripFurigana(p.titleJp)) + '</div>' +
            '</div>' +
            '<h3 style="margin:10px 0 4px;font-size:16px;cursor:pointer;" data-open-story="' + esc(p.id) + '">' + esc(p.titleEn) + '</h3>' +
            '<p class="ns-sub" style="margin:0;">' + esc(p.description || '') + '</p>' +
            '<div class="ns-sub" style="margin-top:6px;font-size:11px;">' + esc((p.genres || []).join(" · ")) + '</div>' +
          '</div>' +
          '<div class="ns-story-footer">' +
            '<span data-open-story="' + esc(p.id) + '" style="cursor:pointer;">' + (marked ? 'Completed · Review' : 'Tap to read') + '</span>' +
            '<button type="button" class="ns-tick-btn ' + (marked ? 'checked' : '') + '" data-mark-story="' + esc(p.id) + '">✓</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var moreHtml = shown.length < filtered.length
      ? '<div style="text-align:center;margin-top:18px;"><button type="button" id="ns-dokkai-more" class="ns-btn is-primary">Show 24 More (' + (filtered.length - shown.length) + ' left)</button></div>'
      : '';

    root.innerHTML =
      '<div class="ns-toolbar" style="flex-direction:column;align-items:stretch;">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
          '<div class="ns-tabs">' + levelBtns + '</div>' +
          '<input id="ns-dokkai-search" class="ns-input" style="max-width:260px;" type="search" placeholder="Search 300 N5-N3 stories..." value="' + esc(state.dokkaiSearch) + '" />' +
        '</div>' +
        '<div class="ns-progress-track"><div class="ns-progress-fill" style="width:' + pctTotal + '%;"></div></div>' +
        '<div class="ns-sub" style="display:flex;justify-content:space-between;"><span>Showing ' + shown.length + ' of ' + filtered.length + ' stories</span><span>' + state.dokkaiMarkedIds.length + ' / ' + counts.ALL + ' Read (' + pctTotal + '%)</span></div>' +
      '</div>' +
      '<div class="ns-chip-row">' + genreBtns + '</div>' +
      (shown.length
        ? '<div class="ns-story-grid">' + cardsHtml + '</div>' + moreHtml
        : '<div class="ns-panel">No stories match this filter.</div>');
  }

  function renderTango(root) {
    if (!window.__HAS_CATEGORIZED_SUBAPPS__) {
      root.innerHTML =
        '<div class="ns-panel">' +
          '<h2 style="margin:0 0 6px;">Standalone Sub-Apps Require the ZIP Package</h2>' +
          '<p class="ns-sub" style="margin:0 0 14px;">This single-file offline HTML already includes full Bunpo Grammar, Quiz, Flashcards, 300 Dokkai Stories, and Choukai Listening Audio. To open KanjiKaku N5–N3, Core 2000 Lexicon, and standalone Bunpo Studio files offline, export <strong>Complete Categorized Package (.zip)</strong> from the web app&apos;s Download menu.</p>' +
          '<div class="ns-actions">' +
            '<button type="button" class="ns-btn is-primary" data-jump-tab="bunpo">Open Bunpo Studio</button>' +
            '<button type="button" class="ns-btn" data-jump-tab="dokkai">Open Dokkai Reader</button>' +
            '<button type="button" class="ns-btn" data-jump-tab="choukai">Open Choukai Audio</button>' +
          '</div>' +
        '</div>';
      return;
    }
    var base = DATA.subappBasePath || "subapps/";
    root.innerHTML =
      '<div class="ns-panel">' +
        '<h2 style="margin:0 0 6px;">Tango &amp; Standalone Studios</h2>' +
        '<p class="ns-sub" style="margin:0 0 14px;">Open full interactive Kanji, Core 2000 Lexicon, and Bunpo apps directly in your browser.</p>' +
        '<div class="ns-subapp-links">' +
          '<a class="ns-subapp-card" href="' + esc(base + "kanjikaku.html") + '"><strong>KanjiKaku N5–N3</strong><div class="ns-sub">Stroke order, radicals &amp; SRS study</div></a>' +
          '<a class="ns-subapp-card" href="' + esc(base + "core2000.html") + '"><strong>Core 2000 Lexicon</strong><div class="ns-sub">2000 essential vocabulary words</div></a>' +
          '<a class="ns-subapp-card" href="' + esc(base + "bunpou-studio.html") + '"><strong>Bunpo Studio (Full)</strong><div class="ns-sub">Standalone JLPT N5 &amp; N4 grammar app</div></a>' +
        '</div>' +
      '</div>';
  }

  function renderChoukai(root) {
    var list = DATA.tracks.filter(function (t) {
      return state.choukaiLevel === "ALL" || t.level === state.choukaiLevel;
    });
    if (!list.length) list = DATA.tracks;
    var active = list.find(function (t) { return t.id === state.choukaiTrackId; }) || list[0];
    if (!active) {
      root.innerHTML = '<div class="ns-panel">No Choukai listening tracks available.</div>';
      return;
    }
    state.choukaiTrackId = active.id;

    var lvlTabs = ["ALL", "N5", "N4", "N3"].map(function (lvl) {
      var cnt = lvl === "ALL" ? DATA.tracks.length : DATA.tracks.filter(function (t) { return t.level === lvl; }).length;
      return '<button type="button" class="ns-tab ' + (state.choukaiLevel === lvl ? 'is-active' : '') + '" data-ch-lvl="' + lvl + '">' + lvl + ' (' + cnt + ')</button>';
    }).join("");

    var speedBtns = [0.65, 0.8, 1.0, 1.2].map(function (spd) {
      var on = Math.abs((state.choukaiSpeed || 1.0) - spd) < 0.02;
      return '<button type="button" class="ns-btn-sm ' + (on ? 'is-on' : '') + '" data-ch-speed="' + spd + '">' + spd.toFixed(2) + 'x</button>';
    }).join("");

    var trackListHtml = list.map(function (t) {
      var on = t.id === active.id;
      var dur = Math.round((t.durationSec || 60) / (state.choukaiSpeed || 1.0));
      return '<button type="button" class="ns-tab ' + (on ? 'is-active' : '') + '" data-ch-track="' + esc(t.id) + '">' + esc(t.level) + ' · ' + esc(t.jpLabel) + ' (~' + dur + 's)</button>';
    }).join("");

    var adjSec = Math.round((active.durationSec || 60) / (state.choukaiSpeed || 1.0));
    var mins = String(Math.floor(adjSec / 60)).padStart(2, "0");
    var secs = String(adjSec % 60).padStart(2, "0");

    var scriptHtml = "";
    if (state.choukaiShowScript && active.lines && active.lines.length) {
      scriptHtml = active.lines.map(function (l, idx) {
        var isCur = state.choukaiPlaying && state.choukaiLineIdx === idx;
        return (
          '<div class="ns-ex" style="' + (isCur ? 'background:var(--accent-soft);padding:8px;border-radius:10px;' : '') + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
              '<strong style="font-size:12px;">' + (idx + 1) + '. ' + esc(l.speaker) + ' (' + esc(l.speakerJp) + ')</strong>' +
              '<button type="button" class="ns-btn-sm" data-ch-line="' + idx + '">Play Line</button>' +
            '</div>' +
            '<div class="ns-ex-jp">' + formatRuby(l.jp, state.furigana) + '</div>' +
            '<div class="ns-sub">' + esc(l.romaji) + '</div>' +
            '<div style="font-size:13px;margin-top:2px;">' + esc(l.en) + '</div>' +
            (l.ur ? '<div class="ns-rtl" dir="rtl" lang="ur">' + esc(l.ur) + '</div>' : '') +
            (l.sd ? '<div class="ns-rtl" dir="rtl" lang="sd">' + esc(l.sd) + '</div>' : '') +
          '</div>'
        );
      }).join("");
    } else if (state.choukaiShowScript) {
      scriptHtml = '<div class="ns-ex-jp">' + formatRuby(active.transcriptJp, state.furigana) + '</div>';
    } else {
      scriptHtml = '<div class="ns-sub">Blind listening active. Play the ~1-minute audio first, adjust speed if needed, then click Reveal Script.</div>';
    }

    var questionsList = (active.questions && active.questions.length)
      ? active.questions
      : [{ question: active.question, options: active.options, answerIndex: active.answerIndex }];

    var quizHtml = questionsList.map(function (q, qIdx) {
      var qKey = active.id + "_q_" + qIdx;
      var chosen = state.choukaiAnswers[qKey];
      var opts = q.options.map(function (opt, idx) {
        var cls = "ns-quiz-opt";
        if (typeof chosen === "number") {
          if (idx === q.answerIndex) cls += " is-correct";
          else if (idx === chosen) cls += " is-wrong";
        }
        return '<button type="button" class="' + cls + '" data-choukai="' + esc(qKey) + '" data-opt="' + idx + '">' + esc(opt) + '</button>';
      }).join("");
      return '<div style="margin-top:14px;"><strong>Q' + (qIdx + 1) + '. ' + esc(q.question) + '</strong>' + opts + '</div>';
    }).join("");

    root.innerHTML =
      '<div class="ns-toolbar" style="flex-direction:column;align-items:stretch;">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
          '<div class="ns-tabs">' + lvlTabs + '</div>' +
          '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span class="ns-sub">Speed:</span>' + speedBtns + '</div>' +
        '</div>' +
        '<div class="ns-tabs" style="margin-top:8px;">' + trackListHtml + '</div>' +
      '</div>' +
      '<article class="ns-panel">' +
        '<div class="ns-card-top"><span class="ns-badge">' + esc(active.level) + ' · ' + esc(active.category || "CHOUKAI") + '</span><span>' + mins + ':' + secs + ' @ ' + (state.choukaiSpeed || 1.0).toFixed(2) + 'x</span></div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 12px;">' +
          '<div><h2 style="margin:0;">' + esc(active.title) + '</h2><div class="ns-sub">' + esc(active.summary || active.jpLabel) + '</div></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" id="ns-ch-play" class="ns-btn is-primary">' + (state.choukaiPlaying ? 'Stop Audio' : 'Play ~1 Min Audio') + '</button>' +
            '<button type="button" id="ns-ch-script" class="ns-btn">' + (state.choukaiShowScript ? 'Hide Script' : 'Reveal Script') + '</button>' +
            '<button type="button" id="ns-furi-btn" class="ns-btn">' + (state.furigana ? 'Furigana: ON' : 'Furigana: OFF') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ns-box">' + scriptHtml + '</div>' +
        quizHtml +
      '</article>';
  }

  function renderPractice(root) {
    var base = DATA.subappBasePath || "subapps/";
    var picked = DATA.rules.filter(function (r) { return isPracticeSelected(r.id); });
    var tools =
      '<div class="ns-panel">' +
        '<h2 style="margin:0 0 6px;">My Practice &amp; Offline Tools</h2>' +
        '<p class="ns-sub" style="margin:0 0 14px;">All edits stay saved in your browser localStorage.</p>' +
        '<div class="ns-actions">' +
          '<button type="button" id="ns-export-json" class="ns-btn is-primary">Export Progress Backup (.json)</button>' +
          '<button type="button" id="ns-print-btn" class="ns-btn">Print / Save PDF</button>' +
        '</div>' +
        '<div id="ns-subapp-mount"></div>' +
      '</div>';

    var listHtml = picked.length
      ? '<div class="ns-grid">' + picked.map(renderRuleCard).join("") + '</div>'
      : '<div class="ns-panel">No rules in My Practice yet. Click "+ My Practice" on any grammar card.</div>';

    root.innerHTML = tools + listHtml;

    var mount = document.getElementById("ns-subapp-mount");
    if (mount && window.__HAS_CATEGORIZED_SUBAPPS__) {
      mount.innerHTML =
        '<div class="ns-subapp-links">' +
          '<a class="ns-subapp-card" href="' + esc(base + "bunpou-studio.html") + '"><strong>Bunpo Studio (Full)</strong><div class="ns-sub">Open standalone Bunpo sub-app</div></a>' +
          '<a class="ns-subapp-card" href="' + esc(base + "kanjikaku.html") + '"><strong>KanjiKaku N5–N3</strong><div class="ns-sub">Open stroke order &amp; radical studio</div></a>' +
          '<a class="ns-subapp-card" href="' + esc(base + "core2000.html") + '"><strong>Core 2000 Lexicon</strong><div class="ns-sub">Open 2000-word vocabulary deck</div></a>' +
        '</div>';
    }
  }

  function bindHandlers() {
    var root = document.getElementById("ns-app-root");
    if (!root) return;

    var searchEl = document.getElementById("ns-search");
    if (searchEl) {
      searchEl.oninput = function (e) {
        state.search = e.target.value || "";
        state.flashIdx = 0;
        renderBunpo(root);
        bindHandlers();
        var refocused = document.getElementById("ns-search");
        if (refocused) {
          refocused.focus();
          try { refocused.setSelectionRange(state.search.length, state.search.length); } catch (err) {}
        }
      };
    }

    root.querySelectorAll("[data-jump-tab]").forEach(function (btn) {
      btn.onclick = function () {
        state.tab = btn.getAttribute("data-jump-tab") || "bunpo";
        render();
      };
    });

    var levelEl = document.getElementById("ns-level");
    if (levelEl) levelEl.onchange = function (e) { state.level = e.target.value; state.flashIdx = 0; render(); };

    var langEl = document.getElementById("ns-lang");
    if (langEl) langEl.onchange = function (e) { state.lang = e.target.value; render(); };

    var furiEl = document.getElementById("ns-furi-btn");
    if (furiEl) furiEl.onclick = function () { state.furigana = !state.furigana; render(); };

    root.querySelectorAll("[data-mode]").forEach(function (btn) {
      btn.onclick = function () {
        state.mode = btn.getAttribute("data-mode");
        if (state.mode === "quiz") buildQuizQuestion();
        render();
      };
    });

    root.querySelectorAll("[data-speak]").forEach(function (btn) {
      btn.onclick = function () { speakJp(btn.getAttribute("data-speak") || ""); };
    });

    root.querySelectorAll("[data-master]").forEach(function (btn) {
      btn.onclick = function () { toggleMastered(btn.getAttribute("data-master")); };
    });

    root.querySelectorAll("[data-practice]").forEach(function (btn) {
      btn.onclick = function () { togglePractice(btn.getAttribute("data-practice")); };
    });

    root.querySelectorAll("[data-quiz-opt]").forEach(function (btn) {
      btn.onclick = function () {
        if (state.quizChosen !== null || !state.quizItem) return;
        var optIdx = Number(btn.getAttribute("data-quiz-opt"));
        state.quizChosen = optIdx;
        state.quizTotal += 1;
        if (optIdx === state.quizItem.correctIdx) {
          state.quizScore += 1;
          state.quizStreak += 1;
        } else {
          state.quizStreak = 0;
        }
        render();
      };
    });

    var quizNext = document.getElementById("ns-quiz-next");
    if (quizNext) quizNext.onclick = function () { buildQuizQuestion(); render(); };

    var fPrev = document.getElementById("ns-flash-prev");
    if (fPrev) fPrev.onclick = function () { state.flashIdx -= 1; state.flashFlipped = false; render(); };
    var fNext = document.getElementById("ns-flash-next");
    if (fNext) fNext.onclick = function () { state.flashIdx += 1; state.flashFlipped = false; render(); };
    var fFlip = document.getElementById("ns-flash-flip");
    if (fFlip) fFlip.onclick = function () { state.flashFlipped = !state.flashFlipped; render(); };

    var dSearchEl = document.getElementById("ns-dokkai-search");
    if (dSearchEl) {
      dSearchEl.oninput = function (e) {
        state.dokkaiSearch = e.target.value || "";
        state.dokkaiLimit = 24;
        renderDokkai(root);
        bindHandlers();
        var refocusedD = document.getElementById("ns-dokkai-search");
        if (refocusedD) {
          refocusedD.focus();
          try { refocusedD.setSelectionRange(state.dokkaiSearch.length, state.dokkaiSearch.length); } catch (err) {}
        }
      };
    }

    var dMoreBtn = document.getElementById("ns-dokkai-more");
    if (dMoreBtn) {
      dMoreBtn.onclick = function () {
        state.dokkaiLimit += 24;
        render();
      };
    }

    root.querySelectorAll("[data-mark-story]").forEach(function (btn) {
      btn.onclick = function (e) {
        e.stopPropagation();
        toggleStoryMark(btn.getAttribute("data-mark-story"));
      };
    });

    root.querySelectorAll("[data-save-story]").forEach(function (btn) {
      btn.onclick = function (e) {
        e.stopPropagation();
        toggleStorySave(btn.getAttribute("data-save-story"));
      };
    });

    root.querySelectorAll("[data-dokkai-lvl]").forEach(function (btn) {
      btn.onclick = function () {
        state.dokkaiLevel = btn.getAttribute("data-dokkai-lvl");
        state.dokkaiLimit = 24;
        render();
      };
    });

    root.querySelectorAll("[data-dokkai-genre]").forEach(function (btn) {
      btn.onclick = function () {
        var g = btn.getAttribute("data-dokkai-genre");
        state.dokkaiGenre = (g !== "ALL" && state.dokkaiGenre === g) ? "ALL" : g;
        state.dokkaiLimit = 24;
        render();
      };
    });

    root.querySelectorAll("[data-open-story]").forEach(function (el) {
      el.onclick = function () {
        state.dokkaiStoryId = el.getAttribute("data-open-story");
        state.dokkaiPageIdx = 0;
        render();
        window.scrollTo(0, 0);
      };
    });

    var dokkaiBack = document.getElementById("ns-dokkai-back");
    if (dokkaiBack) {
      dokkaiBack.onclick = function () {
        state.dokkaiStoryId = null;
        state.dokkaiPageIdx = 0;
        render();
      };
    }

    var dokkaiMark = document.getElementById("ns-dokkai-mark");
    if (dokkaiMark && state.dokkaiStoryId) {
      dokkaiMark.onclick = function () {
        toggleStoryMark(state.dokkaiStoryId);
      };
    }

    var dokkaiTrans = document.getElementById("ns-dokkai-trans");
    if (dokkaiTrans) {
      dokkaiTrans.onclick = function () {
        state.dokkaiShowTrans = !state.dokkaiShowTrans;
        render();
      };
    }

    var dokkaiPrev = document.getElementById("ns-dokkai-prev");
    if (dokkaiPrev) {
      dokkaiPrev.onclick = function () {
        if (state.dokkaiPageIdx > 0) {
          state.dokkaiPageIdx -= 1;
          render();
          window.scrollTo(0, 0);
        }
      };
    }

    var dokkaiNext = document.getElementById("ns-dokkai-next");
    if (dokkaiNext) {
      dokkaiNext.onclick = function () {
        var story = DATA.passages.find(function (p) { return p.id === state.dokkaiStoryId; });
        var total = (story && story.pages) ? story.pages.length : 1;
        if (state.dokkaiPageIdx < total - 1) {
          state.dokkaiPageIdx += 1;
          render();
          window.scrollTo(0, 0);
        } else {
          if (state.dokkaiStoryId && state.dokkaiMarkedIds.indexOf(state.dokkaiStoryId) === -1) {
            state.dokkaiMarkedIds.push(state.dokkaiStoryId);
            writeJson("nihongo_dokkai_completed_v1", state.dokkaiMarkedIds);
          }
          state.dokkaiStoryId = null;
          state.dokkaiPageIdx = 0;
          render();
        }
      };
    }

    root.querySelectorAll("[data-dokkai]").forEach(function (btn) {
      btn.onclick = function () {
        state.dokkaiAnswers[btn.getAttribute("data-dokkai")] = Number(btn.getAttribute("data-opt"));
        render();
      };
    });

    root.querySelectorAll("[data-ch-lvl]").forEach(function (btn) {
      btn.onclick = function () {
        stopJpSpeech();
        state.choukaiLevel = btn.getAttribute("data-ch-lvl") || "ALL";
        state.choukaiTrackId = null;
        render();
      };
    });

    root.querySelectorAll("[data-ch-track]").forEach(function (btn) {
      btn.onclick = function () {
        stopJpSpeech();
        state.choukaiTrackId = btn.getAttribute("data-ch-track");
        render();
      };
    });

    root.querySelectorAll("[data-ch-speed]").forEach(function (btn) {
      btn.onclick = function () {
        var nextSpd = Number(btn.getAttribute("data-ch-speed")) || 1.0;
        var wasPlaying = state.choukaiPlaying;
        var curLine = Math.max(0, state.choukaiLineIdx);
        state.choukaiSpeed = nextSpd;
        if (wasPlaying) {
          var t = DATA.tracks.find(function (x) { return x.id === state.choukaiTrackId; });
          if (t) { speakChoukaiSequence(t, curLine); return; }
        }
        render();
      };
    });

    var chPlayBtn = document.getElementById("ns-ch-play");
    if (chPlayBtn) {
      chPlayBtn.onclick = function () {
        if (state.choukaiPlaying) {
          stopJpSpeech();
          render();
          return;
        }
        var t = DATA.tracks.find(function (x) { return x.id === state.choukaiTrackId; }) || DATA.tracks[0];
        if (t && t.lines && t.lines.length) {
          speakChoukaiSequence(t, 0);
        } else if (t) {
          speakJp(t.transcriptJp, state.choukaiSpeed || 1.0);
        }
      };
    }

    var chScriptBtn = document.getElementById("ns-ch-script");
    if (chScriptBtn) {
      chScriptBtn.onclick = function () {
        state.choukaiShowScript = !state.choukaiShowScript;
        render();
      };
    }

    root.querySelectorAll("[data-ch-line]").forEach(function (btn) {
      btn.onclick = function () {
        var idx = Number(btn.getAttribute("data-ch-line")) || 0;
        var t = DATA.tracks.find(function (x) { return x.id === state.choukaiTrackId; });
        if (t) speakChoukaiSequence(t, idx);
      };
    });

    root.querySelectorAll("[data-choukai]").forEach(function (btn) {
      btn.onclick = function () {
        state.choukaiAnswers[btn.getAttribute("data-choukai")] = Number(btn.getAttribute("data-opt"));
        render();
      };
    });

    var exportBtn = document.getElementById("ns-export-json");
    if (exportBtn) {
      exportBtn.onclick = function () {
        var payload = {
          app: "Nihongo Studio",
          exportedAt: new Date().toISOString(),
          totalRules: DATA.rules.length,
          selectedPracticeRuleIds: state.selectedIds,
          progress: state.progress
        };
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "nihongo-studio-backup.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
      };
    }

    var printBtn = document.getElementById("ns-print-btn");
    if (printBtn) printBtn.onclick = function () { window.print(); };
  }

  function render() {
    applyTheme();
    document.querySelectorAll("[data-nav-tab]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-nav-tab") === state.tab);
    });
    var root = document.getElementById("ns-app-root");
    if (!root) return;
    if (state.tab === "bunpo") renderBunpo(root);
    else if (state.tab === "tango") renderTango(root);
    else if (state.tab === "dokkai") renderDokkai(root);
    else if (state.tab === "choukai") renderChoukai(root);
    else renderPractice(root);
    bindHandlers();
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-nav-tab]").forEach(function (btn) {
      btn.onclick = function () {
        state.tab = btn.getAttribute("data-nav-tab");
        render();
      };
    });
    var themeBtn = document.getElementById("ns-theme-btn");
    if (themeBtn) {
      themeBtn.onclick = function () {
        state.dark = !state.dark;
        render();
      };
    }
    render();
  });
})();
`;

const SHELL_HEADER_MARKUP = `
<header class="ns-header">
  <div class="ns-wrap ns-topbar">
    <div class="ns-brand">
      <span class="ns-seal">日本</span>
      <div>
        <h1 class="ns-brand-title">Nihongo Studio — Offline Edition</h1>
        <p class="ns-brand-sub">Bunpo · Dokkai · Choukai · My Practice</p>
      </div>
    </div>
    <nav class="ns-tabs" aria-label="Study Sections">
      <button type="button" class="ns-tab is-active" data-nav-tab="bunpo">Bunpo</button>
      <button type="button" class="ns-tab" data-nav-tab="tango">Tango</button>
      <button type="button" class="ns-tab" data-nav-tab="dokkai">Dokkai (N5–N3)</button>
      <button type="button" class="ns-tab" data-nav-tab="choukai">Choukai</button>
      <button type="button" class="ns-tab" data-nav-tab="practice">My Practice</button>
      <button type="button" id="ns-theme-btn" class="ns-btn">Light Mode</button>
    </nav>
  </div>
</header>
<main class="ns-wrap ns-main">
  <div id="ns-app-root"></div>
</main>
`;

export function buildOfflineInteractiveStudioHtml(
  payload: OfflineStudioPayload
): string {
  const compact = buildCompactDataset(payload);
  const title = `Nihongo Studio — Offline (${compact.rules.length} Rules)`;

  return `<!doctype html>
<html lang="en"${payload.isDark ? ' class="dark"' : ""}>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtmlText(title)}</title>
  <style>${OFFLINE_STUDIO_CSS}</style>
</head>
<body>
${SHELL_HEADER_MARKUP}
  <script>window.__NIHONGO_STUDIO_DATA__=${serializeForInlineScript(compact)};window.__HAS_CATEGORIZED_SUBAPPS__=${Boolean(payload.subappBasePath)};</script>
  <script>${OFFLINE_STUDIO_JS_BODY}</script>
</body>
</html>`;
}

export function buildCategorizedPackageFiles(
  payload: OfflineStudioPayload
): CategorizedPackageFiles {
  const compact = buildCompactDataset(payload);
  const title = `Nihongo Studio — Offline Package (${compact.rules.length} Rules)`;

  const indexHtml = `<!doctype html>
<html lang="en"${payload.isDark ? ' class="dark"' : ""}>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtmlText(title)}</title>
  <link rel="stylesheet" href="css/studio.css" />
</head>
<body>
${SHELL_HEADER_MARKUP}
  <script defer src="js/studio.js"></script>
</body>
</html>
`;

  const studioJs = [
    `window.__NIHONGO_STUDIO_DATA__ = ${serializeForInlineScript(compact)};`,
    `window.__HAS_CATEGORIZED_SUBAPPS__ = ${Boolean(payload.subappBasePath)};`,
    OFFLINE_STUDIO_JS_BODY,
  ].join("\n");

  return {
    indexHtml,
    studioCss: OFFLINE_STUDIO_CSS.trimStart(),
    studioJs,
  };
}
