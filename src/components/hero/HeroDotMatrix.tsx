"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { RotateCcw } from "lucide-react";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

interface MatrixDot {
  gx: number;
  gy: number;
  sx: number;
  sy: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  arcOffset: number;
  r: number;
  alpha: number;
  role: "ambient" | "ink" | "brand" | "accent";
  delay: number;
}

function getPalette(isDark: boolean) {
  return {
    ambientDot: isDark ? "148, 154, 162" : "117, 123, 130",
    inkDot: isDark ? "236, 234, 226" : "32, 35, 38",
    /* Technical secondary node arcs + Three-Color Copper primary accent */
    brandDot: isDark ? "120, 168, 216" : "30, 78, 121",
    accentDot: isDark ? "222, 138, 94" : "168, 78, 36",
    haloStop: isDark ? "rgba(236, 234, 226, 0.038)" : "rgba(255, 253, 248, 0.52)",
  };
}

function sampleComposition(width: number, height: number, isMobile: boolean): MatrixDot[] {
  if (width <= 0 || height <= 0) return [];

  const offscreen = document.createElement("canvas");
  offscreen.width = width;
  offscreen.height = height;
  const octx = offscreen.getContext("2d");
  if (!octx) return [];

  octx.clearRect(0, 0, width, height);

  // Layer R (255, 0, 0): Editorial Monogram "SD" + Architectural Folio Framing Rules
  octx.fillStyle = "rgb(255, 0, 0)";
  const isCompactMobile = isMobile && height < 210;
  const markSize = Math.round(
    isCompactMobile
      ? Math.min(height * 0.56, width * 0.34)
      : isMobile
      ? Math.min(height * 0.48, width * 0.36)
      : Math.min(height * 0.42, width * 0.34)
  );
  octx.font = `700 ${markSize}px Georgia, ui-serif, serif`;
  octx.textBaseline = "middle";
  const centerX = width * 0.3;
  const centerY = isCompactMobile ? height * 0.45 : height * 0.46;
  octx.fillText("SD", Math.max(12, centerX - markSize * 0.72), centerY);

  // Architectural spine rule lines beneath monogram (thick enough to sample cleanly across dot grid)
  const barX = Math.max(12, centerX - markSize * 0.72);
  octx.fillRect(barX, Math.round(height * 0.73), Math.round(width * 0.34), Math.max(8, Math.round(height * 0.025)));
  octx.fillRect(barX, Math.round(height * 0.8), Math.round(width * 0.22), Math.max(6, Math.round(height * 0.018)));

  // Layer G (0, 255, 0): Interlocking Geometric Systems Arc & Flow Plane
  octx.strokeStyle = "rgb(0, 255, 0)";
  octx.fillStyle = "rgb(0, 255, 0)";
  octx.lineWidth = Math.max(3.5, Math.round(width * 0.009));

  const ringCx = width * 0.71;
  const ringCy = height * 0.48;
  const ringR = Math.min(width, height) * 0.26;

  octx.beginPath();
  octx.arc(ringCx, ringCy, ringR, -Math.PI * 0.82, Math.PI * 0.82);
  octx.stroke();

  octx.beginPath();
  octx.moveTo(width * 0.48, ringCy);
  octx.lineTo(ringCx - ringR * 0.28, ringCy);
  octx.lineTo(ringCx + ringR * 0.28, ringCy - ringR * 0.42);
  octx.moveTo(ringCx - ringR * 0.28, ringCy);
  octx.lineTo(ringCx + ringR * 0.28, ringCy + ringR * 0.42);
  octx.stroke();

  // Primary structural vertices
  const ptR = Math.max(7, Math.round(width * 0.02));
  for (const [px, py] of [
    [ringCx - ringR * 0.28, ringCy],
    [ringCx + ringR * 0.28, ringCy - ringR * 0.42],
    [ringCx + ringR * 0.28, ringCy + ringR * 0.42],
  ]) {
    octx.beginPath();
    octx.arc(px, py, ptR, 0, Math.PI * 2);
    octx.fill();
  }

  // Layer B (0, 0, 255): Restrained Copper Focal Origin Node
  octx.fillStyle = "rgb(0, 0, 255)";
  octx.beginPath();
  octx.arc(ringCx + ringR * 0.76, ringCy, ptR * 1.18, 0, Math.PI * 2);
  octx.fill();

  const imgData = octx.getImageData(0, 0, width, height).data;
  const step = isCompactMobile ? 5 : isMobile ? 6 : 7;
  const dots: MatrixDot[] = [];
  const halfW = width * 0.5;
  const halfH = height * 0.5;

  for (let y = Math.floor(step / 2); y < height - 2; y += step) {
    for (let x = Math.floor(step / 2); x < width - 2; x += step) {
      const idx = (y * width + x) * 4;
      const r = imgData[idx];
      const g = imgData[idx + 1];
      const b = imgData[idx + 2];

      // Deterministic hash so dot distribution is uneven, organic & reproducible
      const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const f1 = seed - Math.floor(seed);
      const f2 = (seed * 1.618) - Math.floor(seed * 1.618);

      // Edge distance vignette so ambient dots feel organic rather than a rigid spreadsheet grid
      const distNorm = Math.hypot((x - halfW) / Math.max(1, halfW), (y - halfH) / Math.max(1, halfH));
      if (r < 40 && g < 40 && b < 40) {
        if (distNorm > 0.88 || f1 < (isMobile ? 0.46 : 0.38)) continue;
      }

      let role: MatrixDot["role"] = "ambient";
      let radius = isMobile ? 0.65 : 0.82;
      let alpha = Math.max(0.08, 0.25 - distNorm * 0.14);

      if (b > 90) {
        role = "accent";
        radius = isMobile ? 2.0 : 2.35;
        alpha = 0.96;
      } else if (g > 90) {
        role = "brand";
        radius = isMobile ? 1.55 : 1.9;
        alpha = 0.92;
      } else if (r > 90) {
        role = "ink";
        radius = isMobile ? 1.55 : 1.85;
        alpha = 0.92;
      }

      const scatterAmp = role === "ambient" ? 8 : 26;
      const sx = x + (f1 - 0.5) * scatterAmp;
      const sy = y + (f2 - 0.5) * scatterAmp;
      const arcOffset = (f1 - 0.5) * (role === "ambient" ? 4 : 14);

      // Radial convergence delay from focal left-center outward
      const waveDist = Math.hypot((x - width * 0.35) / Math.max(1, width), (y - halfH) / Math.max(1, height));
      const delay = Math.min(0.42, waveDist * 0.45);

      dots.push({
        gx: x,
        gy: y,
        sx,
        sy,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
        arcOffset,
        r: radius,
        alpha,
        role,
        delay,
      });
    }
  }

  return dots;
}

