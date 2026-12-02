let preferredSpeechRate = 0.92;
let activeSequenceToken = 0;
let activeDelayTimer: number | null = null;
// Hold strong reference to active utterances so Chromium does not GC mid-line on 1-min playback
let currentUtteranceRef: SpeechSynthesisUtterance | null = null;

export function setGlobalSpeechRate(rate: number): void {
  if (Number.isFinite(rate) && rate > 0) {
    preferredSpeechRate = rate;
  }
}

export function getGlobalSpeechRate(): number {
  return preferredSpeechRate;
}

export function stripFuriganaBrackets(text: string): string {
  return String(text || "").replace(/\[[^\]]+\]/g, "");
}

export function formatCleanPattern(pattern: string): string {
  return stripFuriganaBrackets(pattern)
    .replace(/\s*\([A-Za-z0-9\s/,'’~–—:&-]+\)$/, "")
    .trim();
}

export function getAvailableJapaneseVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }
  try {
    return window.speechSynthesis
      .getVoices()
      .filter((v) => v.lang && v.lang.toLowerCase().startsWith("ja"));
  } catch {
    return [];
  }
}

function clearSequenceTimers(): void {
  activeSequenceToken += 1;
  if (activeDelayTimer !== null && typeof window !== "undefined") {
    window.clearTimeout(activeDelayTimer);
    activeDelayTimer = null;
  }
  if (currentUtteranceRef) {
    currentUtteranceRef.onend = null;
    currentUtteranceRef.onerror = null;
    currentUtteranceRef = null;
  }
}

export function stopJapaneseSpeech(): void {
  clearSequenceTimers();
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore speech synthesis cleanup errors in restricted environments
  }
}

function pickVoice(voiceURI?: string): SpeechSynthesisVoice | undefined {
  const voices = getAvailableJapaneseVoices();
  if (voices.length === 0) return undefined;
  if (voiceURI) {
    const exact = voices.find((v) => v.voiceURI === voiceURI);
    if (exact) return exact;
  }
  return voices[0];
}

export function speakJapanese(
  text: string,
  rate?: number,
  onDone?: () => void,
  options?: { pitch?: number; voiceURI?: string }
): void {
  clearSequenceTimers();
  const finalRate =
    typeof rate === "number" && Number.isFinite(rate)
      ? Math.min(2, Math.max(0.45, rate))
      : preferredSpeechRate;
  const finalPitch =
    options?.pitch && Number.isFinite(options.pitch)
      ? Math.min(1.6, Math.max(0.6, options.pitch))
      : 1;

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    if (onDone) {
      globalThis.setTimeout(onDone, 900);
    }
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const clean = stripFuriganaBrackets(text);
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "ja-JP";
    utter.rate = finalRate;
    utter.pitch = finalPitch;

    const jaVoice = pickVoice(options?.voiceURI);
    if (jaVoice) {
      utter.voice = jaVoice;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      currentUtteranceRef = null;
      if (onDone) onDone();
    };

    utter.onend = finish;
    utter.onerror = finish;
    currentUtteranceRef = utter;
    window.speechSynthesis.speak(utter);
  } catch {
    currentUtteranceRef = null;
    if (onDone) onDone();
  }
}

export interface SpeechSequenceItem {
  text: string;
  pitch?: number;
}

export interface SpeakSequenceOptions {
  items: SpeechSequenceItem[];
  startIndex?: number;
  rate?: number;
  basePitch?: number;
  voiceURI?: string;
  gapMs?: number;
  loopTrack?: boolean;
  loopSingleIndex?: number | null;
  onLineStart?: (index: number) => void;
  onComplete?: () => void;
}

export function speakJapaneseSequence({
  items,
  startIndex = 0,
  rate = 0.94,
  basePitch = 1,
  voiceURI,
  gapMs = 380,
  loopTrack = false,
  loopSingleIndex = null,
  onLineStart,
  onComplete,
}: SpeakSequenceOptions): void {
  stopJapaneseSpeech();
  if (!items || items.length === 0) {
    onComplete?.();
    return;
  }

  const token = activeSequenceToken;
  const finalRate = Math.min(1.8, Math.max(0.45, rate));
  const safeGap = Math.max(120, Math.min(4000, gapMs));

  const playAt = (rawIdx: number) => {
    if (token !== activeSequenceToken) return;

    const idx =
      loopSingleIndex !== null &&
      loopSingleIndex >= 0 &&
      loopSingleIndex < items.length
        ? loopSingleIndex
        : rawIdx;

    if (idx >= items.length) {
      if (loopTrack) {
        playAt(0);
      } else {
        currentUtteranceRef = null;
        onComplete?.();
      }
      return;
    }

    const item = items[idx];
    onLineStart?.(idx);

    const scheduleNext = () => {
      if (token !== activeSequenceToken) return;
      const nextIdx =
        loopSingleIndex !== null && loopSingleIndex >= 0
          ? loopSingleIndex
          : idx + 1;

      if (nextIdx >= items.length && !loopTrack) {
        currentUtteranceRef = null;
        onComplete?.();
        return;
      }

      const wrappedIdx = nextIdx >= items.length ? 0 : nextIdx;
      activeDelayTimer = window.setTimeout(() => {
        activeDelayTimer = null;
        playAt(wrappedIdx);
      }, safeGap);
    };

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      const fallbackMs = Math.max(
        1400,
        Math.round((stripFuriganaBrackets(item.text).length * 190) / finalRate)
      );
      activeDelayTimer = globalThis.setTimeout(() => {
        activeDelayTimer = null;
        scheduleNext();
      }, fallbackMs) as unknown as number;
      return;
    }

    try {
      const clean = stripFuriganaBrackets(item.text);
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = "ja-JP";
      utter.rate = finalRate;
      const rawPitch = (basePitch || 1) * (item.pitch || 1);
      utter.pitch = Math.min(1.5, Math.max(0.65, rawPitch));

      const jaVoice = pickVoice(voiceURI);
      if (jaVoice) {
        utter.voice = jaVoice;
      }

      let handled = false;
      const onFinish = () => {
        if (handled) return;
        handled = true;
        currentUtteranceRef = null;
        scheduleNext();
      };

      utter.onend = onFinish;
      utter.onerror = onFinish;
      currentUtteranceRef = utter;
      window.speechSynthesis.speak(utter);
    } catch {
      currentUtteranceRef = null;
      scheduleNext();
    }
  };

  const initialIdx =
    loopSingleIndex !== null &&
    loopSingleIndex >= 0 &&
    loopSingleIndex < items.length
      ? loopSingleIndex
      : Math.max(0, Math.min(items.length - 1, startIndex));

  playAt(initialIdx);
}
