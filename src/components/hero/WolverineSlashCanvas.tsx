"use client";

import { useEffect, useRef } from "react";

interface SparkParticle {
  kind: "spark" | "slag" | "smoke";
  spawnAt: number; // seconds after mount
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
  heat: number; // 0..1 cooling factor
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

// Match exact 3 parallel -4.9° Wolverine claw tracks in viewport coords
function slashYAtX(trackIdx: 0 | 1 | 2, xPct: number): number {
  const base = [39.2, 52.8, 66.4][trackIdx];
  return base - (xPct / 100) * 11;
}

interface WolverineSlashCanvasProps {
  slashStartS?: number;
  slashDurS?: number;
  seed?: number;
}

/**
 * 60fps HTML5 Canvas physics engine for live-action metal cutting VFX:
 * - 145 incandescent steel-on-steel sparks (white-hot -> amber -> crimson cooling tail)
 * - 22 heavier molten slag droplets arcing downward
 * - 36 delicate wisps of hot grey smoke rising out of the sliced seams
 * Spawn timing follows the fast front-loaded ease curve so every spark erupts
 * straight from the passing razor claw tip.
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

    let rafId = 0;
    let width = 0;
    let height = 0;
    const startTs = performance.now();
    let lastTs = startTs;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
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

    // 1. High-velocity incandescent grinding sparks spraying forward along the slash
    for (let i = 0; i < 145; i++) {
      const track = (i % 3) as 0 | 1 | 2;
      const xPct = 4 + rng() * 94;
      const tNorm = xPct / 100;
      const spawnAt =
        slashStartS + Math.pow(tNorm, 1.35) * slashDurS * 0.68 + track * 0.012;

      // Bias forward along the right-upward slash vector, with natural chaotic fan spread
      const baseAngle = -0.09 + (rng() - 0.5) * 1.15;
      const speed = 320 + rng() * 960;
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
        size: 1.1 + rng() * 1.7,
        grow: 0,
        life: 0,
        maxLife: 0.34 + rng() * 0.46,
        gravity: 520 + rng() * 380,
        drag: 0.96,
        maxAlpha: 0.96,
        heat: 1,
      });
    }

    // 2. Slower heavier glowing slag embers falling downward
    for (let i = 0; i < 22; i++) {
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
        size: 2.0 + rng() * 2.2,
        grow: 0,
        life: 0,
        maxLife: 0.75 + rng() * 0.55,
        gravity: 680 + rng() * 240,
        drag: 0.985,
        maxAlpha: 0.95,
        heat: 1,
      });
    }

    // 3. Delicate wisps of hot dark grey metallic smoke curling from the cuts
    for (let i = 0; i < 36; i++) {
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
        size: 16 + rng() * 30,
        grow: 64 + rng() * 90,
        life: 0,
        maxLife: 1.05 + rng() * 0.9,
        gravity: -18,
        drag: 0.95,
        maxAlpha: 0.14 + rng() * 0.1,
        heat: 0,
      });
    }

    const tick = (ts: number) => {
      const elapsed = (ts - startTs) / 1000;
      const dt = Math.min(0.033, Math.max(0.008, (ts - lastTs) / 1000));
      lastTs = ts;

      ctx.clearRect(0, 0, width, height);

      let anyPendingOrAlive = false;

      // Render smoke first (underneath additive sparks)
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

        const t = Math.min(1, p.life / p.maxLife);

        if (p.kind === "smoke") {
          p.size += p.grow * dt * (1 - t * 0.6);
          const fadeIn = Math.min(1, t / 0.18);
          const fadeOut = Math.pow(1 - t, 1.5);
          const a = p.maxAlpha * fadeIn * fadeOut;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, `rgba(110, 114, 120, ${a})`);
          grad.addColorStop(0.55, `rgba(60, 62, 68, ${a * 0.45})`);
          grad.addColorStop(1, "rgba(20, 20, 24, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Additive incandescent sparks & slag streaks on top
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.kind === "smoke" || !p.spawned || p.life >= p.maxLife) continue;

        const t = Math.min(1, p.life / p.maxLife);
        const a = p.maxAlpha * (1 - Math.pow(t, 1.35));
        const tailScale = p.kind === "spark" ? 0.032 : 0.022;
        const tx = p.x - p.vx * tailScale;
        const ty = p.y - p.vy * tailScale;

        // White-hot -> gold-amber -> ember-crimson cooling color ramp
        const r = 255;
        const g = Math.round(t < 0.35 ? 245 - t * 220 : Math.max(55, 168 - (t - 0.35) * 180));
        const b = Math.round(t < 0.25 ? 220 - t * 650 : 12);

        const grad = ctx.createLinearGradient(tx, ty, p.x, p.y);
        grad.addColorStop(0, `rgba(220, 48, 18, 0)`);
        grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${a * 0.72})`);
        grad.addColorStop(1, `rgba(255, 250, 232, ${a})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = p.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        // Crisp bright spark tip dot on slag droplets
        if (p.kind === "slag") {
          ctx.fillStyle = `rgba(255, 232, 180, ${a * 0.9})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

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
