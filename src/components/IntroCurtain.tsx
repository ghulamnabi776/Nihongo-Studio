import { ArrowRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { SECTION_MEDIA } from "../data/scenes";
import { INTRO_PILLAR_ORBITS, INTRO_SAKURA_MOTES } from "../data/studyContent";
import type { BunpoView } from "../types/studio";
import { getPS5AudioEngine, type StudioAudioEngine } from "../utils/audioEngine";
import { BunpouStudyArtifact } from "./intro/BunpouStudyArtifact";
import { StudioCreationCanvas } from "./intro/StudioCreationCanvas";
import { VectorMorphEmblem } from "./intro/VectorMorphEmblem";

const ENTER_TRANSITION_MS = 980;

interface IntroCurtainProps {
  isDark?: boolean;
  reducedMotion: boolean;
  onStartEnter: () => void;
  onComplete: () => void;
  onNavigate?: (view: BunpoView) => void;
}

export function IntroCurtain({
  reducedMotion,
  onStartEnter,
  onComplete,
  onNavigate,
}: IntroCurtainProps) {
  const [showSplash, setShowSplash] = useState(() => !reducedMotion);
  const [splashLeaving, setSplashLeaving] = useState(false);
  const [splashRunId, setSplashRunId] = useState(0);
  const splashTimersRef = useRef<{ leave: number; done: number }>({
    leave: 0,
    done: 0,
  });
  const enterTimersRef = useRef<number[]>([]);
  const justUnlockedAtRef = useRef(0);

  const [mounted, setMounted] = useState(() => Boolean(reducedMotion));
  const [step, setStep] = useState(reducedMotion ? 2 : 0);
  const [swipePulse, setSwipePulse] = useState({ id: 0, dir: 1 });
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const [isDragging, setIsDragging] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [portalPhase, setPortalPhase] = useState<"idle" | "closing" | "opening">(
    "idle"
  );
  const [liteScenes, setLiteScenes] = useState<string[]>(() => [
    SECTION_MEDIA.kyotoCanopy,
    SECTION_MEDIA.kyotoWaterfall,
    SECTION_MEDIA.kyotoCourtyard,
  ]);
  const [audioStatus, setAudioStatus] = useState<string>("pending");
  const [audioMuted, setAudioMuted] = useState(() => {
    const e = getPS5AudioEngine();
    return e ? e.isMuted() : false;
  });

  const stepRef = useRef(reducedMotion ? 2 : 0);
  const lastSwipeAtRef = useRef(0);
  const exitingRef = useRef(false);
  const audioRef = useRef<StudioAudioEngine | null>(null);
  const introStartAtRef = useRef(performance.now());
  const gestureRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    handled: false,
  });
  const audioStatusRef = useRef("pending");
  const audioStartedAtRef = useRef(0);

  const scheduleSplashEndTimers = useCallback((delayScale = 1) => {
    window.clearTimeout(splashTimersRef.current.leave);
    window.clearTimeout(splashTimersRef.current.done);
    splashTimersRef.current.leave = window.setTimeout(() => {
      setSplashLeaving(true);
      setMounted(true);
    }, Math.round(5850 * delayScale));
    splashTimersRef.current.done = window.setTimeout(() => {
      setShowSplash(false);
    }, Math.round(6480 * delayScale));
  }, []);

  const getSyncedSplashTime = useCallback((nowMs: number) => {
    const eng = audioRef.current;
    if (eng) {
      const at = eng.getLogoCurrentTime();
      if (typeof at === "number" && at >= 0) return at;
    }
    return Math.max(0, (nowMs - introStartAtRef.current) / 1000);
  }, []);

  const resyncAndStartSplashAudio = useCallback(() => {
    const eng = audioRef.current;
    if (!eng || eng.isMuted()) return;
    justUnlockedAtRef.current = performance.now();
    const elapsed = (performance.now() - introStartAtRef.current) / 1000;
    const shouldRestartFromZero = elapsed > 0.35;
    if (shouldRestartFromZero) {
      introStartAtRef.current = performance.now();
      setSplashRunId((n) => n + 1);
      scheduleSplashEndTimers(1);
    }
    eng.startIntro(shouldRestartFromZero ? 0 : elapsed, shouldRestartFromZero).then(
      (st) => {
        if (st === "running") {
          audioStatusRef.current = "running";
          if (!audioStartedAtRef.current) {
            audioStartedAtRef.current = performance.now();
          }
          setAudioStatus("running");
        }
      }
    );
  }, [scheduleSplashEndTimers]);

  const skipSplash = useCallback(
    (e?: ReactMouseEvent | KeyboardEvent) => {
      if (e && "stopPropagation" in e && typeof e.stopPropagation === "function") {
        e.stopPropagation();
      }
      if (!showSplash || splashLeaving) return;
      window.clearTimeout(splashTimersRef.current.leave);
      window.clearTimeout(splashTimersRef.current.done);
      audioRef.current?.stopLogoAudio(0.32);
      setSplashLeaving(true);
      setMounted(true);
      splashTimersRef.current.done = window.setTimeout(
        () => setShowSplash(false),
        480
      );
    },
    [showSplash, splashLeaving]
  );

  const handleSplashSurfaceTap = useCallback(() => {
    if (!showSplash || splashLeaving) return;
    const eng = audioRef.current;
    if (
      eng &&
      !eng.isMuted() &&
      (audioStatusRef.current !== "running" ||
        performance.now() - justUnlockedAtRef.current < 900)
    ) {
      if (audioStatusRef.current !== "running") resyncAndStartSplashAudio();
      return;
    }
    skipSplash();
  }, [showSplash, splashLeaving, resyncAndStartSplashAudio, skipSplash]);

  const showSplashRef = useRef(!reducedMotion);
  showSplashRef.current = showSplash;

  const goToStep = useCallback((next: number) => {
    if (exitingRef.current || showSplashRef.current) return;
    const clamped = Math.max(0, Math.min(2, next));
    if (clamped === stepRef.current) return;
    const now = performance.now();
    if (now - lastSwipeAtRef.current < 340) return;
    lastSwipeAtRef.current = now;
    const oldStep = stepRef.current;
    const dir = clamped > oldStep ? 1 : -1;
    stepRef.current = clamped;
    setStep(clamped);
    setSwipePulse((p) => ({ id: p.id + 1, dir }));
    audioRef.current?.playSwipe(clamped, dir);
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const eng = getPS5AudioEngine();
    audioRef.current = eng;
    introStartAtRef.current = performance.now();

    if (eng) {
      eng.resetIntroCues();
      if (!reducedMotion) {
        eng.startIntro(0).then((st) => {
          const ok = st === "running";
          audioStatusRef.current = ok ? "running" : "needs-gesture";
          if (ok && !audioStartedAtRef.current) {
            audioStartedAtRef.current = performance.now();
          }
          setAudioStatus(audioStatusRef.current);
        });
      }
    }

    const objectUrlsToRevoke: string[] = [];
    const downscaleScene = (src: string, idx: number) => {
      if (typeof window === "undefined" || typeof window.Image !== "function") {
        return;
      }
      const im = new window.Image();
      im.onload = () => {
        try {
          const maxW = 1280;
          const scale = Math.min(1, maxW / (im.naturalWidth || maxW));
          const cw = Math.max(
            320,
            Math.round((im.naturalWidth || 1280) * scale)
          );
          const ch = Math.max(
            180,
            Math.round((im.naturalHeight || 720) * scale)
          );
          const cv = document.createElement("canvas");
          cv.width = cw;
          cv.height = ch;
          const cx2 = cv.getContext("2d", { alpha: false });
          if (cx2) {
            cx2.drawImage(im, 0, 0, cw, ch);
            cv.toBlob(
              (blob) => {
                if (!blob) return;
                const url = URL.createObjectURL(blob);
                objectUrlsToRevoke.push(url);
                setLiteScenes((prev) => {
                  const next = prev.slice();
                  next[idx] = url;
                  return next;
                });
              },
              "image/jpeg",
              0.84
            );
          }
        } catch {
          // Fallback to original imported assets
        }
      };
      im.src = src;
    };

    const tDecode = window.setTimeout(
      () => downscaleScene(SECTION_MEDIA.kyotoCanopy, 0),
      2900
    );
    const tDecode2 = window.setTimeout(
      () => downscaleScene(SECTION_MEDIA.kyotoWaterfall, 1),
      3600
    );
    const tDecode3 = window.setTimeout(
      () => downscaleScene(SECTION_MEDIA.kyotoCourtyard, 2),
      4300
    );

    const unlockOnGesture = (ev: Event) => {
      if (!audioRef.current || audioRef.current.isMuted()) return;
      const target = ev.target as Element | null;
      if (
        target &&
        typeof target.closest === "function" &&
        target.closest(".kyoto-aaa-skip-btn, [data-audio-toggle]")
      ) {
        return;
      }
      if (audioStatusRef.current !== "running") {
        if (showSplashRef.current) {
          resyncAndStartSplashAudio();
        } else {
          justUnlockedAtRef.current = performance.now();
          const elapsed = (performance.now() - introStartAtRef.current) / 1000;
          audioRef.current.startIntro(elapsed).then((st) => {
            if (st === "running") {
              audioStatusRef.current = "running";
              setAudioStatus("running");
            }
          });
        }
      }
    };

    window.addEventListener("pointerdown", unlockOnGesture, { passive: true });
    window.addEventListener("touchstart", unlockOnGesture, { passive: true });
    window.addEventListener("wheel", unlockOnGesture, { passive: true });
    window.addEventListener("keydown", unlockOnGesture, { passive: true });

    if (reducedMotion) {
      setShowSplash(false);
      setMounted(true);
    } else {
      scheduleSplashEndTimers(1);
    }

    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(tDecode);
      window.clearTimeout(tDecode2);
      window.clearTimeout(tDecode3);
      objectUrlsToRevoke.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // Ignore
        }
      });
      window.clearTimeout(splashTimersRef.current.leave);
      window.clearTimeout(splashTimersRef.current.done);
      enterTimersRef.current.forEach((id) => window.clearTimeout(id));
      enterTimersRef.current = [];
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("touchstart", unlockOnGesture);
      window.removeEventListener("wheel", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
      if (audioRef.current) {
        audioRef.current.stopAmbient();
        audioRef.current = null;
      }
    };
  }, [reducedMotion, resyncAndStartSplashAudio, scheduleSplashEndTimers]);

  useEffect(() => {
    if (reducedMotion) {
      stepRef.current = 2;
      setStep(2);
    }
  }, [reducedMotion]);

  const toggleAudio = useCallback(
    (e: ReactMouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      const eng = audioRef.current;
      if (!eng) return;
      const elapsed = (performance.now() - introStartAtRef.current) / 1000;
      if (audioStatus !== "running" && !audioMuted) {
        eng.setMuted(false, true, elapsed);
        eng.startIntro(elapsed).then((st) =>
          setAudioStatus(st === "running" ? "running" : "needs-gesture")
        );
        return;
      }
      const nextMuted = !audioMuted;
      setAudioMuted(nextMuted);
      eng.setMuted(nextMuted, true, elapsed);
      if (!nextMuted) setAudioStatus("running");
    },
    [audioMuted, audioStatus]
  );

  const handleEnter = useCallback(
    (targetView?: BunpoView) => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      setExiting(true);
      audioRef.current?.playEnterPortal();
      if (targetView && onNavigate) onNavigate(targetView);

      if (reducedMotion) {
        onStartEnter();
        enterTimersRef.current.push(window.setTimeout(() => onComplete(), 120));
        return;
      }

      setPortalPhase("closing");
      enterTimersRef.current.push(
        window.setTimeout(() => {
          onStartEnter();
          setPortalPhase("opening");
        }, 440)
      );
      enterTimersRef.current.push(
        window.setTimeout(() => {
          onComplete();
        }, ENTER_TRANSITION_MS)
      );
    },
    [onStartEnter, onComplete, onNavigate, reducedMotion]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showSplash) {
        if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          skipSplash(e);
        }
        return;
      }
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowRight" ||
        e.key === "PageDown" ||
        e.key === " "
      ) {
        if (stepRef.current < 2) {
          e.preventDefault();
          goToStep(stepRef.current + 1);
        }
      } else if (
        e.key === "ArrowUp" ||
        e.key === "ArrowLeft" ||
        e.key === "PageUp"
      ) {
        if (stepRef.current > 0) {
          e.preventDefault();
          goToStep(stepRef.current - 1);
        }
      } else if (e.key === "Enter" && stepRef.current === 2) {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToStep, handleEnter, showSplash, skipSplash]);

  const handleTouchStart = useCallback((e: ReactTouchEvent<HTMLDivElement>) => {
    const target = e.target as Element | null;
    if (target && typeof target.closest === "function" && target.closest("button")) {
      return;
    }
    const pt = e.touches && e.touches[0];
    if (!pt) return;
    gestureRef.current = {
      active: true,
      startX: pt.clientX,
      startY: pt.clientY,
      handled: false,
    };
  }, []);

  const handleTouchMove = useCallback(
    (e: ReactTouchEvent<HTMLDivElement>) => {
      const g = gestureRef.current;
      if (!g.active || g.handled) return;
      const pt = e.touches && e.touches[0];
      if (!pt) return;
      const dx = pt.clientX - g.startX;
      const dy = pt.clientY - g.startY;
      if (Math.abs(dy) >= 26 || Math.abs(dx) >= 32) {
        g.handled = true;
        const forward = Math.abs(dy) >= Math.abs(dx) ? dy < 0 : dx < 0;
        goToStep(stepRef.current + (forward ? 1 : -1));
      }
    },
    [goToStep]
  );

  const handleTouchEnd = useCallback(() => {
    gestureRef.current.active = false;
    gestureRef.current.handled = false;
  }, []);

  const handlePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const target = e.target as Element | null;
      if (
        target &&
        typeof target.closest === "function" &&
        target.closest("button")
      ) {
        return;
      }
      gestureRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        handled: false,
      };
      setIsDragging(true);
    },
    []
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const g = gestureRef.current;
      if (!g.active || g.handled || e.pointerType !== "mouse") return;
      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      if (Math.abs(dy) >= 30 || Math.abs(dx) >= 36) {
        g.handled = true;
        const forward = Math.abs(dy) >= Math.abs(dx) ? dy < 0 : dx < 0;
        goToStep(stepRef.current + (forward ? 1 : -1));
      }
    },
    [goToStep]
  );

  const handlePointerUp = useCallback((e?: ReactPointerEvent<HTMLDivElement>) => {
    if (e && e.pointerType !== "mouse") return;
    gestureRef.current.active = false;
    gestureRef.current.handled = false;
    setIsDragging(false);
  }, []);

  const handleWheel = useCallback(
    (e: ReactWheelEvent<HTMLDivElement>) => {
      const absY = Math.abs(e.deltaY);
      const absX = Math.abs(e.deltaX);
      if (absY < 22 && absX < 22) return;
      const forward = absY >= absX ? e.deltaY > 0 : e.deltaX > 0;
      goToStep(stepRef.current + (forward ? 1 : -1));
    },
    [goToStep]
  );

  const scenes = liteScenes;
  const artifactTransform =
    step === 0
      ? "translate3d(0, 74vh, 0) rotate(-14deg) scale(0.8)"
      : step === 1
        ? isDesktop
          ? "translate3d(0, -1vh, 0) rotate(-4deg) scale(0.98)"
          : "translate3d(0, -5vh, 0) rotate(-4deg) scale(0.82)"
        : isDesktop
          ? "translate3d(20vw, 0, 0) rotate(0deg) scale(0.96)"
          : "translate3d(0, -17vh, 0) rotate(0deg) scale(0.7)";

  const leftPortalClass = `kyoto-portal-left ${portalPhase === "closing" ? "kyoto-portal-left--closing" : portalPhase === "opening" ? "kyoto-portal-left--opening" : ""}`;
  const rightPortalClass = `kyoto-portal-right ${portalPhase === "closing" ? "kyoto-portal-right--closing" : portalPhase === "opening" ? "kyoto-portal-right--opening" : ""}`;
  const soundLabel = audioMuted ? "Sound Off" : "Sound On";

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      role="dialog"
      aria-modal="true"
      aria-label="Nihongo Studio Kyoto Gateway"
      className={`no-scrollbar kyoto-scroller ${isDragging ? "kyoto-scroller--dragging" : ""} ${exiting ? "kyoto-scroller--exiting" : ""}`}
    >
      <button
        type="button"
        onClick={toggleAudio}
        onTouchEnd={(e) => e.stopPropagation()}
        className="kyoto-audio-btn"
        data-audio-toggle="true"
        aria-label={soundLabel}
      >
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {audioMuted ? (
            <>
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </>
          ) : (
            <>
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </>
          )}
        </svg>
        <span>{soundLabel}</span>
      </button>

      <div
        className={`kyoto-stage ${exiting ? "kyoto-stage--exiting" : ""}`}
        style={{ opacity: mounted ? 1 : 0 }}
      >
        <div aria-hidden="true" className="kyoto-progress-track">
          <div
            className="kyoto-progress-fill"
            style={{
              transform: `scaleX(${step === 0 ? 0.33 : step === 1 ? 0.67 : 1})`,
            }}
          />
        </div>

        {swipePulse.id > 0 && !reducedMotion && (
          <div
            key={`wipe-${swipePulse.id}`}
            aria-hidden="true"
            className={`kyoto-swipe-wipe ${swipePulse.dir > 0 ? "kyoto-swipe-wipe--fwd" : "kyoto-swipe-wipe--back"}`}
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ backgroundColor: "#06090F" }}
        >
          {mounted &&
            scenes.map((imgSrc, idx) => {
              const isActive = step === idx;
              const shiftY = isActive ? 0 : idx < step ? -20 : 20;
              return (
                <img
                  key={idx}
                  src={imgSrc}
                  alt=""
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="kyoto-bg-layer"
                  style={{
                    opacity: isActive ? 0.82 : 0,
                    transform: `translate3d(0, ${shiftY}px, 0) scale(${isActive ? 1 : 1.045})`,
                  }}
                />
              );
            })}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(6,9,15,0.2) 0%, rgba(5,7,12,0.68) 72%, rgba(4,6,10,0.9) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              opacity: step === 2 ? 0.84 : 0.44,
              transition: "opacity 540ms ease",
              background:
                "linear-gradient(95deg, rgba(5,7,12,0.88) 0%, rgba(5,7,12,0.48) 46%, rgba(5,7,12,0.16) 100%)",
            }}
          />
          {!reducedMotion && <div className="kyoto-mist" />}
        </div>

        <div
          aria-hidden="true"
          className="kyoto-shoji-frame"
          style={{
            opacity: step === 2 ? 0.32 : 0.72,
            transform: step === 2 ? "scale(1.03)" : "scale(1)",
          }}
        />

        {mounted && !reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          >
            {INTRO_SAKURA_MOTES.slice(0, 4).map((mote, i) => (
              <span
                key={i}
                className="sakura-mote bg-[#F0AAB5]/55"
                style={
                  {
                    left: mote.left,
                    width: `${mote.size}px`,
                    height: `${Math.round(mote.size * 0.72)}px`,
                    "--mote-dur": mote.dur,
                    "--mote-delay": mote.delay,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}

        <header className="kyoto-header" style={{ pointerEvents: "none" }}>
          <div className="kyoto-brand">
            <span className="kyoto-font-display text-base font-semibold tracking-tight text-white whitespace-nowrap">
              Learn Japanese
            </span>
            <span
              className="kyoto-font-jp text-xs whitespace-nowrap"
              style={{ color: "#E6B85C" }}
            >
              日本語
            </span>
          </div>
        </header>

        <div
          aria-hidden={step !== 0}
          className="kyoto-hero-center"
          style={{
            opacity: step === 0 ? 1 : 0,
            transform:
              step === 0
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, -54px, 0) scale(0.95)",
            pointerEvents: "none",
          }}
        >
          <div
            aria-hidden="true"
            className="kyoto-eclipse-sun"
            style={{
              opacity: mounted && step === 0 ? 0.85 : 0,
              transform: mounted && step === 0 ? "scale(1)" : "scale(0.65)",
            }}
          />
          <div className="relative mx-auto flex max-w-3xl flex-col items-center">
            <div
              className="kyoto-enso-crest"
              style={{
                opacity: mounted && step === 0 ? 1 : 0,
                transform: mounted && step === 0 ? "scale(1)" : "scale(0.8)",
                transition:
                  "transform 650ms cubic-bezier(0.16, 1, 0.3, 1), opacity 500ms ease",
              }}
            >
              <svg viewBox="0 0 120 120" className="kyoto-enso-svg">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#E6B85C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className={mounted ? "kyoto-enso-stroke" : ""}
                />
              </svg>
              <div
                className="kyoto-font-jp flex h-12 w-12 items-center justify-center rounded-full border text-sm font-bold text-white"
                style={{
                  backgroundColor: "rgba(185,56,44,0.88)",
                  borderColor: "rgba(255,255,255,0.4)",
                }}
              >
                語
              </div>
            </div>

            <span
              className="text-xs font-medium uppercase"
              style={{
                letterSpacing: "0.28em",
                color: "#E6B85C",
                opacity: mounted && step === 0 ? 1 : 0,
                transition: "opacity 480ms ease 60ms",
              }}
            >
              Kyoto · Nihongo Gateway
            </span>

            <h1
              className="kyoto-font-display mt-3 font-semibold tracking-tight text-white"
              style={{
                fontSize: "clamp(2.35rem, 5.4vw, 4.75rem)",
                lineHeight: 1.04,
                textShadow: "0 10px 30px rgba(0,0,0,0.65)",
              }}
            >
              <span className="kyoto-line-mask">
                <span
                  className="kyoto-line-reveal"
                  style={{
                    opacity: mounted && step === 0 ? 1 : 0,
                    transform:
                      mounted && step === 0
                        ? "translate3d(0, 0, 0)"
                        : "translate3d(0, 105%, 0)",
                    transitionDelay: "90ms",
                  }}
                >
                  Master Japanese,
                </span>
              </span>
              <span className="kyoto-line-mask">
                <span
                  className="kyoto-line-reveal"
                  style={{
                    color: "#F8E2A8",
                    opacity: mounted && step === 0 ? 1 : 0,
                    transform:
                      mounted && step === 0
                        ? "translate3d(0, 0, 0)"
                        : "translate3d(0, 105%, 0)",
                    transitionDelay: "190ms",
                  }}
                >
                  Step by Step
                </span>
              </span>
            </h1>

            <div
              aria-hidden="true"
              className="kyoto-horizon-bar"
              style={{
                opacity: mounted && step === 0 ? 1 : 0,
                transform: mounted && step === 0 ? "scaleX(1)" : "scaleX(0)",
              }}
            />
            <p
              className="kyoto-stagger-item mt-4 max-w-xl text-sm leading-relaxed sm:text-base"
              style={{
                color: "rgba(255,255,255,0.88)",
                opacity: mounted && step === 0 ? 1 : 0,
                transform:
                  mounted && step === 0
                    ? "translate3d(0, 0, 0)"
                    : "translate3d(0, 18px, 0)",
                transitionDelay: "280ms",
              }}
            >
              Every fluent voice begins with quiet dedication. Build natural
              Japanese through grammar, core vocabulary, immersive reading, and
              real listening practice.
            </p>
          </div>
        </div>

        <div
          aria-hidden={step !== 2}
          className="kyoto-artifact-wrap"
          style={{
            opacity: step === 0 ? 0 : 1,
            transform: artifactTransform,
          }}
        >
          {mounted && !reducedMotion && step > 0 && (
            <div
              aria-hidden="true"
              className="kyoto-enso-ring-outer"
              style={{ opacity: 0.85 }}
            />
          )}
          {mounted && !reducedMotion && step > 0 && (
            <div
              aria-hidden="true"
              className="kyoto-enso-ring-inner"
              style={{ opacity: 0.7 }}
            />
          )}

          {INTRO_PILLAR_ORBITS.map((orb) => (
            <div
              key={orb.id}
              aria-hidden="true"
              className="kyoto-orbit-pill"
              style={{
                opacity: step === 1 ? 1 : 0,
                transform:
                  step === 1
                    ? `${isDesktop ? orb.posDesk : orb.posMob} scale(1)`
                    : "translate3d(0, 0, 0) scale(0.65)",
                transitionDelay: step === 1 ? orb.delay : "0ms",
              }}
            >
              <span
                className="kyoto-font-mono text-[10px] font-semibold"
                style={{ color: "#D95B38" }}
              >
                {orb.num}
              </span>
              <span
                className="kyoto-font-jp text-sm font-bold"
                style={{ color: "#E6B85C" }}
              >
                {orb.jp}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-white">
                {orb.en}
              </span>
            </div>
          ))}

          {mounted && (
            <BunpouStudyArtifact
              settled={step === 2}
              reducedMotion={reducedMotion}
            />
          )}
        </div>

        <div
          className="kyoto-step2-caption"
          style={{
            opacity: step === 1 ? 1 : 0,
            transform:
              step === 1
                ? "translate3d(0, 0, 0)"
                : "translate3d(0, 18px, 0)",
          }}
        >
          <span
            className="kyoto-font-jp text-sm font-medium"
            style={{ color: "#E6B85C" }}
          >
            言葉ひとつで、世界がひらく
          </span>
          <span
            className="mt-1 text-xs uppercase tracking-[0.18em]"
            style={{ color: "rgba(255,255,255,0.78)" }}
          >
            One word opens a new world · Swipe once more
          </span>
        </div>

        <div
          className="kyoto-stage3-wrap"
          style={{ pointerEvents: step === 2 ? "auto" : "none" }}
        >
          <div className="kyoto-stage3-text">
            <div
              className="kyoto-stagger-item flex items-center gap-3 text-xs font-semibold uppercase"
              style={{
                letterSpacing: "0.2em",
                color: "#E6B85C",
                opacity: step === 2 ? 1 : 0,
                transform:
                  step === 2
                    ? "translate3d(0, 0, 0)"
                    : "translate3d(-24px, 0, 0)",
                transitionDelay: step === 2 ? "80ms" : "0ms",
              }}
            >
              <span
                style={{
                  width: "28px",
                  height: "1px",
                  backgroundColor: "#E6B85C",
                }}
              />
              <span>Nihongo Learning Hub</span>
            </div>

            <h2
              className="kyoto-font-display kyoto-stagger-item mt-3.5 font-semibold tracking-tight text-white"
              style={{
                fontSize: "clamp(2.2rem, 4.7vw, 4.1rem)",
                lineHeight: 1.06,
                textShadow: "0 12px 30px rgba(0,0,0,0.65)",
                opacity: step === 2 ? 1 : 0,
                transform:
                  step === 2
                    ? "translate3d(0, 0, 0)"
                    : "translate3d(-26px, 0, 0)",
                transitionDelay: step === 2 ? "150ms" : "0ms",
              }}
            >
              Learn Japanese
              <br />
              <span style={{ color: "#F8E2A8" }}>with Clarity &amp; Calm</span>
            </h2>

            <p
              className="kyoto-stagger-item mt-4 max-w-lg text-sm leading-relaxed sm:text-base"
              style={{
                color: "rgba(255,255,255,0.88)",
                opacity: step === 2 ? 1 : 0,
                transform:
                  step === 2
                    ? "translate3d(0, 0, 0)"
                    : "translate3d(-24px, 0, 0)",
                transitionDelay: step === 2 ? "220ms" : "0ms",
              }}
            >
              Move at your own pace across grammar, vocabulary, guided reading,
              and listening—designed to make every study session effortless and
              lasting.
            </p>

            <div
              className="kyoto-stagger-item mt-4 flex flex-wrap items-center gap-2 text-xs font-medium tabular-nums"
              style={{
                color: "rgba(255,255,255,0.72)",
                opacity: step === 2 ? 1 : 0,
                transform:
                  step === 2
                    ? "translate3d(0, 0, 0)"
                    : "translate3d(-20px, 0, 0)",
                transitionDelay: step === 2 ? "270ms" : "0ms",
              }}
            >
              <span>Grammar</span>
              <span aria-hidden="true">·</span>
              <span>Vocabulary</span>
              <span aria-hidden="true">·</span>
              <span>Reading</span>
              <span aria-hidden="true">·</span>
              <span>Listening</span>
            </div>

            <div
              className="kyoto-stagger-item mt-7 flex items-center"
              style={{
                opacity: step === 2 ? 1 : 0,
                transform:
                  step === 2
                    ? "translate3d(0, 0, 0)"
                    : "translate3d(-18px, 0, 0)",
                transitionDelay: step === 2 ? "320ms" : "0ms",
              }}
            >
              <button
                type="button"
                onClick={() => handleEnter()}
                className="glass-sheen kyoto-enter-cta group"
              >
                <span className="kyoto-font-jp text-base font-bold">入る</span>
                <span>Enter</span>
                <ArrowRight className="h-4 w-4 kyoto-enter-arrow" />
              </button>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="kyoto-rail"
          style={{ pointerEvents: "none" }}
        >
          {[0, 1, 2].map((idx) => {
            const active = step === idx;
            return (
              <span
                key={idx}
                style={{
                  display: "block",
                  width: "6px",
                  height: active ? "24px" : "8px",
                  borderRadius: "9999px",
                  transition: "height 260ms ease, background-color 260ms ease",
                  backgroundColor: active ? "#E6B85C" : "rgba(255,255,255,0.38)",
                }}
              />
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="kyoto-scroll-cue"
          style={{ opacity: step < 2 ? 0.9 : 0 }}
        >
          {!reducedMotion && (
            <div className="kyoto-swipe-pill">
              <span className="kyoto-swipe-dot" />
            </div>
          )}
          <div
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em]"
            style={{ color: "rgba(255,255,255,0.8)" }}
          >
            <span className="kyoto-font-mono" style={{ color: "#E6B85C" }}>
              0{step + 1} / 03
            </span>
            <span>·</span>
            <span>Swipe to continue</span>
          </div>
        </div>
      </div>

      {showSplash && (
        <div
          key={`splash-${splashRunId}`}
          onClick={handleSplashSurfaceTap}
          className={`kyoto-aaa-splash ${splashLeaving ? "kyoto-aaa-splash--leaving" : ""}`}
        >
          <div aria-hidden="true" className="kyoto-ps-aurora" />
          <div aria-hidden="true" className="kyoto-ps-rays" />
          <div aria-hidden="true" className="kyoto-ps-anamorphic" />
          <StudioCreationCanvas
            paused={splashLeaving}
            getSyncTime={getSyncedSplashTime}
          />
          <div aria-hidden="true" className="kyoto-mg-bar-top" />
          <div aria-hidden="true" className="kyoto-mg-bar-bottom" />
          <div aria-hidden="true" className="kyoto-mg-frame">
            <span className="kyoto-mg-corner kyoto-mg-corner--tl" />
            <span className="kyoto-mg-corner kyoto-mg-corner--tr" />
            <span className="kyoto-mg-corner kyoto-mg-corner--bl" />
            <span className="kyoto-mg-corner kyoto-mg-corner--br" />
          </div>

          <div className="kyoto-mg-lockup">
            <div className="kyoto-mg-emblem-wrap">
              <div aria-hidden="true" className="kyoto-mg-emblem-glow" />
              <div aria-hidden="true" className="kyoto-ps-petals">
                {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
                  <span
                    key={deg}
                    className="kyoto-ps-petal"
                    style={
                      {
                        "--pa": `${deg}deg`,
                        "--pd": `${0.62 + idx * 0.12}s`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
              <div aria-hidden="true" className="kyoto-mg-pulse-ring" />
              <div
                aria-hidden="true"
                className="kyoto-mg-pulse-ring kyoto-mg-pulse-ring--2"
              />
              <div aria-hidden="true" className="kyoto-mg-ring-outer-css" />
              <div aria-hidden="true" className="kyoto-mg-ring-inner-css" />
              <div aria-hidden="true" className="kyoto-mg-orbit-track">
                <span className="kyoto-mg-orbit-spark kyoto-mg-orbit-spark--a" />
                <span className="kyoto-mg-orbit-spark kyoto-mg-orbit-spark--b" />
                <span className="kyoto-mg-orbit-spark kyoto-mg-orbit-spark--c" />
              </div>
              <div className="kyoto-mg-emblem-core">
                <VectorMorphEmblem
                  paused={splashLeaving}
                  getSyncTime={getSyncedSplashTime}
                />
                <div aria-hidden="true" className="kyoto-mg-sheen" />
              </div>
            </div>

            <div className="kyoto-mg-mask">
              <span className="kyoto-aaa-title">NIHONGO</span>
            </div>
            <div className="kyoto-mg-divider">
              <div className="kyoto-mg-blade" />
              <div className="kyoto-mg-diamond" />
            </div>
            <div className="kyoto-mg-mask">
              <span className="kyoto-mg-studio">STUDIO</span>
            </div>
            <div className="kyoto-aaa-sub">
              KYOTO LANGUAGE GATEWAY · JAPANESE MASTERY
            </div>
          </div>

          <div className="kyoto-aaa-footer">
            <span>
              {audioStatus === "running" || audioMuted
                ? "NIHONGO AUDIO SYNCED"
                : "TAP SCREEN FOR SYNCED SOUND"}
            </span>
            <button
              type="button"
              onClick={skipSplash}
              className="kyoto-aaa-skip-btn"
            >
              Skip →
            </button>
          </div>
        </div>
      )}

      <div aria-hidden="true" className={leftPortalClass}>
        <div className="kyoto-portal-seal-half">
          <span
            className="kyoto-font-jp pr-1 text-lg font-bold tracking-widest"
            style={{ color: "#F8E2A8" }}
          >
            日本
          </span>
        </div>
      </div>
      <div aria-hidden="true" className={rightPortalClass}>
        <div className="kyoto-portal-seal-half">
          <span
            className="kyoto-font-jp pl-1 text-lg font-bold tracking-widest"
            style={{ color: "#F8E2A8" }}
          >
            語館
          </span>
        </div>
      </div>
    </div>
  );
}
