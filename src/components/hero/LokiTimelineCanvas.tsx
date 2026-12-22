"use client";

import { useEffect, useRef } from "react";

interface AmbientSpore {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  sway: number;
  mint: boolean;
}

function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildSporeSprite(rgb: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 32;
  const gctx = c.getContext("2d");
  if (gctx) {
    const g = gctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(220, 255, 240, 1)");
    g.addColorStop(0.38, `rgba(${rgb}, 0.55)`);
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, 32, 32);
  }
  return c;
}

/**
 * Pure GPU-light emerald spore layer using 2 cached offscreen sprites (zero per-frame gradient allocations).
 */
export function LokiTimelineCanvas({ seed = 419 }: { seed?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const spriteMint = buildSporeSprite("140, 239, 208");
    const spriteEmerald = buildSporeSprite("52, 211, 153");

    let rafId = 0;
    let width = 0;
    let height = 0;
    const spores: AmbientSpore[] = [];

    const setup = () => {
      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spores.length = 0;
      const rng = createRng(seed);
      const count = isMobile ? 16 : 30;

      for (let i = 0; i < count; i++) {
        const onLeft = i % 2 === 0;
        const xNorm = onLeft ? 0.24 + rng() * 0.24 : 0.52 + rng() * 0.24;
        spores.push({
          x: width * xNorm,
          y: height * (0.14 + rng() * 0.72),
          vx: (onLeft ? -1 : 1) * (14 + rng() * 34),
          vy: -8 - rng() * 18,
          size: 7 + rng() * 12,
          alpha: 0.18 + rng() * 0.3,
          phase: rng() * Math.PI * 2,
          sway: 8 + rng() * 14,
          mint: rng() < 0.55,
        });
      }
    };

    setup();
    window.addEventListener("resize", setup);

    const startTs = performance.now();
    let lastTs = startTs;
    const totalDuration = 3.05;

    const tick = (ts: number) => {
      const elapsed = (ts - startTs) / 1000;
      const dt = Math.min(0.033, Math.max(0.008, (ts - lastTs) / 1000));
      lastTs = ts;

      ctx.clearRect(0, 0, width, height);

      const fadeIn = Math.min(1, elapsed / 0.35);
      const fadeOut =
        elapsed < 2.0 ? 1 : Math.max(0, 1 - Math.pow((elapsed - 2.0) / 0.95, 1.4));
      const master = fadeIn * fadeOut;

      for (let i = 0; i < spores.length; i++) {
        const s = spores[i];
        s.x += (s.vx + Math.sin(elapsed * 0.9 + s.phase) * s.sway) * dt;
        s.y += s.vy * dt;

        ctx.globalAlpha = s.alpha * master;
        const half = s.size * 0.5;
        ctx.drawImage(
          s.mint ? spriteMint : spriteEmerald,
          s.x - half,
          s.y - half,
          s.size,
          s.size
        );
      }
      ctx.globalAlpha = 1;

      if (elapsed < totalDuration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", setup);
    };
  }, [seed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-20 pointer-events-none"
      aria-hidden="true"
    />
  );
}
