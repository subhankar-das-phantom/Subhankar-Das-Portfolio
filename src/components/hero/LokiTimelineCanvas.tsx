"use client";

import { useEffect, useRef } from "react";

interface AmbientSpore {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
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

/**
 * Pure atmospheric emerald spore layer for the photorealistic Loki branch plate.
 * Zero drawn branch lines, zero geometric rings — only subtle out-of-focus green
 * dust motes drifting upward around the real textured branches in `loki-bg.jpg`.
 */
export function LokiTimelineCanvas({ seed = 419 }: { seed?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const spores: AmbientSpore[] = [];

    const setup = () => {
      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spores.length = 0;
      const rng = createRng(seed);
      const count = isMobile ? 20 : 34;

      for (let i = 0; i < count; i++) {
        // Begin gathered near the center bunch and drift outward as the real branches spread wide
        const onLeft = i % 2 === 0;
        const xNorm = onLeft
          ? 0.24 + rng() * 0.24
          : 0.52 + rng() * 0.24;
        spores.push({
          x: width * xNorm,
          y: height * (0.14 + rng() * 0.72),
          vx: (onLeft ? -1 : 1) * (14 + rng() * 34),
          vy: -8 - rng() * 18,
          r: 1.0 + rng() * 2.2,
          alpha: 0.14 + rng() * 0.28,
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
    const totalDuration = 2.95;

    const tick = (ts: number) => {
      const elapsed = (ts - startTs) / 1000;
      const dt = Math.min(0.033, Math.max(0.008, (ts - lastTs) / 1000));
      lastTs = ts;

      ctx.clearRect(0, 0, width, height);

      const fadeIn = Math.min(1, elapsed / 0.35);
      const fadeOut =
        elapsed < 1.9
          ? 1
          : Math.max(0, 1 - Math.pow((elapsed - 1.9) / 0.95, 1.4));
      const master = fadeIn * fadeOut;

      for (let i = 0; i < spores.length; i++) {
        const s = spores[i];
        s.x += (s.vx + Math.sin(elapsed * 0.9 + s.phase) * s.sway) * dt;
        s.y += s.vy * dt;

        const r = s.r * 2.8;
        const a = s.alpha * master;
        const rgb = s.mint ? "140, 239, 208" : "52, 211, 153";
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r);
        g.addColorStop(0, `rgba(220, 255, 240, ${a})`);
        g.addColorStop(0.4, `rgba(${rgb}, ${a * 0.5})`);
        g.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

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
