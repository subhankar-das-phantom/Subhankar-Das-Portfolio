"use client";

import { useEffect, useRef } from "react";

interface DustParticle {
  kind: "dust" | "grit";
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

interface HulkSmashCanvasProps {
  impactDelayMs?: number;
  seed?: number;
}

/**
 * Atmospheric dust, high-velocity grit spall, and thin optical shockwave canvas.
 * (All solid rock chunks are now rendered as true 3D PBR polyhedra in HulkDebris3D!)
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

    let rafId = 0;
    let delayTimer = 0;
    let width = 0;
    let height = 0;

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
    const particles: DustParticle[] = [];
    let shockAge = -1;
    const shockDuration = 0.62;
    let started = false;
    let lastTs = 0;

    const spawnDust = () => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const diag = Math.hypot(width, height);
      const speedScale = diag / 1600;

      // Billowing dry concrete dust plumes
      for (let i = 0; i < 68; i++) {
        const angle = rng() * Math.PI * 2;
        const speed = (120 + rng() * 540) * speedScale;
        const isLitCore = i < 16;
        particles.push({
          kind: "dust",
          x: cx + (rng() - 0.5) * 44,
          y: cy + (rng() - 0.5) * 38,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.85,
          size: (36 + rng() * 78) * speedScale,
          grow: (130 + rng() * 200) * speedScale,
          maxAlpha: isLitCore ? 0.22 + rng() * 0.12 : 0.16 + rng() * 0.12,
          life: 0,
          maxLife: 1.1 + rng() * 1.1,
          gravity: 22 + rng() * 24,
          drag: 0.915,
          rgb: isLitCore ? "74, 110, 86" : "48, 54, 51",
        });
      }

      // Fast concrete spall grit shooting past lens
      for (let i = 0; i < 70; i++) {
        const angle = rng() * Math.PI * 2;
        const speed = (700 + rng() * 1550) * speedScale;
        const light = Math.round(120 + rng() * 72);
        particles.push({
          kind: "grit",
          x: cx + (rng() - 0.5) * 20,
          y: cy + (rng() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.0 + rng() * 1.9,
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

      // Subtle optical air-compression shockwave sheen
      if (shockAge >= 0 && shockAge < shockDuration) {
        const p = shockAge / shockDuration;
        const eased = 1 - Math.pow(1 - p, 3);
        const radius = Math.max(12, eased * Math.hypot(width, height) * 0.65);
        const lineW = (1 - p) * 22 + 2;
        const alpha = (1 - p) * 0.32;

        const ringGrad = ctx.createRadialGradient(
          cx,
          cy,
          Math.max(1, radius - lineW * 1.4),
          cx,
          cy,
          radius + lineW * 0.8
        );
        ringGrad.addColorStop(0, "rgba(255,255,255,0)");
        ringGrad.addColorStop(0.55, `rgba(195, 224, 206, ${alpha})`);
        ringGrad.addColorStop(0.75, `rgba(96, 168, 120, ${alpha * 0.45})`);
        ringGrad.addColorStop(1, "rgba(255,255,255,0)");

        ctx.fillStyle = ringGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius + lineW * 0.8, 0, Math.PI * 2);
        ctx.fill();

        shockAge += dt;
      }

      let alive = shockAge >= 0 && shockAge < shockDuration;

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
          const a = p.maxAlpha * fadeIn * fadeOut;

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, `rgba(${p.rgb}, ${a})`);
          grad.addColorStop(0.45, `rgba(${p.rgb}, ${a * 0.46})`);
          grad.addColorStop(1, `rgba(${p.rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const a = p.maxAlpha * (1 - t);
          ctx.save();
          ctx.globalAlpha = a;
          ctx.strokeStyle = p.rgb;
          ctx.lineWidth = p.size;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.016, p.y - p.vy * 0.016);
          ctx.stroke();
          ctx.restore();
        }
      }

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
