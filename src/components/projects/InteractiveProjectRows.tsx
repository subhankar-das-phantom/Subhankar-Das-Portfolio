"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, Plus } from "lucide-react";
import { allProjects, type Project } from "@/data/projects";
import { ProjectCoverMotif } from "@/components/projects/ProjectCoverMotif";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import {
  MotionHairline,
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from "@/components/motion/MotionReveal";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

export function InteractiveProjectRows() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    "bharat-enterprise" // Highlight flagship Bharat Enterprise row (01) expanded by default at top of Frame 02
  );
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef({ targetX: 0, targetY: 0, currentX: 0, currentY: 0 });
  const rafRef = useRef<number | null>(null);

  const { isReduced, isMobile } = useOptimizedAnimation();

  const hoveredProject: Project | null =
    hoveredSlug && hoveredSlug !== expandedSlug
      ? allProjects.find((p) => p.slug === hoveredSlug) ?? null
      : null;

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const stepPreview = () => {
    const el = previewRef.current;
    if (!el) {
      rafRef.current = null;
      return;
    }
    const c = coordsRef.current;
    c.currentX += (c.targetX - c.currentX) * 0.18;
    c.currentY += (c.targetY - c.currentY) * 0.18;
    el.style.transform = `translate3d(${c.currentX.toFixed(1)}px, ${c.currentY.toFixed(1)}px, 0)`;

    if (
      Math.abs(c.targetX - c.currentX) > 0.4 ||
      Math.abs(c.targetY - c.currentY) > 0.4
    ) {
      rafRef.current = requestAnimationFrame(stepPreview);
    } else {
      rafRef.current = null;
    }
  };

  const handleRowPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isReduced || isMobile) return;
    // Offset floating graphic slightly down-right away from cursor so titles stay clear
    const vx = Math.min(window.innerWidth - 360, e.clientX + 28);
    const vy = Math.min(window.innerHeight - 230, Math.max(84, e.clientY - 60));
    coordsRef.current.targetX = vx;
    coordsRef.current.targetY = vy;
    if (coordsRef.current.currentX === 0 && coordsRef.current.currentY === 0) {
      coordsRef.current.currentX = vx;
      coordsRef.current.currentY = vy;
    }
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(stepPreview);
    }
  };

  return (
    <section
      id="more-work"
      onPointerMove={handleRowPointerMove}
      onPointerLeave={() => setHoveredSlug(null)}
      className="relative scroll-mt-20 py-20 sm:py-28 border-b border-rule material-editorial-index"
    >
      {/* Desktop Only Floating Pointer Specimen Plate (Frosted Layered Depth, Zero Hover Dependency on Mobile) */}
      {!isMobile && !isReduced && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`fixed top-0 left-0 z-30 w-[336px] pointer-events-none hidden lg:block rounded-[4px] border border-rule-strong bg-[var(--nav-glass)] backdrop-blur-md shadow-plate p-3.5 transition-opacity duration-[160ms] ${
            hoveredProject ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transform: "translate3d(-999px, -999px, 0)",
          }}
        >
          {hoveredProject && (
            <>
              <div className="flex items-baseline justify-between gap-3 font-mono text-[0.70rem] text-ink-subtle pb-2.5 border-b border-rule mb-2.5">
                <span className="text-brand font-semibold truncate">{hoveredProject.title}</span>
                <span className="shrink-0">{hoveredProject.categoryLabel}</span>
              </div>
              <ProjectCoverMotif motif={hoveredProject.volumeMeta.motif} />
            </>
          )}
        </div>
      )}

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 space-y-12">
        {/* Heading */}
        <MotionReveal>
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[1.02] text-ink">
                  More than interfaces.
                </h2>
                <p className="text-base sm:text-xl text-ink-muted max-w-xl">
                  A closer look at the problems, decisions and systems behind the work.
                </p>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <Link
                  href="/work"
                  className="link-underline inline-flex items-center text-[15px] sm:text-sm font-medium text-brand min-h-[40px]"
                >
                  <span>Browse complete index (/work)</span>
                </Link>
              </div>
            </div>
            <MotionHairline />
          </div>
        </MotionReveal>

        {/* Vertical Unfolding Interactive Engineering Rows */}
        <MotionStaggerGroup
          className="divide-y divide-rule border border-rule rounded-[4px] overflow-hidden shadow-paper"
          staggerDelay={0.045}
        >
          {allProjects.map((project, idx) => {
            const isOpen = expandedSlug === project.slug;
            const isRowHovered = hoveredSlug === project.slug;
            const panelId = `row-panel-${project.slug}`;
            const num = `0${idx + 1}`;
            const stackSummary = Array.from(
              new Set([
                ...project.stack.frontend.slice(0, 2),
                ...project.stack.backend.slice(0, 2),
                ...project.stack.database.slice(0, 1),
              ])
            ).join(" / ");

            return (
              <MotionStaggerItem key={project.slug} yOffset={8}>
                <div
                  onMouseEnter={() => {
                    if (!isMobile) setHoveredSlug(project.slug);
                  }}
                  onMouseLeave={() => {
                    if (!isMobile) setHoveredSlug(null);
                  }}
                  className={`transition-[background-color,border-color,box-shadow] duration-[180ms] border-l-2 ${
                    isOpen
                      ? "bg-surface border-l-brand shadow-paper"
                      : isRowHovered
                      ? "bg-surface border-l-rule-strong"
                      : "bg-canvas/92 border-l-transparent"
                  }`}
                >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedSlug((prev) =>
                      prev === project.slug ? null : project.slug
                    )
                  }
                  className="w-full py-5 sm:py-7 px-3 sm:px-4 grid grid-cols-12 gap-3 sm:gap-4 items-center text-left cursor-pointer min-h-[76px]"
                >
                  {/* Oversized Copper Index Number */}
                  <div className="col-span-2 sm:col-span-1 font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-brand">
                    {num}
                  </div>

                  {/* Title & Category */}
                  <div className="col-span-8 sm:col-span-4 space-y-1 min-w-0">
                    <div className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-snug text-ink sm:truncate">
                      {project.title}
                    </div>
                    <div className="text-[13px] sm:text-xs text-ink-muted">
                      {project.categoryLabel}
                      {project.secondaryDiscipline
                        ? ` / ${project.secondaryDiscipline}`
                        : ""}
                    </div>
                  </div>

                  {/* Short Description + Stack Line (Desktop / Tablet) */}
                  <div className="hidden md:block md:col-span-6 space-y-1.5 min-w-0">
                    <p
                      className={`text-sm leading-snug transition-colors ${
                        isRowHovered || isOpen ? "text-ink" : "text-ink-muted"
                      }`}
                    >
                      {project.summary}
                    </p>
                    <p className="font-mono text-xs text-ink-subtle truncate">
                      {stackSummary}
                    </p>
                  </div>

                  {/* Action Indicator */}
                  <div className="col-span-2 sm:col-span-1 flex justify-end items-center text-ink-muted">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-[3px] border transition-colors duration-[180ms] ${
                        isOpen
                          ? "border-brand/60 bg-brand-soft/45 text-brand"
                          : "border-rule text-ink"
                      }`}
                    >
                      <Plus
                        className={`w-4 h-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? "rotate-45 text-brand" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>

                {/* Mobile Inline Teaser Summary (Visible When Collapsed on Mobile) */}
                {!isOpen && (
                  <div className="md:hidden px-3.5 pb-5 -mt-1 space-y-2">
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {project.summary}
                    </p>
                    <p className="font-mono text-xs text-ink leading-relaxed">
                      {stackSummary}
                    </p>
                  </div>
                )}

                {/* Vertical Unfolding Details Panel */}
                <div
                  id={panelId}
                  data-open={isOpen}
                  className="accordion-content"
                >
                  <div className="accordion-inner">
                    <div className="px-3.5 sm:px-4 pb-8 pt-4 border-t border-rule/70 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Inline Visual Composition */}
                      <div className="lg:col-span-5 space-y-4">
                        <ProjectCoverMotif
                          motif={project.volumeMeta.motif}
                          expanded
                        />
                        <div className="font-mono text-[13px] sm:text-xs text-ink-subtle leading-relaxed">
                          Key Invariant:{" "}
                          <span className="text-ink font-medium">
                            {project.volumeMeta.keyInvariant}
                          </span>
                        </div>
                      </div>

                      {/* Technical Decisions, Outcome & Unmistakable Detail Links */}
                      <div className="lg:col-span-7 space-y-5">
                        <div className="space-y-2.5">
                          <div className="font-mono text-[13px] sm:text-xs text-brand font-semibold">
                            Problem &amp; Engineering Decision
                          </div>
                          <p className="text-[15px] sm:text-base text-ink-muted leading-relaxed">
                            {project.sections.theProblem}
                          </p>
                          <p className="text-[15px] sm:text-base text-ink leading-relaxed">
                            {project.sections.keyDecisions}
                          </p>
                        </div>

                        {project.metrics && project.metrics.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-rule py-4 font-mono text-[13px] sm:text-xs">
                            {project.metrics.map((m) => (
                              <div key={m.label} className="space-y-0.5">
                                <div className="text-ink-subtle">{m.label}</div>
                                <div className="text-sm font-semibold text-ink">
                                  {m.after}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <ProjectTechStrip
                          technologies={[
                            ...project.stack.frontend,
                            ...project.stack.backend.slice(0, 4),
                            ...project.stack.database,
                          ]}
                        />

                        <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-[13px] sm:text-xs">
                          <Link
                            href={`/work/${project.slug}`}
                            className="btn-tactile inline-flex items-center justify-center px-4 py-2.5 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[42px]"
                          >
                            Inspect full case study
                          </Link>
                          {project.links.live && (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2.5 bg-canvas hover:bg-surface-muted border border-rule-strong text-ink rounded-[4px] min-h-[42px]"
                            >
                              <span>Live deployment</span>
                              <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                            </a>
                          )}
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline inline-flex items-center gap-1.5 text-ink-muted hover:text-ink py-2 min-h-[40px]"
                          >
                            <span>GitHub repository</span>
                            <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              </MotionStaggerItem>
            );
          })}
        </MotionStaggerGroup>
      </div>
    </section>
  );
}
