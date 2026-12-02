import { BookOpen, Play } from "lucide-react";
import type { MouseEvent } from "react";
import { SECTION_MEDIA } from "../data/scenes";
import type { BunpoView, StudioSectionId } from "../types/studio";

interface InspireSectionProps {
  inspirePlaying: boolean;
  onToggleInspirePlay: () => void;
  onOpenSection: (
    sectionId: StudioSectionId,
    bunpoView?: BunpoView,
    ev?: MouseEvent<HTMLElement>
  ) => void;
}

export function InspireSection({
  inspirePlaying,
  onToggleInspirePlay,
  onOpenSection,
}: InspireSectionProps) {
  return (
    <section id="inspire-section" className="lj-inspire-section">
      <img
        src={SECTION_MEDIA.starryMtFujiNight}
        alt="Starry sky above Mt. Fuji"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
        style={{ filter: "brightness(0.75) contrast(1.08)" }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(16,21,28,0.92) 0%, rgba(16,21,28,0.42) 45%, rgba(14,19,26,0.9) 100%)",
        }}
      />

      <div className="lj-inspire-inner">
        <div>
          <h2 className="lj-inspire-title">
            <span style={{ display: "block" }}>LEARN AND</span>
            <span style={{ display: "block" }}>INSPIRE YOUR</span>
            <span style={{ display: "block" }}>LIFE</span>
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onToggleInspirePlay}
              className="lj-inspire-play"
            >
              <span className="lj-inspire-play-circle">
                <Play className="h-4 w-4" />
              </span>
              <span>
                {inspirePlaying
                  ? "継続は力なり — Playing..."
                  : "Listen in Japanese · 日本語で聴く"}
              </span>
            </button>
          </div>
        </div>

        <div className="lj-inspire-bottom">
          <p
            style={{
              maxWidth: "24rem",
              fontSize: "12px",
              lineHeight: 1.65,
              color: "rgba(226,232,240,0.74)",
            }}
          >
            Fluency is built in quiet moments — one rule of Bunpo, one word of
            Tango, one story of Dokkai, and one spoken phrase of Choukai every
            single day.
          </p>

          <div className="lj-thumb-grid">
            <button
              type="button"
              onClick={(e) => onOpenSection("dokkai", undefined, e)}
              className="lj-thumb-card"
            >
              <img
                src={SECTION_MEDIA.kyotoWaterfall}
                alt="Dokkai Reading Practice"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(10,14,20,0.42)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.3rem",
                }}
              >
                <span
                  className="lj-inspire-play-circle"
                  style={{ width: "34px", height: "34px" }}
                >
                  <BookOpen className="h-3.5 w-3.5 text-white" />
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "#FFFFFF",
                  }}
                >
                  DOKKAI · 読解
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={(e) => onOpenSection("choukai", undefined, e)}
              className="lj-thumb-card"
            >
              <img
                src={SECTION_MEDIA.kyotoCourtyard}
                alt="Choukai Listening Practice"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(10,14,20,0.42)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.3rem",
                }}
              >
                <span
                  className="lj-inspire-play-circle"
                  style={{ width: "34px", height: "34px" }}
                >
                  <Play className="h-3.5 w-3.5 text-white" />
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "#FFFFFF",
                  }}
                >
                  CHOUKAI · 聴解
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
