"use client";

import { useEffect, useRef } from "react";

interface DustParticle {
  kind: "dust" | "grit";
  isLit: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  grow: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  gravity: number;
  drag: number;
  rgb: string;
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

function buildDustSprite(rgb: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const gctx = c.getContext("2d");
  if (gctx) {
    const grad = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(0.45, `rgba(${rgb}, 0.46)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 64, 64);
  }
  return c;
}

interface HulkSmashCanvasProps {
  impactDelayMs?: number;
  seed?: number;
}

/**
 * High-FPS dust, grit spall, and air-shockwave canvas:
 * - Zero per-frame radial gradient allocations (2 cached offscreen dust sprites stamped via drawImage!)
 * - Adaptive mobile/desktop counts to eliminate fill-rate stalls on low-end GPUs.
 */
export function HulkSmashCanvas({
  impactDelayMs = 435,
  seed = 7193,
}: HulkSmashCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const litSprite = buildDustSprite("74, 110, 86");
    const darkSprite = buildDustSprite("48, 54, 51");
    const isMobile = window.innerWidth < 768;

    let rafId = 0;
    let delayTimer = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const rng = createRng(seed);
    const particles: DustParticle[] = [];
    let shockAge = -1;
    const shockDuration = 0.56;
    let started = false;
    let lastTs = 0;

    const spawnDust = () => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const diag = Math.hypot(width, height);
      const speedScale = diag / 1600;
      const dustCount = isMobile ? 22 : 40;
      const gritCount = isMobile ? 32 : 52;

      for (let i = 0; i < dustCount; i++) {
        const angle = rng() * Math.PI * 2;
        const speed = (120 + rng() * 540) * speedScale;
        const isLit = i < Math.round(dustCount * 0.25);
        particles.push({
          kind: "dust",
          isLit,
          x: cx + (rng() - 0.5) * 44,
          y: cy + (rng() - 0.5) * 38,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.85,
          size: (72 + rng() * 140) * speedScale,
          grow: (220 + rng() * 340) * speedScale,
          maxAlpha: isLit ? 0.24 + rng() * 0.12 : 0.18 + rng() * 0.12,
          life: 0,
          maxLife: 1.05 + rng() * 1.0,
          gravity: 22 + rng() * 24,
          drag: 0.915,
          rgb: "",
        });
      }

      for (let i = 0; i < gritCount; i++) {
        const angle = rng() * Math.PI * 2;
        const speed = (700 + rng() * 1550) * speedScale;
        const light = Math.round(120 + rng() * 72);
        particles.push({
          kind: "grit",
          isLit: false,
          x: cx + (rng() - 0.5) * 20,
          y: cy + (rng() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.0 + rng() * 1.8,
          grow: 0,
          maxAlpha: 0.85,
          life: 0,
          maxLife: 0.28 + rng() * 0.34,
          gravity: 680,
          drag: 0.985,
          rgb: `rgb(${light}, ${light + 6}, ${light + 3})`,
        });
      }

      shockAge = 0;
      started = true;
    };

    const tick = (ts: number) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.033, Math.max(0.008, (ts - lastTs) / 1000));
      lastTs = ts;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;

      // Fast stroked optical air-compression ring (zero full-screen radial gradient overdraw!)
      if (shockAge >= 0 && shockAge < shockDuration) {
        const p = shockAge / shockDuration;
        const eased = 1 - Math.pow(1 - p, 3);
        const radius = Math.max(12, eased * Math.hypot(width, height) * 0.65);
        const alpha = (1 - p) * 0.32;

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "rgba(195, 224, 206, 1)";
        ctx.lineWidth = (1 - p) * 18 + 2;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = alpha * 0.5;
        ctx.strokeStyle = "rgba(96, 168, 120, 1)";
        ctx.lineWidth = (1 - p) * 6 + 1;
        ctx.beginPath();
        ctx.arc(cx, cy, radius + 10, 0, Math.PI * 2);
        ctx.stroke();

        shockAge += dt;
      }

      let alive = shockAge >= 0 && shockAge < shockDuration;

      ctx.lineCap = "round";
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) continue;
        alive = true;

        const dragFactor = Math.pow(p.drag, dt * 60);
        p.vx *= dragFactor;
        p.vy = p.vy * dragFactor + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const t = p.life / p.maxLife;

        if (p.kind === "dust") {
          p.size += p.grow * dt * (1 - t * 0.65);
          const fadeIn = Math.min(1, t / 0.14);
          const fadeOut = Math.pow(1 - t, 1.55);
          ctx.globalAlpha = p.maxAlpha * fadeIn * fadeOut;
          const half = p.size * 0.5;
          ctx.drawImage(
            p.isLit ? litSprite : darkSprite,
            p.x - half,
            p.y - half,
            p.size,
            p.size
          );
        } else {
          ctx.globalAlpha = p.maxAlpha * (1 - t);
          ctx.strokeStyle = p.rgb;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.016, p.y - p.vy * 0.016);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      if (alive || !started) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    delayTimer = window.setTimeout(() => {
      spawnDust();
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }, impactDelayMs);

    return () => {
      window.clearTimeout(delayTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [impactDelayMs, seed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-30 pointer-events-none"
      aria-hidden="true"
    />
  );
}
