"use client";

import { useEffect, useRef } from "react";

interface SparkParticle {
  kind: "spark" | "slag" | "smoke";
  spawnAt: number;
  spawned: boolean;
  x: number;
  y: number;
  xPct: number;
  track: 0 | 1 | 2;
  vx: number;
  vy: number;
  size: number;
  grow: number;
  life: number;
  maxLife: number;
  gravity: number;
  drag: number;
  maxAlpha: number;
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

function slashYAtX(trackIdx: 0 | 1 | 2, xPct: number): number {
  const base = [39.2, 52.8, 66.4][trackIdx];
  return base - (xPct / 100) * 11;
}

function buildSmokeSprite(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const gctx = c.getContext("2d");
  if (gctx) {
    const grad = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(110, 114, 120, 1)");
    grad.addColorStop(0.55, "rgba(60, 62, 68, 0.45)");
    grad.addColorStop(1, "rgba(20, 20, 24, 0)");
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 64, 64);
  }
  return c;
}

interface WolverineSlashCanvasProps {
  slashStartS?: number;
  slashDurS?: number;
  seed?: number;
}

/**
 * High-FPS Canvas physics engine for Wolverine metal-cutting VFX:
 * - Zero per-frame gradient allocations (cached smoke sprite + 2-pass flat spark strokes)
 * - Adaptive mobile/desktop counts so both high-end and low-end devices stay silky smooth.
 */
export function WolverineSlashCanvas({
  slashStartS = 0.32,
  slashDurS = 0.34,
  seed = 9137,
}: WolverineSlashCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const smokeSprite = buildSmokeSprite();
    const isMobile = window.innerWidth < 768;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const startTs = performance.now();
    let lastTs = startTs;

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
    const particles: SparkParticle[] = [];

    const sparkCount = isMobile ? 64 : 115;
    const slagCount = isMobile ? 12 : 20;
    const smokeCount = isMobile ? 12 : 22;

    for (let i = 0; i < sparkCount; i++) {
      const track = (i % 3) as 0 | 1 | 2;
      const xPct = 4 + rng() * 94;
      const tNorm = xPct / 100;
      const spawnAt =
        slashStartS + Math.pow(tNorm, 1.35) * slashDurS * 0.68 + track * 0.012;
      const baseAngle = -0.09 + (rng() - 0.5) * 1.15;
      const speed = 320 + rng() * 940;
      particles.push({
        kind: "spark",
        spawnAt,
        spawned: false,
        x: 0,
        y: 0,
        xPct,
        track,
        vx: Math.cos(baseAngle) * speed,
        vy: Math.sin(baseAngle) * speed,
        size: 1.1 + rng() * 1.6,
        grow: 0,
        life: 0,
        maxLife: 0.34 + rng() * 0.44,
        gravity: 520 + rng() * 380,
        drag: 0.96,
        maxAlpha: 0.96,
      });
    }

    for (let i = 0; i < slagCount; i++) {
      const track = (i % 3) as 0 | 1 | 2;
      const xPct = 10 + rng() * 82;
      const tNorm = xPct / 100;
      const spawnAt =
        slashStartS + Math.pow(tNorm, 1.3) * slashDurS * 0.72 + rng() * 0.08;
      const angle = (rng() - 0.25) * 1.6;
      const speed = 90 + rng() * 280;
      particles.push({
        kind: "slag",
        spawnAt,
        spawned: false,
        x: 0,
        y: 0,
        xPct,
        track,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        size: 2.0 + rng() * 2.0,
        grow: 0,
        life: 0,
        maxLife: 0.75 + rng() * 0.55,
        gravity: 680 + rng() * 240,
        drag: 0.985,
        maxAlpha: 0.95,
      });
    }

    for (let i = 0; i < smokeCount; i++) {
      const track = (i % 3) as 0 | 1 | 2;
      const xPct = 8 + rng() * 84;
      const tNorm = xPct / 100;
      const spawnAt =
        slashStartS + Math.pow(tNorm, 1.25) * slashDurS * 0.78 + rng() * 0.14;
      particles.push({
        kind: "smoke",
        spawnAt,
        spawned: false,
        x: 0,
        y: 0,
        xPct,
        track,
        vx: (rng() - 0.35) * 65,
        vy: -24 - rng() * 52,
        size: 32 + rng() * 56,
        grow: 110 + rng() * 140,
        life: 0,
        maxLife: 1.05 + rng() * 0.85,
        gravity: -18,
        drag: 0.95,
        maxAlpha: 0.15 + rng() * 0.09,
      });
    }

    const tick = (ts: number) => {
      const elapsed = (ts - startTs) / 1000;
      const dt = Math.min(0.033, Math.max(0.008, (ts - lastTs) / 1000));
      lastTs = ts;

      ctx.clearRect(0, 0, width, height);

      let anyPendingOrAlive = false;

      // Smoke pass using cached radial sprite
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!p.spawned) {
          if (elapsed >= p.spawnAt) {
            p.spawned = true;
            p.x = (p.xPct / 100) * width;
            p.y = (slashYAtX(p.track, p.xPct) / 100) * height;
          } else {
            anyPendingOrAlive = true;
            continue;
          }
        }
        if (p.life >= p.maxLife) continue;
        anyPendingOrAlive = true;

        p.life += dt;
        const dragF = Math.pow(p.drag, dt * 60);
        p.vx *= dragF;
        p.vy = p.vy * dragF + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.kind === "smoke") {
          const t = Math.min(1, p.life / p.maxLife);
          p.size += p.grow * dt * (1 - t * 0.6);
          const fadeIn = Math.min(1, t / 0.18);
          const fadeOut = Math.pow(1 - t, 1.5);
          ctx.globalAlpha = p.maxAlpha * fadeIn * fadeOut;
          const half = p.size * 0.5;
          ctx.drawImage(smokeSprite, p.x - half, p.y - half, p.size, p.size);
        }
      }

      // Additive incandescent sparks & slag (zero LinearGradient allocations!)
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.kind === "smoke" || !p.spawned || p.life >= p.maxLife) continue;

        const t = Math.min(1, p.life / p.maxLife);
        const a = p.maxAlpha * (1 - Math.pow(t, 1.35));
        const tailScale = p.kind === "spark" ? 0.032 : 0.022;
        const tx = p.x - p.vx * tailScale;
        const ty = p.y - p.vy * tailScale;

        // Warm outer amber cooling tail
        ctx.globalAlpha = a * 0.72;
        ctx.strokeStyle = t < 0.35 ? "#f59e0b" : "#dc2626";
        ctx.lineWidth = p.size * 1.35;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        // Crisp white-hot leading tip
        ctx.globalAlpha = a;
        ctx.strokeStyle = "#fff8e8";
        ctx.lineWidth = p.size * 0.72;
        ctx.beginPath();
        ctx.moveTo((tx + p.x) * 0.5, (ty + p.y) * 0.5);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        if (p.kind === "slag") {
          ctx.fillStyle = "#ffe8b4";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
      ctx.globalAlpha = 1;

      if (anyPendingOrAlive) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [slashStartS, slashDurS, seed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-40 pointer-events-none"
      aria-hidden="true"
    />
  );
}
