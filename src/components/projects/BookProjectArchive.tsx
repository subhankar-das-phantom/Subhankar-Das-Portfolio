"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";
import { LayoutGroup, motion } from "motion/react";
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { bookArchiveProjects, type Project } from "@/data/projects";
import { PublicationCover } from "@/components/projects/PublicationCover";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import {
  MotionHairline,
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from "@/components/motion/MotionReveal";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

export function BookProjectArchive() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [turnDirection, setTurnDirection] = useState<number>(0);
  const [mobileRailIndex, setMobileRailIndex] = useState(0);

  const railRef = useRef<HTMLDivElement>(null);
  const railScrollRafRef = useRef<number | null>(null);
  const mobileRailIndexRef = useRef<number>(0);
  const readerRef = useRef<HTMLDivElement>(null);
  const desktopRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<string | null>(null);
  const savedScrollYRef = useRef<number | null>(null);
  const touchSwipeRef = useRef<{ x: number; y: number; skip: boolean } | null>(null);

  const { isReduced, isMobile, transitions, adaptiveSpring } = useOptimizedAnimation();

  const selectedIndex = selectedSlug
    ? bookArchiveProjects.findIndex((p) => p.slug === selectedSlug)
    : -1;
  const selectedProject: Project | null =
    selectedIndex >= 0 ? bookArchiveProjects[selectedIndex] : null;

  const restoreScrollPosition = useCallback(() => {
    const saved = savedScrollYRef.current;
    if (saved !== null) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: saved, behavior: "instant" as ScrollBehavior });
      });
    }
  }, []);

  // Browser Back / Forward support preserving archive scroll position
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#publication-")) {
        const slug = hash.replace("#publication-", "");
        if (bookArchiveProjects.some((p) => p.slug === slug)) {
          if (savedScrollYRef.current === null) {
            savedScrollYRef.current = window.scrollY;
          }
          setSelectedSlug(slug);
          return;
        }
      }
      setSelectedSlug(null);
      restoreScrollPosition();
    };

    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    return () => window.removeEventListener("popstate", syncFromHash);
  }, [restoreScrollPosition]);

  const openPublication = (slug: string) => {
    savedScrollYRef.current = window.scrollY;
    lastTriggerRef.current = slug;
    setTurnDirection(0);
    setSelectedSlug(slug);
    setHoveredSlug(null);

    const targetHash = `#publication-${slug}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState({ publication: slug }, "", targetHash);
    }

    if (isMobile) {
      requestAnimationFrame(() => {
        const reader = readerRef.current;
        if (!reader) return;
        const top = reader.getBoundingClientRect().top;
        if (top < 64 || top > window.innerHeight * 0.45) {
          reader.scrollIntoView({ behavior: "auto", block: "start" });
        }
      });
    }
  };

  const closePublication = useCallback(
    (restoreFocus = true) => {
      const slug = lastTriggerRef.current;
      setTurnDirection(0);
      setSelectedSlug(null);

      if (window.location.hash.startsWith("#publication-")) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }

      restoreScrollPosition();

      if (restoreFocus && slug) {
        requestAnimationFrame(() => {
          const btn = isMobile
            ? mobileRefs.current[slug]
            : desktopRefs.current[slug];
          btn?.focus({ preventScroll: true });
        });
      }
    },
    [isMobile, restoreScrollPosition]
  );

  const turnPage = useCallback(
    (delta: number) => {
      if (selectedIndex < 0) return;
      const nextIdx =
        (selectedIndex + delta + bookArchiveProjects.length) %
        bookArchiveProjects.length;
      const nextSlug = bookArchiveProjects[nextIdx].slug;
      lastTriggerRef.current = nextSlug;
      setTurnDirection(delta > 0 ? 1 : -1);
      setSelectedSlug(nextSlug);
      window.history.replaceState(
        { publication: nextSlug },
        "",
        `#publication-${nextSlug}`
      );
    },
    [selectedIndex]
  );

  // Escape & Arrow keyboard bindings while publication is expanded
  useEffect(() => {
    if (!selectedSlug) return;

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePublication(true);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        turnPage(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        turnPage(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedSlug, closePublication, turnPage]);

  // Direct manipulation pointer depth & directional cast shadow (CSS variables only — zero React re-renders per pixel)
  const onCoverPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isReduced || isMobile) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const tiltX = (0.5 - py) * 4.0;
    const tiltY = (px - 0.5) * 4.8;
    el.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    el.style.setProperty("--shadow-x", `${(6 - (px - 0.5) * 14).toFixed(1)}px`);
    el.style.setProperty("--shadow-y", `${(14 + (0.5 - py) * 10).toFixed(1)}px`);
    el.style.setProperty("--spotlight-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--spotlight-y", `${(py * 100).toFixed(1)}%`);
  };

  const resetCoverPointer = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty("--tilt-x", "0deg");
    e.currentTarget.style.setProperty("--tilt-y", "0deg");
    e.currentTarget.style.setProperty("--shadow-x", "6px");
    e.currentTarget.style.setProperty("--shadow-y", "12px");
  };

  // Track active slide on mobile snap scroll via rAF without mutating state mid-gesture needlessly
  useEffect(() => {
    return () => {
      if (railScrollRafRef.current !== null) {
        cancelAnimationFrame(railScrollRafRef.current);
      }
    };
  }, []);

  const handleRailScroll = () => {
    if (railScrollRafRef.current !== null) return;
    railScrollRafRef.current = requestAnimationFrame(() => {
      railScrollRafRef.current = null;
      const rail = railRef.current;
      if (!rail) return;
      const children = Array.from(rail.children) as HTMLElement[];
      if (children.length === 0) return;

      const railCenter = rail.scrollLeft + rail.clientWidth * 0.5;
      let closestIdx = 0;
      let minDistance = Infinity;
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        const childCenter = child.offsetLeft + child.offsetWidth * 0.5;
        const dist = Math.abs(childCenter - railCenter);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = i;
        }
      }
      if (closestIdx !== mobileRailIndexRef.current) {
        mobileRailIndexRef.current = closestIdx;
        setMobileRailIndex(closestIdx);
      }
    });
  };

  const scrollRailTo = (idx: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const clamped = Math.max(0, Math.min(bookArchiveProjects.length - 1, idx));
    const target = rail.children[clamped] as HTMLElement | undefined;
    if (target) {
      const centeredLeft =
        target.offsetLeft - (rail.clientWidth - target.offsetWidth) * 0.5;
      rail.scrollTo({
        left: Math.max(0, centeredLeft),
        behavior: isReduced ? "auto" : "smooth",
      });
    }
    mobileRailIndexRef.current = clamped;
    setMobileRailIndex(clamped);
  };

  const handleSpreadTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    const insideScrollable = Boolean(target?.closest(".overflow-x-auto"));
    touchSwipeRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      skip: insideScrollable,
    };
  };

  const handleSpreadTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchSwipeRef.current || e.changedTouches.length !== 1) return;
    const { x, y, skip } = touchSwipeRef.current;
    touchSwipeRef.current = null;
    if (skip) return;
    const dx = e.changedTouches[0].clientX - x;
    const dy = e.changedTouches[0].clientY - y;
    // Trigger page turn only on deliberate horizontal swipe so vertical scrolling stays uninterrupted
    if (Math.abs(dx) >= 72 && Math.abs(dx) > Math.abs(dy) * 2.2) {
      turnPage(dx < 0 ? 1 : -1);
    }
  };

  const flagshipVolumes = bookArchiveProjects.slice(0, 2); // Edition 01, 02
  const companionVolumes = bookArchiveProjects.slice(2); // Edition 03, 04, 05

  return (
    <section
      id="archive"
      className="scroll-mt-20 pt-24 pb-20 sm:py-28 border-b border-rule material-shelf-cavity"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 space-y-12 sm:space-y-16">
        {/* Editorial Heading & Introduction */}
        <MotionReveal>
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.03em] leading-[1.02] text-ink">
                  Selected work<span className="text-brand">.</span>
                </h2>
                <p className="text-base sm:text-xl text-ink-muted max-w-xl">
                  Products, systems and experiments built around real problems.
                </p>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <p className="text-[15px] sm:text-sm text-ink-subtle max-w-md lg:ml-auto leading-relaxed">
                  Presented as an archive of five individual publications. Select any volume to open its architectural brief while keeping your place on the shelf.
                </p>
              </div>
            </div>
            <MotionHairline />
          </div>
        </MotionReveal>

        {/* Continuous Shared-Element Archive (Zero AnimatePresence Flow Void) */}
        <LayoutGroup id="publication-shelf">
          {selectedProject ? (
            /* EXPANDED PUBLICATION READER (Desktop: Two-Page Spread; Mobile: Swipeable Single Column) */
            <motion.div
              ref={readerRef}
              key={`opened-${selectedProject.slug}`}
              layoutId={isMobile ? undefined : `publication-${selectedProject.slug}`}
              initial={
                isReduced
                  ? false
                  : {
                      opacity: 0.72,
                      x: turnDirection !== 0 ? turnDirection * (isMobile ? 16 : 26) : 0,
                      y: turnDirection === 0 && isMobile ? 8 : 0,
                    }
              }
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={isReduced ? { duration: 0.01 } : isMobile ? transitions.standard : transitions.emphasis}
              onTouchStart={handleSpreadTouchStart}
              onTouchEnd={handleSpreadTouchEnd}
              role="region"
              aria-label={`${selectedProject.title} open publication`}
              className="scroll-mt-20 rounded-[4px] border border-rule-strong bg-canvas shadow-plate overflow-hidden"
            >
              {/* Publication Reader Header */}
              <div className="px-4 sm:px-7 py-3.5 border-b border-rule bg-surface flex flex-wrap items-center justify-between gap-3">
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => closePublication(true)}
                  aria-label={`Back to archive shelf from ${selectedProject.title}`}
                  className="btn-tactile inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-ink hover:text-brand cursor-pointer min-h-[42px]"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to shelf</span>
                </button>

                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="hidden sm:inline text-ink-subtle mr-2">
                    Edition 0{selectedIndex + 1} / 0{bookArchiveProjects.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => turnPage(-1)}
                    aria-label="Previous publication"
                    className="btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-[3px] border border-rule bg-canvas hover:border-rule-strong text-ink cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => turnPage(1)}
                    aria-label="Next publication"
                    className="btn-tactile inline-flex items-center justify-center w-9 h-9 rounded-[3px] border border-rule bg-canvas hover:border-rule-strong text-ink cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => closePublication(true)}
                    aria-label="Close publication view"
                    className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-[3px] border border-rule bg-canvas hover:border-rule-strong text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Desktop: Two-Page Book Spread | Mobile: Single-Column Readable Folio */}
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-rule material-reading-paper">
                <div className="lg:col-span-5 p-5 sm:p-8 space-y-6 spread-page-left bg-surface/45">
                  <div className="max-w-sm lg:max-w-none">
                    <PublicationCover
                      project={selectedProject}
                      variant="spread"
                      editionLabel={`EDITION 0${selectedIndex + 1}`}
                    />
                  </div>

                  <dl className="divide-y divide-rule border-y border-rule text-xs font-mono">
                    <div className="py-2.5 flex items-baseline justify-between gap-3">
                      <dt className="text-ink-subtle">Role</dt>
                      <dd className="text-ink text-right font-medium">{selectedProject.role}</dd>
                    </div>
                    <div className="py-2.5 flex items-baseline justify-between gap-3">
                      <dt className="text-ink-subtle">Invariant</dt>
                      <dd className="text-brand text-right">{selectedProject.volumeMeta.keyInvariant}</dd>
                    </div>
                  </dl>

                  {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                    <div className="space-y-2">
                      <div className="font-mono text-xs text-ink-subtle">
                        Verified Measurements
                      </div>
                      <div className="divide-y divide-rule border-y border-rule text-xs font-mono">
                        {selectedProject.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="py-2.5 flex items-baseline justify-between gap-3"
                          >
                            <span className="text-ink-muted">{m.label}</span>
                            <span className="text-ink font-semibold whitespace-nowrap">
                              {m.after}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row lg:flex-wrap items-stretch sm:items-center gap-3 pt-1 font-mono text-xs">
                    <Link
                      href={`/work/${selectedProject.slug}`}
                      className="btn-tactile inline-flex items-center justify-center gap-2 px-4 py-3 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[44px]"
                    >
                      <span>Read full case study</span>
                    </Link>
                    {selectedProject.links.live && (
                      <a
                        href={selectedProject.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-tactile inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-surface hover:bg-surface-muted border border-rule-strong text-ink rounded-[4px] min-h-[44px]"
                      >
                        <span>Live site</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={selectedProject.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-tactile inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-surface hover:bg-surface-muted border border-rule-strong text-ink rounded-[4px] min-h-[44px]"
                    >
                      <span>Repository</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 space-y-7 spread-page-right">
                  <div className="space-y-2 border-b border-rule pb-6">
                    <h4 className="text-sm font-mono font-semibold text-brand">
                      Problem &amp; Context
                    </h4>
                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {selectedProject.sections.overview}
                    </p>
                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {selectedProject.sections.theProblem}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-rule pb-6">
                    <div className="space-y-1.5">
                      <h4 className="text-sm font-mono font-semibold text-ink">
                        System Architecture
                      </h4>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {selectedProject.sections.architecture}
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-sm font-mono font-semibold text-ink">
                        Key Engineering Decisions
                      </h4>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {selectedProject.sections.keyDecisions}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-mono font-semibold text-ink">
                      Security, Hard Problems &amp; Stack
                    </h4>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {selectedProject.sections.dataAndSecurity}
                    </p>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {selectedProject.sections.whatILearned}
                    </p>
                    <div className="pt-2">
                      <ProjectTechStrip
                        technologies={[
                          ...selectedProject.stack.frontend,
                          ...selectedProject.stack.backend.slice(0, 4),
                          ...selectedProject.stack.database.slice(0, 2),
                        ]}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* SHELF RESTING STATE — Asymmetric Desktop Publication Shelf + Mobile Snap Rail */
            <div key="shelf-resting" className="space-y-12">
              {/* DESKTOP SHELF (lg+): Asymmetric Two-Tier Publication Composition */}
              <div className="hidden lg:block space-y-10">
                {/* Upper Shelf: Flagship Folios (7 / 5 asymmetric proportion with physical shelf ledge shadow) */}
                <div className="shelf-ledge">
                <MotionStaggerGroup
                  className="grid grid-cols-12 gap-8 items-end pb-8"
                  staggerDelay={0.07}
                >
                  {flagshipVolumes.map((project, idx) => {
                    const isHovered = hoveredSlug === project.slug;
                    const isDimmed = hoveredSlug !== null && !isHovered;
                    const colSpan = idx === 0 ? "col-span-7" : "col-span-5";
                    const heightClass = idx === 0 ? "min-h-[410px]" : "min-h-[372px]";

                    return (
                      <MotionStaggerItem key={project.slug} className={colSpan} yOffset={14}>
                        <motion.div
                          layoutId={`publication-${project.slug}`}
                          transition={isReduced ? { duration: 0.01 } : transitions.standard}
                          className={`transition-opacity duration-[180ms] ${
                            isDimmed ? "opacity-55" : "opacity-100"
                          }`}
                        >
                          <button
                            ref={(el) => {
                              desktopRefs.current[project.slug] = el;
                            }}
                            type="button"
                            onClick={() => openPublication(project.slug)}
                            onMouseEnter={() => setHoveredSlug(project.slug)}
                            onMouseLeave={() => setHoveredSlug(null)}
                            onFocus={() => setHoveredSlug(project.slug)}
                            onBlur={() => setHoveredSlug(null)}
                            onPointerMove={onCoverPointerMove}
                            onPointerLeave={resetCoverPointer}
                            aria-label={`Open ${project.title} publication`}
                            className={`book-cover-stage plate-sheen group relative w-full ${heightClass} text-left cursor-pointer hover:-translate-y-1.5`}
                          >
                            <PublicationCover
                              project={project}
                              editionLabel={`EDITION 0${idx + 1}`}
                            />
                          </button>
                        </motion.div>
                      </MotionStaggerItem>
                    );
                  })}
                </MotionStaggerGroup>
                </div>

                {/* Lower Shelf: Trio with Clean Readability, Staggered Heights & Physical Shelf Ledge */}
                <div className="shelf-ledge">
                <MotionStaggerGroup
                  className="grid grid-cols-12 gap-7 items-end pb-8"
                  staggerDelay={0.06}
                  delayChildren={0.08}
                >
                  {companionVolumes.map((project, idx) => {
                    const isHovered = hoveredSlug === project.slug;
                    const isDimmed = hoveredSlug !== null && !isHovered;
                    const heightClass =
                      idx === 0
                        ? "min-h-[364px]"
                        : idx === 1
                        ? "min-h-[328px]"
                        : "min-h-[348px]";

                    return (
                      <MotionStaggerItem key={project.slug} className="col-span-4" yOffset={12}>
                        <motion.div
                          layoutId={`publication-${project.slug}`}
                          transition={isReduced ? { duration: 0.01 } : transitions.standard}
                          className={`transition-opacity duration-[180ms] ${
                            isDimmed ? "opacity-55" : "opacity-100"
                          }`}
                        >
                          <button
                            ref={(el) => {
                              desktopRefs.current[project.slug] = el;
                            }}
                            type="button"
                            onClick={() => openPublication(project.slug)}
                            onMouseEnter={() => setHoveredSlug(project.slug)}
                            onMouseLeave={() => setHoveredSlug(null)}
                            onFocus={() => setHoveredSlug(project.slug)}
                            onBlur={() => setHoveredSlug(null)}
                            onPointerMove={onCoverPointerMove}
                            onPointerLeave={resetCoverPointer}
                            aria-label={`Open ${project.title} publication`}
                            className={`book-cover-stage group relative w-full ${heightClass} text-left cursor-pointer hover:-translate-y-1.5`}
                          >
                            <PublicationCover
                              project={project}
                              editionLabel={`EDITION 0${idx + 3}`}
                            />
                          </button>
                        </motion.div>
                      </MotionStaggerItem>
                    );
                  })}
                </MotionStaggerGroup>
                </div>
              </div>

              {/* MOBILE / TABLET SHELF (< lg): Horizontal Editorial Publication Rail with Explicit Peek, Dots & Pager */}
              <div className="lg:hidden space-y-4">
                <div className="flex items-center justify-between gap-3 font-mono text-xs text-ink-subtle">
                  <div className="space-y-0.5">
                    <span className="text-ink font-medium">
                      Publication 0{mobileRailIndex + 1} / 0{bookArchiveProjects.length}
                    </span>
                    <div className="text-xs text-ink-subtle">
                      Swipe shelf or tap a cover to inspect
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollRailTo(mobileRailIndex - 1)}
                      disabled={mobileRailIndex === 0}
                      aria-label="Previous shelf publication"
                      className="btn-tactile inline-flex items-center justify-center w-10 h-10 border border-rule rounded-[3px] bg-canvas text-ink disabled:opacity-35 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRailTo(mobileRailIndex + 1)}
                      disabled={mobileRailIndex === bookArchiveProjects.length - 1}
                      aria-label="Next shelf publication"
                      className="btn-tactile inline-flex items-center justify-center w-10 h-10 border border-rule rounded-[3px] bg-canvas text-ink disabled:opacity-35 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div
                  ref={railRef}
                  onScroll={handleRailScroll}
                  className="flex gap-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory pb-2 -mx-5 px-5 overscroll-x-contain"
                  style={{ scrollbarWidth: "none" }}
                >
                  {bookArchiveProjects.map((project, idx) => {
                    const isFocused = idx === mobileRailIndex;
                    return (
                      <div
                        key={`mob-${project.slug}`}
                        className="w-[82vw] max-w-[340px] shrink-0 snap-center"
                      >
                        <button
                          ref={(el) => {
                            mobileRefs.current[project.slug] = el;
                          }}
                          type="button"
                          data-focused={isFocused ? "true" : "false"}
                          onClick={() => openPublication(project.slug)}
                          aria-label={`Open ${project.title} publication`}
                          className="mobile-book-stage w-full min-h-[340px] text-left cursor-pointer active:scale-[0.985] transition-transform rounded-[3px]"
                        >
                          <PublicationCover
                            project={project}
                            editionLabel={`EDITION 0${idx + 1}`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Tactile Edition Selector Dots for One-Tap Mobile Navigation */}
                <div
                  className="flex items-center justify-center gap-1.5 pt-1"
                  aria-label="Jump to publication on mobile shelf"
                >
                  {bookArchiveProjects.map((project, idx) => {
                    const active = idx === mobileRailIndex;
                    return (
                      <button
                        key={`dot-${project.slug}`}
                        type="button"
                        onClick={() => scrollRailTo(idx)}
                        aria-label={`Jump to ${project.title}`}
                        aria-current={active ? "true" : undefined}
                        className="relative flex items-center justify-center p-2 cursor-pointer"
                      >
                        <span
                          className={`relative block h-1.5 rounded-full transition-[width,background-color] duration-[220ms] ${
                            active ? "w-6 bg-brand/30" : "w-1.5 bg-rule-strong"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="mob-rail-active-dot"
                              transition={isReduced ? { duration: 0.01 } : adaptiveSpring}
                              className="absolute inset-0 rounded-full bg-brand"
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </LayoutGroup>
      </div>
    </section>
  );
}
