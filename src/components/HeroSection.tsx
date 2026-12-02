import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";
import { type MouseEvent, type RefObject } from "react";
import { HERO_SLIDES } from "../data/studyContent";
import type { BunpoView, StudioSectionId } from "../types/studio";
import { SpeakerGlyph } from "./SpeakerGlyph";

interface HeroSectionProps {
  heroRef: RefObject<HTMLElement | null>;
  heroSlideIdx: number;
  activeStripIdx: number;
  reducedMotion: boolean;
  totalRulesCount: number;
  onChangeSlide: (nextIdx: number) => void;
  onChangeStrip: (idx: number) => void;
  onOpenSection: (
    sectionId: StudioSectionId,
    bunpoView?: BunpoView,
    ev?: MouseEvent<HTMLElement>
  ) => void;
}

export function HeroSection({
  heroRef,
  heroSlideIdx,
  activeStripIdx,
  reducedMotion,
  totalRulesCount,
  onChangeSlide,
  onChangeStrip,
  onOpenSection,
}: HeroSectionProps) {
  const heroSlide = HERO_SLIDES[heroSlideIdx] || HERO_SLIDES[0];

  return (
    <section ref={heroRef} id="hero-top" className="lj-hero">
      {HERO_SLIDES.map((s, idx) => {
        const isCurr = idx === heroSlideIdx;
        const isNeighbor =
          idx === (heroSlideIdx + 1) % HERO_SLIDES.length ||
          idx === (heroSlideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
        if (!isCurr && !isNeighbor) return null;

        return (
          <img
            key={s.num}
            src={s.image}
            alt={s.label}
            decoding="async"
            referrerPolicy="no-referrer"
            className={`${isCurr && !reducedMotion ? "animate-bg-breathe " : ""}absolute inset-0 h-full w-full object-cover object-center`}
            style={{
              opacity: isCurr ? 0.78 : 0,
              transform: isCurr ? "scale(1.01)" : "scale(1.06)",
              transition:
                "opacity 680ms ease, transform 950ms cubic-bezier(0.16, 1, 0.3, 1)",
              zIndex: isCurr ? 1 : 0,
            }}
          />
        );
      })}

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background:
            "linear-gradient(180deg, rgba(16,20,27,0.45) 0%, rgba(16,20,27,0.28) 45%, rgba(22,27,34,0.96) 96%)",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background:
            "linear-gradient(95deg, rgba(16,20,27,0.78) 0%, rgba(16,20,27,0.22) 56%, rgba(16,20,27,0.48) 100%)",
        }}
      />

      <div className="lj-hero-inner lj-hero-enter">
        <div className="lj-hero-top">
          <div>
            <h1 className="lj-hero-title">
              <span style={{ display: "block" }}>LEARN</span>
              <span style={{ display: "block" }}>JAPANESE</span>
            </h1>
            <p className="lj-hero-sub">
              日本語を学ぼう — Master grammar, essential vocabulary, authentic
              reading passages, and spoken Japanese in one calm Kyoto study
              studio.
            </p>
          </div>

          <div className="lj-slide-rail" aria-label="Hero Scene Switcher">
            {HERO_SLIDES.map((s, idx) => {
              const isCurr = idx === heroSlideIdx;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => onChangeSlide(idx)}
                  title={s.label}
                  className={`lj-slide-num ${isCurr ? "lj-slide-num--active" : ""}`}
                >
                  <span>{s.num}</span>
                  {isCurr && (
                    <span
                      style={{
                        display: "block",
                        width: "28px",
                        height: "2px",
                        background: "#D95B38",
                      }}
                    />
                  )}
                </button>
              );
            })}

            <div className="lj-slide-controls">
              <button
                type="button"
                onClick={() =>
                  onChangeSlide(
                    (heroSlideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                aria-label="Previous Kyoto backdrop"
                className="lj-slide-arrow"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeSlide((heroSlideIdx + 1) % HERO_SLIDES.length)
                }
                aria-label="Next Kyoto backdrop"
                className="lj-slide-arrow"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="lj-slide-caption">{heroSlide.label}</div>
          </div>
        </div>

        <div>
          <div className="lj-hero-strip">
            <div
              className="lj-strip-item"
              onMouseEnter={() => onChangeStrip(0)}
            >
              <BookOpen className="h-4 w-4" style={{ color: "#D95B38" }} />
              <p
                style={{
                  fontSize: "12px",
                  lineHeight: 1.55,
                  color: "rgba(226,232,240,0.72)",
                }}
              >
                {totalRulesCount} JLPT N5 &amp; N4 grammar structures explained
                in English, اردو &amp; سنڌي with furigana.
              </p>
              <button
                type="button"
                onClick={(e) => {
                  onChangeStrip(0);
                  onOpenSection("bunpo", "directory", e);
                }}
                className="lj-strip-link"
              >
                <span>OPEN BUNPO</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              className="lj-strip-item"
              onMouseEnter={() => onChangeStrip(1)}
            >
              <Layers
                className="h-4 w-4"
                style={{ color: "rgba(226,232,240,0.75)" }}
              />
              <p
                style={{
                  fontSize: "12px",
                  lineHeight: 1.55,
                  color: "rgba(226,232,240,0.72)",
                }}
              >
                Core daily Tango vocabulary decks with spoken Japanese audio and
                interactive recall.
              </p>
              <button
                type="button"
                onClick={(e) => {
                  onChangeStrip(1);
                  onOpenSection("tango", undefined, e);
                }}
                className="lj-strip-link"
              >
                <span>STUDY TANGO</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              className="lj-strip-item"
              onMouseEnter={() => onChangeStrip(2)}
            >
              <SpeakerGlyph className="h-4 w-4" />
              <p
                style={{
                  fontSize: "12px",
                  lineHeight: 1.55,
                  color: "rgba(226,232,240,0.72)",
                }}
              >
                Guided Dokkai reading stories and Choukai listening drills built
                to train natural comprehension.
              </p>
              <button
                type="button"
                onClick={(e) => {
                  onChangeStrip(2);
                  onOpenSection("choukai", undefined, e);
                }}
                className="lj-strip-link"
              >
                <span>TRAIN LISTENING</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lj-strip-track">
            <div
              className="lj-strip-active-bar"
              style={{
                transform: `translateX(${activeStripIdx * 100}%)`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
