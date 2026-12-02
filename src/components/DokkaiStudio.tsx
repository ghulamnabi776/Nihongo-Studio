import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { DOKKAI_PASSAGES } from "../data/studyContent";
import type { ExplanationLang } from "../types/grammar";
import { speakJapanese, stopJapaneseSpeech } from "../utils/speech";
import { RubyText } from "./RubyText";
import { SpeakerGlyph } from "./SpeakerGlyph";

interface DokkaiStudioProps {
  showFurigana: boolean;
  showRomaji: boolean;
  explanationLang: ExplanationLang;
  onToggleFurigana: () => void;
}

export function DokkaiStudio({
  showFurigana,
  showRomaji,
  explanationLang,
  onToggleFurigana,
}: DokkaiStudioProps) {
  const [activeId, setActiveId] = useState<string>(DOKKAI_PASSAGES[0].id);
  const [showTranslation, setShowTranslation] = useState(true);
  const [pickedAnswer, setPickedAnswer] = useState<Record<string, number>>({});
  const [readingAloud, setReadingAloud] = useState(false);

  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  const passage =
    DOKKAI_PASSAGES.find((p) => p.id === activeId) || DOKKAI_PASSAGES[0];
  const selectedOpt = pickedAnswer[passage.id];

  const handleSelectPassage = (id: string) => {
    stopJapaneseSpeech();
    setReadingAloud(false);
    setActiveId(id);
  };

  const handleReadPassage = () => {
    if (readingAloud) {
      stopJapaneseSpeech();
      setReadingAloud(false);
      return;
    }
    setReadingAloud(true);
    const fullText = passage.sentences.map((s) => s.jp).join(" ");
    speakJapanese(fullText, 0.88, () => setReadingAloud(false));
  };

  return (
    <div className="lj-container">
      <div className="lj-subbar">
        <div className="lj-tab-row">
          {DOKKAI_PASSAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPassage(p.id)}
              className={`lj-tab-btn ${p.id === activeId ? "lj-tab-btn--active" : ""}`}
            >
              {p.level} · {p.titleJp}
            </button>
          ))}
        </div>

        <div className="lj-tab-row">
          <button
            type="button"
            onClick={onToggleFurigana}
            className={`lj-tab-btn ${showFurigana ? "lj-tab-btn--active" : ""}`}
          >
            {showFurigana ? (
              <Eye className="h-3.5 w-3.5" />
            ) : (
              <EyeOff className="h-3.5 w-3.5" />
            )}
            <span>Furigana</span>
          </button>
          <button
            type="button"
            onClick={() => setShowTranslation((v) => !v)}
            className={`lj-tab-btn ${showTranslation ? "lj-tab-btn--active" : ""}`}
          >
            {showTranslation ? "Hide Translation" : "Show Translation"}
          </button>
          <button
            type="button"
            onClick={handleReadPassage}
            className="lj-cta-btn"
          >
            <SpeakerGlyph />
            <span>{readingAloud ? "Stop Reading" : "Read Passage"}</span>
          </button>
        </div>
      </div>

      <div className="lj-studio-grid-2">
        <div
          className="lj-card flex flex-col justify-between gap-4"
          style={{ padding: 0, overflow: "hidden" }}
        >
          <div
            style={{ position: "relative", height: "210px", overflow: "hidden" }}
          >
            <img
              src={passage.image}
              alt={passage.titleEn}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(16,22,30,0.94) 8%, rgba(16,22,30,0.2) 100%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "1.25rem",
                bottom: "1rem",
                right: "1.25rem",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#E6B85C",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {passage.level} Reading Passage
              </div>
              <h3 className="text-xl font-bold text-white">
                {passage.titleJp}
              </h3>
              <div
                className="text-xs"
                style={{ color: "rgba(226,232,240,0.78)" }}
              >
                {passage.titleEn}
              </div>
            </div>
          </div>

          <div style={{ padding: "0 1.25rem 1.25rem" }}>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#D95B38",
              }}
            >
              Comprehension Check
            </div>
            <div className="mt-2 text-sm font-semibold text-white">
              {passage.question}
            </div>
            <div className="mt-3 flex flex-col gap-2">
              {passage.options.map((opt, idx) => {
                const picked = selectedOpt === idx;
                const isCorrect = idx === passage.answerIndex;
                let borderCol = "rgba(255,255,255,0.12)";
                let bgCol = "rgba(255,255,255,0.03)";
                if (selectedOpt !== undefined) {
                  if (isCorrect) {
                    borderCol = "#2FA87E";
                    bgCol = "rgba(47,168,126,0.16)";
                  } else if (picked) {
                    borderCol = "#D95B38";
                    bgCol = "rgba(217,91,56,0.18)";
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setPickedAnswer((prev) => ({
                        ...prev,
                        [passage.id]: idx,
                      }))
                    }
                    style={{
                      cursor: "pointer",
                      textAlign: "left",
                      padding: "0.65rem 0.85rem",
                      borderRadius: "0.55rem",
                      border: `1px solid ${borderCol}`,
                      background: bgCol,
                      color: "#F1F5F9",
                      fontSize: "0.82rem",
                      fontWeight: 500,
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {passage.sentences.map((s, idx) => (
            <div key={idx} className="lj-card">
              <div className="flex items-start justify-between gap-3">
                <div className="text-lg font-medium leading-relaxed text-white">
                  <RubyText text={s.jp} showFurigana={showFurigana} />
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(s.jp, 0.9)}
                  className="lj-audio-btn"
                  aria-label="Speak sentence"
                >
                  <SpeakerGlyph />
                </button>
              </div>
              {showRomaji && (
                <div
                  className="mt-1 text-xs"
                  style={{ color: "rgba(226,232,240,0.62)" }}
                >
                  {s.romaji}
                </div>
              )}
              {showTranslation && (
                <div
                  style={{
                    marginTop: "0.65rem",
                    paddingTop: "0.55rem",
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div
                    className="text-sm"
                    style={{ color: "rgba(241,245,249,0.9)" }}
                  >
                    {s.en}
                  </div>
                  {(explanationLang === "all" || explanationLang === "ur") && (
                    <div
                      dir="rtl"
                      style={{
                        marginTop: "0.25rem",
                        fontSize: "13px",
                        color: "#E6B85C",
                        fontFamily: "'Noto Naskh Arabic', sans-serif",
                      }}
                    >
                      {s.ur}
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
                      {s.sd}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
