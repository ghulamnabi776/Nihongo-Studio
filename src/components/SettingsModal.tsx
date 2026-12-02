import {
  Check,
  Eye,
  Image,
  Layers,
  Moon,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sun,
  Type,
  X,
} from "lucide-react";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { ExplanationLang } from "../types/grammar";
import {
  DEFAULT_APP_SETTINGS,
  GLASS_PRESETS,
  type AppSettings,
  type GlassPreset,
} from "../types/settings";
import { ACCENT_THEME_OPTIONS } from "../utils/settingsTheme";

interface SliderRowProps {
  id: string;
  label: string;
  valueLabel: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  disabled?: boolean;
  onChange: (value: number) => void;
}

function SliderRow({
  id,
  label,
  valueLabel,
  hint,
  value,
  min,
  max,
  step = 1,
  disabled = false,
  onChange,
}: SliderRowProps) {
  return (
    <div className={disabled ? "opacity-45 pointer-events-none" : ""}>
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]"
        >
          {label}
        </label>
        <span className="rounded-md border border-[#DFD3BE] bg-[#F5EDE0]/80 px-2 py-0.5 font-[var(--font-mono)] text-[11px] font-semibold text-[#1D3557] tabular-nums dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#E6B85C]">
          {valueLabel}
        </span>
      </div>
      {hint && (
        <p className="mt-0.5 text-[11px] text-[#5E5245] dark:text-[#9AA8C2]">
          {hint}
        </p>
      )}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#DFD3BE] accent-[#B9382C] dark:bg-[#2A3958] dark:accent-[#E6B85C]"
      />
    </div>
  );
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: Dispatch<SetStateAction<AppSettings>>;
  onResetSettings: () => void;
  isDark: boolean;
  onToggleTheme: (nextDark: boolean) => void;
  showFurigana: boolean;
  onToggleFurigana: (next: boolean) => void;
  explanationLang: ExplanationLang;
  onChangeExplanationLang: (lang: ExplanationLang) => void;
  onReplayIntro?: () => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onResetSettings,
  isDark,
  onToggleTheme,
  showFurigana,
  onToggleFurigana,
  explanationLang,
  onChangeExplanationLang,
  onReplayIntro,
}: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<"glass" | "backdrop" | "study">(
    "glass"
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const applyPreset = (preset: GlassPreset) => {
    onUpdateSettings((prev) => ({
      ...prev,
      glassPreset: preset.id,
      ...preset.values,
    }));
  };

  const updateGlassField = <K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) => {
    onUpdateSettings((prev) => ({
      ...prev,
      glassPreset: "custom",
      [key]: value,
    }));
  };

  const isDefault =
    JSON.stringify(settings) === JSON.stringify(DEFAULT_APP_SETTINGS);

  const tabs = [
    { id: "glass" as const, label: "Glass & Blur", icon: Layers },
    { id: "backdrop" as const, label: "Background & Theme", icon: Image },
    { id: "study" as const, label: "Study & Text", icon: Type },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/20 p-3 sm:p-5 dark:bg-[#060911]/45"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop flex max-h-[90vh] w-full max-w-[660px] flex-col overflow-hidden rounded-2xl border border-white/65 bg-[#FAF4E8]/88 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#131B2C]/88"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DFD3BE]/80 px-5 py-4 sm:px-6 dark:border-[#28354F]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#B9382C]/25 bg-[#B9382C]/10 text-[#B9382C] dark:border-[#E6B85C]/30 dark:bg-[#E6B85C]/15 dark:text-[#E6B85C]">
              <SlidersHorizontal className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2
                  id="settings-modal-title"
                  className="font-[var(--font-display)] text-lg font-semibold text-[#1F1A17] sm:text-xl dark:text-[#F4EFE6]"
                >
                  Studio Settings
                </h2>
                <span className="rounded-md border border-[#DFD3BE] bg-white/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#5E5245] dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#E6B85C]">
                  {settings.glassPreset === "custom"
                    ? "Custom Glass"
                    : GLASS_PRESETS.find((p) => p.id === settings.glassPreset)
                        ?.name}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#5E5245] dark:text-[#B4C0D4]">
                Live controls — adjust blur, glass transparency, background &amp;
                study options
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="cursor-pointer flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D5C7B0] bg-white/60 text-[#5E5245] transition-colors hover:bg-white hover:text-[#1F1A17] dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#B4C0D4] dark:hover:text-[#F4EFE6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-[#DFD3BE]/70 bg-[#EFE5D3]/50 px-5 py-2.5 sm:px-6 dark:border-[#28354F] dark:bg-[#0E1524]/60">
          <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#DFD3BE]/80 bg-[#FAF4E8]/60 p-1 dark:border-[#28354F] dark:bg-[#172033]/80">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors ${isActive ? "bg-white text-[#1F1A17] shadow-xs dark:bg-[#2A3958] dark:text-[#F4EFE6] dark:shadow-none" : "text-[#5E5245] hover:text-[#1F1A17] dark:text-[#B4C0D4] dark:hover:text-[#F4EFE6]"}`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {activeTab === "glass" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6B5C] dark:text-[#8C9AB3]">
                  Glass Style Presets
                </h3>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {GLASS_PRESETS.map((preset) => {
                    const active = settings.glassPreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset)}
                        className={`cursor-pointer flex items-start gap-3 rounded-xl border p-3 text-left transition-colors ${active ? "border-[#1D3557] bg-[#1D3557]/[0.07] dark:border-[#E6B85C] dark:bg-[#E6B85C]/[0.1]" : "border-[#DFD3BE] bg-white/55 hover:bg-white/80 dark:border-[#28354F] dark:bg-[#172033]/75 dark:hover:bg-[#1E2940]"}`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D5C7B0] bg-[#FAF4E8] font-[var(--font-jp)] text-xs font-bold text-[#B9382C] dark:border-[#2E3C59] dark:bg-[#131B2C] dark:text-[#E6B85C]">
                          {preset.jpName}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                              {preset.name}
                            </span>
                            {active && (
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#1D3557] dark:text-[#E6B85C]" />
                            )}
                          </div>
                          <p className="mt-0.5 text-[11px] leading-snug text-[#5E5245] dark:text-[#9AA8C2]">
                            {preset.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 rounded-xl border border-[#DFD3BE]/80 bg-white/45 p-4 dark:border-[#28354F] dark:bg-[#172033]/60">
                <SliderRow
                  id="slider-glass-blur"
                  label="Glass Blur Intensity"
                  valueLabel={`${settings.glassBlur}px`}
                  hint="Controls frosted backdrop blur behind cards, header, and filter boxes"
                  value={settings.glassBlur}
                  min={0}
                  max={28}
                  onChange={(v) => updateGlassField("glassBlur", v)}
                />
                <SliderRow
                  id="slider-glass-opacity"
                  label="Glass Surface Opacity"
                  valueLabel={`${settings.glassOpacity}%`}
                  hint="Lower = ultra-transparent glass; higher = solid readable paper"
                  value={settings.glassOpacity}
                  min={20}
                  max={96}
                  onChange={(v) => updateGlassField("glassOpacity", v)}
                />
                <SliderRow
                  id="slider-glass-border"
                  label="Glass Border Edge Glow"
                  valueLabel={`${settings.glassBorderOpacity}%`}
                  hint="Brightness of frosted white edge highlights around cards & squares"
                  value={settings.glassBorderOpacity}
                  min={0}
                  max={100}
                  onChange={(v) => updateGlassField("glassBorderOpacity", v)}
                />
                <SliderRow
                  id="slider-glass-saturation"
                  label="Backdrop Color Vibrancy (Saturation)"
                  valueLabel={`${settings.glassSaturation}%`}
                  hint="Enhances sakura & pagoda colors glowing through frosted panels"
                  value={settings.glassSaturation}
                  min={80}
                  max={180}
                  step={5}
                  onChange={(v) => updateGlassField("glassSaturation", v)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6B5C] dark:text-[#8C9AB3]">
                    Corner Roundness
                  </h3>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: "sharp", label: "Sharp" },
                        { id: "classic", label: "Classic" },
                        { id: "soft", label: "Soft" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onUpdateSettings((prev) => ({
                            ...prev,
                            cornerStyle: opt.id,
                          }))
                        }
                        className={`cursor-pointer rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${settings.cornerStyle === opt.id ? "border-[#1D3557] bg-[#1D3557]/10 text-[#1D3557] font-semibold dark:border-[#E6B85C] dark:bg-[#E6B85C]/15 dark:text-[#E6B85C]" : "border-[#DFD3BE] bg-white/55 text-[#5E5245] hover:text-[#1F1A17] dark:border-[#28354F] dark:bg-[#172033]/75 dark:text-[#B4C0D4]"}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6B5C] dark:text-[#8C9AB3]">
                    Glass Shadow Depth
                  </h3>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: "flat", label: "Flat" },
                        { id: "subtle", label: "Subtle" },
                        { id: "elevated", label: "Deep" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateGlassField("shadowDepth", opt.id)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${settings.shadowDepth === opt.id ? "border-[#1D3557] bg-[#1D3557]/10 text-[#1D3557] font-semibold dark:border-[#E6B85C] dark:bg-[#E6B85C]/15 dark:text-[#E6B85C]" : "border-[#DFD3BE] bg-white/55 text-[#5E5245] hover:text-[#1F1A17] dark:border-[#28354F] dark:bg-[#172033]/75 dark:text-[#B4C0D4]"}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "backdrop" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6B5C] dark:text-[#8C9AB3]">
                  Japanese Theme Mode
                </h3>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onToggleTheme(false)}
                    className={`cursor-pointer flex items-center gap-2.5 rounded-xl border p-3 text-left transition-colors ${!isDark ? "border-[#1D3557] bg-[#1D3557]/[0.07]" : "border-[#DFD3BE] bg-white/55 hover:bg-white/80 dark:border-[#28354F] dark:bg-[#172033]/75"}`}
                  >
                    <Sun className="h-4 w-4 text-[#B9382C]" />
                    <div>
                      <div className="text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                        Kyoto Washi (Light)
                      </div>
                      <div className="text-[11px] text-[#5E5245] dark:text-[#9AA8C2]">
                        Warm cream paper &amp; ink
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleTheme(true)}
                    className={`cursor-pointer flex items-center gap-2.5 rounded-xl border p-3 text-left transition-colors ${isDark ? "border-[#1D3557] bg-[#1D3557]/[0.07] dark:border-[#E6B85C] dark:bg-[#E6B85C]/[0.12]" : "border-[#DFD3BE] bg-white/55 hover:bg-white/80 dark:border-[#28354F] dark:bg-[#172033]/75"}`}
                  >
                    <Moon className="h-4 w-4 text-[#E6B85C]" />
                    <div>
                      <div className="text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                        Edo Aizome (Dark)
                      </div>
                      <div className="text-[11px] text-[#5E5245] dark:text-[#9AA8C2]">
                        Indigo night &amp; warm gold
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6B5C] dark:text-[#8C9AB3]">
                  Primary Action Accent
                </h3>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {ACCENT_THEME_OPTIONS.map((accent) => {
                    const active = settings.accentTheme === accent.id;
                    return (
                      <button
                        key={accent.id}
                        type="button"
                        onClick={() =>
                          onUpdateSettings((prev) => ({
                            ...prev,
                            accentTheme: accent.id,
                          }))
                        }
                        className={`cursor-pointer flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors ${active ? "border-[#1D3557] bg-[#1D3557]/[0.08] dark:border-[#E6B85C] dark:bg-[#E6B85C]/[0.12]" : "border-[#DFD3BE] bg-white/55 hover:bg-white/80 dark:border-[#28354F] dark:bg-[#172033]/75"}`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 rounded-full border border-white/60 shadow-2xs"
                          style={{ backgroundColor: accent.swatch }}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                            {accent.label}
                          </div>
                          <div className="text-[10px] text-[#5E5245] dark:text-[#9AA8C2]">
                            {accent.jpLabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 rounded-xl border border-[#DFD3BE]/80 bg-white/45 p-4 dark:border-[#28354F] dark:bg-[#172033]/60">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                      Show Japanese Cultural Photo
                    </div>
                    <p className="text-[11px] text-[#5E5245] dark:text-[#9AA8C2]">
                      Toggle pagoda &amp; sakura background illustration
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.showBgImage}
                    onClick={() =>
                      onUpdateSettings((prev) => ({
                        ...prev,
                        showBgImage: !prev.showBgImage,
                      }))
                    }
                    className={`cursor-pointer relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${settings.showBgImage ? "border-[#2A6B4E] bg-[#2A6B4E] dark:border-[#4CC38A] dark:bg-[#4CC38A]" : "border-[#D5C7B0] bg-[#DFD3BE] dark:border-[#2E3C59] dark:bg-[#1E2940]"}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${settings.showBgImage ? "translate-x-5.5" : "translate-x-1"}`}
                    />
                  </button>
                </div>

                <SliderRow
                  id="slider-bg-visibility"
                  label="Background Photo Visibility"
                  valueLabel={`${settings.bgVisibility}%`}
                  hint="Higher = brighter, more vivid pagoda & cherry blossoms"
                  value={settings.bgVisibility}
                  min={15}
                  max={100}
                  disabled={!settings.showBgImage}
                  onChange={(v) =>
                    onUpdateSettings((prev) => ({ ...prev, bgVisibility: v }))
                  }
                />
                <SliderRow
                  id="slider-bg-blur"
                  label="Background Photo Blur (Depth)"
                  valueLabel={`${settings.bgBlur}px`}
                  hint="Soften the photo itself for extra calm focus"
                  value={settings.bgBlur}
                  min={0}
                  max={12}
                  disabled={!settings.showBgImage}
                  onChange={(v) =>
                    onUpdateSettings((prev) => ({ ...prev, bgBlur: v }))
                  }
                />
                <SliderRow
                  id="slider-bg-wash"
                  label="Background Soft Tint / Fadedness"
                  valueLabel={`${settings.bgWashOpacity}%`}
                  hint="Controls the warm washi / indigo haze over the photo"
                  value={settings.bgWashOpacity}
                  min={0}
                  max={65}
                  disabled={!settings.showBgImage}
                  onChange={(v) =>
                    onUpdateSettings((prev) => ({ ...prev, bgWashOpacity: v }))
                  }
                />
              </div>

              {onReplayIntro && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#DFD3BE]/80 bg-white/45 p-4 dark:border-[#28354F] dark:bg-[#172033]/60">
                  <div>
                    <div className="text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                      Welcome Intro Transition
                    </div>
                    <p className="text-[11px] text-[#5E5245] dark:text-[#9AA8C2]">
                      Replay the Japanese gateway intro and Shoji Enter sequence
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onReplayIntro}
                    className="cursor-pointer inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-[#D5C7B0] bg-white/75 px-3.5 text-xs font-semibold text-[#1F1A17] transition-colors hover:bg-white dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#E6B85C] dark:hover:bg-[#263552]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Replay Intro</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "study" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6B5C] dark:text-[#8C9AB3]">
                  Default Explanation Language
                </h3>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(
                    [
                      { id: "all", label: "All (3 Langs)" },
                      { id: "en", label: "English" },
                      { id: "ur", label: "اردو (Urdu)" },
                      { id: "sd", label: "سنڌي (Sindhi)" },
                    ] as const
                  ).map((lang) => (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => onChangeExplanationLang(lang.id)}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${explanationLang === lang.id ? "border-[#1D3557] bg-[#1D3557]/10 text-[#1D3557] font-semibold dark:border-[#E6B85C] dark:bg-[#E6B85C]/15 dark:text-[#E6B85C]" : "border-[#DFD3BE] bg-white/55 text-[#5E5245] hover:text-[#1F1A17] dark:border-[#28354F] dark:bg-[#172033]/75 dark:text-[#B4C0D4]"}`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#7A6B5C] dark:text-[#8C9AB3]">
                  Japanese Text Size (Kanji &amp; Examples)
                </h3>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(
                    [
                      { id: "compact", label: "Compact (92%)" },
                      { id: "standard", label: "Standard (100%)" },
                      { id: "large", label: "Large (112%)" },
                      { id: "xlarge", label: "XL (124%)" },
                    ] as const
                  ).map((sz) => (
                    <button
                      key={sz.id}
                      type="button"
                      onClick={() =>
                        onUpdateSettings((prev) => ({
                          ...prev,
                          jpTextSize: sz.id,
                        }))
                      }
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${settings.jpTextSize === sz.id ? "border-[#1D3557] bg-[#1D3557]/10 text-[#1D3557] font-semibold dark:border-[#E6B85C] dark:bg-[#E6B85C]/15 dark:text-[#E6B85C]" : "border-[#DFD3BE] bg-white/55 text-[#5E5245] hover:text-[#1F1A17] dark:border-[#28354F] dark:bg-[#172033]/75 dark:text-[#B4C0D4]"}`}
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3.5 rounded-xl border border-[#DFD3BE]/80 bg-white/45 p-4 dark:border-[#28354F] dark:bg-[#172033]/60">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Eye className="mt-0.5 h-4 w-4 text-[#1D3557] dark:text-[#7AA7F9]" />
                    <div>
                      <div className="text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                        Furigana Readings (振り仮名)
                      </div>
                      <p className="text-[11px] text-[#5E5245] dark:text-[#9AA8C2]">
                        Show small hiragana pronunciation above kanji in examples
                        &amp; quizzes
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showFurigana}
                    onClick={() => onToggleFurigana(!showFurigana)}
                    className={`cursor-pointer relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${showFurigana ? "border-[#2A6B4E] bg-[#2A6B4E] dark:border-[#4CC38A] dark:bg-[#4CC38A]" : "border-[#D5C7B0] bg-[#DFD3BE] dark:border-[#2E3C59] dark:bg-[#1E2940]"}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${showFurigana ? "translate-x-5.5" : "translate-x-1"}`}
                    />
                  </button>
                </div>

                <div className="border-t border-[#DFD3BE]/60 pt-3.5 dark:border-[#28354F] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                      Show Romaji Pronunciation
                    </div>
                    <p className="text-[11px] text-[#5E5245] dark:text-[#9AA8C2]">
                      Display Latin romaji readings in grammar headers, examples
                      &amp; flashcards
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.showRomaji}
                    onClick={() =>
                      onUpdateSettings((prev) => ({
                        ...prev,
                        showRomaji: !prev.showRomaji,
                      }))
                    }
                    className={`cursor-pointer relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${settings.showRomaji ? "border-[#2A6B4E] bg-[#2A6B4E] dark:border-[#4CC38A] dark:bg-[#4CC38A]" : "border-[#D5C7B0] bg-[#DFD3BE] dark:border-[#2E3C59] dark:bg-[#1E2940]"}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${settings.showRomaji ? "translate-x-5.5" : "translate-x-1"}`}
                    />
                  </button>
                </div>

                <div className="border-t border-[#DFD3BE]/60 pt-3.5 dark:border-[#28354F] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#1F1A17] dark:text-[#F4EFE6]">
                      Reduced Motion
                    </div>
                    <p className="text-[11px] text-[#5E5245] dark:text-[#9AA8C2]">
                      Disable UI transitions for instant snappy switching
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.reducedMotion}
                    onClick={() =>
                      onUpdateSettings((prev) => ({
                        ...prev,
                        reducedMotion: !prev.reducedMotion,
                      }))
                    }
                    className={`cursor-pointer relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${settings.reducedMotion ? "border-[#2A6B4E] bg-[#2A6B4E] dark:border-[#4CC38A] dark:bg-[#4CC38A]" : "border-[#D5C7B0] bg-[#DFD3BE] dark:border-[#2E3C59] dark:bg-[#1E2940]"}`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${settings.reducedMotion ? "translate-x-5.5" : "translate-x-1"}`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#DFD3BE]/80 bg-[#F5EDE0]/80 px-5 py-3.5 sm:px-6 dark:border-[#28354F] dark:bg-[#0E1524]/80">
          <button
            type="button"
            disabled={isDefault}
            onClick={onResetSettings}
            className="cursor-pointer inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#D5C7B0] bg-white/70 px-3.5 text-xs font-medium text-[#5E5245] transition-colors hover:bg-white hover:text-[#1F1A17] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2E3C59] dark:bg-[#1E2940] dark:text-[#B4C0D4] dark:hover:text-[#F4EFE6]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="accent-primary-btn cursor-pointer inline-flex h-9 items-center gap-1.5 rounded-xl px-5 text-xs font-semibold shadow-xs transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
