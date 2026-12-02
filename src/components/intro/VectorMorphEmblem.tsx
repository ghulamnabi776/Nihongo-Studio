import { useEffect, useRef } from "react";

interface VectorMorphEmblemProps {
  paused: boolean;
  getSyncTime: (nowMs: number, startMs: number) => number;
}

export function VectorMorphEmblem({
  paused,
  getSyncTime,
}: VectorMorphEmblemProps) {
  const crestRef = useRef<SVGPathElement | null>(null);
  const haloRef = useRef<SVGCircleElement | null>(null);
  const canopyRef = useRef<SVGPathElement | null>(null);
  const pillarLRef = useRef<SVGPathElement | null>(null);
  const pillarRRef = useRef<SVGPathElement | null>(null);
  const sealGroupRef = useRef<SVGGElement | null>(null);

  const pausedRef = useRef(Boolean(paused));
  pausedRef.current = Boolean(paused);

  const getSyncTimeRef = useRef(getSyncTime);
  getSyncTimeRef.current = getSyncTime;

  useEffect(() => {
    let animId = 0;
    const startMs = performance.now();

    const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const easeOutExpo = (t: number) =>
      t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
    const easeInOutQuint = (t: number) =>
      t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
    const easeOutBack = (t: number) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };
    const springDamped = (t: number) => {
      if (t <= 0) return 0;
      if (t >= 1.35) return 1;
      return 1 - Math.exp(-5.4 * t) * Math.cos(10.5 * t);
    };

    // Parametric 16-sample closed cubic-bezier star/kamon/halo morph path centered at (80, 80)
    const buildCrestPath = (
      kamonMix: number,
      haloMix: number,
      radius: number,
      rotRad: number
    ) => {
      const N = 16;
      const pts: Array<[number, number]> = [];
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 + rotRad;
        const rDiamond =
          radius *
          (0.44 +
            0.54 * Math.pow(Math.abs(Math.cos(2 * (i / N) * Math.PI)), 1.6));
        const rKamon = radius * (0.76 + 0.2 * Math.cos(8 * (i / N) * Math.PI));
        const rHalo = radius * 0.94;
        const rStage1 = lerp(rDiamond, rKamon, kamonMix);
        const r = lerp(rStage1, rHalo, haloMix);
        pts.push([80 + Math.cos(a) * r, 80 + Math.sin(a) * r]);
      }

      let d = "";
      for (let i = 0; i < N; i++) {
        const p0 = pts[(i - 1 + N) % N];
        const p1 = pts[i];
        const p2 = pts[(i + 1) % N];
        const p3 = pts[(i + 2) % N];
        const c1x = p1[0] + (p2[0] - p0[0]) / 6;
        const c1y = p1[1] + (p2[1] - p0[1]) / 6;
        const c2x = p2[0] - (p3[0] - p1[0]) / 6;
        const c2y = p2[1] - (p3[1] - p1[1]) / 6;
        if (i === 0) d += `M${p1[0].toFixed(2)},${p1[1].toFixed(2)}`;
        d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`;
      }
      return d + " Z";
    };

    const tick = (nowMs: number) => {
      if (pausedRef.current) return;
      const t = getSyncTimeRef.current(nowMs, startMs);

      const pReveal = easeOutExpo(clamp01(t / 0.85));
      const kamonMix = easeInOutQuint(clamp01((t - 0.85) / 0.95));
      const haloMix = easeInOutQuint(clamp01((t - 1.75) / 1.0));
      const radius = lerp(18, 63, pReveal);
      const rot =
        lerp(-Math.PI * 0.45, 0, easeOutExpo(clamp01(t / 1.9))) +
        Math.max(0, t - 2.0) * 0.06;

      if (crestRef.current) {
        crestRef.current.setAttribute(
          "d",
          buildCrestPath(kamonMix, haloMix, radius, rot)
        );
        crestRef.current.setAttribute(
          "opacity",
          (0.28 + pReveal * 0.68).toFixed(3)
        );
      }

      if (haloRef.current) {
        const hProg = easeOutExpo(clamp01((t - 1.35) / 1.15));
        haloRef.current.setAttribute(
          "stroke-dashoffset",
          (340 * (1 - hProg)).toFixed(2)
        );
        haloRef.current.setAttribute("opacity", (hProg * 0.72).toFixed(3));
      }

      if (canopyRef.current) {
        const cIn = easeOutExpo(clamp01((t - 0.42) / 0.75));
        const cMorph = easeInOutQuint(clamp01((t - 1.12) / 0.85));
        const lx = lerp(58, 34, cIn);
        const rx = lerp(102, 126, cIn);
        const edgeY = lerp(74, 52, cMorph);
        const midY = lerp(62, 57, cMorph);
        const dCanopy = `M${lx.toFixed(2)},${edgeY.toFixed(2)} Q80,${midY.toFixed(2)} ${rx.toFixed(2)},${edgeY.toFixed(2)}`;
        canopyRef.current.setAttribute("d", dCanopy);
        canopyRef.current.setAttribute("opacity", cIn.toFixed(3));
      }

      const pThread = easeOutExpo(clamp01((t - 0.75) / 0.65));
      const pStand = easeInOutQuint(clamp01((t - 1.2) / 0.8));
      if (pillarLRef.current && pillarRRef.current) {
        const lX1 = lerp(44, 58, pStand);
        const lY1 = lerp(78, 56, pStand);
        const lX2 = lerp(70, 56, pStand);
        const lY2 = lerp(78, 108, pStand);
        pillarLRef.current.setAttribute(
          "d",
          `M${lX1.toFixed(2)},${lY1.toFixed(2)} L${lX2.toFixed(2)},${lY2.toFixed(2)}`
        );
        pillarLRef.current.setAttribute("opacity", (pThread * 0.92).toFixed(3));

        const rX1 = lerp(116, 102, pStand);
        const rY1 = lerp(78, 56, pStand);
        const rX2 = lerp(90, 104, pStand);
        const rY2 = lerp(78, 108, pStand);
        pillarRRef.current.setAttribute(
          "d",
          `M${rX1.toFixed(2)},${rY1.toFixed(2)} L${rX2.toFixed(2)},${rY2.toFixed(2)}`
        );
        pillarRRef.current.setAttribute("opacity", (pThread * 0.92).toFixed(3));
      }

      if (sealGroupRef.current) {
        const st = Math.max(0, t - 1.82);
        const s =
          st <= 0
            ? 0.01
            : Math.max(
                0.01,
                springDamped(st * 1.15) * (0.98 + 0.02 * Math.sin(t * 2.2))
              );
        const op = st <= 0 ? 0 : easeOutBack(clamp01(st / 0.36));
        sealGroupRef.current.setAttribute(
          "transform",
          `translate(80,82) scale(${s.toFixed(4)}) translate(-80,-82)`
        );
        sealGroupRef.current.setAttribute("opacity", clamp01(op).toFixed(3));
      }

      if (t < 6.3) {
        animId = requestAnimationFrame(tick);
      }
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <svg
      viewBox="0 0 160 160"
      width="84%"
      height="84%"
      aria-hidden="true"
      style={{ position: "relative", zIndex: 2, overflow: "visible" }}
    >
      <defs>
        <linearGradient id="kyotoMorphGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF6DF" />
          <stop offset="52%" stopColor="#E6B85C" />
          <stop offset="100%" stopColor="#D95B38" />
        </linearGradient>
        <linearGradient
          id="kyotoMorphCrimson"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F6DF9B" />
          <stop offset="100%" stopColor="#D95B38" />
        </linearGradient>
      </defs>

      <path
        ref={crestRef}
        fill="rgba(230, 184, 92, 0.06)"
        stroke="url(#kyotoMorphGold)"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity="0"
      />
      <circle
        ref={haloRef}
        cx="80"
        cy="80"
        r="53"
        fill="none"
        stroke="rgba(246, 223, 155, 0.55)"
        strokeWidth="1.15"
        strokeDasharray="340"
        strokeDashoffset="340"
        opacity="0"
      />
      <path
        ref={canopyRef}
        fill="none"
        stroke="url(#kyotoMorphGold)"
        strokeWidth="4.2"
        strokeLinecap="round"
        opacity="0"
      />
      <path
        ref={pillarLRef}
        fill="none"
        stroke="url(#kyotoMorphCrimson)"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0"
      />
      <path
        ref={pillarRRef}
        fill="none"
        stroke="url(#kyotoMorphCrimson)"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0"
      />
      <g ref={sealGroupRef} opacity="0">
        <rect
          x="65"
          y="68"
          width="30"
          height="30"
          rx="7"
          fill="rgba(217, 91, 56, 0.22)"
          stroke="rgba(246, 223, 155, 0.72)"
          strokeWidth="1.4"
        />
        <text
          x="80"
          y="89"
          textAnchor="middle"
          fill="#FFF6DF"
          fontSize="19"
          fontWeight="700"
          fontFamily="'Noto Serif JP', serif"
        >
          語
        </text>
      </g>
    </svg>
  );
}
