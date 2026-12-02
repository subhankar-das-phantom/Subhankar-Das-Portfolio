"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { ProjectScreenshot } from "@/data/projects";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

interface BharatMediaGalleryProps {
  screenshots: ProjectScreenshot[];
  evolution: { stage: string; title: string; note: string }[];
}

export function BharatMediaGallery({
  screenshots,
  evolution,
}: BharatMediaGalleryProps) {
  const [activeShot, setActiveShot] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { isReduced, isMobile, adaptiveSpring } = useOptimizedAnimation();

  const currentShot = screenshots[activeShot];
  const currentStage = evolution[activeStage];
  const stageProgress =
    evolution.length > 1 ? activeStage / (evolution.length - 1) : 1;

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next = idx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (idx + 1) % screenshots.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      next = (idx - 1 + screenshots.length) % screenshots.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = screenshots.length - 1;
    } else {
      return;
    }
    setActiveShot(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="space-y-16 lg:space-y-20">
      {/* Large Product Viewport + Clean Typographic Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <div className="lg:col-span-9 space-y-3">
          <div
            role="tabpanel"
            id={`bharat-panel-${activeShot}`}
            aria-labelledby={`bharat-tab-${activeShot}`}
            className="relative rounded-[6px] overflow-hidden border border-rule-strong bg-surface shadow-plate aspect-[16/10]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentShot.src}
                initial={
                  isReduced
                    ? false
                    : { opacity: 0.35, scale: isMobile ? 1 : 0.994 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={isReduced ? undefined : { opacity: 0.35 }}
                transition={{
                  duration: isReduced ? 0.01 : isMobile ? 0.16 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative w-full h-full"
              >
                <Image
                  src={currentShot.src}
                  alt={currentShot.alt}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 960px"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1 text-xs">
            <p className="text-ink-muted">
              <span className="font-mono text-ink font-medium mr-2">
                {`0${activeShot + 1} ${currentShot.label}`}
              </span>
              {currentShot.caption}
            </p>
            <span className="font-mono text-[0.70rem] text-ink-subtle">
              Production interface
            </span>
          </div>
        </div>

        {/* Clean Tab Selector Rail (Zero Decorative Dots) */}
        <div className="lg:col-span-3 flex flex-col">
          <div className="flex items-center justify-between pb-3 pt-3 lg:pt-0 font-mono text-xs text-ink-subtle">
            <span>Product Surfaces</span>
          </div>
          <div
            role="tablist"
            aria-label="Bharat Enterprise interface screenshots"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 divide-y divide-rule border-y border-rule"
          >
            {screenshots.map((shot, idx) => {
              const isSelected = idx === activeShot;
              return (
                <button
                  key={shot.src}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`bharat-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`bharat-panel-${idx}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveShot(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`group relative text-left px-3 py-3.5 transition-colors duration-[160ms] cursor-pointer min-h-[48px] flex items-start justify-between gap-2 ${
                    isSelected
                      ? "bg-canvas text-ink"
                      : "bg-transparent text-ink-muted hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="bharat-active-rule"
                      transition={isReduced ? { duration: 0.01 } : adaptiveSpring}
                      className="hidden lg:block absolute left-0 top-2 bottom-2 w-[2px] bg-brand rounded-full"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-0.5 min-w-0 pl-1">
                    <div className="flex items-baseline gap-2.5 font-mono text-xs">
                      <span
                        className={
                          isSelected ? "text-brand font-semibold" : "text-ink-subtle"
                        }
                      >
                        {`0${idx + 1}`}
                      </span>
                      <span
                        className={
                          isSelected ? "font-semibold text-ink" : "font-medium"
                        }
                      >
                        {shot.label}
                      </span>
                    </div>
                    <p className="hidden lg:block text-[0.75rem] text-ink-subtle line-clamp-2 leading-snug">
                      {shot.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Evolution Timeline */}
      <div className="border-t border-rule pt-10 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-ink">
            From a single billing utility to a multi-tenant operations SaaS
          </h3>
          <span className="font-mono text-xs text-ink-subtle">
            Select a stage to inspect what changed
          </span>
        </div>

        <div className="relative">
          <div
            className="hidden lg:block absolute left-6 right-6 top-[22px] h-px bg-rule-strong overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full bg-brand origin-left transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `scaleX(${stageProgress})` }}
            />
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-y-4 gap-x-2 relative">
            {evolution.map((item, idx) => {
              const isSelected = idx === activeStage;
              const isPassed = idx <= activeStage;
              return (
                <button
                  key={item.stage}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  aria-pressed={isSelected}
                  className="btn-tactile group flex flex-col items-start lg:items-center text-left lg:text-center cursor-pointer focus-visible:outline-2 rounded-[4px] p-1 min-h-[48px]"
                >
                  <span
                    className={`relative z-10 w-9 h-9 rounded-full border font-mono text-[0.72rem] flex items-center justify-center transition-colors duration-[160ms] ${
                      isSelected
                        ? "bg-brand text-inverse-fg border-brand font-semibold shadow-sm"
                        : isPassed
                        ? "bg-brand-soft text-brand border-brand/40"
                        : "bg-surface text-ink-subtle border-rule-strong group-hover:border-ink-muted"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span
                    className={`mt-2 font-mono text-[0.72rem] leading-tight transition-colors ${
                      isSelected
                        ? "text-ink font-semibold"
                        : "text-ink-muted group-hover:text-ink"
                    }`}
                  >
                    {item.stage}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-b border-rule py-4 px-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.stage}
              initial={isReduced ? false : { opacity: 0.2, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={isReduced ? undefined : { opacity: 0.2, y: -4 }}
              transition={{
                duration: isReduced ? 0.01 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-8"
            >
              <div className="flex items-baseline gap-3 shrink-0">
                <span className="font-mono text-xs text-accent font-semibold">
                  {`Stage 0${activeStage + 1}`}
                </span>
                <span className="text-base font-semibold text-ink">
                  {currentStage.title}
                </span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed md:max-w-2xl">
                {currentStage.note}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