export function HeroDotMatrix() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<MatrixDot[]>([]);
  const rafRef = useRef<number | null>(null);
  const progressRef = useRef<number>(0);
  const inViewRef = useRef<boolean>(true);
  const lastIdlePaintRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number; active: boolean; pulse: number }>({
    x: -999,
    y: -999,
    active: false,
    pulse: 0,
  });
  const { isReduced, isMobile } = useOptimizedAnimation();

  const [settled, setSettled] = useState(isReduced);
  const [runCount, setRunCount] = useState(0);

  const drawFrame = useCallback(
    (progressGlobal: number, nowMs = performance.now()): boolean => {
      const canvas = canvasRef.current;
      if (!canvas) return false;
      const ctx = canvas.getContext("2d");
      if (!ctx) return false;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const palette = getPalette(isDark);
      const dots = dotsRef.current;
      const ptr = pointerRef.current;
      const influenceR = isMobile ? 62 : 76;
      let stillMoving = false;

      if (ptr.pulse > 0.01) {
        ptr.pulse *= 0.9;
        stillMoving = true;
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const local = isReduced
          ? 1
          : Math.max(0, Math.min(1, (progressGlobal - d.delay) / (1 - d.delay)));
        const eased = 1 - Math.pow(1 - local, 3);
        const arc = Math.sin(local * Math.PI) * d.arcOffset;

        let energy = 0;
        if (!isReduced && progressGlobal >= 0.99) {
          if (ptr.active) {
            const dxp = d.gx - ptr.x;
            const dyp = d.gy - ptr.y;
            const dist = Math.hypot(dxp, dyp);
            if (dist < influenceR && dist > 0.001) {
              const force = (1 - dist / influenceR) * (1.35 + ptr.pulse * 2.2);
              d.vx += (dxp / dist) * force * 0.92;
              d.vy += (dyp / dist) * force * 0.92;
              energy = Math.min(1, force);
            }
          }
          // Damped spring back toward (0, 0) resting origin
          d.vx = (d.vx - d.ox * 0.16) * 0.78;
          d.vy = (d.vy - d.oy * 0.16) * 0.78;
          d.ox += d.vx;
          d.oy += d.vy;

          if (Math.abs(d.ox) > 0.08 || Math.abs(d.oy) > 0.08 || Math.abs(d.vx) > 0.08 || Math.abs(d.vy) > 0.08) {
            stillMoving = true;
          } else {
            d.ox = 0;
            d.oy = 0;
            d.vx = 0;
            d.vy = 0;
          }
        }

        // Subtle power-frugal signal propagation along active focal arcs & copper node while hero is visible
        let signalBoost = 0;
        if (!isReduced && progressGlobal >= 0.99 && inViewRef.current) {
          if (d.role === "brand") {
            const wave = Math.sin(nowMs * 0.0026 - d.gx * 0.022);
            if (wave > 0.35) signalBoost = (wave - 0.35) * 0.35;
          } else if (d.role === "accent") {
            signalBoost = (Math.sin(nowMs * 0.0032) * 0.5 + 0.5) * 0.25;
          }
        }

        const dx = d.sx + (d.gx - d.sx) * eased + d.ox;
        const dy = d.sy + (d.gy - d.sy) * eased + (isReduced ? 0 : arc) + d.oy;
        const displacement = Math.hypot(d.ox, d.oy);
        const radius =
          (d.role === "ambient" ? d.r : d.r * (0.55 + 0.45 * eased)) *
          (1 + Math.min(0.45, displacement * 0.035) + signalBoost * 0.5);

        const rgb =
          energy > 0.45 && d.role === "ambient"
            ? palette.brandDot
            : d.role === "accent"
            ? palette.accentDot
            : d.role === "brand"
            ? palette.brandDot
            : d.role === "ink"
            ? palette.inkDot
            : palette.ambientDot;

        const dynamicAlpha = Math.min(
          1,
          d.alpha + Math.min(0.35, displacement * 0.03) + signalBoost * 0.14
        );
        ctx.fillStyle = `rgba(${rgb}, ${dynamicAlpha})`;
        ctx.beginPath();
        ctx.arc(dx, dy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      return stillMoving;
    },
    [isReduced, isMobile]
  );

  const scheduleInteractionLoop = useCallback(() => {
    if (isReduced || rafRef.current !== null) return;
    const step = (now: number) => {
      const interacting =
        pointerRef.current.active ||
        pointerRef.current.pulse > 0.01 ||
        dotsRef.current.some((d) => d.ox !== 0 || d.oy !== 0);

      // Run at full refresh rate during touch/pointer spring motion; throttle idle signal glow to ~24fps when in viewport
      if (interacting || now - lastIdlePaintRef.current >= 42) {
        lastIdlePaintRef.current = now;
        const moving = drawFrame(progressRef.current, now);
        if (moving || pointerRef.current.active || inViewRef.current) {
          rafRef.current = requestAnimationFrame(step);
          return;
        }
        rafRef.current = null;
        return;
      }

      if (inViewRef.current) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [drawFrame, isReduced]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;

    const measure = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(240, Math.round(rect.width));
      const h = Math.max(144, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      dotsRef.current = sampleComposition(w, h, isMobile);
    };

    measure();

    const viewObs =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries.some((entry) => entry.isIntersecting);
              inViewRef.current = visible;
              if (visible && progressRef.current >= 1 && !isReduced) {
                scheduleInteractionLoop();
              }
            },
            { threshold: 0.05 }
          )
        : null;
    viewObs?.observe(container);

    const startTs = performance.now();
    const duration = isMobile ? 520 : 840;

    const tick = (now: number) => {
      if (disposed) return;
      const elapsed = now - startTs;
      const t = isReduced ? 1 : Math.min(1, elapsed / duration);
      progressRef.current = t;
      drawFrame(t, now);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        setSettled(true);
        if (!isReduced && inViewRef.current) {
          scheduleInteractionLoop();
        }
      }
    };

    if (isReduced) {
      progressRef.current = 1;
      drawFrame(1, performance.now());
      queueMicrotask(() => {
        if (!disposed) setSettled(true);
      });
    } else {
      progressRef.current = 0;
      queueMicrotask(() => {
        if (!disposed) setSettled(false);
      });
      rafRef.current = requestAnimationFrame(tick);
    }

    const themeObs = new MutationObserver(() => {
      drawFrame(progressRef.current, performance.now());
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const resizeObs = new ResizeObserver(() => {
      measure();
      drawFrame(progressRef.current, performance.now());
    });
    resizeObs.observe(container);

    return () => {
      disposed = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      viewObs?.disconnect();
      themeObs.disconnect();
      resizeObs.disconnect();
    };
  }, [isReduced, isMobile, runCount, drawFrame, scheduleInteractionLoop]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isReduced || progressRef.current < 1) return;
    if (e.pointerType === "touch") return; // Keep mobile scroll pan-y silky; touch responds cleanly on tap
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = e.clientX - rect.left;
    pointerRef.current.y = e.clientY - rect.top;
    pointerRef.current.active = true;
    scheduleInteractionLoop();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isReduced || progressRef.current < 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = e.clientX - rect.left;
    pointerRef.current.y = e.clientY - rect.top;
    pointerRef.current.active = true;
    pointerRef.current.pulse = 1.65;
    scheduleInteractionLoop();
    if (e.pointerType === "touch") {
      window.setTimeout(() => {
        pointerRef.current.active = false;
      }, 260);
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-center">
      {/* Unboxed Borderless Dot Matrix Region Integrated Into Open Hero Canvas */}
      <div
        ref={containerRef}
        className="relative w-full min-h-[154px] sm:min-h-[240px] lg:min-h-[360px]"
      >
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
          onPointerLeave={handlePointerLeave}
          role="img"
          aria-label="Interactive dot-matrix composition converging into an SD monogram and connected system node geometry"
          className="block w-full h-full touch-pan-y cursor-crosshair"
        />
      </div>

      {/* Subtle Secondary Replay Control & Interactive Prompt */}
      <div className="flex items-center justify-between pl-1 pr-2 pt-1">
        <span className="font-mono text-[0.68rem] text-ink-subtle opacity-70">
          {isMobile ? "Tap field to ripple nodes" : "Move cursor or click field"}
        </span>
        <button
          type="button"
          onClick={() => setRunCount((c) => c + 1)}
          aria-label="Replay dot matrix convergence reveal"
          className="btn-tactile group inline-flex items-center gap-1.5 font-mono text-[0.72rem] text-ink-subtle hover:text-ink transition-opacity opacity-70 hover:opacity-100 py-1 px-2 cursor-pointer min-h-[36px]"
        >
          <RotateCcw
            className={`w-3 h-3 transition-transform duration-300 ${
              settled ? "group-hover:-rotate-90" : "animate-spin"
            }`}
            aria-hidden="true"
          />
          <span>{settled ? "Replay sequence" : "Converging..."}</span>
        </button>
      </div>
    </div>
  );
}
