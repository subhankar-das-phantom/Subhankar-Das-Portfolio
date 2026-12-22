"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useHeroTheme } from "@/lib/hero-theme";
import { HulkSmashCanvas } from "@/components/hero/HulkSmashCanvas";
import { HulkDebris3D } from "@/components/hero/HulkDebris3D";
import { WolverineSlashCanvas } from "@/components/hero/WolverineSlashCanvas";
import { LokiTimelineCanvas } from "@/components/hero/LokiTimelineCanvas";

const LETTERS = ["S", "U", "B", "H", "A", "N", "K", "A", "R"];

// Crisp cinema pacing — completes briskly so hero controls show promptly
const INTRO_DURATION_MS: Record<"loki" | "wolverine" | "hulk", number> = {
  loki: 3250,
  wolverine: 3000,
  hulk: 3150,
};

// Shared exact equation for the 3 parallel -4.9° Wolverine claw cuts in viewport coords (1440x720)
// Top cut: y = 39.2% at x=0 -> 28.2% at x=100%
// Mid cut: y = 52.8% at x=0 -> 41.8% at x=100%
// Bot cut: y = 66.4% at x=0 -> 55.4% at x=100%
const SLASH_START_S = 0.32;
const SLASH_DUR_S = 0.34;
const SLASH_EASE = [0.22, 0.92, 0.34, 1] as const;

/**
 * LOKI — Photorealistic Hourglass Yggdrasil Bundle (Center Knot -> Outward Flare)
 * Matches the exact hourglass silhouette of `loki-bg.jpg`:
 * - 0.00s → 0.30s: Only the tight horizontal braided emerald knot in dead center is
 *   visible (`inset(0% 35% 0% 35%)`), pulsing subtly inside dark obsidian void.
 * - 0.30s → 1.75s: Symmetric horizontal `clipPath` opens wide from center out to
 *   `inset(0% 0% 0% 0%)` with soft traveling emerald light rims, so every real
 *   textured branch literally shoots, forks, and fans wide outward to BOTH edges!
 * - 0.82s → 3.15s: `SUBHANKAR` blooms center-out right over the horizontal braid,
 *   catches an outward emerald sheen, settles `Das`, and dissolves with 0px shift
 *   onto the live Hero.
 */
