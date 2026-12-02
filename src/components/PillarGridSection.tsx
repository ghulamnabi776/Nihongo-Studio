import type { MouseEvent } from "react";
import { SECTION_MEDIA } from "../data/scenes";
import { PILLAR_CARDS } from "../data/studyContent";
import type { BunpoView, StudioSectionId } from "../types/studio";

interface PillarGridSectionProps {
  onOpenSection: (
    sectionId: StudioSectionId,
    bunpoView?: BunpoView,
    ev?: MouseEvent<HTMLElement>
  ) => void;
}

export function PillarGridSection({ onOpenSection }: PillarGridSectionProps) {
  return (
    <section id="pillars-section" className="lj-pillar-section">
      <div className="lj-section-head">
        <p className="lj-section-eyebrow">
          一歩ずつ、日本語を極める · Four Ways to Fluency
        </p>
        <h2 className="lj-section-title">CHOOSE YOUR STUDY PILLAR</h2>
      </div>

      <div className="lj-pillar-grid">
        {PILLAR_CARDS.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            onClick={(e) =>
              onOpenSection(
                card.id,
                card.id === "bunpo" ? "directory" : undefined,
                e
              )
            }
            className={`lj-pillar-card ${idx === 0 ? "lj-pillar-card--active" : ""}`}
          >
            <img
              src={card.image}
              alt={card.title}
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
              <div className="lj-pillar-card-title">{card.title}</div>
              <div className="lj-pillar-card-jp">{card.jp}</div>
              <div className="lj-pillar-card-sub">{card.subtitle}</div>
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
  );
}
