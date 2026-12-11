"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { capabilityDomains } from "@/data/engineering";
import {
  MotionHairline,
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from "@/components/motion/MotionReveal";
import { useIsMobile } from "@/hooks/useOptimizedAnimation";

export function CapabilitiesRows() {
  const [expandedId, setExpandedId] = useState<string | null>(
    capabilityDomains[0].id
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const isMobile = useIsMobile();

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 py-20 sm:py-28 border-b border-rule material-editorial-index"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 space-y-12">
        {/* Heading */}
        <MotionReveal>
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[1.02] text-ink">
                  How I approach engineering.
                </h2>
                <p className="text-base sm:text-lg text-ink-muted max-w-2xl">
                  Core software and systems practices backed directly by shipped codebases, transactional invariants, and measured behavior.
                </p>
              </div>
              <div className="lg:col-span-5 lg:text-right text-[13px] sm:text-xs font-mono text-ink-subtle">
                Select any discipline to expand linked implementations
              </div>
            </div>
            <MotionHairline />
          </div>
        </MotionReveal>

        {/* Unfolding Editorial Accordion List (Zero Skill Icon Cards) */}
        <MotionStaggerGroup
          className="divide-y divide-rule border border-rule rounded-[4px] overflow-hidden shadow-paper"
          staggerDelay={0.05}
        >
          {capabilityDomains.map((cap) => {
            const isOpen = expandedId === cap.id;
            const isHovered = !isMobile && hoveredId === cap.id;
            const panelId = `capability-panel-${cap.id}`;

            return (
              <MotionStaggerItem key={cap.id} yOffset={8}>
                <div
                  onMouseEnter={() => {
                    if (!isMobile) setHoveredId(cap.id);
                  }}
                  onMouseLeave={() => {
                    if (!isMobile) setHoveredId(null);
                  }}
                  className={`transition-[background-color,border-color,box-shadow] duration-[180ms] border-l-2 ${
                    isOpen
                      ? "bg-surface border-l-brand shadow-paper"
                      : isHovered
                      ? "bg-surface border-l-rule-strong"
                      : "bg-canvas/92 border-l-transparent"
                  }`}
                >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedId((prev) => (prev === cap.id ? null : cap.id))
                  }
                  className="w-full py-5 sm:py-6 px-3 sm:px-4 grid grid-cols-12 gap-3 sm:gap-4 items-center text-left cursor-pointer min-h-[68px]"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-base sm:text-sm font-semibold text-brand">
                    {cap.number}
                  </span>

                  <span className="col-span-8 sm:col-span-4 text-lg sm:text-2xl font-semibold tracking-[-0.02em] text-ink">
                    {cap.title}
                  </span>

                  <span className="hidden sm:block sm:col-span-5 text-sm text-ink-muted leading-relaxed">
                    {cap.summary}
                  </span>

                  <span className="col-span-2 sm:col-span-2 flex items-center justify-end gap-2 font-mono text-xs text-ink-subtle">
                    <span
                      className={`hidden md:inline transition-opacity duration-[150ms] ${
                        isHovered && !isOpen ? "opacity-100 text-brand" : "opacity-0"
                      }`}
                    >
                      Inspect
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-[180ms] ${
                        isOpen ? "rotate-180 text-brand" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {/* Mobile visible summary under title */}
                {!isOpen && (
                  <p className="sm:hidden px-3.5 pb-5 -mt-1 text-sm text-ink-muted leading-relaxed">
                    {cap.summary}
                  </p>
                )}

                <div
                  id={panelId}
                  data-open={isOpen}
                  className="accordion-content"
                >
                  <div className="accordion-inner">
                    <div className="pb-6 pt-3 px-3.5 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-rule/60">
                      <div className="lg:col-span-8 lg:col-start-2 space-y-2.5">
                        <div className="font-mono text-[13px] sm:text-xs text-brand font-semibold">
                          Practical Patterns Applied
                        </div>
                        <ul className="space-y-2 text-[15px] sm:text-sm text-ink">
                          {cap.invariants.map((inv) => (
                            <li key={inv} className="flex items-start gap-2.5 leading-relaxed">
                              <span className="font-mono text-brand select-none" aria-hidden="true">
                                —
                              </span>
                              <span>{inv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-3 space-y-2">
                        <div className="font-mono text-[13px] sm:text-xs text-ink-subtle font-medium">
                          Real Projects Using This
                        </div>
                        <div className="flex flex-col items-start gap-2 font-mono text-[13px] sm:text-xs">
                          {cap.projects.map((proj) => (
                            <Link
                              key={proj.href}
                              href={proj.href}
                              className="link-underline inline-flex items-center text-brand font-medium py-0.5"
                            >
                              {proj.label}
                            </Link>
                          ))}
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
