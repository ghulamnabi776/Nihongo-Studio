import type { CardPortalTransition } from "../types/studio";

interface CardPortalOverlayProps {
  transition: CardPortalTransition | null;
}

export function CardPortalOverlay({ transition }: CardPortalOverlayProps) {
  if (!transition) return null;

  return (
    <div
      aria-hidden="true"
      className={`lj-card-portal ${transition.phase === "in" ? "lj-card-portal--in" : "lj-card-portal--out"}`}
    >
      {transition.phase === "in" && (
        <div
          className="lj-card-portal-origin"
          style={{
            left: `${transition.ox || 0}px`,
            top: `${transition.oy || 0}px`,
          }}
        />
      )}
      <div className="lj-card-portal-left" />
      <div className="lj-card-portal-right" />
      <div className="lj-card-portal-seam" />
      <img
        src={transition.image}
        alt=""
        decoding="async"
        className="lj-card-portal-bg"
      />
      <div className="lj-card-portal-crest">
        {transition.seal && (
          <div className="lj-card-portal-seal">{transition.seal}</div>
        )}
        <div className="lj-card-portal-jp">{transition.jp}</div>
        <div className="lj-card-portal-title">{transition.title}</div>
        <div className="lj-card-portal-line" />
        <div className="lj-card-portal-sub">{transition.subtitle}</div>
      </div>
    </div>
  );
}
