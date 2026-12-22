"use client";

import { useEffect, useRef } from "react";

interface SilkRibbon {
  pts: { x: number; y: number }[];
  startTime: number;
  duration: number;
  maxWidth: number;
  minWidth: number;
  gold: boolean; // antique brass gold vs deep muted emerald
  isWhisper: boolean; // ultra-delicate secondary offshoot
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  gold: boolean;
}

function cubicPoint(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  t: number
) {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x:
      mt2 * mt * p0.x +
      3 * mt2 * t * p1.x +
      3 * mt * t2 * p2.x +
      t2 * t * p3.x,
    y:
      mt2 * mt * p0.y +
      3 * mt2 * t * p1.y +
      3 * mt * t2 * p2.y +
      t2 * t * p3.y,
  };
}

function sampleCubic(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  samples = 52
) {
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i <= samples; i++) {
    out.push(cubicPoint(p0, p1, p2, p3, i / samples));
  }
  return out;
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
 * Composes a deliberately restrained, symmetrical set of graceful silk curves
 * aligned directly to the painterly branch geometry in `loki-bg.jpg`.
 * Zero jagged noise, zero random laser webs — pure prestige-film restraint.
 */
function buildSculpturalRibbons(w: number, h: number): SilkRibbon[] {
  const pt = (nx: number, ny: number) => ({ x: nx * w, y: ny * h });
  const ribbons: SilkRibbon[] = [];

  const specs: Array<{
    p0: [number, number];
    p1: [number, number];
    p2: [number, number];
    p3: [number, number];
    startTime: number;
    duration: number;
    maxWidth: number;
    minWidth: number;
    gold: boolean;
    isWhisper: boolean;
  }> = [
    // Left main antique-gold filament sweeping gracefully toward the wordmark baseline
    {
      p0: [-0.02, 0.38],
      p1: [0.14, 0.42],
      p2: [0.24, 0.505],
      p3: [0.39, 0.495],
      startTime: 0.06,
      duration: 0.96,
      maxWidth: 2.1,
      minWidth: 0.35,
      gold: true,
      isWhisper: false,
    },
    // Left submerged emerald companion weaving softly beneath
    {
      p0: [-0.02, 0.57],
      p1: [0.13, 0.52],
      p2: [0.25, 0.46],
      p3: [0.37, 0.495],
      startTime: 0.14,
      duration: 0.92,
      maxWidth: 1.5,
      minWidth: 0.25,
      gold: false,
      isWhisper: false,
    },
    // Left upper hairline offshoot matching `loki-bg.jpg`
    {
      p0: [0.0, 0.26],
      p1: [0.11, 0.34],
      p2: [0.19, 0.43],
      p3: [0.31, 0.455],
      startTime: 0.22,
      duration: 0.86,
      maxWidth: 1.0,
      minWidth: 0.15,
      gold: true,
      isWhisper: true,
    },
    // Left lower hairline whisper
    {
      p0: [0.0, 0.72],
      p1: [0.12, 0.62],
      p2: [0.22, 0.54],
      p3: [0.33, 0.53],
      startTime: 0.26,
      duration: 0.84,
      maxWidth: 0.95,
      minWidth: 0.15,
      gold: true,
      isWhisper: true,
    },
    // Left tiny upper tendril
    {
      p0: [0.11, 0.37],
      p1: [0.16, 0.32],
      p2: [0.21, 0.31],
      p3: [0.26, 0.33],
      startTime: 0.42,
      duration: 0.68,
      maxWidth: 0.65,
      minWidth: 0.1,
      gold: false,
      isWhisper: true,
    },
    // Left tiny lower tendril
    {
      p0: [0.13, 0.55],
      p1: [0.18, 0.62],
      p2: [0.23, 0.64],
      p3: [0.28, 0.61],
      startTime: 0.46,
      duration: 0.66,
      maxWidth: 0.65,
      minWidth: 0.1,
      gold: true,
      isWhisper: true,
    },
  ];

  // Mirror each left-hand ribbon cleanly to the right edge for composed theatrical symmetry
  specs.forEach((s, idx) => {
    ribbons.push({
      pts: sampleCubic(pt(...s.p0), pt(...s.p1), pt(...s.p2), pt(...s.p3)),
      startTime: s.startTime,
      duration: s.duration,
      maxWidth: s.maxWidth,
      minWidth: s.minWidth,
      gold: s.gold,
      isWhisper: s.isWhisper,
    });

    const mirror = (p: [number, number]): [number, number] => [1 - p[0], p[1] + (idx % 2 === 0 ? 0.008 : -0.008)];
    ribbons.push({
      pts: sampleCubic(
        pt(...mirror(s.p0)),
        pt(...mirror(s.p1)),
        pt(...mirror(s.p2)),
        pt(...mirror(s.p3))
      ),
      startTime: s.startTime + 0.03,
      duration: s.duration,
      maxWidth: s.maxWidth,
      minWidth: s.minWidth,
      gold: s.gold,
      isWhisper: s.isWhisper,
    });
  });

  // Subtle single center horizon thread gently binding left & right halves behind the wordmark
  ribbons.push({
    pts: sampleCubic(
      pt(0.28, 0.495),
      pt(0.42, 0.493),
      pt(0.58, 0.493),
      pt(0.72, 0.495),
      44
    ),
    startTime: 0.74,
    duration: 0.68,
    maxWidth: 0.85,
    minWidth: 0.85,
    gold: true,
    isWhisper: true,
  });

  return ribbons;
}

