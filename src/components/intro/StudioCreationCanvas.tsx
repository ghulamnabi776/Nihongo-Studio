import { useEffect, useRef } from "react";

interface StudioCreationCanvasProps {
  paused: boolean;
  getSyncTime: (nowMs: number, startMs: number) => number;
}

export function StudioCreationCanvas({
  paused,
  getSyncTime,
}: StudioCreationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(Boolean(paused));
  pausedRef.current = Boolean(paused);

  const getSyncTimeRef = useRef(getSyncTime);
  getSyncTimeRef.current = getSyncTime;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const makeOrbSprite = (inner: string, mid: string) => {
      const sc = document.createElement("canvas");
      sc.width = 28;
      sc.height = 28;
      const sctx = sc.getContext("2d");
      if (sctx) {
        const g = sctx.createRadialGradient(14, 14, 0, 14, 14, 14);
        g.addColorStop(0, inner);
        g.addColorStop(0.35, mid);
        g.addColorStop(1, "rgba(0,0,0,0)");
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 28, 28);
      }
      return sc;
    };

    const goldOrb = makeOrbSprite(
      "rgba(255,250,232,1)",
      "rgba(230,184,92,0.58)"
    );
    const crimsonOrb = makeOrbSprite(
      "rgba(255,232,216,0.95)",
      "rgba(217,91,56,0.58)"
    );

    let animId = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      const maxSide = 860;
      const rawW = window.innerWidth;
      const rawH = window.innerHeight;
      const scale = Math.min(1, maxSide / Math.max(rawW, rawH));
      w = Math.max(320, Math.floor(rawW * scale));
      h = Math.max(240, Math.floor(rawH * scale));
      canvas.width = w;
      canvas.height = h;
    };

    resize();
    window.addEventListener("resize", resize);

    const N = 56;
    const particles = Array.from({ length: N }, (_, i) => ({
      ang: (i / N) * Math.PI * 2,
      ring: 0.34 + (i % 6) * 0.16,
      speed: 0.36 + (i % 5) * 0.11,
      size: 7 + (i % 4) * 3.2,
      warpX: (Math.random() - 0.5) * 1.9,
      warpY: (Math.random() - 0.5) * 1.9,
      warpZ: Math.random() * 0.92 + 0.08,
      emberX: (Math.random() - 0.5) * 1.4,
      emberY: Math.random(),
      emberSpeed: 0.06 + Math.random() * 0.11,
      gold: i % 3 !== 0,
    }));

    const start = performance.now();

    const render = (now: number) => {
      if (pausedRef.current) return;
      const t = getSyncTimeRef.current(now, start);
      const cx = w * 0.5;
      const cy = h * 0.39;
      const baseR = Math.min(w, h) * 0.27;

      ctx.clearRect(0, 0, w, h);

      // Twin silky orbital comet ribbons (0s - 2.08s)
      if (t < 2.08) {
        const prog = t / 2.08;
        const rad = baseR * (1.5 - prog * 1.04);
        const fade =
          t > 1.72
            ? Math.max(0, 1 - (t - 1.72) / 0.36)
            : Math.min(1, t / 0.4);
        ctx.lineWidth = 1.8;

        for (let s = 0; s < 2; s++) {
          const dir = s === 0 ? 1 : -1;
          const baseA = t * 2.25 * dir + s * Math.PI;
          ctx.strokeStyle =
            s === 0
              ? `rgba(246, 223, 155, ${0.7 * fade})`
              : `rgba(217, 91, 56, ${0.75 * fade})`;
          ctx.beginPath();
          let hx = cx;
          let hy = cy;
          for (let k = 0; k <= 14; k++) {
            const ang = baseA - k * 0.14 * dir;
            const r2 = rad * (1 + k * 0.024);
            const px = cx + Math.cos(ang) * r2;
            const py = cy + Math.sin(ang) * r2 * 0.54;
            if (k === 0) {
              hx = px;
              hy = py;
              ctx.moveTo(px, py);
            } else {
              ctx.lineTo(px, py);
            }
          }
          ctx.stroke();
          ctx.globalAlpha = fade;
          ctx.drawImage(
            s === 0 ? goldOrb : crimsonOrb,
            hx - 12,
            hy - 12,
            24,
            24
          );
          ctx.globalAlpha = 1;
        }
      }

      // Expanding Kamon Octagon & Shock Ripples on Lock (1.92s & 2.15s)
      const b1 = t - 1.92;
      if (b1 > 0 && b1 < 1.55) {
        const alpha = (1 - b1 / 1.55) * 0.65;
        const rOct = baseR * (0.32 + b1 * 1.52);
        ctx.strokeStyle = `rgba(255, 245, 214, ${alpha})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let k = 0; k <= 8; k++) {
          const a = (k / 8) * Math.PI * 2 + b1 * 0.35;
          const px = cx + Math.cos(a) * rOct;
          const py = cy + Math.sin(a) * rOct;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      const b2 = t - 2.15;
      if (b2 > 0 && b2 < 1.55) {
        ctx.strokeStyle = `rgba(217, 91, 56, ${(1 - b2 / 1.55) * 0.54})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * (0.28 + b2 * 1.25), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Additive GPU-blitted stardust & floating sakura-gold motes
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      if (t < 5.0) {
        for (let i = 0; i < N; i++) {
          const p = particles[i];
          const sprite = p.gold ? goldOrb : crimsonOrb;
          if (t < 2.15) {
            const a = p.ang + t * p.speed;
            const r = baseR * p.ring * (1.38 - (t / 2.15) * 0.44);
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r * 0.64;
            ctx.globalAlpha = Math.min(0.92, t / 0.55);
            ctx.drawImage(
              sprite,
              px - p.size * 0.5,
              py - p.size * 0.5,
              p.size,
              p.size
            );
          } else {
            const et = t - 2.15;
            const ey = ((((p.emberY - et * p.emberSpeed) % 1) + 1) % 1) * h;
            const ex =
              cx + p.emberX * w * 0.46 + Math.sin(et * 1.2 + i) * 14;
            ctx.globalAlpha = 0.68;
            const sz = p.size * 0.92;
            ctx.drawImage(sprite, ex - sz * 0.5, ey - sz * 0.5, sz, sz);
          }
        }
      } else {
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.5;
        const wt = t - 5.0;
        for (let i = 0; i < N; i++) {
          const p = particles[i];
          const zNear = Math.max(0.05, p.warpZ - wt * 0.95);
          const zFar = Math.min(1.25, zNear + 0.22);
          const x1 = cx + (p.warpX * w * 0.38) / zNear;
          const y1 = cy + (p.warpY * h * 0.38) / zNear;
          const x2 = cx + (p.warpX * w * 0.38) / zFar;
          const y2 = cy + (p.warpY * h * 0.38) / zFar;
          ctx.strokeStyle = p.gold
            ? "rgba(246, 223, 155, 0.75)"
            : "rgba(217, 91, 56, 0.75)";
          ctx.beginPath();
          ctx.moveTo(x2, y2);
          ctx.lineTo(x1, y1);
          ctx.stroke();
        }
      }
      ctx.restore();

      if (t < 6.4) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="kyoto-aaa-canvas" />
  );
}
