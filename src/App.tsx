import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { CardPortalOverlay } from "./components/CardPortalOverlay";
import { ChoukaiStudio } from "./components/ChoukaiStudio";
import { DokkaiStudio } from "./components/DokkaiStudio";
import { DownloadModal } from "./components/DownloadModal";
import { EmbeddedSubAppView } from "./components/EmbeddedSubAppView";
import { HeroSection } from "./components/HeroSection";
import { InspireSection } from "./components/InspireSection";
import { IntroCurtain } from "./components/IntroCurtain";
import { MainSideDrawer } from "./components/MainSideDrawer";
import { PillarGridSection } from "./components/PillarGridSection";
import { QuickSearchModal } from "./components/QuickSearchModal";
import { SettingsModal } from "./components/SettingsModal";
import { StudioFooter } from "./components/StudioFooter";
import { StudioHeader } from "./components/StudioHeader";
import { SubSectionHeader } from "./components/SubSectionHeader";
import { TangoStudio } from "./components/TangoStudio";
import { ALL_GRAMMAR_RULES } from "./data/allGrammar";
import { SECTION_MEDIA } from "./data/scenes";
import {
  BUNPO_SUBAPP,
  CHOUKAI_SUBAPP,
  CHOUKAI_TRACKS,
  DOKKAI_PASSAGES,
  PILLAR_CARDS,
  TANGO_SUBAPPS,
} from "./data/studyContent";
import type { ExplanationLang } from "./types/grammar";
import type { StudyProgress } from "./types/progress";
import { DEFAULT_APP_SETTINGS, type AppSettings } from "./types/settings";
import type {
  BunpoView,
  CardPortalTransition,
  ChoukaiSubAppTarget,
  StudioSectionId,
  TangoSubAppId,
} from "./types/studio";
import { getPS5AudioEngine, spawnButtonBloom } from "./utils/audioEngine";
import {
  applySettingsToDocument,
  DEFAULT_MAIN_CORE,
  FURIGANA_STORAGE_KEY,
  LANG_STORAGE_KEY,
  loadAppSettings,
  loadMainCoreSettings,
  loadProgress,
  MAIN_CORE_KEY,
  SELECTED_RULES_STORAGE_KEY,
  SETTINGS_STORAGE_KEY,
  THEME_STORAGE_KEY,
} from "./utils/settingsTheme";
import {
  formatCleanPattern,
  setGlobalSpeechRate,
  speakJapanese,
  stopJapaneseSpeech,
} from "./utils/speech";