function LokiTimelineIntro() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Matte obsidian base dissolving seamlessly onto live Hero */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 0] }}
        transition={{
          duration: 3.2,
          times: [0, 0.74, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 bg-[#040806]"
      >
        {/* Force immediate decode for frame-0 photorealistic branch texture */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/heroes/loki-bg.jpg"
          alt=""
          loading="eager"
          decoding="sync"
          className="absolute w-px h-px opacity-0 pointer-events-none"
          aria-hidden="true"
        />

        {/* Quiet emerald glow igniting behind the tight center braid */}
        <motion.div
          initial={{ opacity: 0.32, scale: 0.72 }}
          animate={{ opacity: [0.32, 0.56, 0.22, 0], scale: [0.72, 1.0, 1.45, 1.7] }}
          transition={{ duration: 2.0, times: [0, 0.2, 0.65, 1], ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 34% 28% at 50% 50%, rgba(78, 247, 138, 0.3) 0%, rgba(22, 148, 82, 0.16) 46%, transparent 74%)",
          }}
        />

        {/* Hourglass plate: slow 65mm pull-back matching live Hero `loki-bg.jpg` */}
        <motion.div
          initial={{
            scale: 1.07,
            opacity: 0.96,
          }}
          animate={{
            scale: [1.07, 1.05, 1],
            opacity: [0.96, 0.96, 0.75],
          }}
          transition={{
            duration: 1.85,
            times: [0, 0.16, 1],
            ease: [0.5, 0, 0.2, 1],
          }}
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: "url('/images/heroes/loki-bg.jpg')",
          }}
        />

        {/* Pure GPU feathered dark curtains starting tight outside the middle braid, sweeping cleanly outward offscreen */}
        <motion.div
          initial={{ x: "-8%" }}
          animate={{ x: ["-8%", "-8%", "-106%"] }}
          transition={{ duration: 1.82, times: [0, 0.16, 1], ease: [0.5, 0, 0.2, 1] }}
          className="absolute inset-y-0 left-0 w-[50%] pointer-events-none will-change-transform"
          style={{
            background:
              "linear-gradient(90deg, #040806 68%, rgba(4,8,6,0.92) 82%, rgba(4,8,6,0) 100%)",
          }}
        />
        <motion.div
          initial={{ x: "8%" }}
          animate={{ x: ["8%", "8%", "106%"] }}
          transition={{ duration: 1.82, times: [0, 0.16, 1], ease: [0.5, 0, 0.2, 1] }}
          className="absolute inset-y-0 right-0 w-[50%] pointer-events-none will-change-transform"
          style={{
            background:
              "linear-gradient(270deg, #040806 68%, rgba(4,8,6,0.92) 82%, rgba(4,8,6,0) 100%)",
          }}
        />

        {/* Subtle emerald magic vein breath coursing through the spread hourglass branches */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.36, 0] }}
          transition={{
            duration: 1.25,
            delay: 1.5,
            times: [0, 0.36, 1],
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-cover bg-center pointer-events-none mix-blend-screen"
          style={{
            backgroundImage: "url('/images/heroes/loki-bg.jpg')",
            filter: "brightness(1.22) contrast(1.2)",
          }}
        />

        {/* Identical radial vignette & bottom fade as HeroSection so final dissolve is invisible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 76% 62% at 50% 50%, rgba(8,10,9,0.22) 0%, rgba(8,10,9,0.68) 72%, var(--bg) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, var(--bg) 100%)",
          }}
        />
      </motion.div>

      {/* Subtle outward-drifting emerald spores following the flaring left & right branches */}
      <LokiTimelineCanvas seed={419} />

      {/* Center locked wordmark: blooms center-out right across the braided horizontal knot */}
      <div className="absolute inset-0 z-30 flex items-center justify-center px-3 sm:px-4 pointer-events-none select-none">
        <div className="relative inline-flex flex-col items-end" aria-hidden="true">
          <div className="relative flex whitespace-nowrap leading-[0.82]">
            {LETTERS.map((char, idx) => {
              const offsetFromCenter = idx - 4; // -4..0..+4 around middle "A"
              const distFromCenter = Math.abs(offsetFromCenter);
              const delayS = 0.8 + distFromCenter * 0.085;
              const startX = -offsetFromCenter * 12;
              const sweepDelayS = 1.38 + distFromCenter * 0.055;
              return (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{
                    opacity: 0,
                    x: startX,
                    scale: 0.9,
                    filter: "blur(5px)",
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    filter: "blur(0px)",
                  }}
                  transition={{
                    duration: 0.62,
                    delay: delayS,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative inline-block"
                >
                  <span className="hero-giant-word inline-block">{char}</span>
                  <span
                    className="loki-glyph-sweep absolute inset-0 font-extrabold inline-block pointer-events-none"
                    style={{
                      fontFamily: "var(--font-display)",
                      letterSpacing: "0.03em",
                      lineHeight: 0.82,
                      fontSize: "var(--wordmark-size)",
                      animationDelay: `${sweepDelayS}s`,
                    }}
                  >
                    {char}
                  </span>
                </motion.span>
              );
            })}
          </div>

          <motion.span
            initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.58,
              delay: 1.56,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="hero-das-sub block"
          >
            Das
          </motion.span>
        </div>
      </div>
    </div>
  );
}

/**
 * WOLVERINE — Live-Action Photorealistic Adamantium Claw Tear
 * - Uncut brushed obsidian steel plate (`wolverine-metal-intact.jpg`) sits still
 * - Sharp steel glint flashes at lower-left (`0.12s`)
 * - Real photographic liquid-adamantium triple claws (`wolverine-claws.jpg`,
 *   composited via `mix-blend-lighten` over pure black) rip violently left-to-right
 *   along exact `-4.9°` parallel paths (`0.32s → 0.66s`)
 * - Synchronized white-hot → amber → crimson tear seams open right at the blade tips
 * - `WolverineSlashCanvas` erupts with 145 incandescent grinding sparks, 22 molten
 *   slag droplets, and 36 hot smoke wisps
 * - 4 jagged REAL brushed-steel armor strips peel apart revealing `wolverine-bg.jpg`'s
 *   matching 3 claw scars directly behind `SUBHANKAR` + `Das`!
 */
function WolverineSlashIntro() {
  const strips = [
    {
      clip: "polygon(0% 0%, 100% 0%, 100% 28.2%, 82% 30.2%, 60% 32.6%, 38% 35.0%, 18% 37.2%, 0% 39.2%)",
      edgePath: "M 0 282 L 259 268 L 547 252 L 864 235 L 1181 217 L 1440 203",
      tx: "-5%",
      ty: "-106%",
      rot: -2.0,
      delay: 0.92,
    },
    {
      clip: "polygon(0% 39.2%, 18% 37.2%, 38% 35.0%, 60% 32.6%, 82% 30.2%, 100% 28.2%, 100% 41.8%, 80% 44.0%, 56% 46.6%, 34% 49.0%, 14% 51.2%, 0% 52.8%)",
      edgePath: "M 0 380 L 202 369 L 490 353 L 806 336 L 1152 317 L 1440 301",
      tx: "-108%",
      ty: "5%",
      rot: -2.4,
      delay: 0.98,
    },
    {
      clip: "polygon(0% 52.8%, 14% 51.2%, 34% 49.0%, 56% 46.6%, 80% 44.0%, 100% 41.8%, 100% 55.4%, 84% 57.2%, 62% 59.6%, 40% 62.0%, 20% 64.2%, 0% 66.4%)",
      edgePath: "M 0 478 L 288 462 L 576 446 L 893 429 L 1210 412 L 1440 399",
      tx: "108%",
      ty: "-5%",
      rot: 2.1,
      delay: 1.04,
    },
    {
      clip: "polygon(0% 66.4%, 20% 64.2%, 40% 62.0%, 62% 59.6%, 84% 57.2%, 100% 55.4%, 100% 100%, 0% 100%)",
      edgePath: "",
      tx: "5%",
      ty: "106%",
      rot: 1.8,
      delay: 0.95,
    },
  ];

  const tearPaths = [
    "M 0 282 L 1440 203",
    "M 0 380 L 1440 301",
    "M 0 478 L 1440 399",
  ];

  return (
    <div className="relative w-full h-full overflow-hidden animate-wolverine-shake">
      {/* Force immediate browser decode for frame-0 photorealistic steel & claws */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/heroes/wolverine-metal-intact.jpg"
        alt=""
        loading="eager"
        decoding="sync"
        className="absolute w-px h-px opacity-0 pointer-events-none"
        aria-hidden="true"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/heroes/wolverine-claws.jpg"
        alt=""
        loading="eager"
        decoding="sync"
        className="absolute w-px h-px opacity-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Base slashed steel backing dissolving straight onto live Hero `wolverine-bg.jpg` */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 0] }}
        transition={{ duration: 3.45, times: [0, 0.74, 1], ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-[#09090B]"
      >
        {/* Matching real scarred plate peeking directly behind torn strips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.88, 0.88] }}
          transition={{ duration: 1.0, delay: 0.88, times: [0, 0.35, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/heroes/wolverine-bg.jpg')",
            filter: "brightness(0.75)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 76% 62% at 50% 50%, rgba(8,10,9,0.22) 0%, rgba(8,10,9,0.68) 72%, var(--bg) 100%)",
          }}
        />
      </motion.div>

      {/* Subtle warm ember heat glow behind sliced seams */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.82, 0.36, 0] }}
        transition={{ duration: 2.6, delay: 0.42, times: [0, 0.16, 0.65, 1] }}
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 74% 34% at 50% 48%, rgba(229,169,34,0.2) 0%, rgba(203,213,225,0.1) 42%, rgba(185,28,28,0.08) 66%, transparent 82%)",
        }}
      />

      {/* Forged wordmark revealed behind torn titanium strips */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-3 sm:px-4 pointer-events-none select-none">
        <div className="relative inline-flex flex-col items-end" aria-hidden="true">
          <div className="flex whitespace-nowrap leading-[0.82]">
            {LETTERS.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{
                  opacity: 0,
                  x: -24,
                  filter: "brightness(1.9) blur(3px)",
                }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: [-24, 0, 0, 0],
                  filter: [
                    "brightness(1.9) blur(3px)",
                    "brightness(1.25) blur(0px)",
                    "brightness(1) blur(0px)",
                    "brightness(1) blur(0px)",
                  ],
                }}
                transition={{
                  duration: 2.0,
                  delay: 1.05 + idx * 0.072,
                  times: [0, 0.22, 0.76, 1],
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="hero-giant-word inline-block"
              >
                {char}
              </motion.span>
            ))}
          </div>
          <motion.span
            initial={{ opacity: 0, x: 14, y: 8 }}
            animate={{ opacity: [0, 1, 1, 0], x: [14, 0, 0, 0], y: [8, 0, 0, 0] }}
            transition={{ duration: 1.32, delay: 1.94, times: [0, 0.28, 0.74, 1] }}
            className="hero-das-sub block"
          >
            Das
          </motion.span>
        </div>
      </div>

      {/* 4 Jagged REAL Photographic Brushed-Titanium Armor Ribbons peeling violently apart */}
      {strips.map((s, idx) => (
        <motion.div
          key={idx}
          initial={{
            x: "0%",
            y: "0%",
            rotate: 0,
            filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.82)) brightness(1)",
          }}
          animate={{
            x: s.tx,
            y: s.ty,
            rotate: s.rot,
            filter: [
              "drop-shadow(0 18px 26px rgba(0,0,0,0.82)) brightness(1)",
              "drop-shadow(0 22px 30px rgba(0,0,0,0.9)) brightness(0.7)",
              "drop-shadow(0 22px 30px rgba(0,0,0,0.9)) brightness(0.45)",
            ],
          }}
          transition={{
            duration: 0.74,
            delay: s.delay,
            ease: [0.74, 0, 0.22, 1],
            filter: { duration: 0.74, delay: s.delay, times: [0, 0.5, 1], ease: "easeOut" },
          }}
          className="absolute inset-0 z-20 will-change-transform"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              clipPath: s.clip,
              backgroundImage: "url('/images/heroes/wolverine-metal-intact.jpg')",
              boxShadow: "inset 0 0 70px rgba(0,0,0,0.65)",
            }}
          />
          {s.edgePath && (
            <svg
              viewBox="0 0 1440 720"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <motion.path
                d={s.edgePath}
                fill="none"
                stroke="#F59E0B"
                strokeWidth={3}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.85, 0.45, 0] }}
                transition={{ duration: 1.0, delay: 0.58, times: [0, 0.16, 0.65, 1] }}
                style={{ filter: "drop-shadow(0 0 5px rgba(229,169,34,0.8))" }}
              />
            </svg>
          )}
        </motion.div>
      ))}

      {/* Crisp steel glint flare ("SNIKT") as claws unsheathe on lower left */}
      <motion.div
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: [0, 0.92, 0], scale: [0.3, 1.35, 0.15] }}
        transition={{ duration: 0.22, delay: 0.12, ease: "easeOut" }}
        className="absolute left-[7%] top-[52%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 z-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(203,213,225,0.6) 24%, transparent 68%)",
        }}
      />

      {/* Synchronized Glowing Tear Seams — carved open RIGHT AT blade-tip velocity */}
      <motion.div
        initial={{ clipPath: "inset(0% 100% 0% 0%)", opacity: 1 }}
        animate={{
          clipPath: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
          opacity: [1, 1, 0],
        }}
        transition={{
          duration: 1.05,
          delay: SLASH_START_S,
          times: [0, 0.32, 1],
          ease: SLASH_EASE,
        }}
        className="absolute inset-0 z-30 pointer-events-none"
      >
        <svg
          viewBox="0 0 1440 720"
          preserveAspectRatio="none"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="slash-heat" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#991B1B" stopOpacity="0.25" />
              <stop offset="16%" stopColor="#DC2626" stopOpacity="0.95" />
              <stop offset="52%" stopColor="#E5A922" stopOpacity="1" />
              <stop offset="86%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.85" />
            </linearGradient>
            <filter id="claw-glow" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {tearPaths.map((d, i) => (
            <g key={`tear-${i}`}>
              <path d={d} fill="none" stroke="#030304" strokeWidth={9} strokeLinecap="round" />
              <path
                d={d}
                fill="none"
                stroke="url(#slash-heat)"
                strokeWidth={10}
                strokeLinecap="round"
                filter="url(#claw-glow)"
                opacity={0.78}
              />
              <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round" />
            </g>
          ))}
        </svg>
      </motion.div>

      {/* REAL PHOTOREALISTIC TRIPLE ADAMANTIUM CLAWS (`wolverine-claws.jpg`) slicing through */}
      <motion.div
        initial={{ x: "-68vw", y: "6.5vh", opacity: 0, filter: "blur(6px)" }}
        animate={{
          x: ["-68vw", "52vw"],
          y: ["6.5vh", "-5.2vh"],
          opacity: [0, 1, 1, 0],
          filter: ["blur(6px)", "blur(1.2px)", "blur(0.5px)", "blur(4px)"],
        }}
        transition={{
          duration: SLASH_DUR_S + 0.04,
          delay: SLASH_START_S - 0.02,
          ease: SLASH_EASE,
          opacity: {
            duration: SLASH_DUR_S + 0.04,
            delay: SLASH_START_S - 0.02,
            times: [0, 0.1, 0.85, 1],
            ease: "linear",
          },
          filter: {
            duration: SLASH_DUR_S + 0.04,
            delay: SLASH_START_S - 0.02,
            times: [0, 0.25, 0.78, 1],
            ease: "linear",
          },
        }}
        className="absolute left-0 top-[56%] sm:top-[58.2%] -translate-y-1/2 w-[108vw] sm:w-[83vw] min-w-[360px] sm:min-w-[560px] aspect-[16/9] z-30 pointer-events-none will-change-transform mix-blend-lighten"
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 94%, transparent 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 94%, transparent 100%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/heroes/wolverine-claws.jpg"
          alt=""
          decoding="sync"
          className="w-full h-full object-contain"
          style={{
            filter: "contrast(1.22) brightness(1.06)",
          }}
        />
      </motion.div>

      {/* Brief restrained steel-white exposure kick as claws pass dead center */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.26, 0] }}
        transition={{ duration: 0.14, delay: 0.44, times: [0, 0.25, 1] }}
        className="absolute inset-0 bg-slate-100 z-40 pointer-events-none"
      />

      {/* 60fps Canvas sparks, molten slag droplets & curling metallic smoke */}
      <WolverineSlashCanvas slashStartS={SLASH_START_S} slashDurS={SLASH_DUR_S} seed={9137} />
    </div>
  );
}

