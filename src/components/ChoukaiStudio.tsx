import {
  Bookmark,
  CheckCircle2,
  Headphones,
  Search,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type MouseEvent } from "react";
import { SECTION_MEDIA } from "../data/scenes";
import { CHOUKAI_STACKS, CHOUKAI_TRACKS } from "../data/studyContent";
import type {
  ChoukaiStackMeta,
  ChoukaiSubAppTarget,
  ChoukaiTrack,
} from "../types/studio";

interface ChoukaiStudioProps {
  onOpenSubApp: (
    target: ChoukaiSubAppTarget,
    meta: Pick<ChoukaiStackMeta, "title" | "jp" | "subtitle" | "image"> & {
      seal: string;
    },
    event: MouseEvent<HTMLElement>
  ) => void;
}

type LevelFilter = "ALL" | "N5" | "N4" | "N3" | "SAVED" | "COMPLETED";

const CHOUKAI_COMPLETED_KEY = "nihongo_choukai_completed_v1";
const CHOUKAI_SAVED_KEY = "nihongo_choukai_saved_v1";

function loadStringArray(key: string): string[] {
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

function saveStringArray(key: string, items: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

function formatDuration(sec: number): string {
  const safe = Math.max(0, Math.round(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function getLevelAccentClasses(level: ChoukaiTrack["level"]): string {
  if (level === "N5") {
    return "border-emerald-700/30 bg-emerald-500/12 text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300";
  }
  if (level === "N4") {
    return "border-amber-700/30 bg-amber-500/12 text-amber-800 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-300";
  }
  return "border-sky-700/30 bg-sky-500/12 text-sky-800 dark:border-sky-400/35 dark:bg-sky-500/15 dark:text-sky-300";
}

function getStackCoverImage(level: ChoukaiTrack["level"]): string {
  if (level === "N5") return SECTION_MEDIA.kyotoUmbrellaRain;
  if (level === "N4") return SECTION_MEDIA.kyotoLanternAlley;
  return SECTION_MEDIA.starryMtFujiNight;
}

export function ChoukaiStudio({ onOpenSubApp }: ChoukaiStudioProps) {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    loadStringArray(CHOUKAI_COMPLETED_KEY)
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadStringArray(CHOUKAI_SAVED_KEY)
  );

  const syncFromStorage = useCallback(() => {
    setCompletedIds(loadStringArray(CHOUKAI_COMPLETED_KEY));
    setSavedIds(loadStringArray(CHOUKAI_SAVED_KEY));
  }, []);

  useEffect(() => {
    window.addEventListener("focus", syncFromStorage);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener("focus", syncFromStorage);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, [syncFromStorage]);

  const levelCounts = useMemo(() => {
    const compSet = new Set(completedIds);
    const saveSet = new Set(savedIds);
    return {
      ALL: CHOUKAI_TRACKS.length,
      N5: CHOUKAI_TRACKS.filter((t) => t.level === "N5").length,
      N4: CHOUKAI_TRACKS.filter((t) => t.level === "N4").length,
      N3: CHOUKAI_TRACKS.filter((t) => t.level === "N3").length,
      SAVED: CHOUKAI_TRACKS.filter((t) => saveSet.has(t.id)).length,
      COMPLETED: CHOUKAI_TRACKS.filter((t) => compSet.has(t.id)).length,
    };
  }, [completedIds, savedIds]);

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const compSet = new Set(completedIds);
    const saveSet = new Set(savedIds);

    return CHOUKAI_TRACKS.filter((t) => {
      if (levelFilter === "COMPLETED" && !compSet.has(t.id)) return false;
      if (levelFilter === "SAVED" && !saveSet.has(t.id)) return false;
      if (
        (levelFilter === "N5" ||
          levelFilter === "N4" ||
          levelFilter === "N3") &&
        t.level !== levelFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.jpLabel.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q)
      );
    });
  }, [levelFilter, searchQuery, completedIds, savedIds]);

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveStringArray(CHOUKAI_COMPLETED_KEY, next);
      return next;
    });
  };

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveStringArray(CHOUKAI_SAVED_KEY, next);
      return next;
    });
  };

  const completionPct = Math.round(
    (completedIds.length / Math.max(1, CHOUKAI_TRACKS.length)) * 100
  );

  return (
    <div className="lj-container space-y-8">
      {/* Core-2000-style Visual Level Stacks */}
      <section>
        <div className="lj-section-head" style={{ marginBottom: "1.5rem" }}>
          <p className="lj-section-eyebrow">
            聴解スタック · Tap any stack to open the listening studio (JP · اردو · سنڌي)
          </p>
        </div>

        <div className="lj-pillar-grid">
          {CHOUKAI_STACKS.map((stack, idx) => (
            <button
              key={stack.id}
              type="button"
              onClick={(e) =>
                onOpenSubApp(
                  { level: stack.level },
                  {
                    title: stack.title,
                    jp: stack.jp,
                    subtitle: stack.subtitle,
                    image: stack.image,
                    seal: `聴解 · ${stack.badge}`,
                  },
                  e
                )
              }
              className={`lj-pillar-card ${idx === 0 ? "lj-pillar-card--active" : ""}`}
            >
              <img
                src={stack.image}
                alt={stack.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (e.currentTarget.src !== SECTION_MEDIA.toriiMistLake) {
                    e.currentTarget.src = SECTION_MEDIA.toriiMistLake;
                  }
                }}
                className="lj-pillar-card-img"
              />
              <div className="lj-pillar-card-scrim" />
              <div className="lj-pillar-card-body">
                <div className="mb-1 text-[10px] font-bold tracking-[0.14em] uppercase text-[#E6B85C]/90">
                  {stack.trackCountLabel}
                </div>
                <div className="lj-pillar-card-title">{stack.title}</div>
                <div className="lj-pillar-card-jp">{stack.jp}</div>
                <div className="lj-pillar-card-sub">{stack.subtitle}</div>
                <span
                  className="lj-pillar-card-bar"
                  style={{
                    width: idx === 0 ? "56px" : "28px",
                    backgroundColor:
                      idx === 0 ? "#D95B38" : "rgba(255,255,255,0.35)",
                  }}
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Individual ~1-Minute Track Stacks Deck */}
      <section className="rounded-2xl border border-[#DDD2C0] bg-[#FFFDF9] p-4 shadow-sm dark:border-[#28354F] dark:bg-[#172033] sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "ALL", label: `All (${levelCounts.ALL})` },
                { id: "N5", label: `N5 (${levelCounts.N5})` },
                { id: "N4", label: `N4 (${levelCounts.N4})` },
                { id: "N3", label: `N3 (${levelCounts.N3})` },
                { id: "SAVED", label: `Saved (${levelCounts.SAVED})` },
                {
                  id: "COMPLETED",
                  label: `Completed (${levelCounts.COMPLETED})`,
                },
              ] as const
            ).map((tab) => {
              const active = levelFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLevelFilter(tab.id)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-[#B9382C] bg-[#B9382C] text-white shadow-sm dark:border-[#E86F68] dark:bg-[#E86F68] dark:text-[#0F172A]"
                      : "border-[#DDD2C0] bg-[#F7F1E7] text-[#3F352C] hover:border-[#B9382C]/60 dark:border-[#28354F] dark:bg-[#101726]/70 dark:text-[#CBD5E1] dark:hover:border-[#E86F68]/60"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A6B5D] dark:text-[#94A3B8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search N5–N3 track stacks..."
              aria-label="Search Choukai track stacks"
              className="min-h-[40px] w-full rounded-xl border border-[#DDD2C0] bg-[#FAF4E8] py-2 pl-9 pr-3 text-sm text-[#181A1F] placeholder-[#7A6B5D] focus:border-[#B9382C] focus:outline-none dark:border-[#28354F] dark:bg-[#101726] dark:text-[#F4EFE6] dark:placeholder-[#94A3B8] dark:focus:border-[#E86F68]"
            />
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#5E5245] dark:text-[#B4C0D4]">
            <span>
              Listening Mastery · {completedIds.length} / {CHOUKAI_TRACKS.length}{" "}
              Stacks Completed
            </span>
            <span className="tabular-nums font-semibold">{completionPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFE6D8] dark:bg-[#101726]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B9382C] to-[#D97706] transition-all duration-300 dark:from-[#E86F68] dark:to-[#E6B85C]"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTracks.length === 0 ? (
            <div className="col-span-full rounded-xl border border-dashed border-[#DDD2C0] p-6 text-center text-sm text-[#5E5245] dark:border-[#28354F] dark:text-[#94A3B8]">
              No listening stacks match this filter.
            </div>
          ) : (
            filteredTracks.map((item) => {
              const itemCompleted = completedIds.includes(item.id);
              const itemSaved = savedIds.includes(item.id);
              const globalNum =
                CHOUKAI_TRACKS.findIndex((t) => t.id === item.id) + 1;
              const cleanTitle = item.title.replace(/^Track \d+\s*·\s*/, "");

              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={(e) =>
                    onOpenSubApp(
                      { trackId: item.id, level: item.level },
                      {
                        title: cleanTitle,
                        jp: item.jpLabel,
                        subtitle: `${item.level} · ~${formatDuration(item.durationSec)} · Tap-to-Reveal`,
                        image: getStackCoverImage(item.level),
                        seal: `聴解 · TRACK ${String(globalNum).padStart(2, "0")}`,
                      },
                      e
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenSubApp(
                        { trackId: item.id, level: item.level },
                        {
                          title: cleanTitle,
                          jp: item.jpLabel,
                          subtitle: `${item.level} · ~${formatDuration(item.durationSec)} · Tap-to-Reveal`,
                          image: getStackCoverImage(item.level),
                          seal: `聴解 · TRACK ${String(globalNum).padStart(2, "0")}`,
                        },
                        e as unknown as MouseEvent<HTMLElement>
                      );
                    }
                  }}
                  className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#E3D8C6] bg-[#FAF4E8]/85 p-4 text-left transition hover:-translate-y-0.5 hover:border-[#B9382C] dark:border-[#28354F] dark:bg-[#101726]/70 dark:hover:border-[#E86F68]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${getLevelAccentClasses(item.level)}`}
                        >
                          {item.level}
                        </span>
                        <span className="tabular-nums text-[#6E6053] dark:text-[#94A3B8]">
                          #{String(globalNum).padStart(2, "0")} · ~
                          {formatDuration(item.durationSec)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={
                            itemSaved ? "Remove bookmark" : "Bookmark stack"
                          }
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSaved(item.id);
                          }}
                          className={`rounded-md p-1 transition ${
                            itemSaved
                              ? "text-amber-600 dark:text-amber-400"
                              : "text-[#8A7B6D] hover:text-amber-600 dark:text-[#64748B] dark:hover:text-amber-400"
                          }`}
                        >
                          <Bookmark
                            className="h-3.5 w-3.5"
                            fill={itemSaved ? "currentColor" : "none"}
                          />
                        </button>
                        <button
                          type="button"
                          aria-label={
                            itemCompleted
                              ? "Mark incomplete"
                              : "Mark completed"
                          }
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCompleted(item.id);
                          }}
                          className={`rounded-md p-1 transition ${
                            itemCompleted
                              ? "text-emerald-700 dark:text-emerald-400"
                              : "text-[#8A7B6D] hover:text-emerald-700 dark:text-[#64748B] dark:hover:text-emerald-400"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5 text-base font-bold leading-snug text-[#181A1F] dark:text-[#F4EFE6]">
                      {item.jpLabel}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[#B9382C] dark:text-[#E6B85C]">
                      {cleanTitle}
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5E5245] dark:text-[#B4C0D4]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#E6DAC8] pt-2.5 text-[11px] font-semibold text-[#6E6053] dark:border-[#243049] dark:text-[#8CA0BC]">
                    <span>{item.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#B9382C] group-hover:underline dark:text-[#E86F68]">
                      <Headphones className="h-3.5 w-3.5" />
                      <span>Open Stack</span>
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
