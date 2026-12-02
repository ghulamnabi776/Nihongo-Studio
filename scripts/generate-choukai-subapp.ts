import fs from "node:fs";
import path from "node:path";
import { CHOUKAI_TRACKS } from "../src/data/choukaiTracks";

function serializeForInlineScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

const COMPACT_TRACKS = CHOUKAI_TRACKS.map((t) => ({
  id: t.id,
  level: t.level,
  category: t.category,
  durationSec: t.durationSec,
  title: t.title,
  jpLabel: t.jpLabel,
  summary: t.summary,
  lines: t.lines,
  vocabNotes: t.vocabNotes,
  questions: t.questions,
}));

const html = `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
<script id="safe-storage-shim">(function(){function mk(){var m={};return{getItem:function(k){return Object.prototype.hasOwnProperty.call(m,k)?m[k]:null;},setItem:function(k,v){m[String(k)]=String(v);},removeItem:function(k){delete m[String(k)];},clear:function(){m={};},key:function(i){return Object.keys(m)[i]||null;},get length(){return Object.keys(m).length;}};}['localStorage','sessionStorage'].forEach(function(n){try{var s=window[n];s.getItem('__t');}catch(e){var fb=mk();try{Object.defineProperty(window,n,{configurable:true,get:function(){return fb;}});}catch(_){}}});})();</script>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Choukai Listening Studio — N5 to N3</title>
  <meta name="description" content="Clean Japanese Choukai listening stacks for JLPT N5, N4, and N3 with speed controls and tap-to-reveal Japanese transcription, Urdu, and Sindhi translations." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500&family=Noto+Nastaliq+Urdu:wght@400;600&family=Noto+Sans+Arabic:wght@400;600&family=Noto+Sans+JP:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'" />
  <noscript><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500&family=Noto+Nastaliq+Urdu:wght@400;600&family=Noto+Sans+Arabic:wght@400;600&family=Noto+Sans+JP:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" /></noscript>
  <style>
    :root {
      color-scheme: light;
      --bg-canvas: #e8ded0;
      --bg-gradient: radial-gradient(circle at 84% 8%, rgba(164, 120, 100, 0.12) 0%, transparent 48%),
                     radial-gradient(circle at 14% 88%, rgba(164, 120, 100, 0.10) 0%, transparent 52%),
                     linear-gradient(145deg, #efe6d9 0%, #e5d8c6 54%, #dbcab4 100%);
      --bg-header: rgba(239, 230, 217, 0.96);
      --bg-surface: rgba(247, 240, 230, 0.96);
      --bg-surface-solid: #f4ece0;
      --bg-subtle: #e4d6c4;
      --bg-inset: rgba(232, 221, 206, 0.9);
      --washi-dot: rgba(110, 76, 56, 0.032);
      --border-hairline: rgba(140, 98, 78, 0.24);
      --text-primary: #211915;
      --text-secondary: #56443b;
      --text-muted: #7a6459;
      --accent: #9a6e5a;
      --accent-strong: #7d5644;
      --accent-soft: #855c4a;
      --accent-gradient: linear-gradient(135deg, #ad806b 0%, #966a56 56%, #7a5241 100%);
      --shadow-card: 0 10px 24px -10px rgba(48, 34, 26, 0.16), 0 3px 10px -3px rgba(48, 34, 26, 0.09);
      --shadow-panel: 0 16px 36px -14px rgba(48, 34, 26, 0.18), 0 6px 16px -6px rgba(48, 34, 26, 0.10);
      --shadow-accent: 0 6px 16px -6px rgba(135, 95, 77, 0.40);
      --memo-bg: linear-gradient(135deg, #dbe8f8 0%, #c6dbf4 52%, #b0cef0 100%);
      --memo-border: #3b82f6;
      --memo-text: #0f2557;
      --memo-subtext: #1e40af;
      --memo-glow: 0 10px 24px -8px rgba(37, 99, 235, 0.24);
      --tick-glow: 0 0 10px rgba(59, 130, 246, 0.42), 0 3px 8px rgba(37, 99, 235, 0.30);
    }

    html.dark {
      color-scheme: dark;
      --bg-canvas: #140d0b;
      --bg-gradient: radial-gradient(circle at 82% 8%, rgba(164, 120, 100, 0.09) 0%, transparent 45%),
                     radial-gradient(circle at 12% 88%, rgba(164, 120, 100, 0.07) 0%, transparent 48%),
                     linear-gradient(180deg, #17100d 0%, #130d0b 45%, #0e0907 100%);
      --bg-header: rgba(20, 13, 10, 0.97);
      --bg-surface: rgba(30, 20, 16, 0.96);
      --bg-surface-solid: #1b120f;
      --bg-subtle: #140d0b;
      --bg-inset: rgba(15, 10, 8, 0.92);
      --washi-dot: rgba(255, 232, 218, 0.018);
      --border-hairline: rgba(164, 120, 100, 0.24);
      --text-primary: #ebe3de;
      --text-secondary: #cbb6ab;
      --text-muted: #9e8275;
      --accent: #a47864;
      --accent-strong: #b98d78;
      --accent-soft: #cca694;
      --accent-gradient: linear-gradient(135deg, #ab7e69 0%, #946854 55%, #755040 100%);
      --shadow-card: 0 12px 28px -10px rgba(0, 0, 0, 0.72), 0 4px 12px -4px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(164, 120, 100, 0.12);
      --shadow-panel: 0 18px 40px -12px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(164, 120, 100, 0.16);
      --shadow-accent: 0 6px 16px -6px rgba(164, 120, 100, 0.34);
      --memo-bg: linear-gradient(135deg, #111d3c 0%, #172f66 55%, #123e63 100%);
      --memo-border: rgba(96, 165, 250, 0.50);
      --memo-text: #eef5ff;
      --memo-subtext: #bfd8f8;
      --memo-glow: 0 12px 28px -8px rgba(15, 42, 94, 0.55), 0 0 14px rgba(56, 189, 248, 0.18);
      --tick-glow: 0 0 10px rgba(56, 189, 248, 0.42), 0 3px 10px rgba(37, 99, 235, 0.38);
    }

    html[data-palette="indigo"] {
      --bg-canvas: #dfe4ee;
      --bg-gradient: radial-gradient(circle at 84% 8%, rgba(65, 96, 158, 0.10) 0%, transparent 48%),
                     radial-gradient(circle at 14% 88%, rgba(130, 154, 198, 0.10) 0%, transparent 52%),
                     linear-gradient(145deg, #eaeef5 0%, #e1e6f0 54%, #d4dceb 100%);
      --bg-header: rgba(234, 238, 245, 0.96);
      --bg-surface: rgba(244, 247, 252, 0.96);
      --bg-surface-solid: #eef2f8;
      --bg-subtle: #dce2ee;
      --bg-inset: rgba(226, 232, 242, 0.92);
      --border-hairline: rgba(59, 89, 152, 0.22);
      --text-primary: #141b29;
      --text-secondary: #3f4c65;
      --text-muted: #62718e;
      --accent: #3b5998;
      --accent-strong: #2c4478;
      --accent-soft: #35508a;
      --accent-gradient: linear-gradient(135deg, #4b6cad 0%, #3b5998 56%, #2c4478 100%);
      --shadow-card: 0 10px 24px -10px rgba(24, 38, 68, 0.14), 0 3px 10px -3px rgba(24, 38, 68, 0.08);
      --shadow-panel: 0 16px 36px -14px rgba(24, 38, 68, 0.16), 0 6px 16px -6px rgba(24, 38, 68, 0.09);
      --shadow-accent: 0 6px 16px -6px rgba(59, 89, 152, 0.36);
      --washi-dot: rgba(45, 68, 118, 0.03);
    }

    html.dark[data-palette="indigo"] {
      --bg-canvas: #090d18;
      --bg-gradient: radial-gradient(circle at 82% 8%, rgba(79, 116, 184, 0.09) 0%, transparent 45%),
                     radial-gradient(circle at 12% 88%, rgba(79, 116, 184, 0.07) 0%, transparent 48%),
                     linear-gradient(180deg, #0d1322 0%, #0a0f1c 45%, #070a14 100%);
      --bg-header: rgba(10, 15, 28, 0.97);
      --bg-surface: rgba(17, 25, 44, 0.96);
      --bg-surface-solid: #11192c;
      --bg-subtle: #0c1220;
      --bg-inset: rgba(9, 13, 24, 0.92);
      --border-hairline: rgba(116, 148, 214, 0.24);
      --text-primary: #e7eefb;
      --text-secondary: #b7c6e3;
      --text-muted: #8499c0;
      --accent: #5a7ec7;
      --accent-strong: #7494d4;
      --accent-soft: #90ace3;
      --accent-gradient: linear-gradient(135deg, #6487cf 0%, #4e70b8 55%, #3a5691 100%);
      --shadow-card: 0 12px 28px -10px rgba(0, 0, 0, 0.76), 0 4px 12px -4px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(116, 148, 214, 0.13);
      --shadow-panel: 0 18px 40px -12px rgba(0, 0, 0, 0.80), 0 0 0 1px rgba(116, 148, 214, 0.17);
      --shadow-accent: 0 6px 16px -6px rgba(79, 116, 184, 0.36);
      --washi-dot: rgba(186, 209, 255, 0.018);
    }

    html[data-palette="matcha"] {
      --bg-canvas: #dfe5d6;
      --bg-gradient: radial-gradient(circle at 84% 8%, rgba(85, 122, 92, 0.10) 0%, transparent 48%),
                     radial-gradient(circle at 14% 88%, rgba(143, 173, 136, 0.10) 0%, transparent 52%),
                     linear-gradient(145deg, #edf1e5 0%, #e3e9d8 54%, #d6dfc8 100%);
      --bg-header: rgba(237, 241, 229, 0.96);
      --bg-surface: rgba(246, 249, 240, 0.96);
      --bg-surface-solid: #eef2e5;
      --bg-subtle: #dbe3cf;
      --bg-inset: rgba(229, 235, 219, 0.92);
      --border-hairline: rgba(85, 122, 92, 0.22);
      --text-primary: #151e17;
      --text-secondary: #415244;
      --text-muted: #657969;
      --accent: #557a5c;
      --accent-strong: #3f5f46;
      --accent-soft: #486b4f;
      --accent-gradient: linear-gradient(135deg, #648c6b 0%, #507557 56%, #3c5b43 100%);
      --shadow-card: 0 10px 24px -10px rgba(32, 52, 36, 0.14), 0 3px 10px -3px rgba(32, 52, 36, 0.08);
      --shadow-panel: 0 16px 36px -14px rgba(32, 52, 36, 0.16), 0 6px 16px -6px rgba(32, 52, 36, 0.09);
      --shadow-accent: 0 6px 16px -6px rgba(85, 122, 92, 0.36);
      --washi-dot: rgba(63, 95, 70, 0.032);
    }

    html.dark[data-palette="matcha"] {
      --bg-canvas: #0b110c;
      --bg-gradient: radial-gradient(circle at 82% 8%, rgba(108, 150, 116, 0.09) 0%, transparent 45%),
                     radial-gradient(circle at 12% 88%, rgba(108, 150, 116, 0.07) 0%, transparent 48%),
                     linear-gradient(180deg, #101811 0%, #0c130d 45%, #080d09 100%);
      --bg-header: rgba(12, 19, 13, 0.97);
      --bg-surface: rgba(20, 31, 22, 0.96);
      --bg-surface-solid: #142016;
      --bg-subtle: #0e1610;
      --bg-inset: rgba(10, 16, 11, 0.92);
      --border-hairline: rgba(120, 166, 128, 0.24);
      --text-primary: #e7f0e9;
      --text-secondary: #b7ccb9;
      --text-muted: #849e89;
      --accent: #6c9674;
      --accent-strong: #82ab89;
      --accent-soft: #9abf9f;
      --accent-gradient: linear-gradient(135deg, #749e7c 0%, #5c8464 55%, #46664c 100%);
      --shadow-card: 0 12px 28px -10px rgba(0, 0, 0, 0.76), 0 4px 12px -4px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(120, 166, 128, 0.13);
      --shadow-panel: 0 18px 40px -12px rgba(0, 0, 0, 0.80), 0 0 0 1px rgba(120, 166, 128, 0.17);
      --shadow-accent: 0 6px 16px -6px rgba(108, 150, 116, 0.34);
      --washi-dot: rgba(190, 230, 198, 0.018);
    }

    *, *::before, *::after { box-sizing: border-box; }
    html, body { max-width: 100%; overflow-x: clip; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: "Plus Jakarta Sans", "Noto Sans JP", system-ui, -apple-system, sans-serif;
      background-color: var(--bg-canvas);
      background-image: var(--bg-gradient);
      background-attachment: fixed;
      color: var(--text-primary);
      -webkit-font-smoothing: antialiased;
      position: relative;
    }
    body::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      background-image: radial-gradient(var(--washi-dot) 1px, transparent 1px),
                        radial-gradient(var(--washi-dot) 1px, transparent 1px);
      background-size: 22px 22px;
      background-position: 0 0, 11px 11px;
    }
    header, main { position: relative; z-index: 1; }
    button, input, select { font-family: inherit; }

    .font-display { font-family: "Fraunces", "Noto Sans JP", Georgia, serif; }
    .font-jp { font-family: "Noto Sans JP", "Plus Jakarta Sans", sans-serif; }
    .font-mono { font-family: "IBM Plex Mono", ui-monospace, monospace; font-variant-numeric: tabular-nums; }
    .font-urdu { font-family: "Noto Nastaliq Urdu", "Noto Sans Arabic", serif; line-height: 2.2; font-size: 1.08rem; }
    .font-sindhi { font-family: "Noto Sans Arabic", sans-serif; line-height: 1.95; font-size: 1.05rem; }
    .hidden { display: none !important; }

    /* Topbar */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 30;
      background: var(--bg-header);
      border-bottom: 1px solid var(--border-hairline);
      contain: layout style;
    }
    .topbar-inner {
      max-width: 1080px;
      margin: 0 auto;
      padding: 0 12px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    @media (min-width: 640px) { .topbar-inner { padding: 0 20px; } }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: "Fraunces", Georgia, serif;
      font-size: 0.98rem;
      font-weight: 600;
      color: var(--text-primary);
      background: transparent;
      border: 0;
      padding: 0;
      cursor: pointer;
    }
    .brand-badge {
      display: inline-flex;
      width: 34px;
      height: 34px;
      border-radius: 10px;
      align-items: center;
      justify-content: center;
      background-image: var(--accent-gradient);
      color: #fff;
      font-family: "Noto Sans JP", sans-serif;
      font-weight: 700;
      font-size: 0.92rem;
      box-shadow: var(--shadow-accent);
      flex-shrink: 0;
    }

    .container {
      max-width: 1080px;
      margin: 0 auto;
      padding: 20px 14px 64px;
    }
    @media (min-width: 640px) { .container { padding: 26px 20px 72px; } }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 10px 18px;
      border-radius: 12px;
      border: 0;
      background-image: var(--accent-gradient);
      color: #fff;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: var(--shadow-accent);
      transition: transform 0.14s ease, opacity 0.14s ease;
    }
    .btn-primary:hover { transform: translateY(-1px); opacity: 0.96; }
    .btn-primary:active { transform: scale(0.98); }

    .btn-secondary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 8px 13px;
      border-radius: 11px;
      border: 1px solid var(--border-hairline);
      background: var(--bg-surface);
      color: var(--text-secondary);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
    }
    .btn-secondary:hover { border-color: var(--accent); color: var(--text-primary); }
    .btn-secondary:disabled { opacity: 0.42; cursor: not-allowed; }
    .btn-secondary.active {
      background-image: var(--accent-gradient);
      border-color: transparent;
      color: #fff;
      box-shadow: var(--shadow-accent);
    }

    .segmented {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 4px;
      padding: 4px;
      border-radius: 13px;
      background: var(--bg-inset);
      border: 1px solid var(--border-hairline);
    }
    .segmented button {
      border: 0;
      background: transparent;
      color: var(--text-secondary);
      border-radius: 9px;
      padding: 7px 12px;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .segmented button:hover { color: var(--text-primary); }
    .segmented button.active {
      background-image: var(--accent-gradient);
      color: #fff;
      box-shadow: var(--shadow-accent);
    }

    .hero {
      text-align: center;
      max-width: 720px;
      margin: 0 auto 22px;
    }
    .hero h1 {
      font-family: "Fraunces", Georgia, serif;
      font-size: clamp(1.5rem, 3.2vw, 2.2rem);
      font-weight: 700;
      margin: 14px 0 8px;
      line-height: 1.2;
    }
    .hero p {
      margin: 0 auto;
      max-width: 560px;
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.55;
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 15px;
      margin-bottom: 18px;
      border-radius: 16px;
      border: 1px solid var(--border-hairline);
      background: var(--bg-surface);
      box-shadow: var(--shadow-panel);
    }

    .search-input {
      flex: 1 1 220px;
      min-width: 180px;
      padding: 9px 13px;
      border-radius: 11px;
      border: 1px solid var(--border-hairline);
      background: var(--bg-inset);
      color: var(--text-primary);
      font-size: 0.84rem;
      outline: none;
    }
    .search-input:focus { border-color: var(--accent); }

    .progress-track {
      width: 100%;
      height: 7px;
      border-radius: 9999px;
      background: var(--bg-inset);
      border: 1px solid var(--border-hairline);
      overflow: hidden;
      margin-bottom: 18px;
    }
    .progress-fill-blue {
      height: 100%;
      border-radius: 9999px;
      background-image: linear-gradient(90deg, #38bdf8 0%, #3b82f6 52%, #2563eb 100%);
      transition: width 0.32s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Stack Cards Grid */
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      gap: 15px;
    }
    @media (min-width: 680px) { .cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (min-width: 1000px) { .cards-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

    .word-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 18px;
      border-radius: 17px;
      border: 1px solid var(--border-hairline);
      background: var(--bg-surface);
      box-shadow: var(--shadow-card);
      cursor: pointer;
      transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .word-card:hover { transform: translateY(-3px); border-color: var(--accent); box-shadow: var(--shadow-panel); }
    .word-card.memorized {
      background-image: var(--memo-bg);
      border-color: var(--memo-border);
      box-shadow: var(--memo-glow);
      color: var(--memo-text);
      --text-primary: var(--memo-text);
      --text-secondary: var(--memo-subtext);
      --text-muted: var(--memo-subtext);
    }

    .tick-btn {
      width: 28px;
      height: 28px;
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      cursor: pointer;
      border: 2px solid var(--border-hairline);
      background: var(--bg-inset);
      color: var(--text-muted);
      font-weight: 700;
      font-size: 0.78rem;
      transition: transform 0.12s ease, border-color 0.15s ease;
    }
    .tick-btn:hover { border-color: #60a5fa; color: #60a5fa; }
    .tick-btn.checked {
      background: linear-gradient(135deg, #38bdf8 0%, #3b82f6 52%, #2563eb 100%);
      border-color: rgba(191, 219, 254, 0.95);
      color: #ffffff;
      box-shadow: var(--tick-glow);
    }

    .lvl-pill {
      display: inline-flex;
      align-items: center;
      padding: 3px 9px;
      border-radius: 8px;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      border: 1px solid var(--border-hairline);
      background: var(--bg-inset);
      color: var(--accent-soft);
    }

    .detail-page {
      max-width: 840px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .detail-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-hairline);
      border-radius: 18px;
      padding: 20px;
      box-shadow: var(--shadow-card);
    }

    /* Timeline & Speed Controls */
    .segment-bar {
      display: grid;
      grid-template-columns: repeat(10, minmax(0, 1fr));
      gap: 5px;
      margin: 10px 0 6px;
    }
    .seg-dot {
      height: 10px;
      border-radius: 9999px;
      border: 0;
      background: var(--bg-subtle);
      cursor: pointer;
      padding: 0;
      transition: transform 0.12s ease, background 0.15s ease;
    }
    .seg-dot.past { background: color-mix(in srgb, var(--accent) 48%, transparent); }
    .seg-dot.active { background: var(--accent); transform: scaleY(1.25); }

    .speed-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
    }
    @media (min-width: 540px) { .speed-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); } }

    .range-slider {
      width: 100%;
      accent-color: var(--accent);
      cursor: pointer;
    }

    /* Tap-to-Reveal Line Cards (Core 2000 .meanings-panel language) */
    .line-card {
      border: 1px solid var(--border-hairline);
      border-radius: 16px;
      background: var(--bg-surface);
      box-shadow: var(--shadow-card);
      overflow: hidden;
      cursor: pointer;
      transition: border-color 0.16s ease, transform 0.15s ease, box-shadow 0.16s ease;
    }
    .line-card:hover { border-color: var(--accent); transform: translateY(-1px); }
    .line-card.is-playing {
      border-color: var(--accent-strong);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 28%, transparent), var(--shadow-panel);
    }
    .line-card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 13px 16px;
    }
    .line-tap-prompt {
      padding: 0 16px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 0.82rem;
      color: var(--text-muted);
    }
    .tap-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 11px;
      border-radius: 9px;
      border: 1px dashed var(--border-hairline);
      background: var(--bg-inset);
      color: var(--accent-soft);
      font-size: 0.76rem;
      font-weight: 600;
    }

    .meanings-panel {
      border-top: 1px solid var(--border-hairline);
      background: var(--bg-inset);
    }
    .meaning-row {
      padding: 13px 16px;
      border-bottom: 1px solid var(--border-hairline);
    }
    .meaning-row:last-child { border-bottom: none; }
    .meaning-label {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 5px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .jp-line-text {
      font-size: 1.24rem;
      font-weight: 600;
      line-height: 2.05;
      color: var(--text-primary);
    }
    ruby.ruby-furigana { ruby-position: over; ruby-align: center; }
    ruby.ruby-furigana rt {
      font-family: "Noto Sans JP", sans-serif;
      font-size: 0.54em;
      font-weight: 500;
      color: var(--accent-soft);
      padding-bottom: 0.15em;
    }

    .vocab-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }
    .vocab-chip {
      text-align: left;
      padding: 8px 12px;
      border-radius: 12px;
      border: 1px solid var(--border-hairline);
      background: var(--bg-inset);
      color: var(--text-primary);
      cursor: pointer;
      transition: border-color 0.14s ease;
    }
    .vocab-chip:hover { border-color: var(--accent); }

    .quiz-opt {
      width: 100%;
      text-align: left;
      padding: 11px 14px;
      border-radius: 12px;
      border: 1px solid var(--border-hairline);
      background: var(--bg-inset);
      color: var(--text-primary);
      font-size: 0.85rem;
      font-weight: 500;
      cursor: pointer;
      margin-top: 8px;
      transition: border-color 0.14s ease, background 0.14s ease;
    }
    .quiz-opt:hover { border-color: var(--accent); }
    .quiz-opt.correct {
      border-color: #10b981;
      background: rgba(16, 185, 129, 0.16);
    }
    .quiz-opt.wrong {
      border-color: #ef4444;
      background: rgba(239, 68, 68, 0.14);
    }

    @keyframes pageFade {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .page-enter { animation: pageFade 0.22s cubic-bezier(0.16, 1, 0.3, 1) both; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <button type="button" class="brand" id="brandHomeBtn">
        <span class="brand-badge">聴</span>
        <span>Choukai Studio</span>
      </button>

      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <button type="button" class="btn-secondary" id="furiBtn" title="Toggle Furigana">あ Furigana</button>
        <button type="button" class="btn-secondary" id="paletteBtn" title="Cycle Palette">Mocha</button>
        <button type="button" class="btn-secondary" id="themeBtn" title="Toggle Dark / Light">Light</button>
      </div>
    </div>
  </header>

  <main class="container" id="appRoot"></main>

  <script>
    window.__CHOUKAI_TRACKS__ = ${serializeForInlineScript(COMPACT_TRACKS)};
  </script>
  <script>
    (function () {
      var TRACKS = window.__CHOUKAI_TRACKS__ || [];
      var COMPLETED_KEY = "nihongo_choukai_completed_v1";
      var SAVED_KEY = "nihongo_choukai_saved_v1";
      var SPEED_KEY = "nihongo_choukai_speed_v1";
      var THEME_KEY = "bunpou_studio_theme_v1";
      var PALETTE_KEY = "core2000_palette_v1";
      var SPEED_PRESETS = [0.6, 0.75, 0.9, 1.0, 1.15, 1.3];
      var PALETTES = ["mocha", "indigo", "matcha"];

      function readJson(key, fallback) {
        try {
          var raw = localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
          return fallback;
        }
      }

      function writeJson(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
      }

      function readTheme() {
        try {
          var t = localStorage.getItem(THEME_KEY) || localStorage.getItem("nihongo_theme");
          if (t === "light") return false;
          if (t === "dark") return true;
        } catch (e) {}
        return true;
      }

      function readPalette() {
        try {
          var mainRaw = localStorage.getItem("nihongo_main_core_v1");
          if (mainRaw) {
            var parsed = JSON.parse(mainRaw);
            if (parsed && PALETTES.indexOf(parsed.palette) !== -1) return parsed.palette;
          }
          var p = localStorage.getItem(PALETTE_KEY);
          if (p && PALETTES.indexOf(p) !== -1) return p;
        } catch (e) {}
        return "mocha";
      }

      var params = new URLSearchParams(window.location.search || "");
      var initialLevel = (params.get("level") || "ALL").toUpperCase();
      if (["ALL", "N5", "N4", "N3", "SAVED", "COMPLETED"].indexOf(initialLevel) === -1) {
        initialLevel = "ALL";
      }
      var initialTrackParam = params.get("track") || "";
      var hasInitialTrack = initialTrackParam && TRACKS.some(function (t) { return t.id === initialTrackParam; });

      var state = {
        view: hasInitialTrack ? "track" : "stacks",
        levelFilter: initialLevel,
        search: "",
        trackId: hasInitialTrack ? initialTrackParam : (TRACKS[0] ? TRACKS[0].id : ""),
        completedIds: readJson(COMPLETED_KEY, []),
        savedIds: readJson(SAVED_KEY, []),
        speed: (function () {
          var n = Number(localStorage.getItem(SPEED_KEY));
          return isFinite(n) && n >= 0.5 && n <= 1.5 ? n : 1.0;
        })(),
        pitch: 1.0,
        gapMs: 350,
        loopMode: "off",
        voiceURI: "",
        voices: [],
        playing: false,
        paused: false,
        activeLineIdx: 0,
        revealedLines: {},
        revealAll: false,
        showFurigana: true,
        showRomaji: true,
        showVocab: false,
        showAudioAdvanced: false,
        quizPicked: {},
        dark: readTheme(),
        palette: readPalette()
      };

      function applyAppearance() {
        document.documentElement.classList.toggle("dark", state.dark);
        if (state.palette === "mocha") {
          document.documentElement.removeAttribute("data-palette");
        } else {
          document.documentElement.setAttribute("data-palette", state.palette);
        }
        try {
          localStorage.setItem(THEME_KEY, state.dark ? "dark" : "light");
          localStorage.setItem(PALETTE_KEY, state.palette);
        } catch (e) {}
        var tBtn = document.getElementById("themeBtn");
        if (tBtn) tBtn.textContent = state.dark ? "Light" : "Dark";
        var pBtn = document.getElementById("paletteBtn");
        if (pBtn) pBtn.textContent = state.palette.charAt(0).toUpperCase() + state.palette.slice(1);
        var fBtn = document.getElementById("furiBtn");
        if (fBtn) {
          fBtn.classList.toggle("active", state.showFurigana);
        }
      }

      function esc(str) {
        return String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      function stripFuri(text) {
        return String(text || "").replace(/\\[[^\\]]+\\]/g, "");
      }

      function formatRuby(text, show) {
        var src = String(text || "");
        if (!show) return esc(stripFuri(src));
        var re = /([^\\s\\u3040-\\u309F\\u3000-\\u303F「」（）、。！？・]+)\\[([^\\]]+)\\]/g;
        var out = "";
        var last = 0;
        var m;
        while ((m = re.exec(src)) !== null) {
          if (m.index > last) out += esc(src.slice(last, m.index));
          out += '<ruby class="ruby-furigana">' + esc(m[1]) + '<rp>(</rp><rt>' + esc(m[2]) + '</rt><rp>)</rp></ruby>';
          last = re.lastIndex;
        }
        if (last < src.length) out += esc(src.slice(last));
        return out;
      }

      function fmtSec(sec) {
        var s = Math.max(0, Math.round(sec));
        var m = Math.floor(s / 60);
        var r = s % 60;
        return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
      }

      /* Robust Speech Engine */
      var seqToken = 0;
      var seqTimer = null;
      var currentUtterance = null;

      function loadVoices() {
        if (!("speechSynthesis" in window)) return;
        var all = window.speechSynthesis.getVoices() || [];
        var jp = all.filter(function (v) { return /^ja/i.test(v.lang || ""); });
        state.voices = jp;
        if (jp.length && (!state.voiceURI || !jp.some(function (v) { return v.voiceURI === state.voiceURI; }))) {
          state.voiceURI = jp[0].voiceURI;
        }
      }

      function stopSpeech() {
        seqToken += 1;
        if (seqTimer) {
          clearTimeout(seqTimer);
          seqTimer = null;
        }
        if (currentUtterance) {
          currentUtterance.onend = null;
          currentUtterance.onerror = null;
          currentUtterance = null;
        }
        state.playing = false;
        state.paused = false;
        try {
          if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        } catch (e) {}
      }

      function speakSingle(text, pitchMul) {
        stopSpeech();
        if (!("speechSynthesis" in window)) return;
        try {
          var u = new SpeechSynthesisUtterance(stripFuri(text));
          u.lang = "ja-JP";
          u.rate = state.speed;
          u.pitch = Math.max(0.6, Math.min(1.5, state.pitch * (pitchMul || 1)));
          var vObj = state.voices.find(function (v) { return v.voiceURI === state.voiceURI; });
          if (vObj) u.voice = vObj;
          currentUtterance = u;
          u.onend = function () { currentUtterance = null; };
          u.onerror = function () { currentUtterance = null; };
          window.speechSynthesis.speak(u);
        } catch (e) {}
      }

      function playTrackFrom(track, startIdx) {
        stopSpeech();
        if (!track || !track.lines || !track.lines.length) return;
        var token = seqToken;
        state.playing = true;
        state.paused = false;

        function playAt(idx) {
          if (token !== seqToken) return;
          if (idx >= track.lines.length) {
            if (state.loopMode === "track") {
              playAt(0);
              return;
            }
            state.playing = false;
            state.paused = false;
            render();
            return;
          }
          state.activeLineIdx = idx;
          render();
          var line = track.lines[idx];
          var roleMul = line.role === "partner" ? 0.94 : (line.role === "narrator" ? 1.03 : 1.06);

          if (!("speechSynthesis" in window)) {
            seqTimer = setTimeout(function () {
              var nextIdx = state.loopMode === "line" ? idx : idx + 1;
              playAt(nextIdx);
            }, 3000);
            return;
          }

          try {
            var u = new SpeechSynthesisUtterance(stripFuri(line.jp));
            u.lang = "ja-JP";
            u.rate = state.speed;
            u.pitch = Math.max(0.6, Math.min(1.5, state.pitch * roleMul));
            var vObj = state.voices.find(function (v) { return v.voiceURI === state.voiceURI; });
            if (vObj) u.voice = vObj;
            currentUtterance = u;
            var finished = false;
            var advance = function () {
              if (finished || token !== seqToken) return;
              finished = true;
              currentUtterance = null;
              seqTimer = setTimeout(function () {
                var nextIdx = state.loopMode === "line" ? idx : idx + 1;
                playAt(nextIdx);
              }, state.gapMs);
            };
            u.onend = advance;
            u.onerror = advance;
            window.speechSynthesis.speak(u);
          } catch (e) {
            seqTimer = setTimeout(function () {
              var nextIdx = state.loopMode === "line" ? idx : idx + 1;
              playAt(nextIdx);
            }, 2500);
          }
        }

        playAt(startIdx || 0);
      }

      function toggleCompleted(id) {
        var i = state.completedIds.indexOf(id);
        if (i === -1) state.completedIds.push(id);
        else state.completedIds.splice(i, 1);
        writeJson(COMPLETED_KEY, state.completedIds);
        render();
      }

      function toggleSaved(id) {
        var i = state.savedIds.indexOf(id);
        if (i === -1) state.savedIds.push(id);
        else state.savedIds.splice(i, 1);
        writeJson(SAVED_KEY, state.savedIds);
        render();
      }

      function getFilteredTracks() {
        var q = state.search.trim().toLowerCase();
        return TRACKS.filter(function (t) {
          if (state.levelFilter === "COMPLETED" && state.completedIds.indexOf(t.id) === -1) return false;
          if (state.levelFilter === "SAVED" && state.savedIds.indexOf(t.id) === -1) return false;
          if ((state.levelFilter === "N5" || state.levelFilter === "N4" || state.levelFilter === "N3") && t.level !== state.levelFilter) {
            return false;
          }
          if (!q) return true;
          return (
            t.title.toLowerCase().indexOf(q) !== -1 ||
            t.jpLabel.toLowerCase().indexOf(q) !== -1 ||
            t.category.toLowerCase().indexOf(q) !== -1 ||
            t.summary.toLowerCase().indexOf(q) !== -1
          );
        });
      }

      function openTrack(id) {
        stopSpeech();
        state.trackId = id;
        state.view = "track";
        state.activeLineIdx = 0;
        state.revealedLines = {};
        state.revealAll = false;
        render();
        window.scrollTo({ top: 0, behavior: "auto" });
      }

      function renderStacksView(root) {
        var list = getFilteredTracks();
        var compCount = state.completedIds.length;
        var pct = Math.round((compCount / Math.max(1, TRACKS.length)) * 100);

        var counts = {
          ALL: TRACKS.length,
          N5: TRACKS.filter(function (t) { return t.level === "N5"; }).length,
          N4: TRACKS.filter(function (t) { return t.level === "N4"; }).length,
          N3: TRACKS.filter(function (t) { return t.level === "N3"; }).length,
          SAVED: state.savedIds.length,
          COMPLETED: compCount
        };

        var tabs = [
          { id: "ALL", label: "All (" + counts.ALL + ")" },
          { id: "N5", label: "N5 (" + counts.N5 + ")" },
          { id: "N4", label: "N4 (" + counts.N4 + ")" },
          { id: "N3", label: "N3 (" + counts.N3 + ")" },
          { id: "SAVED", label: "Saved (" + counts.SAVED + ")" },
          { id: "COMPLETED", label: "Done (" + counts.COMPLETED + ")" }
        ].map(function (tab) {
          return '<button type="button" data-lvl="' + tab.id + '" class="' + (state.levelFilter === tab.id ? 'active' : '') + '">' + esc(tab.label) + '</button>';
        }).join("");

        var cardsHtml = list.length ? list.map(function (t) {
          var num = TRACKS.findIndex(function (x) { return x.id === t.id; }) + 1;
          var done = state.completedIds.indexOf(t.id) !== -1;
          var saved = state.savedIds.indexOf(t.id) !== -1;
          return (
            '<div class="word-card ' + (done ? 'memorized' : '') + '" data-open-track="' + esc(t.id) + '">' +
              '<div>' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                  '<span class="font-mono" style="font-size:0.75rem;color:var(--text-muted);">#' + String(num).padStart(2, "0") + ' · ' + esc(t.level) + ' · ~' + fmtSec(t.durationSec) + '</span>' +
                  '<div style="display:flex;align-items:center;gap:6px;">' +
                    '<button type="button" class="btn-secondary" style="padding:4px 8px;font-size:0.72rem;" data-save-track="' + esc(t.id) + '">' + (saved ? '★ Saved' : '☆ Save') + '</button>' +
                    '<button type="button" class="tick-btn ' + (done ? 'checked' : '') + '" data-done-track="' + esc(t.id) + '" aria-label="Mark completed">✓</button>' +
                  '</div>' +
                '</div>' +
                '<div class="font-jp" style="font-size:1.25rem;font-weight:700;margin-top:12px;">' + esc(t.jpLabel) + '</div>' +
                '<div style="font-size:0.9rem;font-weight:600;margin-top:4px;">' + esc(t.title.replace(/^Track \\d+\\s*·\\s*/, "")) + '</div>' +
                '<p style="font-size:0.78rem;color:var(--text-secondary);margin:8px 0 0;line-height:1.45;">' + esc(t.summary) + '</p>' +
              '</div>' +
              '<div style="margin-top:14px;padding-top:10px;border-top:1px solid var(--border-hairline);display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;color:var(--text-muted);">' +
                '<span>' + esc(t.category) + '</span>' +
                '<span style="color:var(--accent-soft);font-weight:600;">Open Stack →</span>' +
              '</div>' +
            '</div>'
          );
        }).join("") : '<div class="detail-card" style="grid-column:1/-1;text-align:center;">No listening stacks match your filter.</div>';

        root.innerHTML =
          '<div class="page-enter">' +
            '<section class="hero">' +
              '<div class="segmented" id="levelTabs">' + tabs + '</div>' +
              '<h1>Choukai Listening Stacks</h1>' +
              '<p>Select any ~1-minute JLPT N5–N3 stack to listen with speed controls and tap cards for Japanese transcription, Urdu, and Sindhi translations.</p>' +
            '</section>' +
            '<section class="toolbar">' +
              '<input id="stackSearch" class="search-input" type="search" placeholder="Search N5, N4, N3 tracks, stations, ramen, clinics..." value="' + esc(state.search) + '" />' +
              '<button type="button" class="btn-primary" id="startFirstBtn">Listen Now (' + (list[0] ? esc(list[0].level) : "N5") + ')</button>' +
            '</section>' +
            '<div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--text-muted);margin-bottom:6px;">' +
              '<span>Mastered Stacks: ' + compCount + ' / ' + TRACKS.length + '</span>' +
              '<span class="font-mono">' + pct + '%</span>' +
            '</div>' +
            '<div class="progress-track"><div class="progress-fill-blue" style="width:' + pct + '%;"></div></div>' +
            '<div class="cards-grid">' + cardsHtml + '</div>' +
          '</div>';
      }

      function renderTrackView(root) {
        var track = TRACKS.find(function (t) { return t.id === state.trackId; }) || TRACKS[0];
        if (!track) {
          renderStacksView(root);
          return;
        }
        var tIdx = TRACKS.findIndex(function (t) { return t.id === track.id; });
        var done = state.completedIds.indexOf(track.id) !== -1;
        var saved = state.savedIds.indexOf(track.id) !== -1;
        var extraGapSec = state.gapMs > 400 ? Math.round(((state.gapMs - 350) / 1000) * (track.lines.length - 1)) : 0;
        var totalSec = Math.round(track.durationSec / state.speed) + extraGapSec;
        var elapsedSec = state.playing ? Math.round((totalSec * (state.activeLineIdx + 1)) / Math.max(1, track.lines.length)) : 0;

        var segsHtml = track.lines.map(function (ln, idx) {
          var cls = "seg-dot";
          if (idx === state.activeLineIdx) cls += " active";
          else if (idx < state.activeLineIdx) cls += " past";
          return '<button type="button" class="' + cls + '" data-jump-line="' + idx + '" title="Line ' + (idx + 1) + ': ' + esc(ln.speaker) + '"></button>';
        }).join("");

        var speedBtnsHtml = SPEED_PRESETS.map(function (sp) {
          var on = Math.abs(state.speed - sp) < 0.02;
          return '<button type="button" class="btn-secondary ' + (on ? 'active' : '') + '" style="padding:7px 6px;" data-speed="' + sp + '">' + sp.toFixed(2).replace(/0$/, "") + 'x</button>';
        }).join("");

        var gapOpts = [
          { ms: 350, label: "0.3s Natural" },
          { ms: 1200, label: "1.2s Repeat" },
          { ms: 2500, label: "2.5s Shadow" }
        ].map(function (g) {
          return '<button type="button" class="btn-secondary ' + (state.gapMs === g.ms ? 'active' : '') + '" style="flex:1;" data-gap="' + g.ms + '">' + esc(g.label) + '</button>';
        }).join("");

        var loopOpts = [
          { id: "off", label: "Off" },
          { id: "line", label: "Loop Line" },
          { id: "track", label: "Loop Track" }
        ].map(function (m) {
          return '<button type="button" class="btn-secondary ' + (state.loopMode === m.id ? 'active' : '') + '" style="flex:1;" data-loop="' + m.id + '">' + esc(m.label) + '</button>';
        }).join("");

        var voiceOptionsHtml = state.voices.length
          ? state.voices.map(function (v) {
              return '<option value="' + esc(v.voiceURI) + '"' + (v.voiceURI === state.voiceURI ? ' selected' : '') + '>' + esc(v.name) + '</option>';
            }).join("")
          : '<option value="">System Default (ja-JP)</option>';

        var curLine = track.lines[state.activeLineIdx] || track.lines[0];

        var linesHtml = track.lines.map(function (ln, idx) {
          var isRevealed = Boolean(state.revealAll || state.revealedLines[idx]);
          var isCurrent = idx === state.activeLineIdx;
          return (
            '<article class="line-card ' + (isCurrent && state.playing ? 'is-playing' : '') + '" data-toggle-line="' + idx + '">' +
              '<div class="line-card-head">' +
                '<div style="display:flex;align-items:center;gap:10px;min-width:0;">' +
                  '<span class="font-mono" style="font-size:0.75rem;font-weight:700;color:var(--accent-soft);">' + String(idx + 1).padStart(2, "0") + '</span>' +
                  '<span style="font-size:0.88rem;font-weight:700;">' + esc(ln.speaker) + '</span>' +
                  '<span class="font-jp" style="font-size:0.8rem;color:var(--text-muted);">(' + esc(ln.speakerJp) + ')</span>' +
                  (isCurrent && state.playing ? '<span class="lvl-pill" style="color:#fff;background:var(--accent);border-color:transparent;">Playing</span>' : '') +
                '</div>' +
                '<button type="button" class="btn-secondary" style="padding:5px 10px;font-size:0.75rem;" data-play-line="' + idx + '">▶ Listen</button>' +
              '</div>' +
              (isRevealed
                ? '<div class="meanings-panel">' +
                    '<div class="meaning-row">' +
                      '<div class="meaning-label"><span>Japanese Transcription · 日本語</span><span style="font-weight:500;">Tap to hide</span></div>' +
                      '<div class="jp-line-text font-jp">' + formatRuby(ln.jp, state.showFurigana) + '</div>' +
                      (state.showRomaji ? '<div style="font-size:0.78rem;color:var(--text-muted);margin-top:3px;">' + esc(ln.romaji) + '</div>' : '') +
                    '</div>' +
                    '<div class="meaning-row">' +
                      '<div class="meaning-label"><span>Urdu Translation · اردو</span></div>' +
                      '<div class="font-urdu" dir="rtl" lang="ur">' + esc(ln.ur) + '</div>' +
                    '</div>' +
                    '<div class="meaning-row">' +
                      '<div class="meaning-label"><span>Sindhi Translation · سنڌي</span></div>' +
                      '<div class="font-sindhi" dir="rtl" lang="sd">' + esc(ln.sd) + '</div>' +
                    '</div>' +
                    '<div class="meaning-row">' +
                      '<div class="meaning-label"><span>English Meaning</span></div>' +
                      '<div style="font-size:0.86rem;color:var(--text-secondary);">' + esc(ln.en) + '</div>' +
                    '</div>' +
                  '</div>'
                : '<div class="line-tap-prompt">' +
                    '<span>Listen first, then tap anywhere on this card</span>' +
                    '<span class="tap-pill">Tap → JP · اردو · سنڌي</span>' +
                  '</div>'
              ) +
            '</article>'
          );
        }).join("");

        var vocabHtml = (track.vocabNotes || []).map(function (v) {
          return '<button type="button" class="vocab-chip" data-speak-word="' + esc(v.word) + '">' +
            '<div class="font-jp" style="font-weight:700;font-size:0.95rem;">' + esc(v.word) + ' <span style="font-weight:500;font-size:0.78rem;color:var(--text-muted);">(' + esc(v.reading) + ')</span></div>' +
            '<div style="font-size:0.76rem;color:var(--text-secondary);margin-top:2px;">' + esc(v.meaning) + '</div>' +
          '</button>';
        }).join("");

        var quizHtml = (track.questions || []).map(function (q, qIdx) {
          var qKey = track.id + "_" + qIdx;
          var chosen = state.quizPicked[qKey];
          var opts = q.options.map(function (opt, oIdx) {
            var cls = "quiz-opt";
            if (typeof chosen === "number") {
              if (oIdx === q.answerIndex) cls += " correct";
              else if (oIdx === chosen) cls += " wrong";
            }
            return '<button type="button" class="' + cls + '" data-quiz-q="' + qIdx + '" data-quiz-opt="' + oIdx + '">' + String.fromCharCode(65 + oIdx) + '. ' + esc(opt) + '</button>';
          }).join("");
          var exp = typeof chosen === "number" && q.explanation
            ? '<div style="margin-top:8px;font-size:0.78rem;color:var(--text-secondary);padding:9px 12px;border-radius:10px;background:var(--bg-inset);border:1px solid var(--border-hairline);">' + esc(q.explanation) + '</div>'
            : '';
          return '<div style="margin-top:' + (qIdx > 0 ? '18px' : '8px') + ';">' +
            '<div style="font-size:0.88rem;font-weight:700;">Q' + (qIdx + 1) + '. ' + esc(q.question) + '</div>' +
            opts + exp +
          '</div>';
        }).join("");

        root.innerHTML =
          '<div class="detail-page page-enter">' +
            '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
              '<button type="button" class="btn-secondary" id="backToStacksBtn">← All Choukai Stacks</button>' +
              '<div style="display:flex;align-items:center;gap:8px;">' +
                '<button type="button" class="btn-secondary" id="prevTrackBtn"' + (tIdx <= 0 ? ' disabled' : '') + '>Prev</button>' +
                '<span class="font-mono" style="font-size:0.78rem;color:var(--text-muted);">#' + String(tIdx + 1).padStart(2, "0") + ' / ' + TRACKS.length + '</span>' +
                '<button type="button" class="btn-secondary" id="nextTrackBtn"' + (tIdx >= TRACKS.length - 1 ? ' disabled' : '') + '>Next</button>' +
              '</div>' +
            '</div>' +

            /* Clean Audio Deck */
            '<section class="detail-card">' +
              '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
                '<div style="display:flex;align-items:center;gap:8px;">' +
                  '<span class="lvl-pill">JLPT ' + esc(track.level) + '</span>' +
                  '<span style="font-size:0.78rem;color:var(--text-muted);">' + esc(track.category) + '</span>' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:8px;">' +
                  '<button type="button" class="btn-secondary" id="toggleSaveBtn">' + (saved ? '★ Saved' : '☆ Save') + '</button>' +
                  '<button type="button" class="tick-btn ' + (done ? 'checked' : '') + '" id="toggleDoneBtn" title="Mark completed">✓</button>' +
                '</div>' +
              '</div>' +

              '<h1 class="font-display" style="font-size:clamp(1.25rem,2.6vw,1.65rem);margin:12px 0 4px;">' + esc(track.title) + '</h1>' +
              '<div class="font-jp" style="font-size:0.95rem;color:var(--accent-soft);font-weight:600;">' + esc(track.jpLabel) + '</div>' +
              '<p style="font-size:0.84rem;color:var(--text-secondary);margin:8px 0 14px;line-height:1.5;">' + esc(track.summary) + '</p>' +

              '<div style="padding:14px 16px;border-radius:14px;background:var(--bg-inset);border:1px solid var(--border-hairline);">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
                  '<div style="font-size:0.84rem;font-weight:700;">Line ' + (state.activeLineIdx + 1) + '/' + track.lines.length + ' · ' + esc(curLine.speaker) + ' <span class="font-jp" style="color:var(--text-muted);font-weight:500;">(' + esc(curLine.speakerJp) + ')</span></div>' +
                  '<div class="font-mono" style="font-size:0.76rem;color:var(--text-muted);">' + fmtSec(elapsedSec) + ' / ~' + fmtSec(totalSec) + ' · ' + state.speed.toFixed(2) + 'x</div>' +
                '</div>' +
                '<div class="segment-bar">' + segsHtml + '</div>' +
                '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;">' +
                  '<div style="display:flex;align-items:center;gap:6px;">' +
                    '<button type="button" class="btn-secondary" id="restartBtn" title="Restart">↺</button>' +
                    '<button type="button" class="btn-secondary" id="prevLineBtn"' + (state.activeLineIdx <= 0 ? ' disabled' : '') + '>⏮</button>' +
                    '<button type="button" class="btn-secondary" id="nextLineBtn"' + (state.activeLineIdx >= track.lines.length - 1 ? ' disabled' : '') + '>⏭</button>' +
                    (state.playing ? '<button type="button" class="btn-secondary" id="stopBtn">■ Stop</button>' : '') +
                  '</div>' +
                  '<button type="button" class="btn-primary" id="playPauseBtn">' +
                    (state.playing && !state.paused ? '❚❚ Pause Audio' : (state.playing && state.paused ? '▶ Resume Audio' : '▶ Play ~1 Min Audio')) +
                  '</button>' +
                '</div>' +
              '</div>' +

              /* Speed Controls */
              '<div style="margin-top:14px;">' +
                '<div style="display:flex;justify-content:space-between;font-size:0.76rem;font-weight:700;margin-bottom:8px;">' +
                  '<span>Playback Speed</span>' +
                  '<span id="speedReadout" class="font-mono" style="color:var(--accent-soft);">' + state.speed.toFixed(2) + 'x</span>' +
                '</div>' +
                '<div class="speed-grid">' + speedBtnsHtml + '</div>' +
                '<div style="display:flex;align-items:center;gap:10px;margin-top:10px;">' +
                  '<span class="font-mono" style="font-size:0.72rem;color:var(--text-muted);">0.50x</span>' +
                  '<input id="speedRange" class="range-slider" type="range" min="0.5" max="1.5" step="0.05" value="' + state.speed + '" aria-label="Playback speed" />' +
                  '<span class="font-mono" style="font-size:0.72rem;color:var(--text-muted);">1.50x</span>' +
                  '<button type="button" class="btn-secondary" id="toggleAudioAdvBtn" style="padding:5px 10px;font-size:0.72rem;">' + (state.showAudioAdvanced ? 'Hide Lab' : 'Voice & Loop') + '</button>' +
                '</div>' +
              '</div>' +

              (state.showAudioAdvanced
                ? '<div style="margin-top:14px;padding:14px;border-radius:14px;background:var(--bg-inset);border:1px solid var(--border-hairline);display:flex;flex-direction:column;gap:12px;">' +
                    '<div><div style="font-size:0.74rem;font-weight:700;margin-bottom:6px;">Repeat / Loop Mode</div><div style="display:flex;gap:6px;">' + loopOpts + '</div></div>' +
                    '<div><div style="font-size:0.74rem;font-weight:700;margin-bottom:6px;">Shadowing Gap</div><div style="display:flex;gap:6px;">' + gapOpts + '</div></div>' +
                    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">' +
                      '<div><div style="display:flex;justify-content:space-between;font-size:0.74rem;font-weight:600;margin-bottom:4px;"><span>Voice Pitch</span><span id="pitchReadout" class="font-mono">' + state.pitch.toFixed(2) + '</span></div><input id="pitchRange" class="range-slider" type="range" min="0.8" max="1.2" step="0.05" value="' + state.pitch + '" /></div>' +
                      '<div><div style="font-size:0.74rem;font-weight:600;margin-bottom:4px;">Japanese Voice</div><select id="voiceSelect" style="width:100%;padding:6px 10px;border-radius:10px;border:1px solid var(--border-hairline);background:var(--bg-surface);color:var(--text-primary);font-size:0.78rem;">' + voiceOptionsHtml + '</select></div>' +
                    '</div>' +
                  '</div>'
                : ''
              ) +
            '</section>' +

            /* Clean Tap-to-Reveal Dialogue Lines */
            '<section style="display:flex;flex-direction:column;gap:10px;">' +
              '<div class="toolbar" style="margin-bottom:4px;">' +
                '<div>' +
                  '<div style="font-size:0.86rem;font-weight:700;">Tap-to-Reveal Script & Translations</div>' +
                  '<div style="font-size:0.75rem;color:var(--text-muted);">Tap any card below to reveal Japanese, اردو & سنڌي</div>' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                  '<button type="button" class="btn-secondary ' + (state.showRomaji ? 'active' : '') + '" id="romajiBtn">Romaji</button>' +
                  '<button type="button" class="btn-primary" id="revealAllBtn" style="padding:8px 13px;font-size:0.78rem;">' + (state.revealAll ? 'Hide All Cards' : 'Reveal All Cards') + '</button>' +
                '</div>' +
              '</div>' +
              linesHtml +
            '</section>' +

            /* Key Vocabulary */
            '<section class="detail-card">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
                '<div style="font-size:0.9rem;font-weight:700;">Key Vocabulary (' + (track.vocabNotes || []).length + ')</div>' +
                '<button type="button" class="btn-secondary" id="toggleVocabBtn">' + (state.showVocab ? 'Hide Vocab' : 'Show Vocab') + '</button>' +
              '</div>' +
              (state.showVocab ? '<div class="vocab-grid">' + vocabHtml + '</div>' : '<div style="font-size:0.78rem;color:var(--text-muted);margin-top:6px;">Tap Show Vocab to review and listen to key words.</div>') +
            '</section>' +

            /* Comprehension Check */
            '<section class="detail-card">' +
              '<div style="font-size:0.95rem;font-weight:700;">Comprehension Check (' + (track.questions || []).length + ' Questions)</div>' +
              quizHtml +
            '</section>' +
          '</div>';
      }

      function render() {
        applyAppearance();
        var root = document.getElementById("appRoot");
        if (!root) return;
        if (state.view === "track") {
          renderTrackView(root);
        } else {
          renderStacksView(root);
        }
      }

      /* Delegated Events */
      document.addEventListener("click", function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;

        if (t.closest("#brandHomeBtn")) {
          stopSpeech();
          state.view = "stacks";
          render();
          return;
        }
        if (t.closest("#furiBtn")) {
          state.showFurigana = !state.showFurigana;
          render();
          return;
        }
        if (t.closest("#themeBtn")) {
          state.dark = !state.dark;
          render();
          return;
        }
        if (t.closest("#paletteBtn")) {
          var nextIdx = (PALETTES.indexOf(state.palette) + 1) % PALETTES.length;
          state.palette = PALETTES[nextIdx];
          render();
          return;
        }

        var lvlBtn = t.closest("[data-lvl]");
        if (lvlBtn) {
          state.levelFilter = lvlBtn.getAttribute("data-lvl");
          render();
          return;
        }
        var saveTrackBtn = t.closest("[data-save-track]");
        if (saveTrackBtn) {
          ev.stopPropagation();
          toggleSaved(saveTrackBtn.getAttribute("data-save-track"));
          return;
        }
        var doneTrackBtn = t.closest("[data-done-track]");
        if (doneTrackBtn) {
          ev.stopPropagation();
          toggleCompleted(doneTrackBtn.getAttribute("data-done-track"));
          return;
        }
        var openTrackEl = t.closest("[data-open-track]");
        if (openTrackEl) {
          openTrack(openTrackEl.getAttribute("data-open-track"));
          return;
        }
        if (t.closest("#startFirstBtn")) {
          var list = getFilteredTracks();
          if (list[0]) openTrack(list[0].id);
          return;
        }
        if (t.closest("#backToStacksBtn")) {
          stopSpeech();
          state.view = "stacks";
          render();
          return;
        }
        if (t.closest("#prevTrackBtn")) {
          var idxPrev = TRACKS.findIndex(function (x) { return x.id === state.trackId; }) - 1;
          if (idxPrev >= 0) openTrack(TRACKS[idxPrev].id);
          return;
        }
        if (t.closest("#nextTrackBtn")) {
          var idxNext = TRACKS.findIndex(function (x) { return x.id === state.trackId; }) + 1;
          if (idxNext < TRACKS.length) openTrack(TRACKS[idxNext].id);
          return;
        }
        if (t.closest("#toggleSaveBtn")) {
          toggleSaved(state.trackId);
          return;
        }
        if (t.closest("#toggleDoneBtn")) {
          toggleCompleted(state.trackId);
          return;
        }

        var curTrack = TRACKS.find(function (x) { return x.id === state.trackId; }) || TRACKS[0];
        if (t.closest("#playPauseBtn") && curTrack) {
          if (!state.playing) {
            playTrackFrom(curTrack, state.activeLineIdx);
          } else if (state.paused) {
            try {
              window.speechSynthesis.resume();
              state.paused = false;
              render();
            } catch (e) {
              playTrackFrom(curTrack, state.activeLineIdx);
            }
          } else {
            try {
              window.speechSynthesis.pause();
              state.paused = true;
              render();
            } catch (e) {
              stopSpeech();
              render();
            }
          }
          return;
        }
        if (t.closest("#restartBtn") && curTrack) {
          playTrackFrom(curTrack, 0);
          return;
        }
        if (t.closest("#stopBtn")) {
          stopSpeech();
          render();
          return;
        }
        if (t.closest("#prevLineBtn") && curTrack) {
          var p = Math.max(0, state.activeLineIdx - 1);
          state.activeLineIdx = p;
          if (state.playing && !state.paused) playTrackFrom(curTrack, p);
          else render();
          return;
        }
        if (t.closest("#nextLineBtn") && curTrack) {
          var nx = Math.min(curTrack.lines.length - 1, state.activeLineIdx + 1);
          state.activeLineIdx = nx;
          if (state.playing && !state.paused) playTrackFrom(curTrack, nx);
          else render();
          return;
        }

        var jumpEl = t.closest("[data-jump-line]");
        if (jumpEl && curTrack) {
          var j = Number(jumpEl.getAttribute("data-jump-line"));
          state.activeLineIdx = j;
          playTrackFrom(curTrack, j);
          return;
        }

        var speedEl = t.closest("[data-speed]");
        if (speedEl) {
          state.speed = Number(speedEl.getAttribute("data-speed"));
          try { localStorage.setItem(SPEED_KEY, String(state.speed)); } catch (e) {}
          if (state.playing && !state.paused && curTrack) playTrackFrom(curTrack, state.activeLineIdx);
          else render();
          return;
        }

        var loopEl = t.closest("[data-loop]");
        if (loopEl) {
          state.loopMode = loopEl.getAttribute("data-loop");
          if (state.playing && !state.paused && curTrack) playTrackFrom(curTrack, state.activeLineIdx);
          else render();
          return;
        }

        var gapEl = t.closest("[data-gap]");
        if (gapEl) {
          state.gapMs = Number(gapEl.getAttribute("data-gap"));
          if (state.playing && !state.paused && curTrack) playTrackFrom(curTrack, state.activeLineIdx);
          else render();
          return;
        }

        if (t.closest("#toggleAudioAdvBtn")) {
          state.showAudioAdvanced = !state.showAudioAdvanced;
          render();
          return;
        }

        if (t.closest("#romajiBtn")) {
          state.showRomaji = !state.showRomaji;
          render();
          return;
        }

        if (t.closest("#revealAllBtn") && curTrack) {
          state.revealAll = !state.revealAll;
          if (!state.revealAll) state.revealedLines = {};
          render();
          return;
        }

        var playLineBtn = t.closest("[data-play-line]");
        if (playLineBtn && curTrack) {
          ev.stopPropagation();
          var plIdx = Number(playLineBtn.getAttribute("data-play-line"));
          state.activeLineIdx = plIdx;
          var plLine = curTrack.lines[plIdx];
          if (plLine) {
            var mul = plLine.role === "partner" ? 0.94 : (plLine.role === "narrator" ? 1.03 : 1.06);
            speakSingle(plLine.jp, mul);
          }
          render();
          return;
        }

        var toggleLineEl = t.closest("[data-toggle-line]");
        if (toggleLineEl) {
          var lIdx = Number(toggleLineEl.getAttribute("data-toggle-line"));
          if (state.revealAll) {
            state.revealAll = false;
            var allMap = {};
            if (curTrack) {
              curTrack.lines.forEach(function (_, i) {
                if (i !== lIdx) allMap[i] = true;
              });
            }
            state.revealedLines = allMap;
          } else {
            state.revealedLines[lIdx] = !state.revealedLines[lIdx];
          }
          render();
          return;
        }

        if (t.closest("#toggleVocabBtn")) {
          state.showVocab = !state.showVocab;
          render();
          return;
        }

        var speakWordBtn = t.closest("[data-speak-word]");
        if (speakWordBtn) {
          speakSingle(speakWordBtn.getAttribute("data-speak-word"), 1);
          return;
        }

        var quizBtn = t.closest("[data-quiz-opt]");
        if (quizBtn && curTrack) {
          var qIdx = Number(quizBtn.getAttribute("data-quiz-q"));
          var oIdx = Number(quizBtn.getAttribute("data-quiz-opt"));
          state.quizPicked[curTrack.id + "_" + qIdx] = oIdx;
          var allOk = curTrack.questions.every(function (q, qi) {
            return state.quizPicked[curTrack.id + "_" + qi] === q.answerIndex;
          });
          if (allOk && state.completedIds.indexOf(curTrack.id) === -1) {
            state.completedIds.push(curTrack.id);
            writeJson(COMPLETED_KEY, state.completedIds);
          }
          render();
          return;
        }
      });

      document.addEventListener("input", function (ev) {
        var t = ev.target;
        if (!t) return;
        if (t.id === "stackSearch") {
          var pos = t.selectionStart;
          state.search = t.value;
          render();
          var el = document.getElementById("stackSearch");
          if (el) {
            el.focus();
            try { el.setSelectionRange(pos, pos); } catch (e) {}
          }
        } else if (t.id === "speedRange") {
          state.speed = Number(t.value);
          try { localStorage.setItem(SPEED_KEY, String(state.speed)); } catch (e) {}
          var sEl = document.getElementById("speedReadout");
          if (sEl) sEl.textContent = state.speed.toFixed(2) + "x";
        } else if (t.id === "pitchRange") {
          state.pitch = Number(t.value);
          var pEl = document.getElementById("pitchReadout");
          if (pEl) pEl.textContent = state.pitch.toFixed(2);
        }
      });

      document.addEventListener("change", function (ev) {
        var t = ev.target;
        if (!t) return;
        if (t.id === "voiceSelect") {
          state.voiceURI = t.value;
          var vt = TRACKS.find(function (x) { return x.id === state.trackId; }) || TRACKS[0];
          if (state.playing && !state.paused && vt) playTrackFrom(vt, state.activeLineIdx);
        } else if (t.id === "speedRange" || t.id === "pitchRange") {
          var ct = TRACKS.find(function (x) { return x.id === state.trackId; }) || TRACKS[0];
          if (state.playing && !state.paused && ct) playTrackFrom(ct, state.activeLineIdx);
          else render();
        }
      });

      if ("speechSynthesis" in window) {
        loadVoices();
        if (window.speechSynthesis.addEventListener) {
          window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
        }
      }
      window.addEventListener("beforeunload", stopSpeech);
      window.addEventListener("pagehide", stopSpeech);

      render();
    })();
  </script>
</body>
</html>
`;

const outPath = path.resolve(process.cwd(), "public/subapps/choukai-studio.html");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, html, "utf8");
console.log(
  `Generated public/subapps/choukai-studio.html (${Math.round(html.length / 1024)} KB, ${COMPACT_TRACKS.length} tracks)`
);
