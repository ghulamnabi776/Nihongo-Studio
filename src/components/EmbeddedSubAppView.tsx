import { ArrowLeft } from "lucide-react";

interface EmbeddedSubAppViewProps {
  appKey: string;
  src: string;
  title: string;
  onBackHome: () => void;
  onFrameReady: () => void;
}

export function EmbeddedSubAppView({
  appKey,
  src,
  title,
  onBackHome,
  onFrameReady,
}: EmbeddedSubAppViewProps) {
  return (
    <div className="embedded-web-shell lj-studio-reveal">
      <div className="embedded-web-bar">
        <button
          type="button"
          onClick={onBackHome}
          className="embedded-web-back-btn"
          aria-label="Back to Home"
          title="Back to Home"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
      <iframe
        key={appKey}
        src={src}
        title={title}
        className="embedded-web-iframe"
        allow="autoplay"
        onLoad={onFrameReady}
        onError={onFrameReady}
      />
    </div>
  );
}
