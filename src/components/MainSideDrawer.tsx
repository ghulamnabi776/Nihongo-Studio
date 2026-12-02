import { ArrowLeft, X } from "lucide-react";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { ExplanationLang } from "../types/grammar";
import type {
  AppSettings,
  JpTextSize,
  MainCoreDensity,
  MainCoreGlow,
  MainCorePalette,
  MainCoreSettings,
} from "../types/settings";
import type { StudioSectionId } from "../types/studio";
import { speakJapanese } from "../utils/speech";

interface MainSideDrawerProps {
  isOpen: boolean;
  initialView?: "menu" | "settings";
  onClose: () => void;
  activeSection: StudioSectionId | null;
  onOpenSection: (section: StudioSectionId | null) => void;
  isDark: boolean;
  onToggleDark: () => void;
  mainCore: MainCoreSettings;
  onUpdateCore: <K extends keyof MainCoreSettings>(
    key: K,
    value: MainCoreSettings[K]
  ) => void;
  settings: AppSettings;
  onUpdateSettings: Dispatch<SetStateAction<AppSettings>>;
  onResetAll: () => void;
  showFurigana: boolean;
  onToggleFurigana: () => void;
  explanationLang: ExplanationLang;
  onChangeLang: (lang: ExplanationLang) => void;
  uiMuted: boolean;
  onToggleSound: () => void;
  onOpenDownload: () => void;
  onReplayIntro: () => void;
}

interface ToggleRowProps {
  label: string;
  hint?: string;
  checked: boolean;
  onToggle: () => void;
}

function ToggleRow({ label, hint, checked, onToggle }: ToggleRowProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={checked}
      className="lj-drawer-card w-full flex items-center justify-between gap-3 p-3 rounded-xl text-left cursor-pointer transition-colors"
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold">{label}</div>
        {hint && <div className="text-[11px] opacity-65 mt-0.5">{hint}</div>}
      </div>
      <span
        aria-hidden="true"
        className="w-10 h-6 rounded-full p-0.5 shrink-0 flex items-center transition-colors"
        style={{
          justifyContent: checked ? "flex-end" : "flex-start",
          backgroundImage: checked ? "var(--lj-glow-grad)" : "none",
          backgroundColor: checked ? "transparent" : "rgba(148,163,184,0.34)",
        }}
      >
        <span className="lj-switch-knob" />
      </span>
    </button>
  );
}

const NAV_LIST: Array<{
  id: StudioSectionId | null;
  label: string;
  jp: string;
  badge: string;
}> = [
  { id: null, label: "Home", jp: "ホーム", badge: "4 Pillars" },
  { id: "bunpo", label: "Bunpo", jp: "文法", badge: "N5·N4" },
  { id: "tango", label: "Tango", jp: "単語", badge: "2 Cards" },
  { id: "dokkai", label: "Dokkai", jp: "読解", badge: "Reading" },
  { id: "choukai", label: "Choukai", jp: "聴解", badge: "Listening" },
];

