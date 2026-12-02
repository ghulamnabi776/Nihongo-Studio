import type { MouseEvent } from "react";
import { SECTION_MEDIA } from "../data/scenes";
import { TANGO_SUBAPPS } from "../data/studyContent";
import type { TangoSubAppId } from "../types/studio";

interface TangoStudioProps {
  onOpenSubApp: (
    subId: TangoSubAppId,
    event: MouseEvent<HTMLButtonElement>
  ) => void;
}

export function TangoStudio({ onOpenSubApp }: TangoStudioProps) {
  return (
    <div className="lj-container">
      <div className="lj-pillar-grid lj-pillar-grid--2">
        {TANGO_SUBAPPS.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            onClick={(e) => onOpenSubApp(card.id, e)}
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
    </div>
  );
}