function loadSelectedPracticeIds(): string[] {
  try {
    const saved = localStorage.getItem(SELECTED_RULES_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<StudioSectionId | null>(
    null
  );
  const [tangoSubApp, setTangoSubApp] = useState<TangoSubAppId | null>(null);
  const [choukaiTarget, setChoukaiTarget] =
    useState<ChoukaiSubAppTarget | null>(null);
  const [bunpoTargetRuleId, setBunpoTargetRuleId] = useState<string | null>(
    null
  );
  const [dokkaiTargetStoryId, setDokkaiTargetStoryId] = useState<string | null>(
    null
  );

  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [activeStripIdx, setActiveStripIdx] = useState(0);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [quickSearchQuery, setQuickSearchQuery] = useState("");
  const [inspirePlaying, setInspirePlaying] = useState(false);

  const [progress, setProgress] = useState<StudyProgress>(loadProgress);
  const [selectedPracticeRuleIds, setSelectedPracticeRuleIds] = useState<
    string[]
  >(loadSelectedPracticeIds);

  const [showFurigana, setShowFurigana] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(FURIGANA_STORAGE_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });
  const [explanationLang, setExplanationLang] = useState<ExplanationLang>(
    () => {
      try {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        if (
          saved === "all" ||
          saved === "en" ||
          saved === "ur" ||
          saved === "sd"
        ) {
          return saved;
        }
        return "all";
      } catch {
        return "all";
      }
    }
  );

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === null ? true : saved === "dark";
    } catch {
      return true;
    }
  });
  const [settings, setSettings] = useState<AppSettings>(loadAppSettings);
  const [mainCore, setMainCore] = useState(loadMainCoreSettings);

  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [mainDrawerOpen, setMainDrawerOpen] = useState(false);
  const [mainDrawerInitialView, setMainDrawerInitialView] = useState<
    "menu" | "settings"
  >("menu");

  const [introState, setIntroState] = useState<"visible" | "entering" | "done">(
    "visible"
  );
  const [uiMuted, setUiMuted] = useState<boolean>(() => {
    const e = getPS5AudioEngine();
    return e ? e.isMuted() : false;
  });

  const [cardTransition, setCardTransition] =
    useState<CardPortalTransition | null>(null);
  const transitionTimersRef = useRef<number[]>([]);
  const portalIframePendingRef = useRef(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const refreshStudyData = useCallback(() => {
    setProgress(loadProgress());
    setSelectedPracticeRuleIds(loadSelectedPracticeIds());
  }, []);

  useEffect(() => {
    const onSync = () => refreshStudyData();
    window.addEventListener("focus", onSync);
    window.addEventListener("storage", onSync);
    return () => {
      window.removeEventListener("focus", onSync);
      window.removeEventListener("storage", onSync);
    };
  }, [refreshStudyData]);

  useEffect(() => {
    try {
      localStorage.setItem(FURIGANA_STORAGE_KEY, String(showFurigana));
    } catch {
      // Ignore storage errors
    }
  }, [showFurigana]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, explanationLang);
    } catch {
      // Ignore storage errors
    }
  }, [explanationLang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    applySettingsToDocument(settings, isDark);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings, isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(MAIN_CORE_KEY, JSON.stringify(mainCore));
    } catch {
      // Ignore storage errors
    }
    const root = document.documentElement;
    if (mainCore.palette) {
      root.setAttribute("data-palette", mainCore.palette);
    } else {
      root.removeAttribute("data-palette");
    }
    root.setAttribute("data-glow", mainCore.glowColor || "blue");
    root.setAttribute("data-washi", mainCore.washiTexture ? "on" : "off");
    root.setAttribute("data-density", mainCore.cardDensity || "comfortable");
    setGlobalSpeechRate(Number(mainCore.speechRate) || 0.92);
  }, [mainCore]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-font-scale", settings.jpTextSize || "standard");
    root.setAttribute("data-motion", settings.reducedMotion ? "off" : "on");
  }, [settings.jpTextSize, settings.reducedMotion]);

  const clearPortalTimers = useCallback(() => {
    transitionTimersRef.current.forEach((id) => window.clearTimeout(id));
    transitionTimersRef.current = [];
  }, []);

  useEffect(() => clearPortalTimers, [clearPortalTimers]);

  const releasePortalOut = useCallback(() => {
    if (!portalIframePendingRef.current) return;
    portalIframePendingRef.current = false;
    setCardTransition((prev) => (prev ? { ...prev, phase: "out" } : null));
    const tDone = window.setTimeout(() => setCardTransition(null), 340);
    transitionTimersRef.current.push(tDone);
  }, []);

  const getClickOrigin = (ev?: ReactMouseEvent<HTMLElement>) => {
    try {
      const el = ev?.currentTarget;
      if (el && typeof el.getBoundingClientRect === "function") {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          return {
            x: Math.round(r.left + r.width / 2),
            y: Math.round(r.top + r.height / 2),
          };
        }
      }
    } catch {
      // Ignore DOM measurement failure
    }
    return {
      x: typeof window !== "undefined" ? Math.round(window.innerWidth / 2) : 640,
      y:
        typeof window !== "undefined"
          ? Math.round(window.innerHeight / 2)
          : 400,
    };
  };

  const openSection = useCallback(
    (
      sectionId: StudioSectionId | null,
      _bunpoView?: BunpoView,
      ev?: ReactMouseEvent<HTMLElement>,
      ruleId?: string | null,
      storyId?: string | null
    ) => {
      clearPortalTimers();
      portalIframePendingRef.current = false;
      stopJapaneseSpeech();
      setInspirePlaying(false);

      const applyTarget = () => {
        setTangoSubApp(null);
        setChoukaiTarget(null);
        setBunpoTargetRuleId(sectionId === "bunpo" ? ruleId || null : null);
        setDokkaiTargetStoryId(sectionId === "dokkai" ? storyId || null : null);
        setActiveSection(sectionId);
        if (sectionId === null) {
          refreshStudyData();
        }
        window.scrollTo({ top: 0, behavior: "auto" });
      };

      if (settings.reducedMotion) {
        setCardTransition(null);
        applyTarget();
        return;
      }

      const cardMeta = PILLAR_CARDS.find((c) => c.id === sectionId);
      const meta = cardMeta || {
        id: "home" as const,
        title: "LEARN JAPANESE",
        jp: "日本語スタジオ",
        subtitle: "Returning to Study Pillars",
        image: SECTION_MEDIA.toriiMistLake,
      };
      const sealMap: Record<string, string> = {
        bunpo: "文法 · GRAMMAR",
        tango: "単語 · LEXICON",
        dokkai: "読解 · READING",
        choukai: "聴解 · AUDIO",
        home: "日本語 · HOME",
      };
      const origin = getClickOrigin(ev);
      const isEmbedTarget = sectionId === "bunpo";
      const closeMs = sectionId === null ? 210 : 270;

      setCardTransition({
        phase: "in",
        title: meta.title,
        jp: meta.jp,
        subtitle: meta.subtitle,
        seal: sealMap[meta.id] || "日本語スタジオ",
        image: meta.image,
        ox: origin.x,
        oy: origin.y,
      });

      const t1 = window.setTimeout(() => {
        applyTarget();
        if (isEmbedTarget) {
          portalIframePendingRef.current = true;
          const tCap = window.setTimeout(() => releasePortalOut(), 360);
          transitionTimersRef.current.push(tCap);
        } else {
          setCardTransition((prev) =>
            prev ? { ...prev, phase: "out" } : null
          );
          const t2 = window.setTimeout(() => setCardTransition(null), 340);
          transitionTimersRef.current.push(t2);
        }
      }, closeMs);

      transitionTimersRef.current = [t1];
    },
    [settings.reducedMotion, clearPortalTimers, releasePortalOut, refreshStudyData]
  );

  const openTangoSubApp = useCallback(
    (subId: TangoSubAppId, ev?: ReactMouseEvent<HTMLElement>) => {
      clearPortalTimers();
      portalIframePendingRef.current = false;

      const applySub = () => {
        setTangoSubApp(subId);
        window.scrollTo({ top: 0, behavior: "auto" });
      };

      if (settings.reducedMotion) {
        setCardTransition(null);
        applySub();
        return;
      }

      const meta =
        TANGO_SUBAPPS.find((c) => c.id === subId) || TANGO_SUBAPPS[0];
      const sealMap: Record<TangoSubAppId, string> = {
        kanjikaku: "漢字 · STROKE STUDIO",
        core2000: "語彙 · CORE 2000",
      };
      const origin = getClickOrigin(ev);

      setCardTransition({
        phase: "in",
        title: meta.title,
        jp: meta.jp,
        subtitle: meta.subtitle,
        seal: sealMap[meta.id] || "単語スタジオ",
        image: meta.image,
        ox: origin.x,
        oy: origin.y,
      });

      const t1 = window.setTimeout(() => {
        applySub();
        portalIframePendingRef.current = true;
        const tCap = window.setTimeout(() => releasePortalOut(), 360);
        transitionTimersRef.current.push(tCap);
      }, 265);

      transitionTimersRef.current = [t1];
    },
    [settings.reducedMotion, clearPortalTimers, releasePortalOut]
  );

  const openChoukaiSubApp = useCallback(
    (
      target: ChoukaiSubAppTarget,
      meta: {
        title: string;
        jp: string;
        subtitle: string;
        image: string;
        seal: string;
      },
      ev?: ReactMouseEvent<HTMLElement>
    ) => {
      clearPortalTimers();
      portalIframePendingRef.current = false;
      stopJapaneseSpeech();

      const applySub = () => {
        setChoukaiTarget(target);
        window.scrollTo({ top: 0, behavior: "auto" });
      };

      if (settings.reducedMotion) {
        setCardTransition(null);
        applySub();
        return;
      }

      const origin = getClickOrigin(ev);

      setCardTransition({
        phase: "in",
        title: meta.title,
        jp: meta.jp,
        subtitle: meta.subtitle,
        seal: meta.seal,
        image: meta.image,
        ox: origin.x,
        oy: origin.y,
      });

      const t1 = window.setTimeout(() => {
        applySub();
        portalIframePendingRef.current = true;
        const tCap = window.setTimeout(() => releasePortalOut(), 360);
        transitionTimersRef.current.push(tCap);
      }, 265);

      transitionTimersRef.current = [t1];
    },
    [settings.reducedMotion, clearPortalTimers, releasePortalOut]
  );

  const toggleGlobalAudio = useCallback(() => {
    const e = getPS5AudioEngine();
    if (!e) return;
    const next = !uiMuted;
    setUiMuted(next);
    e.setMuted(next, false, 0);
    if (!next) e.playUiTap(true);
  }, [uiMuted]);

  const handleOpenDownload = useCallback(() => {
    refreshStudyData();
    setDownloadModalOpen(true);
  }, [refreshStudyData]);

  const handleRestoredBackup = useCallback(
    (nextProgress: StudyProgress, nextSelectedIds: string[]) => {
      setProgress(nextProgress);
      setSelectedPracticeRuleIds(nextSelectedIds);
    },
    []
  );

  useEffect(() => {
    const eng = getPS5AudioEngine();

    const onGlobalPointer = (ev: PointerEvent) => {
      const target = ev.target as Element | null;
      const tgt =
        target && typeof target.closest === "function"
          ? target.closest(
              "button, a, [role='button'], .lj-pillar-card, .lj-thumb-card"
            )
          : null;
      if (!tgt) return;
      spawnButtonBloom(tgt);
      if (
        introState !== "visible" &&
        eng &&
        (tgt as HTMLElement).dataset.audioToggle !== "true"
      ) {
        const isPrimary =
          tgt.classList.contains("lj-pillar-card") ||
          tgt.classList.contains("lj-thumb-card") ||
          tgt.classList.contains("lj-hero-cta") ||
          tgt.classList.contains("kyoto-enter-cta");
        eng.playUiTap(isPrimary);
      }
    };

    const onGlobalKey = (ev: KeyboardEvent) => {
      if (ev.key === "Enter" || ev.key === " ") {
        const target = ev.target as Element | null;
        const tgt =
          target && typeof target.closest === "function"
            ? target.closest("button, a, [role='button']")
            : null;
        if (tgt) {
          spawnButtonBloom(tgt);
          if (
            introState !== "visible" &&
            eng &&
            (tgt as HTMLElement).dataset.audioToggle !== "true"
          ) {
            eng.playUiTap(false);
          }
        }
      }
    };

    document.addEventListener("pointerdown", onGlobalPointer, {
      passive: true,
      capture: true,
    });
    document.addEventListener("keydown", onGlobalKey, {
      passive: true,
      capture: true,
    });

    return () => {
      document.removeEventListener("pointerdown", onGlobalPointer, {
        capture: true,
      });
      document.removeEventListener("keydown", onGlobalKey, {
        capture: true,
      });
    };
  }, [introState]);

  const handleResetSettings = useCallback(() => {
    setSettings(DEFAULT_APP_SETTINGS);
    setShowFurigana(true);
    setExplanationLang("all");
  }, []);

  const handleToggleInspirePlay = useCallback(() => {
    if (inspirePlaying) {
      stopJapaneseSpeech();
      setInspirePlaying(false);
      return;
    }
    setInspirePlaying(true);
    speakJapanese(
      "継続は力なり。毎日の小さな一歩が、あなたの日本語を未来へつなぎます。",
      0.92,
      () => setInspirePlaying(false)
    );
  }, [inspirePlaying]);

  const quickSearchResults = useMemo(() => {
    const q = quickSearchQuery.trim().toLowerCase();
    if (!q) return ALL_GRAMMAR_RULES.slice(0, 6);
    return ALL_GRAMMAR_RULES.filter(
      (r) =>
        formatCleanPattern(r.pattern).toLowerCase().includes(q) ||
        r.meaning.toLowerCase().includes(q) ||
        (r.romaji || "").toLowerCase().includes(q) ||
        r.kana.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [quickSearchQuery]);

  const navItems = useMemo(
    () => [
      {
        id: "home",
        label: "HOME",
        isActive: activeSection === null,
        onClick: () => openSection(null),
      },
      {
        id: "bunpo",
        label: "BUNPO",
        isActive: activeSection === "bunpo",
        onClick: () => openSection("bunpo", "directory"),
      },
      {
        id: "tango",
        label: "TANGO",
        isActive: activeSection === "tango",
        onClick: () => openSection("tango"),
      },
      {
        id: "dokkai",
        label: "DOKKAI",
        isActive: activeSection === "dokkai",
        onClick: () => openSection("dokkai"),
      },
      {
        id: "choukai",
        label: "CHOUKAI",
        isActive: activeSection === "choukai",
        onClick: () => openSection("choukai"),
      },
    ],
    [activeSection, openSection]
  );

  const shellClass = `lj-app-shell ${introState === "visible" ? "lj-app-shell--hidden" : "lj-app-shell--entering"}`;

  const embeddedApp = useMemo(() => {
    if (activeSection === "bunpo") {
      const ruleQuery = bunpoTargetRuleId
        ? `?rule=${encodeURIComponent(bunpoTargetRuleId)}`
        : "";
      return {
        key: `${BUNPO_SUBAPP.id}-${bunpoTargetRuleId || "default"}`,
        src: `${BUNPO_SUBAPP.url}${ruleQuery}`,
        title: BUNPO_SUBAPP.badgeLabel,
      };
    }
    if (activeSection === "tango" && tangoSubApp) {
      const found =
        TANGO_SUBAPPS.find((a) => a.id === tangoSubApp) || TANGO_SUBAPPS[0];
      return {
        key: found.id,
        src: found.url,
        title: found.badgeLabel,
      };
    }
    if (activeSection === "choukai" && choukaiTarget) {
      const params = new URLSearchParams();
      if (choukaiTarget.level) params.set("level", choukaiTarget.level);
      if (choukaiTarget.trackId) params.set("track", choukaiTarget.trackId);
      const qs = params.toString();
      return {
        key: `choukai-${qs || "all"}`,
        src: qs ? `${CHOUKAI_SUBAPP.url}?${qs}` : CHOUKAI_SUBAPP.url,
        title: CHOUKAI_SUBAPP.badgeLabel,
      };
    }
    return null;
  }, [activeSection, tangoSubApp, choukaiTarget, bunpoTargetRuleId]);

  return (
    <>
      {introState === "visible" ? (
        <div style={{ minHeight: "100vh", backgroundColor: "#05070b" }} />
      ) : embeddedApp ? (
        <EmbeddedSubAppView
          appKey={embeddedApp.key}
          src={embeddedApp.src}
          title={embeddedApp.title}
          onBackHome={() => {
            if (activeSection === "choukai" && choukaiTarget) {
              setChoukaiTarget(null);
              refreshStudyData();
            } else {
              openSection(null);
            }
          }}
          onFrameReady={releasePortalOut}
        />
      ) : activeSection !== null && activeSection !== "bunpo" ? (
        <div
          className={`min-h-screen flex flex-col lj-studio-reveal lj-theme-shell ${
            activeSection === "dokkai" ? "ns-dokkai-bg" : ""
          }`}
        >
          <StudioHeader
            mode="sub"
            navItems={navItems}
            uiMuted={uiMuted}
            onOpenMenu={() => {
              setMainDrawerInitialView("menu");
              setMainDrawerOpen(true);
            }}
            onOpenSettings={() => {
              setMainDrawerInitialView("settings");
              setMainDrawerOpen(true);
            }}
            onOpenDownload={handleOpenDownload}
            onToggleAudio={toggleGlobalAudio}
            onBackToCards={() => openSection(null)}
          />

          <main className="flex-1" style={{ padding: "2.5rem 0 4rem" }}>
            <SubSectionHeader section={activeSection} />

            {activeSection === "tango" && (
              <TangoStudio onOpenSubApp={openTangoSubApp} />
            )}
            {activeSection === "dokkai" && (
              <DokkaiStudio
                showFurigana={showFurigana}
                showRomaji={settings.showRomaji}
                explanationLang={explanationLang}
                onToggleFurigana={() => setShowFurigana((v) => !v)}
                initialStoryId={dokkaiTargetStoryId}
                onClearInitialStory={() => setDokkaiTargetStoryId(null)}
              />
            )}
            {activeSection === "choukai" && (
              <ChoukaiStudio onOpenSubApp={openChoukaiSubApp} />
            )}
          </main>
        </div>
      ) : (
        <div className="relative min-h-screen flex flex-col lj-theme-shell">
          <div className={shellClass}>
            <StudioHeader
              mode="home"
              navItems={navItems}
              uiMuted={uiMuted}
              onOpenMenu={() => {
                setMainDrawerInitialView("menu");
                setMainDrawerOpen(true);
              }}
              onOpenSettings={() => {
                setMainDrawerInitialView("settings");
                setMainDrawerOpen(true);
              }}
              onOpenDownload={handleOpenDownload}
              onToggleAudio={toggleGlobalAudio}
              onOpenSearch={() => setQuickSearchOpen(true)}
              onBrandClick={() =>
                heroRef.current?.scrollIntoView({
                  behavior: settings.reducedMotion ? "auto" : "smooth",
                })
              }
            />

            <HeroSection
              heroRef={heroRef}
              heroSlideIdx={heroSlideIdx}
              activeStripIdx={activeStripIdx}
              reducedMotion={settings.reducedMotion}
              totalRulesCount={ALL_GRAMMAR_RULES.length}
              onChangeSlide={setHeroSlideIdx}
              onChangeStrip={setActiveStripIdx}
              onOpenSection={openSection}
            />

            <PillarGridSection onOpenSection={openSection} />

            <InspireSection
              inspirePlaying={inspirePlaying}
              onToggleInspirePlay={handleToggleInspirePlay}
              onOpenSection={openSection}
            />

            <StudioFooter />
          </div>
        </div>
      )}

      <QuickSearchModal
        isOpen={quickSearchOpen}
        query={quickSearchQuery}
        results={quickSearchResults}
        onChangeQuery={setQuickSearchQuery}
        onSelectRule={(ruleId) => {
          setQuickSearchOpen(false);
          openSection("bunpo", "directory", undefined, ruleId);
        }}
        onClose={() => setQuickSearchOpen(false)}
      />

      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        rules={ALL_GRAMMAR_RULES}
        passages={DOKKAI_PASSAGES}
        tracks={CHOUKAI_TRACKS}
        progress={progress}
        selectedPracticeRuleIds={selectedPracticeRuleIds}
        isDark={isDark}
        onRestoredBackup={handleRestoredBackup}
      />

      <SettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
        onResetSettings={handleResetSettings}
        isDark={isDark}
        onToggleTheme={setIsDark}
        showFurigana={showFurigana}
        onToggleFurigana={setShowFurigana}
        explanationLang={explanationLang}
        onChangeExplanationLang={setExplanationLang}
        onReplayIntro={() => {
          setSettingsModalOpen(false);
          setIntroState("visible");
        }}
      />

      <MainSideDrawer
        isOpen={mainDrawerOpen}
        initialView={mainDrawerInitialView}
        onClose={() => setMainDrawerOpen(false)}
        activeSection={activeSection}
        onOpenSection={(sec) => openSection(sec)}
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
        mainCore={mainCore}
        onUpdateCore={(k, v) => setMainCore((p) => ({ ...p, [k]: v }))}
        settings={settings}
        onUpdateSettings={setSettings}
        onResetAll={() => {
          handleResetSettings();
          setMainCore({ ...DEFAULT_MAIN_CORE });
        }}
        showFurigana={showFurigana}
        onToggleFurigana={() => setShowFurigana((v) => !v)}
        explanationLang={explanationLang}
        onChangeLang={setExplanationLang}
        uiMuted={uiMuted}
        onToggleSound={toggleGlobalAudio}
        onOpenDownload={handleOpenDownload}
        onReplayIntro={() => setIntroState("visible")}
      />

      {introState !== "done" && (
        <IntroCurtain
          isDark={isDark}
          reducedMotion={settings.reducedMotion}
          onStartEnter={() => {
            setIntroState("entering");
            const e = getPS5AudioEngine();
            if (e) setUiMuted(e.isMuted());
          }}
          onComplete={() => setIntroState("done")}
          onNavigate={(view) => openSection("bunpo", view)}
        />
      )}

      <CardPortalOverlay transition={cardTransition} />
    </>
  );
}