/**
 * HULK — Live-Action Photorealistic Concrete Smash
 * - Intact brutalist concrete wall plate (`hulk-wall-intact.jpg`) sits still for a tense beat
 * - Real photographic colossal fist (`hulk-fist.jpg`), color-graded to gritty dark
 *   olive-emerald and alpha-feathered seamlessly into darkness, punches straight toward
 *   the camera with realistic depth-of-field rack focus (`blur(16px) → blur(0.6px)`)
 * - On impact (`0.44s`): 70ms hitstop + subtle photographic exposure bloom + damped camera
 *   jolt (`animate-hulk-impact`) + subtle hairline fracture bleed
 * - 10 real-texture 3D concrete slabs (`hulk-wall-intact.jpg`) blast outward in perspective
 *   while `HulkSmashCanvas` erupts with 115 mineral basalt chunks, 82 billowing concrete
 *   dust plumes, 55 spall grit specks, and a thin refracted air shockwave
 * - Heavy restrained typography settles through the drifting dust straight onto
 *   `hulk-bg.jpg`'s matching dead-center fist crater with 0px shift!
 */
function HulkSmashIntro() {
  const crackPaths = [
    "M600,320 L548,262 L492,208 L442,140 L376,72",
    "M600,320 L652,248 L718,192 L788,112 L862,56",
    "M600,320 L488,302 L374,294 L256,334 L120,318",
    "M600,320 L712,334 L828,312 L938,354 L1098,328",
    "M600,320 L562,418 L512,498 L466,586 L418,656",
    "M600,320 L658,422 L708,504 L782,584 L852,664",
    "M600,320 L588,208 L612,116 L592,16",
    "M600,320 L534,368 L442,428 L334,468 L194,528",
    "M600,320 L678,284 L774,258 L884,212 L1042,178",
  ];

  return (
    <div
      className="relative w-full h-full overflow-hidden animate-hulk-impact"
      style={{ perspective: "1200px" }}
    >
      {/* Force immediate browser decode for frame-0 photorealistic VFX assets */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/heroes/hulk-wall-intact.jpg"
        alt=""
        loading="eager"
        decoding="sync"
        className="absolute w-px h-px opacity-0 pointer-events-none"
        aria-hidden="true"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/heroes/hulk-fist.jpg"
        alt=""
        loading="eager"
        decoding="sync"
        className="absolute w-px h-px opacity-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Base crushed-crater dark backing that dissolves straight onto live Hero `hulk-bg.jpg` */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 0] }}
        transition={{ duration: 3.65, times: [0, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-[#080B09]"
      >
        {/* Subtle preview of the real cracked crater underneath as slabs blow away */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.92, 0.92] }}
          transition={{ duration: 1.2, delay: 0.45, times: [0, 0.35, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/heroes/hulk-bg.jpg')",
            filter: "brightness(0.75)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 74% 62% at 50% 50%, rgba(8,10,9,0.22) 0%, rgba(8,10,9,0.68) 72%, var(--bg) 100%)",
          }}
        />
      </motion.div>

      {/* Subtle volumetric dark-ash haze with faint shadowed emerald bounce */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 0.75, 0.32, 0], scale: [0.5, 1.35, 1.55, 1.75] }}
        transition={{ duration: 2.6, delay: 0.45, times: [0, 0.18, 0.58, 1], ease: "easeOut" }}
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(62,92,72,0.34) 0%, rgba(28,34,30,0.26) 40%, transparent 74%)",
        }}
      />

      {/* Grounded restrained theatrical reveal of SUBHANKAR + Das bursting outward from the center crater */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-3 sm:px-4 pointer-events-none select-none">
        <div className="relative inline-flex flex-col items-end" aria-hidden="true">
          <div className="flex whitespace-nowrap leading-[0.82]">
            {LETTERS.map((char, idx) => {
              const offsetFromCenter = idx - 4; // -4..0..+4 around middle "A"
              const dist = Math.abs(offsetFromCenter);
              const startX = `${-offsetFromCenter * 55}%`;
              const delayS = 0.78 + dist * 0.065;
              const durationS = 2.15 - dist * 0.065;
              return (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{
                    opacity: 0,
                    x: startX,
                    scale: 0.45,
                    filter: "blur(6px)",
                  }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    x: [startX, "0%", "0%", "0%"],
                    scale: [0.45, 1, 1, 1],
                    filter: ["blur(6px)", "blur(0px)", "blur(0px)", "blur(0px)"],
                  }}
                  transition={{
                    duration: durationS,
                    delay: delayS,
                    times: [0, 0.24, 0.78, 1],
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="hero-giant-word inline-block"
                >
                  {char}
                </motion.span>
              );
            })}
          </div>
          <motion.span
            initial={{ opacity: 0, x: "-30%", y: -8, scale: 0.82, filter: "blur(4px)" }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: ["-30%", "0%", "0%", "0%"],
              y: [-8, 0, 0, 0],
              scale: [0.82, 1, 1, 1],
              filter: ["blur(4px)", "blur(0px)", "blur(0px)", "blur(0px)"],
            }}
            transition={{
              duration: 1.45,
              delay: 1.48,
              times: [0, 0.26, 0.72, 1],
              ease: [0.16, 1, 0.3, 1],
            }}
            className="hero-das-sub block"
          >
            Das
          </motion.span>
        </div>
      </div>

      {/* Fast, violent intact wall blow-out clearing cleanly as 3D boulders burst past the lens */}
      <motion.div
        initial={{ scale: 1, opacity: 1 }}
        animate={{
          scale: [1, 0.985, 1.06, 1.18],
          opacity: [1, 1, 0.85, 0],
        }}
        transition={{
          duration: 0.72,
          times: [0, 0.56, 0.68, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-20 will-change-transform bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/heroes/hulk-wall-intact.jpg')",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.45) 100%)",
          }}
        />
      </motion.div>

      {/* Subtle hairline pre-fracture seams flashing 1 frame inside the concrete on impact */}
      <svg
        viewBox="0 0 1200 640"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full z-30 pointer-events-none"
        aria-hidden="true"
      >
        {crackPaths.map((d, idx) => (
          <motion.path
            key={idx}
            d={d}
            fill="none"
            stroke={idx % 2 === 0 ? "rgba(187, 247, 208, 0.72)" : "rgba(52, 211, 153, 0.55)"}
            strokeWidth={idx < 5 ? 1.8 : 1.0}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0] }}
            transition={{
              duration: 0.58,
              delay: 0.42 + idx * 0.008,
              times: [0, 0.22, 1],
              ease: "easeOut",
            }}
            style={{ filter: "drop-shadow(0 0 4px rgba(52, 211, 153, 0.5))" }}
          />
        ))}
      </svg>

      {/* Live-Action Photorealistic Clenched Fist punching directly into camera lens */}
      <motion.div
        initial={{ scale: 0.14, opacity: 0, filter: "blur(16px)" }}
        animate={{
          scale: [0.14, 0.72, 1.24, 1.24, 1.48],
          opacity: [0, 0.96, 1, 1, 0],
          filter: ["blur(16px)", "blur(4px)", "blur(0.5px)", "blur(0.5px)", "blur(10px)"],
        }}
        transition={{
          duration: 0.62,
          delay: 0.16,
          times: [0, 0.32, 0.46, 0.58, 1], // 74ms hitstop freeze at full knuckle contact
          ease: [0.46, 0, 0.22, 1],
        }}
        className="hulk-fist-mask absolute inset-0 z-30 flex items-center justify-center pointer-events-none will-change-transform mix-blend-lighten"
      >
        <div className="relative w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/heroes/hulk-fist.jpg"
            alt=""
            decoding="sync"
            className="w-full h-full object-cover object-center"
            style={{
              // Moody MCU-style desaturated olive-emerald cinema grade (zero neon cartoon green!)
              filter: "contrast(1.26) brightness(0.84) sepia(0.48) hue-rotate(58deg) saturate(1.18)",
            }}
          />
          {/* Subtle cool emerald top-knuckle bounce */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 28% 24% at 48% 36%, rgba(74, 150, 96, 0.28) 0%, transparent 72%)",
              mixBlendMode: "color",
            }}
          />
        </div>
      </motion.div>

      {/* Restrained photographic exposure bloom flash on impact (real lens flare, zero anime strobe) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.52, 0.14, 0] }}
        transition={{ duration: 0.24, delay: 0.43, times: [0, 0.16, 0.44, 1], ease: "easeOut" }}
        className="absolute inset-0 z-50 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(236, 248, 238, 0.92) 0%, rgba(160, 200, 170, 0.42) 32%, rgba(20, 28, 22, 0.1) 68%, transparent 100%)",
        }}
      />

      {/* Atmospheric mineral dust plumes, spall grit & thin air shockwave */}
      <HulkSmashCanvas impactDelayMs={435} seed={7193} />

      {/* Real 3D WebGL PBR-lit volumetric concrete boulders & rubble (Three.js InstancedMesh) */}
      <HulkDebris3D impactDelayMs={435} seed={5821} />
    </div>
  );
}

