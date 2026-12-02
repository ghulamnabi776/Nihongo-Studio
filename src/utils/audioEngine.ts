export interface StudioAudioEngine {
  startIntro: (elapsedSec?: number, forceRestart?: boolean) => Promise<string>;
  resetIntroCues: () => void;
  stopLogoAudio: (fadeSec?: number) => void;
  getLogoCurrentTime: () => number | null;
  stopAmbient: () => void;
  playSwipe: (stepIdx: number, dir: number) => void;
  playEnterPortal: () => void;
  playUiTap: (isPrimary?: boolean) => void;
  setMuted: (nextMuted: boolean, inIntro?: boolean, elapsedSec?: number) => string;
  getState: () => string;
  isMuted: () => boolean;
}

const bloomTimers =
  typeof WeakMap === "function" ? new WeakMap<Element, number>() : null;

export function spawnButtonBloom(targetEl: Element | null): void {
  if (!targetEl || !targetEl.classList) return;
  try {
    if (bloomTimers?.has(targetEl)) {
      window.clearTimeout(bloomTimers.get(targetEl));
    }
    targetEl.classList.remove("kyoto-btn-bloom");
    window.requestAnimationFrame(() => {
      try {
        targetEl.classList.add("kyoto-btn-bloom");
        const tid = window.setTimeout(() => {
          try {
            targetEl.classList.remove("kyoto-btn-bloom");
          } catch {
            // Element may have been detached
          }
        }, 380);
        bloomTimers?.set(targetEl, tid);
      } catch {
        // Ignore animation failures
      }
    });
  } catch {
    // Ignore DOM timing edge cases
  }
}

const UI_SOUND_STORAGE_KEY = "bunpou_ui_sound_v1";
const BG_WARM_SCALE = [293.66, 329.63, 369.99, 440.0, 493.88];

let audioEngineSingleton: StudioAudioEngine | null = null;

function getAudioConstructors(): {
  AudioCtx: typeof AudioContext | undefined;
  OfflineCtx: typeof OfflineAudioContext | undefined;
} {
  if (typeof window === "undefined") {
    return { AudioCtx: undefined, OfflineCtx: undefined };
  }
  const win = window as Window & {
    webkitAudioContext?: typeof AudioContext;
    webkitOfflineAudioContext?: typeof OfflineAudioContext;
  };
  return {
    AudioCtx: window.AudioContext || win.webkitAudioContext,
    OfflineCtx: window.OfflineAudioContext || win.webkitOfflineAudioContext,
  };
}

function encodeWavBlob(buf: AudioBuffer): string {
  const numCh = buf.numberOfChannels;
  const len = buf.length;
  const sr = buf.sampleRate;
  const ab = new ArrayBuffer(44 + len * numCh * 2);
  const dv = new DataView(ab);
  const writeString = (off: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      dv.setUint8(off + i, str.charCodeAt(i));
    }
  };

  writeString(0, "RIFF");
  dv.setUint32(4, 36 + len * numCh * 2, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true);
  dv.setUint16(22, numCh, true);
  dv.setUint32(24, sr, true);
  dv.setUint32(28, sr * numCh * 2, true);
  dv.setUint16(32, numCh * 2, true);
  dv.setUint16(34, 16, true);
  writeString(36, "data");
  dv.setUint32(40, len * numCh * 2, true);

  const ch0 = buf.getChannelData(0);
  const ch1 = numCh > 1 ? buf.getChannelData(1) : ch0;
  let pos = 44;
  for (let i = 0; i < len; i++) {
    const s0 = Math.max(-1, Math.min(1, ch0[i]));
    const s1 = Math.max(-1, Math.min(1, ch1[i]));
    dv.setInt16(pos, s0 < 0 ? s0 * 32768 : s0 * 32767, true);
    pos += 2;
    if (numCh > 1) {
      dv.setInt16(pos, s1 < 0 ? s1 * 32768 : s1 * 32767, true);
      pos += 2;
    }
  }
  return URL.createObjectURL(new Blob([ab], { type: "audio/wav" }));
}

