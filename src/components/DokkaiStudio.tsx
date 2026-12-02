import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  LayoutGrid,
  List,
  Search,
  Star,
  Volume2,
} from "lucide-react";
import { useEffect, useMemo, useState, type MouseEvent as ReactMouseEvent } from "react";
import { DOKKAI_GENRES, DOKKAI_PASSAGES } from "../data/dokkaiStories";
import { ANIME_SCENE_THUMBS } from "../data/scenes";
import type { ExplanationLang } from "../types/grammar";
import type { DokkaiPassage } from "../types/studio";
import { speakJapanese, stopJapaneseSpeech } from "../utils/speech";
import { RubyText } from "./RubyText";

const DOKKAI_COMPLETED_KEY = "nihongo_dokkai_completed_v1";
const DOKKAI_SAVED_KEY = "nihongo_dokkai_saved_v1";

interface DokkaiStudioProps {
  showFurigana: boolean;
  showRomaji: boolean;
  explanationLang: ExplanationLang;
  onToggleFurigana: () => void;
  initialStoryId?: string | null;
  onClearInitialStory?: () => void;
}

type LevelFilter = "ALL" | "N5" | "N4" | "N3" | "SAVED" | "MARKED";
type SortMode = "order" | "unread" | "shortest";

function loadIdArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