export function HeroIntroOverlay() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const {
    heroTheme,
    introRunId,
    isIntroPlaying,
    lockIntroAndLiftCurtain,
    finishIntro,
  } = useHeroTheme();

  useEffect(() => {
    if (!isIntroPlaying) return;
    if (!isHome) {
      finishIntro();
      return;
    }

    // Wait one painted frame so the z-[100] opaque intro backdrop is composited
    // before removing the frame-0 obsidian curtain (zero hero flash on reload).
    const liftRaf = window.requestAnimationFrame(() => {
      lockIntroAndLiftCurtain();
    });

    const duration = INTRO_DURATION_MS[heroTheme];
    const timer = window.setTimeout(() => {
      finishIntro();
    }, duration);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(liftRaf);
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isIntroPlaying, isHome, heroTheme, introRunId, lockIntroAndLiftCurtain, finishIntro]);

  if (!isHome) return null;

  return (
    <AnimatePresence>
      {isIntroPlaying && (
        <motion.div
          key={`${heroTheme}-${introRunId}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] pointer-events-auto"
          role="presentation"
        >
          {heroTheme === "loki" && <LokiTimelineIntro />}
          {heroTheme === "wolverine" && <WolverineSlashIntro />}
          {heroTheme === "hulk" && <HulkSmashIntro />}

          <button
            type="button"
            onClick={finishIntro}
            className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-[110] min-h-[44px] min-w-[60px] px-4 inline-flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm border border-white/15 sm:rounded-none sm:bg-transparent sm:backdrop-blur-none sm:border-transparent sm:min-h-0 sm:min-w-0 sm:px-3 sm:py-1.5 text-[12px] text-white/75 sm:text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
