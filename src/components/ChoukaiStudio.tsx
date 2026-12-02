import { Play } from "lucide-react";
import { useEffect, useState } from "react";
import { CHOUKAI_TRACKS } from "../data/studyContent";
import type { ExplanationLang } from "../types/grammar";
import { speakJapanese, stopJapaneseSpeech } from "../utils/speech";
import { RubyText } from "./RubyText";

interface ChoukaiStudioProps {
  showFurigana: boolean;
  explanationLang: ExplanationLang;
}

const WAVE_BAR_HEIGHTS = [14, 22, 28, 18, 26, 16, 24, 14];

export function ChoukaiStudio({
  showFurigana,
  explanationLang,
}: ChoukaiStudioProps) {
  const [activeId, setActiveId] = useState<string>(CHOUKAI_TRACKS[0].id);
  const [playing, setPlaying] = useState(false);
  const [speedRate, setSpeedRate] = useState(0.94);
  const [showTranscript, setShowTranscript] = useState(false);
  const [picked, setPicked] = useState<Record<string, number>>({});

  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  const track =
    CHOUKAI_TRACKS.find((t) => t.id === activeId) || CHOUKAI_TRACKS[0];
  const selectedOpt = picked[track.id];

  const handleSelectTrack = (id: string) => {
    stopJapaneseSpeech();
    setPlaying(false);
    setActiveId(id);
  };

  const handlePlay = (rateOverride?: number) => {
    if (playing && !rateOverride) {
      stopJapaneseSpeech();
      setPlaying(false);
      return;
    }
    const rate = rateOverride || speedRate;
    setPlaying(true);
    speakJapanese(track.transcriptJp, rate, () => setPlaying(false));
  };

  return (
    <div className="lj-container">
      <div className="lj-subbar">
        <div className="lj-tab-row">
          {CHOUKAI_TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSelectTrack(t.id)}
              className={`lj-tab-btn ${t.id === activeId ? "lj-tab-btn--active" : ""}`}
            >
              {t.level} · {t.jpLabel}
            </button>
          ))}
        </div>

        <div className="lj-tab-row">
          <button
            type="button"
            onClick={() => setSpeedRate(0.94)}
            className={`lj-tab-btn ${speedRate === 0.94 ? "lj-tab-btn--active" : ""}`}
          >
            1.0x Natural
          </button>
          <button
            type="button"
            onClick={() => setSpeedRate(0.72)}
            className={`lj-tab-btn ${speedRate === 0.72 ? "lj-tab-btn--active" : ""}`}
          >
            0.7x Slow Clear
          </button>
          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className={`lj-tab-btn ${showTranscript ? "lj-tab-btn--active" : ""}`}
          >
            {showTranscript ? "Hide Script" : "Reveal Script"}
          </button>
        </div>
      </div>

      <div className="lj-studio-grid-2">
        <div className="lj-card flex flex-col justify-between gap-4">
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 600,
                color: "#E6B85C",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {track.level} Listening Drill
            </div>
            <h3 className="mt-1 text-xl font-bold text-white">{track.title}</h3>
            <div
              className="mt-1 text-xs"
              style={{ color: "rgba(226,232,240,0.68)" }}
            >
              Listen carefully first, then answer before revealing the Japanese
              script.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              padding: "1rem",
              borderRadius: "0.75rem",
              background: "rgba(11,15,22,0.8)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <button
              type="button"
              onClick={() => handlePlay()}
              className="lj-cta-btn"
            >
              <Play className="h-4 w-4" />
              <span>{playing ? "Stop Audio" : "Play Dialogue"}</span>
            </button>
            <div
              className="flex items-center gap-1"
              style={{ height: "28px" }}
              aria-hidden="true"
            >
              {WAVE_BAR_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  className={playing ? "lj-audio-bar" : ""}
                  style={{
                    display: "block",
                    width: "3px",
                    height: `${h}px`,
                    borderRadius: "9999px",
                    background: playing ? "#D95B38" : "rgba(255,255,255,0.22)",
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {showTranscript && (
            <div
              style={{
                padding: "0.95rem",
                borderRadius: "0.75rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(230,184,92,0.22)",
              }}
            >
              <div className="text-base font-medium leading-relaxed text-white">
                <RubyText
                  text={track.transcriptJp}
                  showFurigana={showFurigana}
                />
              </div>
              <div
                className="mt-2 text-xs"
                style={{ color: "rgba(226,232,240,0.8)" }}
              >
                {track.en}
              </div>
              {(explanationLang === "all" || explanationLang === "ur") && (
                <div
                  dir="rtl"
                  style={{
                    marginTop: "0.3rem",
                    fontSize: "13px",
                    color: "#E6B85C",
                    fontFamily: "'Noto Naskh Arabic', sans-serif",
                  }}
                >
                  {track.ur}
                </div>
              )}
              {(explanationLang === "all" || explanationLang === "sd") && (
                <div
                  dir="rtl"
                  style={{
                    marginTop: "0.2rem",
                    fontSize: "13px",
                    color: "rgba(226,232,240,0.75)",
                    fontFamily: "'Noto Naskh Arabic', sans-serif",
                  }}
                >
                  {track.sd}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="lj-card flex flex-col justify-between gap-4">
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#D95B38",
              }}
            >
              Listening Question
            </div>
            <h4 className="mt-2 text-lg font-semibold text-white">
              {track.question}
            </h4>
          </div>

          <div className="flex flex-col gap-2">
            {track.options.map((opt, idx) => {
              const isChosen = selectedOpt === idx;
              const isRight = idx === track.answerIndex;
              let borderCol = "rgba(255,255,255,0.12)";
              let bgCol = "rgba(255,255,255,0.03)";
              if (selectedOpt !== undefined) {
                if (isRight) {
                  borderCol = "#2FA87E";
                  bgCol = "rgba(47,168,126,0.18)";
                } else if (isChosen) {
                  borderCol = "#D95B38";
                  bgCol = "rgba(217,91,56,0.18)";
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setPicked((prev) => ({
                      ...prev,
                      [track.id]: idx,
                    }))
                  }
                  style={{
                    cursor: "pointer",
                    textAlign: "left",
                    padding: "0.8rem 1rem",
                    borderRadius: "0.6rem",
                    border: `1px solid ${borderCol}`,
                    background: bgCol,
                    color: "#F1F5F9",
                    fontSize: "0.88rem",
                    fontWeight: 500,
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedOpt !== undefined && (
            <div
              style={{
                fontSize: "0.82rem",
                fontWeight: 600,
                color:
                  selectedOpt === track.answerIndex ? "#3DD6A2" : "#F59E0B",
              }}
            >
              {selectedOpt === track.answerIndex
                ? "Correct! Try revealing the script or advancing to the next track."
                : "Not quite — try listening again at 0.7x Slow Clear."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
