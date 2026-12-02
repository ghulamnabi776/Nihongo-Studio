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
    passages: payload.passages.map((p) => ({
      id: p.id,
      level: p.level,
      titleJp: p.titleJp,
      titleEn: p.titleEn,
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
    dokkaiAnswers: {},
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

  function speakJp(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(stripFurigana(text));
      u.lang = "ja-JP";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (e) {}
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

  function renderDokkai(root) {
    root.innerHTML = DATA.passages.map(function (p) {
      var chosen = state.dokkaiAnswers[p.id];
      var sents = p.sentences.map(function (s) {
        return (
          '<div class="ns-ex">' +
            '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">' +
              '<div class="ns-ex-jp">' + formatRuby(s.jp, state.furigana) + '</div>' +
              '<button type="button" class="ns-btn-sm" data-speak="' + esc(stripFurigana(s.jp)) + '">Listen</button>' +
            '</div>' +
            '<div class="ns-sub">' + esc(s.romaji) + '</div>' +
            '<div>' + esc(s.en) + '</div>' +
            (s.ur ? '<div class="ns-rtl" dir="rtl" lang="ur">' + esc(s.ur) + '</div>' : '') +
            (s.sd ? '<div class="ns-rtl" dir="rtl" lang="sd">' + esc(s.sd) + '</div>' : '') +
          '</div>'
        );
      }).join("");

      var opts = p.options.map(function (opt, idx) {
        var cls = "ns-quiz-opt";
        if (typeof chosen === "number") {
          if (idx === p.answerIndex) cls += " is-correct";
          else if (idx === chosen) cls += " is-wrong";
        }
        return '<button type="button" class="' + cls + '" data-dokkai="' + esc(p.id) + '" data-opt="' + idx + '">' + esc(opt) + '</button>';
      }).join("");

      return (
        '<article class="ns-panel">' +
          '<div class="ns-card-top"><span class="ns-badge">' + esc(p.level) + ' · DOKKAI</span><span>' + esc(p.titleJp) + '</span></div>' +
          '<h2 style="margin:8px 0 12px;">' + esc(p.titleEn) + '</h2>' +
          sents +
          '<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border);">' +
            '<strong>Question: ' + esc(p.question) + '</strong>' +
            opts +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderChoukai(root) {
    root.innerHTML = DATA.tracks.map(function (t) {
      var chosen = state.choukaiAnswers[t.id];
      var opts = t.options.map(function (opt, idx) {
        var cls = "ns-quiz-opt";
        if (typeof chosen === "number") {
          if (idx === t.answerIndex) cls += " is-correct";
          else if (idx === chosen) cls += " is-wrong";
        }
        return '<button type="button" class="' + cls + '" data-choukai="' + esc(t.id) + '" data-opt="' + idx + '">' + esc(opt) + '</button>';
      }).join("");

      return (
        '<article class="ns-panel">' +
          '<div class="ns-card-top"><span class="ns-badge">' + esc(t.level) + ' · CHOUKAI</span><span>' + esc(t.jpLabel) + '</span></div>' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 12px;">' +
            '<h2 style="margin:0;">' + esc(t.title) + '</h2>' +
            '<button type="button" class="ns-btn is-primary" data-speak="' + esc(stripFurigana(t.transcriptJp)) + '">Play Track Audio</button>' +
          '</div>' +
          '<div class="ns-box">' +
            '<div class="ns-ex-jp">' + formatRuby(t.transcriptJp, state.furigana) + '</div>' +
            '<div style="margin-top:6px;">' + esc(t.en) + '</div>' +
            (t.ur ? '<div class="ns-rtl" dir="rtl" lang="ur">' + esc(t.ur) + '</div>' : '') +
            (t.sd ? '<div class="ns-rtl" dir="rtl" lang="sd">' + esc(t.sd) + '</div>' : '') +
          '</div>' +
          '<div style="margin-top:14px;"><strong>Question: ' + esc(t.question) + '</strong>' + opts + '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderPractice(root) {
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
          '<a class="ns-subapp-card" href="subapps/bunpou-studio.html"><strong>Bunpo Studio (Full)</strong><div class="ns-sub">Open standalone Bunpo sub-app</div></a>' +
          '<a class="ns-subapp-card" href="subapps/kanjikaku.html"><strong>KanjiKaku N5–N3</strong><div class="ns-sub">Open stroke order & radical studio</div></a>' +
          '<a class="ns-subapp-card" href="subapps/core2000.html"><strong>Core 2000 Lexicon</strong><div class="ns-sub">Open 2000-word vocabulary deck</div></a>' +
          '<a class="ns-subapp-card" href="bunpou-studio-grammar-book.html"><strong>Printable Grammar Book</strong><div class="ns-sub">All 152 rules ready to print</div></a>' +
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
          refocused.setSelectionRange(state.search.length, state.search.length);
        }
      };
    }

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

    root.querySelectorAll("[data-dokkai]").forEach(function (btn) {
      btn.onclick = function () {
        state.dokkaiAnswers[btn.getAttribute("data-dokkai")] = Number(btn.getAttribute("data-opt"));
        render();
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
      <button type="button" class="ns-tab" data-nav-tab="dokkai">Dokkai</button>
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
  <script>window.__NIHONGO_STUDIO_DATA__=${serializeForInlineScript(compact)};window.__HAS_CATEGORIZED_SUBAPPS__=false;</script>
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
    `window.__HAS_CATEGORIZED_SUBAPPS__ = true;`,
    OFFLINE_STUDIO_JS_BODY,
  ].join("\n");

  return {
    indexHtml,
    studioCss: OFFLINE_STUDIO_CSS.trimStart(),
    studioJs,
  };
}