/**
 * Restrained, film-grade Loki silk-filament canvas:
 * - Only 13 smooth cubic ribbons matching the exact geometry & warm brass/deep emerald
 *   grade of `loki-bg.jpg` (zero neon webs, zero lightning scribbles, zero shockwave rings)
 * - Tapered ink-like stroke weight thinning seamlessly to sharp tips
 * - Soft single leading warm-brass glint on active drawing tips
 * - Only 20 ultra-faint lazy drifting out-of-focus dust motes (zero fairy strobe twinkle)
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
    let ribbons: SilkRibbon[] = [];
    const motes: DustMote[] = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ribbons = buildSculpturalRibbons(width, height);
      motes.length = 0;
      const rng = createRng(seed);
      for (let i = 0; i < 20; i++) {
        motes.push({
          x: width * (0.06 + rng() * 0.88),
          y: height * (0.18 + rng() * 0.66),
          vx: (rng() - 0.5) * 9,
          vy: -4 - rng() * 10,
          r: 1.2 + rng() * 2.4,
          alpha: 0.08 + rng() * 0.14,
          gold: rng() < 0.62,
        });
      }
    };

    setup();
    window.addEventListener("resize", setup);

    const startTs = performance.now();
    let lastTs = startTs;
    const totalDuration = 2.85;

    const tick = (ts: number) => {
      const elapsed = (ts - startTs) / 1000;
      const dt = Math.min(0.033, Math.max(0.008, (ts - lastTs) / 1000));
      lastTs = ts;

      ctx.clearRect(0, 0, width, height);

      // Gentle master fade-in (0 -> 0.2s) and calm exhale straight into `loki-bg.jpg` (1.75 -> 2.7s)
      const masterIn = Math.min(1, elapsed / 0.22);
      const masterOut =
        elapsed < 1.72
          ? 1
          : Math.max(0, 1 - Math.pow((elapsed - 1.72) / 0.98, 1.55));
      const master = masterIn * masterOut;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // 1. Lazy drifting atmospheric bokeh dust motes (very understated)
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        const ma = m.alpha * master;
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.4);
        const rgb = m.gold ? "214, 184, 114" : "56, 146, 112";
        grad.addColorStop(0, `rgba(${rgb}, ${ma})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Sculptural tapered silk ribbons (source-over soft brass & deep emerald, ZERO neon blow-out)
      for (let i = 0; i < ribbons.length; i++) {
        const r = ribbons[i];
        if (elapsed < r.startTime) continue;

        const rawT = Math.min(1, (elapsed - r.startTime) / r.duration);
        // Silky cinema ease-in-out cubic
        const progress =
          rawT < 0.5
            ? 2 * rawT * rawT
            : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

        const totalSegs = r.pts.length - 1;
        const maxSeg = Math.max(1, Math.floor(progress * totalSegs));

        const rgb = r.gold ? "204, 168, 92" : "46, 144, 108";
        const baseA = (r.isWhisper ? 0.36 : 0.68) * master;

        // Soft diffused backlight halo along full drawn ribbon
        ctx.beginPath();
        ctx.moveTo(r.pts[0].x, r.pts[0].y);
        for (let s = 1; s <= maxSeg; s++) {
          ctx.lineTo(r.pts[s].x, r.pts[s].y);
        }
        ctx.strokeStyle = `rgba(${rgb}, ${baseA * 0.2})`;
        ctx.lineWidth = r.maxWidth * 4.2;
        ctx.stroke();

        // Tapered silk body drawn in smooth stepped widths so tips dissolve like real brush ink
        const buckets = 6;
        for (let b = 0; b < buckets; b++) {
          const from = Math.floor((b / buckets) * maxSeg);
          const to = Math.ceil(((b + 1) / buckets) * maxSeg);
          if (to <= from) continue;
          const midFrac = (from + to) / (2 * totalSegs);
          const w = r.maxWidth + (r.minWidth - r.maxWidth) * midFrac;
          const edgeFade = r.isWhisper ? 1 - midFrac * 0.35 : 1 - midFrac * 0.18;

          ctx.beginPath();
          ctx.moveTo(r.pts[from].x, r.pts[from].y);
          for (let s = from + 1; s <= to; s++) {
            ctx.lineTo(r.pts[s].x, r.pts[s].y);
          }
          ctx.strokeStyle = `rgba(${rgb}, ${baseA * edgeFade})`;
          ctx.lineWidth = Math.max(0.25, w);
          ctx.stroke();
        }

        // Single restrained warm-brass leading glint on active ribbon tips
        if (rawT < 0.96 && !r.isWhisper) {
          const tip = r.pts[maxSeg];
          const glintR = 7.5;
          const gGrad = ctx.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, glintR);
          gGrad.addColorStop(0, `rgba(248, 236, 206, ${0.72 * master})`);
          gGrad.addColorStop(0.45, `rgba(${rgb}, ${0.32 * master})`);
          gGrad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = gGrad;
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, glintR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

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
