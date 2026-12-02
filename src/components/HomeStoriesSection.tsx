import { Check, LayoutGrid, List, Search, Star, Volume2 } from "lucide-react";
import { useEffect, useMemo, useState, type MouseEvent as ReactMouseEvent } from "react";
import { DOKKAI_GENRES, DOKKAI_PASSAGES } from "../data/dokkaiStories";
import { ANIME_SCENE_THUMBS } from "../data/scenes";
import type { DokkaiPassage } from "../types/studio";
import { speakJapanese } from "../utils/speech";

export const DOKKAI_COMPLETED_KEY = "nihongo_dokkai_completed_v1";
export const DOKKAI_SAVED_KEY = "nihongo_dokkai_saved_v1";

type HomeFilter = "ALL" | "N5" | "N4" | "N3" | "SAVED" | "READ";
type SortMode = "order" | "unread" | "shortest";

function loadIdList(key: string): string[] {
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

function saveIdList(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

interface HomeStoriesSectionProps {
  onOpenStory: (storyId: string, ev: ReactMouseEvent<HTMLElement>) => void;
  onOpenAllLibrary: (ev: ReactMouseEvent<HTMLElement>) => void;
}

export function HomeStoriesSection({
  onOpenStory,
  onOpenAllLibrary,
}: HomeStoriesSectionProps) {
  const [filter, setFilter] = useState<HomeFilter>("ALL");
  const [genre, setGenre] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("order");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleLimit, setVisibleLimit] = useState(12);

  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    loadIdList(DOKKAI_COMPLETED_KEY)
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadIdList(DOKKAI_SAVED_KEY)
  );

  useEffect(() => {
    const onSync = () => {
      setCompletedIds(loadIdList(DOKKAI_COMPLETED_KEY));
      setSavedIds(loadIdList(DOKKAI_SAVED_KEY));
    };
    window.addEventListener("nihongo-dokkai-sync", onSync);
    window.addEventListener("storage", onSync);
    window.addEventListener("focus", onSync);
    return () => {
      window.removeEventListener("nihongo-dokkai-sync", onSync);
      window.removeEventListener("storage", onSync);
      window.removeEventListener("focus", onSync);
    };
  }, []);

  useEffect(() => {
    Object.values(ANIME_SCENE_THUMBS).forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  }, []);

  const toggleRead = (id: string, ev: ReactMouseEvent<HTMLElement>) => {
    ev.stopPropagation();
    setCompletedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveIdList(DOKKAI_COMPLETED_KEY, next);
      window.dispatchEvent(new Event("nihongo-dokkai-sync"));
      return next;
    });
  };

  const toggleSaved = (id: string, ev: ReactMouseEvent<HTMLElement>) => {
    ev.stopPropagation();
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveIdList(DOKKAI_SAVED_KEY, next);
      window.dispatchEvent(new Event("nihongo-dokkai-sync"));
      return next;
    });
  };

  const indexedStories = useMemo(
    () =>
      DOKKAI_PASSAGES.map((story, idx) => ({
        story,
        rank: idx + 1,
      })),
    []
  );

  const stats = useMemo(() => {
    const n5 = DOKKAI_PASSAGES.filter((s) => s.level === "N5");
    const n4 = DOKKAI_PASSAGES.filter((s) => s.level === "N4");
    const n3 = DOKKAI_PASSAGES.filter((s) => s.level === "N3");
    const readSet = new Set(completedIds);
    const savedSet = new Set(savedIds);
    return {
      total: DOKKAI_PASSAGES.length,
      n5Total: n5.length,
      n4Total: n4.length,
      n3Total: n3.length,
      n5Read: n5.filter((s) => readSet.has(s.id)).length,
      n4Read: n4.filter((s) => readSet.has(s.id)).length,
      n3Read: n3.filter((s) => readSet.has(s.id)).length,
      totalRead: DOKKAI_PASSAGES.filter((s) => readSet.has(s.id)).length,
      totalSaved: DOKKAI_PASSAGES.filter((s) => savedSet.has(s.id)).length,
    };
  }, [completedIds, savedIds]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const readSet = new Set(completedIds);
    const savedSet = new Set(savedIds);

    const list = indexedStories.filter(({ story }) => {
      if (filter === "SAVED" && !savedSet.has(story.id)) return false;
      if (filter === "READ" && !readSet.has(story.id)) return false;
      if (
        (filter === "N5" || filter === "N4" || filter === "N3") &&
        story.level !== filter
      ) {
        return false;
      }
      if (genre !== "ALL" && !story.genres.includes(genre)) return false;
      if (!q) return true;
      return (
        story.titleEn.toLowerCase().includes(q) ||
        story.titleJp.toLowerCase().includes(q) ||
        story.description.toLowerCase().includes(q) ||
        story.genres.some((g) => g.toLowerCase().includes(q)) ||
        story.level.toLowerCase().includes(q)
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
  }, [indexedStories, filter, genre, query, sortMode, completedIds, savedIds]);

  const displayed = useMemo(
    () => filtered.slice(0, visibleLimit),
    [filtered, visibleLimit]
  );

  const progressPct = stats.total
    ? Math.round((stats.totalRead / stats.total) * 100)
    : 0;

  const getRankCode = (rank: number, story: DokkaiPassage) =>
    `#${String(rank).padStart(3, "0")} · ${story.level}`;

  return (
    <section
      id="home-stories-deck"
      aria-labelledby="home-stories-heading"
      className="py-10 sm:py-12"
      style={{
        borderTop: "1px solid var(--lj-border)",
        backgroundColor: "var(--lj-bg-alt)",
      }}
    >
      <div className="lj-container space-y-5">
        {/* Editorial Heading + Quick Jump to Reader Library */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-[var(--lj-muted)] uppercase">
              読解ストーリー · Graded Story Deck
            </p>
            <h2
              id="home-stories-heading"
              className="mt-1 font-[var(--font-display)] text-2xl font-bold tracking-tight text-[var(--lj-text)] sm:text-3xl"
              style={{ textWrap: "balance" }}
            >
              300 Graded Stories — N5, N4 &amp; N3
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAllLibrary}
            className="cursor-pointer rounded-xl border border-[var(--lj-border)] bg-[var(--lj-surface)] px-4 py-2 text-xs font-semibold text-[var(--lj-text)] transition-colors hover:border-[var(--lj-accent)]"
          >
            Open Full Dokkai Library
          </button>
        </div>

        {/* Core 2000 Segmented Level Tabs + Search + Blue Progress Track */}
        <div className="space-y-3 rounded-2xl border border-[var(--lj-border)] bg-[var(--lj-surface)] p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter stories by JLPT level or status"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--lj-border)] bg-[var(--lj-inset)] p-1"
            >
              {(
                [
                  { id: "ALL" as const, label: `All (${stats.total})` },
                  { id: "N5" as const, label: `N5 (${stats.n5Total})` },
                  { id: "N4" as const, label: `N4 (${stats.n4Total})` },
                  { id: "N3" as const, label: `N3 (${stats.n3Total})` },
                  { id: "SAVED" as const, label: `Saved ★ (${stats.totalSaved})` },
                  { id: "READ" as const, label: `Marked Read (${stats.totalRead})` },
                ] as const
              ).map((tab) => {
                const isActive = filter === tab.id;
                const isMemoActive = tab.id === "READ" && isActive;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFilter(tab.id);
                      setVisibleLimit(12);
                    }}
                    className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      isMemoActive
                        ? "bg-gradient-to-r from-[#38bdf8] via-[#3b82f6] to-[#2563eb] text-white shadow-sm"
                        : isActive
                        ? "text-white shadow-sm"
                        : "text-[var(--lj-muted)] hover:text-[var(--lj-text)]"
                    }`}
                    style={
                      isActive && !isMemoActive
                        ? { backgroundImage: "var(--lj-accent-grad)" }
                        : undefined
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--lj-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleLimit(12);
                }}
                placeholder="Search title, theme, kana..."
                aria-label="Search stories"
                className="h-10 w-full rounded-xl border border-[var(--lj-border)] bg-[var(--lj-inset)] pl-9 pr-3 text-xs text-[var(--lj-text)] placeholder:text-[var(--lj-muted)] focus:border-[var(--lj-accent)] focus:outline-none"
              />
            </div>
          </div>

          {/* Horizontal Scrollable Genre Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                setGenre("ALL");
                setVisibleLimit(12);
              }}
              className={`shrink-0 cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                genre === "ALL"
                  ? "border-[var(--lj-accent)] bg-[var(--lj-accent)]/12 text-[var(--lj-text)]"
                  : "border-[var(--lj-border)] bg-[var(--lj-inset)] text-[var(--lj-muted)] hover:text-[var(--lj-text)]"
              }`}
            >
              All Topics
            </button>
            {DOKKAI_GENRES.map((g) => {
              const active = genre === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGenre((prev) => (prev === g ? "ALL" : g));
                    setVisibleLimit(12);
                  }}
                  className={`shrink-0 cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--lj-accent)] bg-[var(--lj-accent)]/15 text-[var(--lj-text)]"
                      : "border-[var(--lj-border)] bg-[var(--lj-inset)] text-[var(--lj-muted)] hover:text-[var(--lj-text)]"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>

          {/* Core 2000 Blue Progress Bar + Toolbar */}
          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--lj-muted)] tabular-nums">
              <span>
                N5 {stats.n5Read}/{stats.n5Total} · N4 {stats.n4Read}/{stats.n4Total} · N3{" "}
                {stats.n3Read}/{stats.n3Total}
              </span>
              <span className="font-semibold text-[var(--lj-text)]">
                {stats.totalRead} / {stats.total} Read ({progressPct}%)
              </span>
            </div>
            <div className="ns-progress-track">
              <div
                className="ns-progress-fill-blue"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="text-xs text-[var(--lj-muted)] tabular-nums">
                Showing {displayed.length} of {filtered.length} stories
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  aria-label="Sort stories"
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
                    className={`cursor-pointer rounded-md p-1.5 transition-colors ${
                      viewMode === "grid"
                        ? "bg-[var(--lj-surface)] text-[var(--lj-text)] shadow-xs"
                        : "text-[var(--lj-muted)]"
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={() => setViewMode("list")}
                    className={`cursor-pointer rounded-md p-1.5 transition-colors ${
                      viewMode === "list"
                        ? "bg-[var(--lj-surface)] text-[var(--lj-text)] shadow-xs"
                        : "text-[var(--lj-muted)]"
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {displayed.length === 0 ? (
          <div className="rounded-2xl border border-[var(--lj-border)] bg-[var(--lj-surface)] p-8 text-center">
            <p className="text-sm text-[var(--lj-muted)]">
              No stories match that level, topic, or search filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("ALL");
                setGenre("ALL");
                setQuery("");
                setVisibleLimit(12);
              }}
              className="mt-3 cursor-pointer rounded-xl border border-[var(--lj-border)] bg-[var(--lj-inset)] px-4 py-2 text-xs font-semibold text-[var(--lj-text)] hover:border-[var(--lj-accent)]"
            >
              Reset Story Filters
            </button>
          </div>
        ) : viewMode === "list" ? (
          <div className="ns-c2k-list">
            {displayed.map(({ story, rank }) => {
              const isRead = completedIds.includes(story.id);
              const isSaved = savedIds.includes(story.id);
              return (
                <article
                  key={story.id}
                  onClick={(ev) => onOpenStory(story.id, ev)}
                  className={`ns-story-row flex cursor-pointer items-center gap-3.5 ${
                    isRead ? "memorized" : ""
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
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[var(--lj-muted)] tabular-nums">
                      <span>{getRankCode(rank, story)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.pages.length} pages</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.genres.join(" / ")}</span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-bold text-[var(--lj-text)]">
                      {story.titleEn}{" "}
                      <span className="font-normal opacity-80">
                        — {story.titleJp}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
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
                      aria-label={isSaved ? "Remove bookmark" : "Save story"}
                      onClick={(ev) => toggleSaved(story.id, ev)}
                      className={`ns-mini-btn ${isSaved ? "saved" : ""}`}
                    >
                      <Star
                        className="h-3.5 w-3.5"
                        fill={isSaved ? "currentColor" : "none"}
                      />
                    </button>
                    <button
                      type="button"
                      aria-label={isRead ? "Marked as read" : "Mark story read"}
                      onClick={(ev) => toggleRead(story.id, ev)}
                      className={`ns-tick-btn ${isRead ? "checked" : ""}`}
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
            {displayed.map(({ story, rank }) => {
              const isRead = completedIds.includes(story.id);
              const isSaved = savedIds.includes(story.id);

              return (
                <article
                  key={story.id}
                  onClick={(ev) => onOpenStory(story.id, ev)}
                  className={`ns-story-card cursor-pointer ${
                    isRead ? "memorized" : ""
                  }`}
                >
                  <div>
                    {/* Core 2000 Top Row: Rank · Level left + Audio & Star right */}
                    <div className="flex items-center justify-between gap-2 pb-2.5">
                      <span className="font-mono text-xs font-semibold text-[var(--lj-muted)] tabular-nums">
                        {getRankCode(rank, story)}
                      </span>
                      <div className="flex items-center gap-1.5">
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
                          onClick={(ev) => toggleSaved(story.id, ev)}
                          className={`ns-mini-btn ${isSaved ? "saved" : ""}`}
                        >
                          <Star
                            className="h-3.5 w-3.5"
                            fill={isSaved ? "currentColor" : "none"}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Matched Anime Artwork Thumbnail with clean bottom scrim */}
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

                    {/* Title + Excerpt + Clean Dot-Separated Topics */}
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

                  {/* Core 2000 Card Footer with Round Blue-Glowing Read Tick */}
                  <div className="ns-story-card-footer">
                    <span className="text-xs font-medium text-[var(--lj-muted)]">
                      {isRead ? "Completed · Tap to review" : "Tap to read in Shinobi"}
                    </span>
                    <button
                      type="button"
                      aria-label={isRead ? "Unmark story as read" : "Mark story as read"}
                      title={isRead ? "Marked Read" : "Mark as Read"}
                      onClick={(ev) => toggleRead(story.id, ev)}
                      className={`ns-tick-btn ${isRead ? "checked" : ""}`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination Bar */}
        {displayed.length < filtered.length && (
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + 24)}
              className="cursor-pointer rounded-xl border border-[var(--lj-border)] bg-[var(--lj-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--lj-text)] transition-colors hover:border-[var(--lj-accent)]"
            >
              Show 24 More ({filtered.length - displayed.length} remaining)
            </button>
            <button
              type="button"
              onClick={() => setVisibleLimit(filtered.length)}
              className="cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95"
              style={{ backgroundImage: "var(--lj-accent-grad)" }}
            >
              Show All ({filtered.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