export function getPS5AudioEngine(): StudioAudioEngine | null {
  if (audioEngineSingleton) return audioEngineSingleton;
  const { AudioCtx, OfflineCtx } = getAudioConstructors();
  if (!AudioCtx) return null;

  let ctx: AudioContext | null = null;
  let uiMaster: GainNode | null = null;
  let logoMaster: GainNode | null = null;
  let logoEcho: GainNode | null = null;
  let ambientMaster: GainNode | null = null;
  let swipeMaster: GainNode | null = null;
  let echoInput: GainNode | null = null;
  let sparkleTimer = 0;
  let subBreathOsc: OscillatorNode | null = null;
  let subBreathGain: GainNode | null = null;
  let ambientActive = false;
  let cuesPlayed = false;
  let logoAudioEl: HTMLAudioElement | null = null;
  let logoWavUrl: string | null = null;
  let muted = false;
  let noteStep = 0;

  try {
    const saved = localStorage.getItem(UI_SOUND_STORAGE_KEY);
    if (saved === "false") muted = true;
  } catch {
    // Ignore storage restrictions
  }

  const buildLogoWav = async (): Promise<string | null> => {
    if (logoWavUrl || !OfflineCtx) return logoWavUrl;
    try {
      const sr = 22050;
      const dur = 6.2;
      const off = new OfflineCtx(2, Math.floor(sr * dur), sr);
      const master = off.createGain();
      master.gain.value = 0.88;
      master.connect(off.destination);

      const echo = off.createGain();
      echo.gain.value = 1;
      const dly = off.createDelay(1.0);
      dly.delayTime.value = 0.32;
      const fb = off.createGain();
      fb.gain.value = 0.34;
      const damp = off.createBiquadFilter();
      damp.type = "lowpass";
      damp.frequency.value = 2100;

      echo.connect(master);
      echo.connect(dly);
      dly.connect(damp);
      damp.connect(fb);
      fb.connect(dly);
      damp.connect(master);

      const tone = (
        freq: number,
        t: number,
        d: number,
        pk: number,
        type: OscillatorType = "sine"
      ) => {
        const o = off.createOscillator();
        const g = off.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(pk, t + Math.min(0.06, d * 0.2));
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g);
        g.connect(echo);
        o.start(t);
        o.stop(t + d + 0.05);
      };

      const whoosh = (
        t: number,
        d: number,
        f0: number,
        f1: number,
        pk: number
      ) => {
        const bLen = Math.floor(sr * d);
        const b = off.createBuffer(1, bLen, sr);
        const ch = b.getChannelData(0);
        for (let i = 0; i < bLen; i++) ch[i] = Math.random() * 2 - 1;
        const src = off.createBufferSource();
        src.buffer = b;
        const fl = off.createBiquadFilter();
        fl.type = "bandpass";
        fl.Q.value = 1.4;
        fl.frequency.setValueAtTime(f0, t);
        fl.frequency.exponentialRampToValueAtTime(f1, t + d);
        const g = off.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(pk, t + d * 0.42);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(fl);
        fl.connect(g);
        g.connect(master);
        src.start(t);
        src.stop(t + d + 0.03);
      };

      // Warm soft pad bed throughout logo reveal
      [146.83, 220.0].forEach((f, idx) => {
        const o = off.createOscillator();
        const g = off.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(f, 0);
        g.gain.setValueAtTime(0.0001, 0);
        g.gain.linearRampToValueAtTime(idx === 0 ? 0.034 : 0.024, 0.95);
        g.gain.linearRampToValueAtTime(0.02, 4.9);
        g.gain.exponentialRampToValueAtTime(0.0001, 6.1);
        o.connect(g);
        g.connect(master);
        o.start(0);
        o.stop(6.15);
      });

      // Phase 1: Diamond unfold & Torii reveal
      whoosh(0.02, 1.84, 180, 880, 0.046);
      tone(293.66, 0.14, 2.2, 0.044);
      tone(440.0, 0.56, 2.2, 0.042);
      tone(587.33, 0.98, 2.2, 0.044);
      tone(880.0, 1.4, 2.2, 0.036);

      // Phase 2: Kanji Seal Lock
      const sub = off.createOscillator();
      const sg = off.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(94, 1.87);
      sub.frequency.exponentialRampToValueAtTime(38, 2.75);
      sg.gain.setValueAtTime(0.0001, 1.87);
      sg.gain.linearRampToValueAtTime(0.24, 1.91);
      sg.gain.exponentialRampToValueAtTime(0.0001, 2.86);
      sub.connect(sg);
      sg.connect(master);
      sub.start(1.87);
      sub.stop(2.9);

      tone(293.66, 1.88, 2.9, 0.056, "triangle");
      tone(587.33, 1.9, 2.9, 0.06);
      tone(739.99, 1.96, 3.0, 0.048);
      tone(880.0, 2.02, 3.0, 0.046);
      tone(1318.51, 2.1, 3.1, 0.034);

      // Phase 3: NIHONGO STUDIO reveal shimmer
      whoosh(2.58, 0.72, 540, 1780, 0.026);
      tone(880.0, 2.68, 2.0, 0.032);
      tone(987.77, 2.82, 2.0, 0.028);
      tone(1174.66, 3.0, 2.1, 0.034);
      tone(739.99, 3.3, 2.1, 0.024);
      tone(1479.98, 3.3, 2.2, 0.028);
      tone(1760.0, 3.68, 1.9, 0.018);

      // Warp transition
      whoosh(5.05, 0.85, 250, 1320, 0.046);

      const rendered = await off.startRendering();
      logoWavUrl = encodeWavBlob(rendered);
      return logoWavUrl;
    } catch {
      return null;
    }
  };

  const ensureCtx = (): AudioContext | null => {
    if (!ctx) {
      try {
        ctx = new AudioCtx();
        uiMaster = ctx.createGain();
        uiMaster.gain.value = muted ? 0.0001 : 0.92;
        uiMaster.connect(ctx.destination);

        swipeMaster = ctx.createGain();
        swipeMaster.gain.value = muted ? 0.0001 : 0.88;
        swipeMaster.connect(ctx.destination);

        logoMaster = ctx.createGain();
        logoMaster.gain.value = muted ? 0.0001 : 0.9;
        logoMaster.connect(ctx.destination);

        logoEcho = ctx.createGain();
        logoEcho.gain.value = 1;
        const lDelay = ctx.createDelay(1.0);
        lDelay.delayTime.value = 0.3;
        const lFb = ctx.createGain();
        lFb.gain.value = 0.34;
        const lDamp = ctx.createBiquadFilter();
        lDamp.type = "lowpass";
        lDamp.frequency.value = 2200;

        logoEcho.connect(logoMaster);
        logoEcho.connect(lDelay);
        lDelay.connect(lDamp);
        lDamp.connect(lFb);
        lFb.connect(lDelay);
        lDamp.connect(logoMaster);

        ambientMaster = ctx.createGain();
        ambientMaster.gain.value = muted ? 0.0001 : 0.48;
        const bgWarmFilter = ctx.createBiquadFilter();
        bgWarmFilter.type = "lowpass";
        bgWarmFilter.frequency.value = 1050;
        ambientMaster.connect(bgWarmFilter);
        bgWarmFilter.connect(ctx.destination);

        echoInput = ctx.createGain();
        echoInput.gain.value = 1;
        const delay = ctx.createDelay(1.0);
        delay.delayTime.value = 0.4;
        const fb = ctx.createGain();
        fb.gain.value = 0.3;
        const damp = ctx.createBiquadFilter();
        damp.type = "lowpass";
        damp.frequency.value = 960;

        echoInput.connect(ambientMaster);
        echoInput.connect(delay);
        delay.connect(damp);
        damp.connect(fb);
        fb.connect(delay);
        damp.connect(ambientMaster);
      } catch {
        return null;
      }
    }
    return ctx;
  };

  const playLogoTone = (
    freq: number,
    when: number,
    dur: number,
    peak: number,
    type: OscillatorType = "sine"
  ) => {
    const c = ensureCtx();
    if (!c || !logoEcho || muted) return;
    try {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, when);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(peak, when + Math.min(0.05, dur * 0.2));
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      osc.connect(g);
      g.connect(logoEcho);
      osc.start(when);
      osc.stop(when + dur + 0.08);
    } catch {
      // Ignore oscillator schedule errors
    }
  };

  const playWarmCloud = (
    freq: number,
    when: number,
    dur: number,
    peak: number,
    toEcho = true
  ) => {
    const c = ensureCtx();
    if (!c || !ambientMaster || muted) return;
    try {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, when);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(peak, when + Math.min(0.24, dur * 0.28));
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      osc.connect(g);
      g.connect(toEcho && echoInput ? echoInput : ambientMaster);
      osc.start(when);
      osc.stop(when + dur + 0.08);
    } catch {
      // Ignore oscillator schedule errors
    }
  };

  const playAirBrush = (
    when: number,
    dur: number,
    fStart: number,
    fEnd: number,
    peak: number,
    destMaster?: GainNode | null
  ) => {
    const c = ensureCtx();
    const target = destMaster || logoMaster || ambientMaster;
    if (!c || !target || muted) return;
    try {
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = c.createBufferSource();
      src.buffer = buf;
      const filt = c.createBiquadFilter();
      filt.type = "bandpass";
      filt.Q.value = 1.4;
      filt.frequency.setValueAtTime(fStart, when);
      filt.frequency.exponentialRampToValueAtTime(fEnd, when + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(peak, when + dur * 0.4);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      src.connect(filt);
      filt.connect(g);
      g.connect(target);
      src.start(when);
      src.stop(when + dur + 0.04);
    } catch {
      // Ignore buffer noise failures
    }
  };

  const startMagicalPS5Sparkles = () => {
    const c = ensureCtx();
    if (!c || !ambientMaster || ambientActive) return;
    ambientActive = true;
    const now = c.currentTime;
    try {
      ambientMaster.gain.cancelScheduledValues(now);
      ambientMaster.gain.setValueAtTime(muted ? 0.0001 : 0.48, now);
    } catch {
      // Ignore param update error
    }

    try {
      subBreathOsc = c.createOscillator();
      subBreathGain = c.createGain();
      subBreathOsc.type = "sine";
      subBreathOsc.frequency.setValueAtTime(146.83, now);
      subBreathGain.gain.setValueAtTime(0.0001, now);
      subBreathGain.gain.linearRampToValueAtTime(0.016, now + 1.4);
      subBreathGain.gain.linearRampToValueAtTime(0.011, now + 4.8);
      subBreathOsc.connect(subBreathGain);
      subBreathGain.connect(ambientMaster);
      subBreathOsc.start(now);
    } catch {
      // Ignore ambient synth errors
    }

    const tickSparkle = () => {
      if (!ambientActive || !ctx || ctx.state !== "running" || muted) return;
      const n = ctx.currentTime;
      const idx = noteStep % BG_WARM_SCALE.length;
      noteStep++;
      const f = BG_WARM_SCALE[idx];
      playWarmCloud(f, n + 0.05, 3.3, 0.022, true);
      if (noteStep % 2 === 0) {
        playWarmCloud(f * 0.5, n + 0.14, 3.0, 0.012, false);
      }
    };
    window.clearInterval(sparkleTimer);
    sparkleTimer = window.setInterval(tickSparkle, 1850);
  };

  const stopMagicalSparkles = (fadeSec = 1.0) => {
    ambientActive = false;
    window.clearInterval(sparkleTimer);
    sparkleTimer = 0;

    if (logoAudioEl && !logoAudioEl.paused) {
      try {
        const el = logoAudioEl;
        const startVol = el.volume;
        const t0 = performance.now();
        const fadeStep = () => {
          const p = Math.min(1, (performance.now() - t0) / (fadeSec * 1000));
          el.volume = Math.max(0, startVol * (1 - p));
          if (p < 1) requestAnimationFrame(fadeStep);
          else {
            el.pause();
            el.currentTime = 0;
          }
        };
        requestAnimationFrame(fadeStep);
      } catch {
        // Ignore audio element fade errors
      }
    }

    const c = ctx;
    if (!c) return;
    const now = c.currentTime;
    try {
      if (subBreathGain) {
        subBreathGain.gain.cancelScheduledValues(now);
        subBreathGain.gain.setValueAtTime(
          Math.max(0.0001, subBreathGain.gain.value),
          now
        );
        subBreathGain.gain.exponentialRampToValueAtTime(
          0.0001,
          now + fadeSec * 0.75
        );
      }
      if (subBreathOsc) {
        const o = subBreathOsc;
        subBreathOsc = null;
        o.stop(now + fadeSec + 0.05);
      }
      if (ambientMaster) {
        ambientMaster.gain.cancelScheduledValues(now);
        ambientMaster.gain.setValueAtTime(
          Math.max(0.0001, ambientMaster.gain.value),
          now
        );
        ambientMaster.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);
      }
    } catch {
      // Ignore fade out errors
    }
  };

  const wavPromise = buildLogoWav();

  const scheduleLogoCues = (elapsed = 0) => {
    const c = ensureCtx();
    if (!c || !logoMaster || cuesPlayed) return;
    cuesPlayed = true;
    const now = c.currentTime;
    try {
      logoMaster.gain.cancelScheduledValues(now);
      logoMaster.gain.setValueAtTime(muted ? 0.0001 : 0.9, now);
    } catch {
      // Ignore
    }
    if (elapsed < 0.25) {
      playLogoTone(293.66, now + Math.max(0.02, 0.14 - elapsed), 2.2, 0.044);
    }
    if (elapsed < 0.65) {
      playLogoTone(440.0, now + Math.max(0.02, 0.56 - elapsed), 2.2, 0.042);
    }
    if (elapsed < 1.05) {
      playLogoTone(587.33, now + Math.max(0.02, 0.98 - elapsed), 2.2, 0.044);
    }
    if (elapsed < 1.48) {
      playAirBrush(
        now,
        Math.max(0.4, 1.84 - elapsed),
        180,
        880,
        0.044,
        logoMaster
      );
      playLogoTone(880.0, now + Math.max(0.02, 1.4 - elapsed), 2.2, 0.036);
    }
    if (elapsed < 2.15) {
      const tLock = now + Math.max(0.02, 1.88 - elapsed);
      try {
        const sub = c.createOscillator();
        const sg = c.createGain();
        sub.type = "sine";
        sub.frequency.setValueAtTime(94, tLock);
        sub.frequency.exponentialRampToValueAtTime(38, tLock + 0.8);
        sg.gain.setValueAtTime(0.0001, tLock);
        sg.gain.linearRampToValueAtTime(0.24, tLock + 0.04);
        sg.gain.exponentialRampToValueAtTime(0.0001, tLock + 0.9);
        sub.connect(sg);
        sg.connect(logoMaster);
        sub.start(tLock);
        sub.stop(tLock + 0.94);
      } catch {
        // Ignore sub bass errors
      }
      playLogoTone(293.66, tLock, 2.9, 0.056, "triangle");
      playLogoTone(587.33, tLock + 0.02, 2.9, 0.06);
      playLogoTone(739.99, tLock + 0.08, 3.0, 0.048);
      playLogoTone(880.0, tLock + 0.14, 3.0, 0.046);
      playLogoTone(1318.51, tLock + 0.22, 3.1, 0.034);
    }
    if (elapsed < 3.45) {
      if (elapsed < 2.75) {
        const tNih = now + Math.max(0.02, 2.68 - elapsed);
        playAirBrush(
          now + Math.max(0.01, 2.58 - elapsed),
          0.72,
          540,
          1780,
          0.026,
          logoMaster
        );
        playLogoTone(880.0, tNih, 2.0, 0.032);
        playLogoTone(987.77, tNih + 0.14, 2.0, 0.028);
      }
      if (elapsed < 3.08) {
        playLogoTone(1174.66, now + Math.max(0.02, 3.0 - elapsed), 2.1, 0.034);
      }
      const tSt = now + Math.max(0.02, 3.3 - elapsed);
      playLogoTone(739.99, tSt, 2.1, 0.024);
      playLogoTone(1479.98, tSt, 2.2, 0.028);
    }
    if (elapsed < 3.78) {
      playLogoTone(1760.0, now + Math.max(0.02, 3.68 - elapsed), 1.9, 0.018);
    }
    if (elapsed < 5.15) {
      const tWarp = now + Math.max(0.08, 5.05 - elapsed);
      playAirBrush(tWarp, 0.85, 250, 1320, 0.046, logoMaster);
    }
  };

  const stopLogoAudio = (fadeSec = 0.32) => {
    if (ctx && logoMaster) {
      try {
        const now = ctx.currentTime;
        logoMaster.gain.cancelScheduledValues(now);
        logoMaster.gain.setValueAtTime(
          Math.max(0.0001, logoMaster.gain.value),
          now
        );
        logoMaster.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);
      } catch {
        // Ignore
      }
    }
    if (!logoAudioEl || logoAudioEl.paused) return;
    try {
      const el = logoAudioEl;
      const startVol = el.volume;
      const t0 = performance.now();
      const step = () => {
        const p = Math.min(
          1,
          (performance.now() - t0) / Math.max(60, fadeSec * 1000)
        );
        el.volume = Math.max(0, startVol * (1 - p));
        if (p < 1) requestAnimationFrame(step);
        else {
          el.pause();
          el.currentTime = 0;
          el.volume = 0.88;
        }
      };
      requestAnimationFrame(step);
    } catch {
      // Ignore
    }
  };

  const startIntro = async (
    elapsedSec = 0,
    forceRestart = false
  ): Promise<string> => {
    if (muted) return "muted";
    if (forceRestart) {
      cuesPlayed = false;
      if (logoAudioEl) {
        try {
          logoAudioEl.pause();
          logoAudioEl.currentTime = 0;
          logoAudioEl.volume = 0.88;
        } catch {
          // Ignore
        }
      }
    }

    const c = ensureCtx();
    if (c && c.state === "suspended") {
      c.resume().catch(() => {});
    }

    if (
      elapsedSec < 4.5 &&
      typeof window !== "undefined" &&
      typeof window.Audio === "function"
    ) {
      try {
        const url = await (wavPromise || buildLogoWav());
        if (url && (!cuesPlayed || forceRestart)) {
          if (!logoAudioEl) {
            logoAudioEl = new window.Audio(url);
            logoAudioEl.preload = "auto";
          }
          logoAudioEl.muted = muted;
          logoAudioEl.currentTime = Math.max(0, elapsedSec);
          logoAudioEl.volume = 0.88;
          await logoAudioEl.play();
          cuesPlayed = true;
          if (c) {
            if (c.state === "suspended") {
              c.resume()
                .then(() => startMagicalPS5Sparkles())
                .catch(() => {});
            } else if (c.state === "running") {
              startMagicalPS5Sparkles();
            }
          }
          return "running";
        }
      } catch {
        // Fallback to live WebAudio cues
      }
    }

    if (!c) return "unavailable";
    if (c.state === "suspended") {
      try {
        await c.resume();
      } catch {
        // Autoplay policy locked
      }
    }
    if (c.state === "running") {
      startMagicalPS5Sparkles();
      if (!cuesPlayed) scheduleLogoCues(elapsedSec);
      return "running";
    }
    return c.state;
  };

  const resetIntroCues = () => {
    cuesPlayed = false;
    if (ctx && logoMaster) {
      try {
        logoMaster.gain.cancelScheduledValues(ctx.currentTime);
        logoMaster.gain.setValueAtTime(muted ? 0.0001 : 0.9, ctx.currentTime);
      } catch {
        // Ignore
      }
    }
    if (logoAudioEl) {
      try {
        logoAudioEl.pause();
        logoAudioEl.currentTime = 0;
        logoAudioEl.volume = 0.88;
      } catch {
        // Ignore
      }
    }
    stopMagicalSparkles(0.12);
  };

  const getLogoCurrentTime = (): number | null => {
    if (logoAudioEl && !logoAudioEl.paused && logoAudioEl.readyState >= 2) {
      return logoAudioEl.currentTime;
    }
    return null;
  };

  const playSwipe = (stepIdx: number, dir: number) => {
    const c = ensureCtx();
    if (!c || !swipeMaster || muted) return;
    if (c.state === "suspended") {
      c.resume()
        .then(() => startMagicalPS5Sparkles())
        .catch(() => {});
    }
    const now = c.currentTime;
    playAirBrush(
      now,
      0.34,
      dir > 0 ? 220 : 680,
      dir > 0 ? 720 : 210,
      0.058,
      swipeMaster
    );

    const chords = [
      [293.66, 440.0, 587.33],
      [329.63, 493.88, 659.25],
      [369.99, 587.33, 739.99],
    ];
    const ch = chords[Math.max(0, Math.min(2, stepIdx))] || chords[0];
    const playWarmVoice = (
      freq: number,
      when: number,
      peak: number,
      dur: number
    ) => {
      try {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, when);
        g.gain.setValueAtTime(0.0001, when);
        g.gain.linearRampToValueAtTime(peak, when + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
        osc.connect(g);
        g.connect(swipeMaster!);
        osc.start(when);
        osc.stop(when + dur + 0.05);
      } catch {
        // Ignore
      }
    };

    playWarmVoice(ch[0] * 0.5, now + 0.01, 0.042, 0.34);
    playWarmVoice(dir > 0 ? ch[0] : ch[1], now + 0.015, 0.045, 0.38);
    playWarmVoice(dir > 0 ? ch[1] : ch[0], now + 0.055, 0.036, 0.42);
    playWarmVoice(ch[2], now + 0.095, 0.022, 0.46);
  };

  const playEnterPortal = () => {
    const c = ensureCtx();
    if (!c) return;
    if (c.state === "suspended") c.resume().catch(() => {});
    const now = c.currentTime;
    if (!muted && uiMaster) {
      try {
        const sub = c.createOscillator();
        const sg = c.createGain();
        sub.type = "sine";
        sub.frequency.setValueAtTime(84, now);
        sub.frequency.exponentialRampToValueAtTime(36, now + 0.88);
        sg.gain.setValueAtTime(0.0001, now);
        sg.gain.linearRampToValueAtTime(0.18, now + 0.045);
        sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.98);
        sub.connect(sg);
        sg.connect(uiMaster);
        sub.start(now);
        sub.stop(now + 1.02);
      } catch {
        // Ignore
      }
      const chord = [293.66, 440.0, 587.33, 739.99, 880.0];
      chord.forEach((freq, idx) => {
        try {
          const t = now + idx * 0.045;
          const osc = c.createOscillator();
          const g = c.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.04 - idx * 0.004, t + 0.025);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
          osc.connect(g);
          g.connect(uiMaster!);
          osc.start(t);
          osc.stop(t + 1.45);
        } catch {
          // Ignore
        }
      });
    }
    stopMagicalSparkles(1.0);
  };

  const playUiTap = (isPrimary = false) => {
    if (muted) return;
    const c = ensureCtx();
    if (!c || !uiMaster) return;
    if (c.state === "suspended") c.resume().catch(() => {});
    const now = c.currentTime;
    try {
      const osc = c.createOscillator();
      const filt = c.createBiquadFilter();
      const g = c.createGain();
      osc.type = "sine";
      const f0 = isPrimary ? 580 : 720;
      const f1 = isPrimary ? 880 : 1040;
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(f1, now + 0.032);
      filt.type = "lowpass";
      filt.frequency.value = 2000;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(isPrimary ? 0.034 : 0.024, now + 0.006);
      g.gain.exponentialRampToValueAtTime(
        0.0001,
        now + (isPrimary ? 0.11 : 0.078)
      );
      osc.connect(filt);
      filt.connect(g);
      g.connect(uiMaster);
      osc.start(now);
      osc.stop(now + 0.12);

      if (isPrimary) {
        const harm = c.createOscillator();
        const hg = c.createGain();
        harm.type = "sine";
        harm.frequency.setValueAtTime(1174.66, now + 0.015);
        hg.gain.setValueAtTime(0.0001, now + 0.015);
        hg.gain.linearRampToValueAtTime(0.014, now + 0.025);
        hg.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
        harm.connect(hg);
        hg.connect(uiMaster);
        harm.start(now + 0.015);
        harm.stop(now + 0.15);
      }
    } catch {
      // Ignore
    }
  };

  const setMuted = (
    nextMuted: boolean,
    inIntro = false,
    elapsedSec = 0
  ): string => {
    muted = Boolean(nextMuted);
    try {
      localStorage.setItem(UI_SOUND_STORAGE_KEY, String(!muted));
    } catch {
      // Ignore
    }
    if (logoAudioEl) {
      try {
        logoAudioEl.muted = muted;
      } catch {
        // Ignore
      }
    }
    const c = ensureCtx();
    if (!c) return "suspended";
    if (!muted && c.state === "suspended") {
      c.resume()
        .then(() => {
          if (inIntro) {
            startMagicalPS5Sparkles();
            if (!cuesPlayed) scheduleLogoCues(elapsedSec);
          }
        })
        .catch(() => {});
    } else if (!muted && inIntro) {
      startMagicalPS5Sparkles();
      if (!cuesPlayed) scheduleLogoCues(elapsedSec);
    }

    try {
      if (uiMaster) {
        uiMaster.gain.setTargetAtTime(
          muted ? 0.0001 : 0.92,
          c.currentTime,
          0.05
        );
      }
      if (logoMaster) {
        logoMaster.gain.setTargetAtTime(
          muted ? 0.0001 : 0.9,
          c.currentTime,
          0.05
        );
      }
      if (swipeMaster) {
        swipeMaster.gain.setTargetAtTime(
          muted ? 0.0001 : 0.88,
          c.currentTime,
          0.05
        );
      }
      if (ambientMaster) {
        ambientMaster.gain.setTargetAtTime(
          muted ? 0.0001 : 0.48,
          c.currentTime,
          0.08
        );
      }
    } catch {
      // Ignore
    }
    return c.state;
  };

  audioEngineSingleton = {
    startIntro,
    resetIntroCues,
    stopLogoAudio,
    getLogoCurrentTime,
    stopAmbient: () => stopMagicalSparkles(0.8),
    playSwipe,
    playEnterPortal,
    playUiTap,
    setMuted,
    getState: () =>
      ctx
        ? ctx.state
        : logoAudioEl && !logoAudioEl.paused
          ? "running"
          : "uninitialized",
    isMuted: () => muted,
  };
  return audioEngineSingleton;
}