function saveIdArray(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

function getLevelMarkClasses(level: DokkaiPassage["level"]): {
  badge: string;
  bar: string;
  pillText: string;
} {
  if (level === "N5") {
    return {
      badge: "border-[#10B981]/50 bg-[#064E3B]/90 text-[#A7F3D0]",
      bar: "bg-[#10B981]",
      pillText: "text-[#047857] dark:text-[#34D399]",
    };
  }
  if (level === "N4") {
    return {
      badge: "border-[#F59E0B]/50 bg-[#451A03]/90 text-[#FDE68A]",
      bar: "bg-[#F59E0B]",
      pillText: "text-[#B45309] dark:text-[#FBBF24]",
    };
  }
  return {
    badge: "border-[#38BDF8]/50 bg-[#0C2D48]/90 text-[#BAE6FD]",
    bar: "bg-[#38BDF8]",
    pillText: "text-[#0369A1] dark:text-[#38BDF8]",
  };
}

export function DokkaiStudio({
  showFurigana,
  showRomaji: defaultShowRomaji,
  explanationLang,
  onToggleFurigana,
  initialStoryId,
  onClearInitialStory,
}: DokkaiStudioProps) {
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(
    initialStoryId || null
  );
  const [pageIdx, setPageIdx] = useState(0);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("ALL");
  const [genreFilter, setGenreFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("order");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleLimit, setVisibleLimit] = useState(24);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showVocabNotes, setShowVocabNotes] = useState(false);
  const [showRomajiLocal, setShowRomajiLocal] = useState(defaultShowRomaji);
  const [pickedAnswer, setPickedAnswer] = useState<Record<string, number>>({});
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    loadIdArray(DOKKAI_COMPLETED_KEY)
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadIdArray(DOKKAI_SAVED_KEY)
  );
  const [readingAloud, setReadingAloud] = useState(false);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(
    null
  );

  useEffect(() => {
    setShowRomajiLocal(defaultShowRomaji);
  }, [defaultShowRomaji]);

  useEffect(() => {
    if (initialStoryId) {
      stopJapaneseSpeech();
      setReadingAloud(false);
      setActiveSentenceIdx(null);
      setSelectedStoryId(initialStoryId);
      setPageIdx(0);
      setShowTranslation(false);
      setShowVocabNotes(false);
    }
  }, [initialStoryId]);

  useEffect(() => {
    const onSync = () => {
      setCompletedIds(loadIdArray(DOKKAI_COMPLETED_KEY));
      setSavedIds(loadIdArray(DOKKAI_SAVED_KEY));
    };
    window.addEventListener("nihongo-dokkai-sync", onSync);
    window.addEventListener("storage", onSync);
    return () => {
      window.removeEventListener("nihongo-dokkai-sync", onSync);
      window.removeEventListener("storage", onSync);
    };
  }, []);

  useEffect(() => {
    Object.values(ANIME_SCENE_THUMBS).forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  const indexedStories = useMemo(
    () => DOKKAI_PASSAGES.map((story, idx) => ({ story, rank: idx + 1 })),
    []
  );

  const levelCounts = useMemo(() => {
    const readSet = new Set(completedIds);
    const savedSet = new Set(savedIds);
    const n5Stories = DOKKAI_PASSAGES.filter((s) => s.level === "N5");
    const n4Stories = DOKKAI_PASSAGES.filter((s) => s.level === "N4");
    const n3Stories = DOKKAI_PASSAGES.filter((s) => s.level === "N3");
    return {
      ALL: DOKKAI_PASSAGES.length,
      N5: n5Stories.length,
      N4: n4Stories.length,
      N3: n3Stories.length,
      N5Marked: n5Stories.filter((s) => readSet.has(s.id)).length,
      N4Marked: n4Stories.filter((s) => readSet.has(s.id)).length,
      N3Marked: n3Stories.filter((s) => readSet.has(s.id)).length,
      SAVED: DOKKAI_PASSAGES.filter((s) => savedSet.has(s.id)).length,
      MARKED: DOKKAI_PASSAGES.filter((s) => readSet.has(s.id)).length,
    };
  }, [completedIds, savedIds]);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const readSet = new Set(completedIds);
    const savedSet = new Set(savedIds);

    const list = indexedStories.filter(({ story }) => {
      if (levelFilter === "MARKED" && !readSet.has(story.id)) return false;
      if (levelFilter === "SAVED" && !savedSet.has(story.id)) return false;
      if (
        (levelFilter === "N5" ||
          levelFilter === "N4" ||
          levelFilter === "N3") &&
        story.level !== levelFilter
      ) {
        return false;
      }
      if (genreFilter !== "ALL" && !story.genres.includes(genreFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        story.titleEn.toLowerCase().includes(q) ||
        story.titleJp.toLowerCase().includes(q) ||
        story.description.toLowerCase().includes(q) ||
        story.genres.some((g) => g.toLowerCase().includes(q))
      );
    });

    if (sortMode === "unread") {
      return [...list].sort((a, b) => {
        const aRead = readSet.has(a.story.id) ? 1 : 0;
        const bRead = readSet.has(b.story.id) ? 1 : 0;
        return aRead - bRead || a.rank - b.rank;
      });
    }
    if (sortMode === "shortest") {
      return [...list].sort(
        (a, b) => a.story.pages.length - b.story.pages.length || a.rank - b.rank
      );
    }
    return list;
  }, [indexedStories, levelFilter, genreFilter, searchQuery, sortMode, completedIds, savedIds]);

  const displayedStories = useMemo(
    () => filteredStories.slice(0, visibleLimit),
    [filteredStories, visibleLimit]
  );

  const activeStory: DokkaiPassage | null = useMemo(() => {
    if (!selectedStoryId) return null;
    return DOKKAI_PASSAGES.find((s) => s.id === selectedStoryId) || null;
  }, [selectedStoryId]);

  const stopAudio = () => {
    stopJapaneseSpeech();
    setReadingAloud(false);
    setActiveSentenceIdx(null);
  };

  const openStory = (storyId: string) => {
    stopAudio();
    setSelectedStoryId(storyId);
    setPageIdx(0);
    setShowTranslation(false);
    setShowVocabNotes(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeStory = () => {
    stopAudio();
    setSelectedStoryId(null);
    setPageIdx(0);
    onClearInitialStory?.();
  };

  const goToPage = (nextIdx: number) => {
    if (!activeStory) return;
    stopAudio();
    const clamped = Math.max(0, Math.min(activeStory.pages.length - 1, nextIdx));
    setPageIdx(clamped);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleStoryMarked = (storyId: string, ev?: ReactMouseEvent<HTMLElement>) => {
    ev?.stopPropagation();
    setCompletedIds((prev) => {
      const next = prev.includes(storyId)
        ? prev.filter((id) => id !== storyId)
        : [...prev, storyId];
      saveIdArray(DOKKAI_COMPLETED_KEY, next);
      window.dispatchEvent(new Event("nihongo-dokkai-sync"));
      return next;
    });
  };

  const toggleStorySaved = (storyId: string, ev?: ReactMouseEvent<HTMLElement>) => {
    ev?.stopPropagation();
    setSavedIds((prev) => {
      const next = prev.includes(storyId)
        ? prev.filter((id) => id !== storyId)
        : [...prev, storyId];
      saveIdArray(DOKKAI_SAVED_KEY, next);
      window.dispatchEvent(new Event("nihongo-dokkai-sync"));
      return next;
    });
  };

  const markStoryCompleted = (storyId: string) => {
    setCompletedIds((prev) => {
      if (prev.includes(storyId)) return prev;
      const next = [...prev, storyId];
      saveIdArray(DOKKAI_COMPLETED_KEY, next);
      window.dispatchEvent(new Event("nihongo-dokkai-sync"));
      return next;
    });
  };

  const handleReadPage = () => {
    if (!activeStory) return;
    if (readingAloud) {
      stopAudio();
      return;
    }
    const page = activeStory.pages[pageIdx];
    if (!page) return;
    setReadingAloud(true);
    setActiveSentenceIdx(null);
    const fullText = page.sentences.map((s) => s.jp).join(" ");
    speakJapanese(fullText, 0.88, () => {
      setReadingAloud(false);
    });
  };

  const handleReadSentence = (jp: string, idx: number) => {
    stopAudio();
    setActiveSentenceIdx(idx);
    speakJapanese(jp, 0.9, () => setActiveSentenceIdx(null));
  };

  // ===================== SHINOBI INTERNAL READER VIEW =====================
  if (activeStory) {
    const totalPages = activeStory.pages.length;
    const currentPage = activeStory.pages[pageIdx] || activeStory.pages[0];
    const isLastPage = pageIdx === totalPages - 1;
    const selectedOpt = pickedAnswer[activeStory.id];
    const isMarked = completedIds.includes(activeStory.id);
    const isSaved = savedIds.includes(activeStory.id);
    const levelStyle = getLevelMarkClasses(activeStory.level);

    return (
      <div className="lj-container">
        <div className="mx-auto max-w-2xl space-y-5">
          {/* Top Bar: PAGE X / Y + Back + Save + Level Mark */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={closeStory}
                aria-label="Back to stories"
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#DDD2C0] bg-[#FFFDF9] px-3.5 text-xs font-semibold text-[#181A1F] transition-colors hover:border-[#60A5FA] hover:bg-white dark:border-[rgba(192,132,252,0.28)] dark:bg-[#10002B] dark:text-[#F6F3FF] dark:hover:border-[rgba(192,132,252,0.6)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Stories</span>
              </button>

              <div className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DDD2C0] bg-[#FFFDF9] px-4 text-xs font-semibold tracking-wider text-[#5B6472] uppercase dark:border-[rgba(192,132,252,0.28)] dark:bg-[#10002B] dark:text-[#C7BBE6]">
                <span>PAGE</span>
                <span className="text-sm font-bold text-[#181A1F] tabular-nums dark:text-white">
                  {pageIdx + 1}
                </span>
                <span className="opacity-60">/ {totalPages}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-flex h-9 items-center rounded-full border px-3 text-xs font-bold tracking-wide ${levelStyle.badge}`}
              >
                {activeStory.level}
              </span>

              <button
                type="button"
                aria-label={isSaved ? "Remove story bookmark" : "Bookmark story"}
                onClick={() => toggleStorySaved(activeStory.id)}
                className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                  isSaved
                    ? "border-[#F59E0B]/60 bg-[#F59E0B]/15 text-[#F59E0B]"
                    : "border-[#DDD2C0] bg-[#FFFDF9] text-[#5B6472] hover:bg-white dark:border-[rgba(192,132,252,0.28)] dark:bg-[#10002B] dark:text-[#C7BBE6]"
                }`}
              >
                <Star className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
              </button>

              <button
                type="button"
                onClick={() => toggleStoryMarked(activeStory.id)}
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                  isMarked
                    ? "border-[#3B82F6]/70 bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-white"
                    : "border-[#DDD2C0] bg-[#FFFDF9] text-[#5B6472] hover:border-[#3B82F6]/50 hover:bg-white dark:border-[rgba(192,132,252,0.28)] dark:bg-[#10002B] dark:text-[#C7BBE6]"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{isMarked ? "Marked Read" : "Mark Read"}</span>
              </button>
            </div>
          </div>

          {/* Large Rounded Anime Scene Illustration */}
          <div className="overflow-hidden rounded-2xl border border-[#DDD2C0] bg-[#F7F1E7] shadow-lg dark:border-[rgba(192,132,252,0.24)] dark:bg-[#10002B]">
            <div className="relative aspect-[16/10] w-full">
              <img
                src={activeStory.image}
                alt={activeStory.titleEn}
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 px-4 py-3"
                style={{
                  background:
                    "linear-gradient(to top, rgba(8,12,24,0.88) 0%, transparent 100%)",
                }}
              >
                <div className="text-xs font-medium text-slate-200">
                  {activeStory.titleEn} · {activeStory.titleJp}
                  {currentPage.heading ? ` — ${currentPage.heading}` : ""}
                </div>
              </div>
            </div>
          </div>

          {/* Single Unified Shinobi Reading Card */}
          <div className="ns-dokkai-card rounded-2xl border border-[#DDD2C0] bg-[#FFFDF9] p-6 shadow-md sm:p-8 dark:border-[rgba(192,132,252,0.26)] dark:bg-[#10002B]">
            {/* Continuous Japanese Paragraph with Mint/Teal Furigana */}
            <div className="text-[1.35rem] leading-[2.45] font-medium text-[#181A1F] sm:text-[1.55rem] dark:text-[#F8FAFC] [&_rt]:font-medium [&_rt]:text-[#2A6B4E] dark:[&_rt]:text-[#2DD4BF]">
              {currentPage.sentences.map((s, idx) => {
                const isSpeakingThis = activeSentenceIdx === idx;
                return (
                  <span
                    key={`${currentPage.pageNumber}-${idx}`}
                    onClick={() => handleReadSentence(s.jp, idx)}
                    title="Tap to listen to this sentence"
                    className={`cursor-pointer rounded transition-colors ${
                      isSpeakingThis
                        ? "bg-[#2DD4BF]/20 underline decoration-[#2DD4BF] decoration-2 underline-offset-8"
                        : "hover:bg-[#1F1A17]/5 dark:hover:bg-white/5"
                    }`}
                  >
                    <RubyText text={s.jp} showFurigana={showFurigana} />
                    {idx < currentPage.sentences.length - 1 ? " " : ""}
                  </span>
                );
              })}
            </div>

            {showRomajiLocal && (
              <div className="mt-4 space-y-1 text-xs leading-relaxed text-[#5E5245] dark:text-slate-300/75">
                {currentPage.sentences.map((s, idx) => (
                  <p key={idx}>{s.romaji}</p>
                ))}
              </div>
            )}

            {/* Expandable Translation Block */}
            {showTranslation && (
              <div className="mt-5 space-y-3 rounded-xl border border-[#DDD2C0] bg-[#F7F1E7] p-4 dark:border-[rgba(192,132,252,0.2)] dark:bg-[#1A053D]">
                {currentPage.sentences.map((s, idx) => (
                  <div
                    key={idx}
                    className={
                      idx > 0
                        ? "border-t border-[#DDD2C0] pt-2.5 dark:border-[rgba(192,132,252,0.18)]"
                        : ""
                    }
                  >
                    <div className="text-sm leading-relaxed text-[#1F1A17] dark:text-slate-100">
                      {s.en}
                    </div>
                    {(explanationLang === "all" || explanationLang === "ur") && (
                      <div
                        dir="rtl"
                        className="mt-1 text-sm text-[#8E5B13] dark:text-[#E6B85C]"
                        style={{
                          fontFamily: "'Noto Naskh Arabic', sans-serif",
                        }}
                      >
                        {s.ur}
                      </div>
                    )}
                    {(explanationLang === "all" || explanationLang === "sd") && (
                      <div
                        dir="rtl"
                        className="mt-0.5 text-sm text-[#5E5245] dark:text-slate-300/80"
                        style={{
                          fontFamily: "'Noto Naskh Arabic', sans-serif",
                        }}
                      >
                        {s.sd}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <hr className="my-6 border-[#DDD2C0] dark:border-[rgba(192,132,252,0.18)]" />

            <div className="flex flex-col items-start gap-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onToggleFurigana}
                  className="inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-full border border-[#DDD2C0] bg-[#F7F1E7] px-4 text-xs font-semibold text-[#181A1F] transition-colors hover:border-[#2A6B4E] hover:bg-white dark:border-[rgba(192,132,252,0.24)] dark:bg-[#1A053D] dark:text-[#F6F3FF] dark:hover:border-[#2DD4BF]/60"
                >
                  <span className="text-sm font-bold text-[#2A6B4E] dark:text-[#2DD4BF]">
                    あ
                  </span>
                  <span>
                    {showFurigana ? "Hide furigana" : "Show furigana"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleReadPage}
                  className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors ${
                    readingAloud
                      ? "border-[#B9382C] bg-[#B9382C] text-white dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#5EEAD4]"
                      : "border-[#DDD2C0] bg-[#F7F1E7] text-[#181A1F] hover:border-[#B9382C]/60 hover:bg-white dark:border-[rgba(192,132,252,0.24)] dark:bg-[#1A053D] dark:text-[#F6F3FF] dark:hover:border-[#2DD4BF]/60"
                  }`}
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>{readingAloud ? "Stop audio" : "Read page"}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowTranslation((v) => !v)}
                  className="inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-full border border-[#DDD2C0] bg-[#F7F1E7] px-4 text-xs font-semibold text-[#181A1F] transition-colors hover:border-[#B9382C]/60 hover:bg-white dark:border-[rgba(192,132,252,0.24)] dark:bg-[#1A053D] dark:text-[#F6F3FF] dark:hover:border-[#2DD4BF]/60"
                >
                  {showTranslation ? (
                    <EyeOff className="h-3.5 w-3.5 text-[#5B6472] dark:text-[#C7BBE6]" />
                  ) : (
                    <Eye className="h-3.5 w-3.5 text-[#5B6472] dark:text-[#C7BBE6]" />
                  )}
                  <span>
                    {showTranslation ? "Hide translation" : "Show translation"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowRomajiLocal((v) => !v)}
                  className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors ${
                    showRomajiLocal
                      ? "border-[#B9382C] bg-[#B9382C]/10 text-[#B9382C] dark:border-[#E6B85C]/50 dark:bg-[#E6B85C]/15 dark:text-[#E6B85C]"
                      : "border-[#DDD2C0] bg-[#F7F1E7] text-[#5B6472] hover:bg-white dark:border-[rgba(192,132,252,0.24)] dark:bg-[#1A053D] dark:text-[#C7BBE6]"
                  }`}
                >
                  Romaji
                </button>

                {currentPage.vocabNotes && currentPage.vocabNotes.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowVocabNotes((v) => !v)}
                    className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors ${
                      showVocabNotes
                        ? "border-[#2A6B4E] bg-[#2A6B4E]/10 text-[#2A6B4E] dark:border-[#2DD4BF]/50 dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]"
                        : "border-[#DDD2C0] bg-[#F7F1E7] text-[#5B6472] hover:bg-white dark:border-[rgba(192,132,252,0.24)] dark:bg-[#1A053D] dark:text-[#C7BBE6]"
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Vocab ({currentPage.vocabNotes.length})</span>
                  </button>
                )}
              </div>
            </div>

            {showVocabNotes &&
              currentPage.vocabNotes &&
              currentPage.vocabNotes.length > 0 && (
                <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[#DDD2C0] pt-4 sm:grid-cols-2 dark:border-[rgba(192,132,252,0.18)]">
                  {currentPage.vocabNotes.map((v) => (
                    <button
                      key={`${v.word}-${v.reading}`}
                      type="button"
                      onClick={() => speakJapanese(v.word, 0.85)}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#DDD2C0] bg-[#F7F1E7] px-3.5 py-2.5 text-left transition-colors hover:border-[#2A6B4E] hover:bg-white dark:border-[rgba(192,132,252,0.2)] dark:bg-[#1A053D] dark:hover:border-[#2DD4BF]/60"
                    >
                      <div>
                        <div className="text-sm font-bold text-[#1F1A17] dark:text-white">
                          {v.word}{" "}
                          <span className="text-xs font-normal text-[#2A6B4E] dark:text-[#2DD4BF]">
                            ({v.reading})
                          </span>
                        </div>
                        <div className="text-xs text-[#5E5245] dark:text-slate-300">
                          {v.meaning}
                        </div>
                      </div>
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#5E5245] dark:text-slate-300" />
                    </button>
                  ))}
                </div>
              )}
          </div>

          {isLastPage && (
            <div className="ns-dokkai-card rounded-2xl border border-[#DDD2C0] bg-[#FFFDF9] p-5 dark:border-[rgba(192,132,252,0.26)] dark:bg-[#10002B]">
              <div className="text-xs font-semibold tracking-wider text-[#B9382C] uppercase dark:text-[#2DD4BF]">
                Story Comprehension Check
              </div>
              <div className="mt-1.5 text-base font-semibold text-[#181A1F] dark:text-white">
                {activeStory.question}
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {activeStory.options.map((opt, idx) => {
                  const picked = selectedOpt === idx;
                  const isCorrect = idx === activeStory.answerIndex;
                  let cls =
                    "border-[#DDD2C0] bg-[#F7F1E7] text-[#181A1F] hover:border-[#60A5FA] hover:bg-white dark:border-[rgba(192,132,252,0.2)] dark:bg-[#1A053D] dark:text-[#F6F3FF] dark:hover:border-[#2DD4BF]/60";
                  if (selectedOpt !== undefined) {
                    if (isCorrect) {
                      cls =
                        "border-[#10B981] bg-[#10B981]/15 text-[#065F46] dark:border-[#10B981] dark:bg-[#10B981]/20 dark:text-[#A7F3D0]";
                    } else if (picked) {
                      cls =
                        "border-[#B9382C] bg-[#B9382C]/15 text-[#7F1D1D] dark:border-[#D95B38] dark:bg-[#D95B38]/20 dark:text-[#FEE2E2]";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPickedAnswer((prev) => ({
                          ...prev,
                          [activeStory.id]: idx,
                        }));
                        if (idx === activeStory.answerIndex) {
                          markStoryCompleted(activeStory.id);
                        }
                      }}
                      className={`cursor-pointer rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Page Navigation Bar */}
          <div className="ns-dokkai-card flex items-center justify-between gap-3 rounded-2xl border border-[#DDD2C0] bg-[#FFFDF9] px-4 py-3 dark:border-[rgba(192,132,252,0.26)] dark:bg-[#10002B]">
            <button
              type="button"
              disabled={pageIdx === 0}
              onClick={() => goToPage(pageIdx - 1)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#DDD2C0] bg-[#F7F1E7] px-4 text-xs font-semibold text-[#181A1F] transition-colors hover:border-[#60A5FA] hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-[rgba(192,132,252,0.24)] dark:bg-[#1A053D] dark:text-[#F6F3FF]"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {activeStory.pages.map((p, idx) => (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => goToPage(idx)}
                  className={`h-8 min-w-8 cursor-pointer rounded-full px-2.5 text-xs font-bold tabular-nums transition-colors ${
                    idx === pageIdx
                      ? "bg-[#B9382C] text-white dark:bg-[#2DD4BF] dark:text-[#10002B]"
                      : "border border-[#DDD2C0] bg-[#F7F1E7] text-[#5B6472] hover:border-[#60A5FA] hover:bg-white dark:border-[rgba(192,132,252,0.22)] dark:bg-[#1A053D] dark:text-[#C7BBE6]"
                  }`}
                >
                  {p.pageNumber}
                </button>
              ))}
            </div>

            {isLastPage ? (
              <button
                type="button"
                onClick={() => {
                  markStoryCompleted(activeStory.id);
                  closeStory();
                }}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] px-4 text-xs font-semibold text-white transition-opacity hover:opacity-95"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Finish &amp; Mark</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => goToPage(pageIdx + 1)}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#B9382C] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#9E2E24] dark:bg-[#2DD4BF] dark:text-[#0B1120] dark:hover:bg-[#5EEAD4]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ===================== CORE 2000 + SHINOBI LIBRARY VIEW =====================
  const overallPct = levelCounts.ALL
    ? Math.round((levelCounts.MARKED / levelCounts.ALL) * 100)
    : 0;

  return (
    <div className="lj-container space-y-6">
      <div className="ns-dokkai-card flex flex-col gap-4 rounded-2xl border border-[var(--lj-border)] bg-[var(--lj-surface)] p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--lj-border)] bg-[var(--lj-inset)] p-1">
            {(["ALL", "N5", "N4", "N3", "SAVED", "MARKED"] as const).map((lvl) => {
              const active = levelFilter === lvl;
              let label = `All (${levelCounts.ALL})`;
              if (lvl === "N5")
                label = `N5 · ${levelCounts.N5Marked}/${levelCounts.N5}`;
              else if (lvl === "N4")
                label = `N4 · ${levelCounts.N4Marked}/${levelCounts.N4}`;
              else if (lvl === "N3")
                label = `N3 · ${levelCounts.N3Marked}/${levelCounts.N3}`;
              else if (lvl === "SAVED")
                label = `Saved ★ (${levelCounts.SAVED})`;
              else if (lvl === "MARKED")
                label = `Marked Read (${levelCounts.MARKED})`;

              const isMemo = lvl === "MARKED" && active;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setLevelFilter(lvl);
                    setVisibleLimit(24);
                  }}
                  className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    isMemo
                      ? "bg-gradient-to-r from-[#38BDF8] via-[#3B82F6] to-[#2563EB] text-white shadow-sm"
                      : active
                      ? "text-white shadow-sm"
                      : "text-[var(--lj-muted)] hover:text-[var(--lj-text)]"
                  }`}
                  style={
                    active && !isMemo
                      ? { backgroundImage: "var(--lj-accent-grad)" }
                      : undefined
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--lj-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleLimit(24);
              }}
              placeholder="Search 300 N5–N3 stories..."
              className="h-10 w-full rounded-xl border border-[var(--lj-border)] bg-[var(--lj-inset)] pl-9 pr-4 text-xs text-[var(--lj-text)] placeholder:text-[var(--lj-muted)] focus:border-[var(--lj-accent)] focus:outline-none"
            />
          </div>
        </div>

        {/* Blue Overall + Per-Level Mark Progress */}
        <div className="space-y-3 border-t border-[var(--lj-border)] pt-3">
          <div className="ns-progress-track">
            <div
              className="ns-progress-fill-blue"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {(
              [
                {
                  lvl: "N5" as const,
                  done: levelCounts.N5Marked,
                  total: levelCounts.N5,
                },
                {
                  lvl: "N4" as const,
                  done: levelCounts.N4Marked,
                  total: levelCounts.N4,
                },
                {
                  lvl: "N3" as const,
                  done: levelCounts.N3Marked,
                  total: levelCounts.N3,
                },
              ] as const
            ).map((item) => {
              const pct = item.total
                ? Math.round((item.done / item.total) * 100)
                : 0;
              const lStyle = getLevelMarkClasses(item.lvl);
              return (
                <div key={item.lvl} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={lStyle.pillText}>{item.lvl} Mark</span>
                    <span className="text-[var(--lj-muted)] tabular-nums">
                      {item.done}/{item.total}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--lj-inset)]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${lStyle.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sort + View Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--lj-border)] pt-3">
          <span className="text-xs text-[var(--lj-muted)] tabular-nums">
            Showing {displayedStories.length} of {filteredStories.length} stories
          </span>
          <div className="flex items-center gap-2">
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              aria-label="Sort library stories"
              className="h-9 cursor-pointer rounded-lg border border-[var(--lj-border)] bg-[var(--lj-inset)] px-2.5 text-xs font-medium text-[var(--lj-text)] focus:border-[var(--lj-accent)] focus:outline-none"
            >
              <option value="order"># Story Order</option>
              <option value="unread">Unread First</option>
              <option value="shortest">Shortest First</option>
            </select>
            <div className="inline-flex rounded-lg border border-[var(--lj-border)] bg-[var(--lj-inset)] p-0.5">
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setViewMode("grid")}
                className={`cursor-pointer rounded-md p-1.5 ${
                  viewMode === "grid"
                    ? "bg-[var(--lj-surface)] text-[var(--lj-text)]"
                    : "text-[var(--lj-muted)]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setViewMode("list")}
                className={`cursor-pointer rounded-md p-1.5 ${
                  viewMode === "list"
                    ? "bg-[var(--lj-surface)] text-[var(--lj-text)]"
                    : "text-[var(--lj-muted)]"
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Genre Filter Row */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            setGenreFilter("ALL");
            setVisibleLimit(24);
          }}
          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            genreFilter === "ALL"
              ? "border-[var(--lj-accent)] bg-[var(--lj-accent)]/15 text-[var(--lj-text)]"
              : "border-[var(--lj-border)] bg-[var(--lj-surface)] text-[var(--lj-muted)] hover:text-[var(--lj-text)]"
          }`}
        >
          All Genres
        </button>
        {DOKKAI_GENRES.map((genre) => {
          const active = genreFilter === genre;
          return (
            <button
              key={genre}
              type="button"
              onClick={() => {
                setGenreFilter((prev) => (prev === genre ? "ALL" : genre));
                setVisibleLimit(24);
              }}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "border-[var(--lj-accent)] bg-[var(--lj-accent)]/15 text-[var(--lj-text)]"
                  : "border-[var(--lj-border)] bg-[var(--lj-surface)] text-[var(--lj-muted)] hover:text-[var(--lj-text)]"
              }`}
            >
              {genre}
            </button>
          );
        })}
      </div>

      {/* Core 2000 Graded Story Cards Grid / List */}
      {displayedStories.length === 0 ? (
        <div className="ns-dokkai-card rounded-2xl border border-[var(--lj-border)] bg-[var(--lj-surface)] p-8 text-center">
          <p className="text-sm font-medium text-[var(--lj-muted)]">
            No stories match that level and genre filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setLevelFilter("ALL");
              setGenreFilter("ALL");
              setSearchQuery("");
              setVisibleLimit(24);
            }}
            className="lj-cta-btn mt-4"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === "list" ? (
        <div className="ns-c2k-list">
          {displayedStories.map(({ story, rank }) => {
            const isMarked = completedIds.includes(story.id);
            const isSaved = savedIds.includes(story.id);
            return (
              <article
                key={story.id}
                onClick={() => openStory(story.id)}
                className={`ns-story-row flex cursor-pointer items-center gap-3.5 ${
                  isMarked ? "memorized" : ""
                }`}
              >
                <img
                  src={story.thumbnail || story.image}
                  alt={story.titleEn}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="ns-story-thumb-wrap h-14 w-20 shrink-0 rounded-xl object-cover object-center"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--lj-muted)] tabular-nums">
                    <span>#{String(rank).padStart(3, "0")} · {story.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{story.pages.length} pages</span>
                    <span aria-hidden="true">·</span>
                    <span>{story.genres.join(" / ")}</span>
                  </div>
                  <div className="mt-0.5 truncate text-sm font-bold text-[var(--lj-text)]">
                    {story.titleEn}{" "}
                    <span className="font-normal opacity-80">— {story.titleJp}</span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`Play title audio for ${story.titleEn}`}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      speakJapanese(story.titleJp, 0.9);
                    }}
                    className="ns-mini-btn"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={isSaved ? "Remove bookmark" : "Bookmark story"}
                    onClick={(ev) => toggleStorySaved(story.id, ev)}
                    className={`ns-mini-btn ${isSaved ? "saved" : ""}`}
                  >
                    <Star className="h-3.5 w-3.5" fill={isSaved ? "currentColor" : "none"} />
                  </button>
                  <button
                    type="button"
                    aria-label={isMarked ? "Unmark story as read" : "Mark story as read"}
                    onClick={(ev) => toggleStoryMarked(story.id, ev)}
                    className={`ns-tick-btn ${isMarked ? "checked" : ""}`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="ns-c2k-grid">
          {displayedStories.map(({ story, rank }) => {
            const isMarked = completedIds.includes(story.id);
            const isSaved = savedIds.includes(story.id);

            return (
              <article
                key={story.id}
                onClick={() => openStory(story.id)}
                className={`ns-story-card cursor-pointer ${
                  isMarked ? "memorized" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--lj-muted)] tabular-nums">
                      #{String(rank).padStart(3, "0")} · {story.level}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={`Listen to ${story.titleEn}`}
                        onClick={(ev) => {
                          ev.stopPropagation();
                          speakJapanese(story.titleJp, 0.9);
                        }}
                        className="ns-mini-btn"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={isSaved ? "Remove bookmark" : "Bookmark story"}
                        onClick={(ev) => toggleStorySaved(story.id, ev)}
                        className={`ns-mini-btn ${isSaved ? "saved" : ""}`}
                      >
                        <Star className="h-3.5 w-3.5" fill={isSaved ? "currentColor" : "none"} />
                      </button>
                    </div>
                  </div>

                  <div className="ns-story-thumb-wrap relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                    <img
                      src={story.thumbnail || story.image}
                      alt={story.titleEn}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-3 py-2 text-[11px] font-semibold text-white"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(8,12,24,0.84) 0%, rgba(8,12,24,0.32) 60%, transparent 100%)",
                      }}
                    >
                      <span className="truncate">{story.titleJp}</span>
                      <span className="shrink-0 tabular-nums opacity-90">
                        {story.pages.length} pages
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 line-clamp-1 font-[var(--font-display)] text-base font-bold leading-snug text-[var(--lj-text)]">
                    {story.titleEn}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--lj-muted)]">
                    {story.description}
                  </p>
                  <div className="mt-2 text-[11px] font-medium text-[var(--lj-muted)]">
                    {story.genres.join(" · ")}
                  </div>
                </div>

                <div className="ns-story-card-footer">
                  <span className="text-xs font-medium text-[var(--lj-muted)]">
                    {isMarked ? "Completed · Tap to review" : "Tap to read in Shinobi"}
                  </span>
                  <button
                    type="button"
                    aria-label={isMarked ? "Unmark story as read" : "Mark story as read"}
                    onClick={(ev) => toggleStoryMarked(story.id, ev)}
                    className={`ns-tick-btn ${isMarked ? "checked" : ""}`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {displayedStories.length < filteredStories.length && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setVisibleLimit((prev) => prev + 24)}
            className="cursor-pointer rounded-xl border border-[var(--lj-border)] bg-[var(--lj-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--lj-text)] transition-colors hover:border-[var(--lj-accent)]"
          >
            Show 24 More ({filteredStories.length - displayedStories.length} remaining)
          </button>
          <button
            type="button"
            onClick={() => setVisibleLimit(filteredStories.length)}
            className="cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95"
            style={{ backgroundImage: "var(--lj-accent-grad)" }}
          >
            Show All ({filteredStories.length})
          </button>
        </div>
      )}
    </div>
  );
}