export function MainSideDrawer({
  isOpen,
  initialView = "menu",
  onClose,
  activeSection,
  onOpenSection,
  isDark,
  onToggleDark,
  mainCore,
  onUpdateCore,
  settings,
  onUpdateSettings,
  onResetAll,
  showFurigana,
  onToggleFurigana,
  explanationLang,
  onChangeLang,
  uiMuted,
  onToggleSound,
  onOpenDownload,
  onReplayIntro,
}: MainSideDrawerProps) {
  const [drawerView, setDrawerView] = useState<"menu" | "settings">(
    initialView
  );

  useEffect(() => {
    if (isOpen) setDrawerView(initialView);
  }, [isOpen, initialView]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const speakSample = () => {
    speakJapanese(
      "日本語の勉強を始めましょう",
      Number(mainCore.speechRate) || 0.92
    );
  };

  return (
    <div
      className={`lj-drawer-root ${isOpen ? "is-open" : ""}`}
      aria-hidden={!isOpen}
    >
      <div onClick={onClose} className="lj-drawer-backdrop" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Nihongo Navigation and Settings"
        className="lj-drawer-panel"
      >
        <div
          className="lj-drawer-head"
          style={{ borderColor: "var(--lj-border)" }}
        >
          {drawerView === "settings" ? (
            <button
              type="button"
              onClick={() => setDrawerView("menu")}
              className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer p-1"
              style={{
                color: "var(--lj-text)",
                background: "transparent",
                border: 0,
              }}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Customize Settings</span>
            </button>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="inline-flex w-7 h-7 rounded-lg items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ backgroundImage: "var(--lj-accent-grad)" }}
              >
                語
              </span>
              <span className="font-semibold text-base truncate">
                Nihongo Studio Menu
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="lj-drawer-card w-9 h-9 rounded-xl inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {drawerView === "menu" ? (
            <>
              <div className="flex flex-col gap-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-65 px-1">
                  Navigation
                </div>
                {NAV_LIST.map((item) => (
                  <button
                    key={String(item.id)}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenSection(item.id);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left text-sm cursor-pointer ${activeSection === item.id ? "lj-seg-btn is-active" : "lj-drawer-card"}`}
                  >
                    <span className="font-medium">
                      {item.label} · {item.jp}
                    </span>
                    <span className="text-xs opacity-75">{item.badge}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setDrawerView("settings")}
                  className="lj-drawer-card w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left text-sm cursor-pointer"
                >
                  <span className="font-semibold">Settings</span>
                  <span className="text-xs opacity-70">Customize ›</span>
                </button>
              </div>

              <div
                className="flex flex-col gap-2 pt-2 border-t"
                style={{ borderColor: "var(--lj-border)" }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-65 px-1">
                  Quick Controls
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onToggleDark}
                    className="lj-drawer-card px-3 py-2.5 rounded-xl text-xs font-medium cursor-pointer"
                  >
                    {isDark ? "Light Mode" : "Dark Mode"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDownload();
                    }}
                    className="lj-drawer-card px-3 py-2.5 rounded-xl text-xs font-medium cursor-pointer"
                  >
                    Download
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-5 pb-4">
              <div className="flex flex-col gap-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
                  Appearance &amp; Theme
                </div>
                <ToggleRow
                  label="Dark Mode"
                  hint="Switch between warm light & rich dark"
                  checked={isDark}
                  onToggle={onToggleDark}
                />

                <div className="lj-drawer-card p-3 rounded-xl flex flex-col gap-2">
                  <div className="text-xs font-semibold">Color Palette</div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ["mocha", "Mocha"],
                        ["indigo", "Indigo"],
                        ["matcha", "Matcha"],
                      ] as Array<[MainCorePalette, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateCore("palette", id)}
                        className={`lj-seg-btn py-2 px-2 rounded-lg text-xs cursor-pointer ${mainCore.palette === id ? "is-active" : ""}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lj-drawer-card p-3 rounded-xl flex flex-col gap-2">
                  <div className="text-xs font-semibold">
                    Memorized &amp; Card Glow
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(
                      [
                        ["blue", "Blue"],
                        ["violet", "Violet"],
                        ["teal", "Teal"],
                        ["amber", "Gold"],
                      ] as Array<[MainCoreGlow, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateCore("glowColor", id)}
                        className={`lj-seg-btn py-1.5 px-1.5 rounded-lg text-[11px] cursor-pointer ${mainCore.glowColor === id ? "is-glow-active" : ""}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <ToggleRow
                  label="Japanese Washi Texture"
                  hint="Subtle paper grain over canvas"
                  checked={mainCore.washiTexture}
                  onToggle={() =>
                    onUpdateCore("washiTexture", !mainCore.washiTexture)
                  }
                />
                <ToggleRow
                  label="Smooth Animations & Glow"
                  hint="Card portal & transition effects"
                  checked={!settings.reducedMotion}
                  onToggle={() =>
                    onUpdateSettings((prev) => ({
                      ...prev,
                      reducedMotion: !prev.reducedMotion,
                    }))
                  }
                />
              </div>

              <div
                className="flex flex-col gap-2.5 pt-3 border-t"
                style={{ borderColor: "var(--lj-border)" }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
                  Layout &amp; Typography
                </div>

                <div className="lj-drawer-card p-3 rounded-xl flex flex-col gap-2">
                  <div className="text-xs font-semibold">
                    Japanese Text Size
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ["compact", "Compact"],
                        ["standard", "Standard"],
                        ["large", "Large"],
                      ] as Array<[JpTextSize, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() =>
                          onUpdateSettings((prev) => ({
                            ...prev,
                            jpTextSize: id,
                          }))
                        }
                        className={`lj-seg-btn py-1.5 px-2 rounded-lg text-xs cursor-pointer ${settings.jpTextSize === id ? "is-active" : ""}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lj-drawer-card p-3 rounded-xl flex flex-col gap-2">
                  <div className="text-xs font-semibold">Card Spacing</div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ["compact", "Compact"],
                        ["comfortable", "Standard"],
                        ["spacious", "Spacious"],
                      ] as Array<[MainCoreDensity, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onUpdateCore("cardDensity", id)}
                        className={`lj-seg-btn py-1.5 px-2 rounded-lg text-xs cursor-pointer ${mainCore.cardDensity === id ? "is-active" : ""}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="flex flex-col gap-2.5 pt-3 border-t"
                style={{ borderColor: "var(--lj-border)" }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
                  Study &amp; Audio
                </div>
                <ToggleRow
                  label="Show Furigana"
                  hint="Display reading above Kanji"
                  checked={showFurigana}
                  onToggle={onToggleFurigana}
                />
                <ToggleRow
                  label="Show Romaji"
                  hint="Display Latin pronunciation guide"
                  checked={settings.showRomaji}
                  onToggle={() =>
                    onUpdateSettings((prev) => ({
                      ...prev,
                      showRomaji: !prev.showRomaji,
                    }))
                  }
                />
                <ToggleRow
                  label="UI Sound Effects"
                  hint="Tap bloom and transition audio"
                  checked={!uiMuted}
                  onToggle={onToggleSound}
                />

                <div className="lj-drawer-card p-3 rounded-xl flex flex-col gap-2">
                  <div className="text-xs font-semibold">
                    Explanation Language
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(
                      [
                        ["all", "All"],
                        ["en", "EN"],
                        ["ur", "اردو"],
                        ["sd", "سنڌي"],
                      ] as Array<[ExplanationLang, string]>
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onChangeLang(id)}
                        className={`lj-seg-btn py-1.5 px-1.5 rounded-lg text-[11px] cursor-pointer ${explanationLang === id ? "is-active" : ""}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lj-drawer-card p-3 rounded-xl flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">
                      Pronunciation Speed
                    </span>
                    <button
                      type="button"
                      onClick={speakSample}
                      className="text-[11px] font-semibold cursor-pointer p-0"
                      style={{
                        color: "var(--lj-accent)",
                        textDecoration: "underline",
                        background: "transparent",
                        border: 0,
                      }}
                    >
                      Test Voice
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        [0.7, "Slow (0.7x)"],
                        [0.92, "Normal"],
                        [1.15, "Fast (1.15x)"],
                      ] as Array<[number, string]>
                    ).map(([rate, label]) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => onUpdateCore("speechRate", rate)}
                        className={`lj-seg-btn py-1.5 px-1.5 rounded-lg text-[11px] cursor-pointer ${Number(mainCore.speechRate) === rate ? "is-active" : ""}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="flex flex-col gap-2 pt-3 border-t"
                style={{ borderColor: "var(--lj-border)" }}
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onReplayIntro();
                  }}
                  className="lj-drawer-card w-full px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Replay Intro Animation
                </button>
                <button
                  type="button"
                  onClick={onResetAll}
                  className="lj-drawer-card w-full px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Reset Settings to Default
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
