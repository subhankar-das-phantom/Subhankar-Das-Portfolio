"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { bharatEnterprise } from "@/data/projects";
import { MetricComparisonList } from "@/components/projects/MetricComparisonList";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import {
  MotionHairline,
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from "@/components/motion/MotionReveal";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

const ARCHITECTURE_NODES = [
  {
    id: "client",
    layer: "01 / Client Layer",
    title: "React 19 + Vite + SWR / TanStack Virtual",
    detail:
      "Cross-tab BroadcastChannel invalidation, keyboard-oriented billing forms, and virtualized invoice/product tables paired with format-aware A4, 2x A5, and thermal 80mm/58mm print renderers.",
  },
  {
    id: "edge",
    layer: "02 / Security & Tenant Boundary",
    title: "Express 5 + httpOnly JWT + CSRF + RBAC",
    detail:
      "Cookie-only authentication across REST and EventSource (SSE) eliminates localStorage and query-string tokens. Enforces verifyRequestOrigin, session-derived tenantId, requirePermission RBAC, adminOnly deletes, and 1..100 pagination clamping.",
  },
  {
    id: "engine",
    layer: "03 / Transactional Engine",
    title: "Idempotency + Dual-Mode Batch FIFO + StockMovement",
    detail:
      "Unique index { tenantId, createRequestId } deduplicates retries. Invoice commits run inside MongoDB sessions orchestrating allocateFifoStock (expiryDate sorted) or allocateManualStock, lazy migration, Product stock sync, and immutable StockMovement logs.",
  },
  {
    id: "data",
    layer: "04 / MongoDB & Streaming",
    title: "ESR Indexes + Aggregation Pipelines + SSE",
    detail:
      "Server-side $group/$switch/$project ageing pipelines cut payloads from ~2.3 MB to ~5 KB. Compound B-Tree indexes drive 34.64 ms cold-start customer ledgers while StockChangeStream broadcasts live updates.",
  },
];

export function BharatEnterpriseStory({
  compact = false,
  asPageHeading = false,
}: {
  compact?: boolean;
  asPageHeading?: boolean;
}) {
  const [selectedLayerId, setSelectedLayerId] = useState<string>("edge");
  const [openDecisionNum, setOpenDecisionNum] = useState<string>("01");
  const { isReduced, adaptiveSpring } = useOptimizedAnimation();

  const selectedLayerIdx = Math.max(
    0,
    ARCHITECTURE_NODES.findIndex((n) => n.id === selectedLayerId)
  );
  const activeLayer = ARCHITECTURE_NODES[selectedLayerIdx] ?? ARCHITECTURE_NODES[0];
  const decisions = bharatEnterprise.architectureDecisions ?? [];

  const stepLayer = (delta: number) => {
    const nextIdx =
      (selectedLayerIdx + delta + ARCHITECTURE_NODES.length) %
      ARCHITECTURE_NODES.length;
    setSelectedLayerId(ARCHITECTURE_NODES[nextIdx].id);
  };

  return (
    <section
      id="bharat-case-study"
      className="scroll-mt-20 py-16 sm:py-24 border-b border-rule material-ledger-paper"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 space-y-20 sm:space-y-24">
        {/* FRAME 03 HEADER VIEWPORT — Editorial Composition Without UI Screenshots */}
        <MotionReveal yOffset={10}>
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-rule pb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-[13px] sm:text-xs font-mono text-ink-subtle font-medium">
              Case Study 01 / {bharatEnterprise.categoryLabel} / {bharatEnterprise.timeline}
            </div>
            {asPageHeading ? (
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[1.01] text-ink">
                Bharat Enterprise.
              </h1>
            ) : (
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[1.01] text-ink">
                Bharat Enterprise.
              </h2>
            )}
            <p className="text-xl sm:text-2xl text-brand font-medium tracking-[-0.015em]">
              Billing and business operations SaaS.
            </p>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
              Built independently around daily wholesale pharmaceutical workflows—multi-tenant GST billing, chronological pharmacy credit ledgers, dual-mode batch/FIFO tracking, inward supplier bills, and role-based access control.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <ProjectTechStrip
              technologies={[
                "React",
                "TypeScript",
                "Node.js",
                "Express.js",
                "MongoDB",
                "Mongoose",
                "JWT",
                "SSE",
                "Razorpay",
                "PDFKit",
                "Excel/XLSX",
              ]}
            />
            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
              {!compact ? (
                <a
                  href={bharatEnterprise.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex items-center gap-2 px-5 py-3 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[44px]"
                >
                  <span>Live deployment</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href="/work/bharat-enterprise"
                  className="btn-tactile inline-flex items-center justify-center px-5 py-3 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[44px]"
                >
                  Dedicated case study
                </Link>
              )}
              <a
                href={bharatEnterprise.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-3 bg-surface/90 hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] font-medium min-h-[44px]"
              >
                <span>GitHub repository</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
              {compact && bharatEnterprise.links.live && (
                <a
                  href={bharatEnterprise.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-brand font-medium py-2 px-1"
                >
                  Live app
                </a>
              )}
            </div>
          </div>
        </header>
        </MotionReveal>

        {/* FRAME 03A — THE PROBLEM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono text-xs text-ink-subtle font-medium">
              03A — Business Reality
            </div>
            <h3 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-ink">
              Pharmacy distribution breaks naive CRUD billing quickly.
            </h3>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              {bharatEnterprise.sections.theProblem}
            </p>

            {/* Connected Workflow Friction Flow (Adapts Cleanly to Vertical Stack on Mobile) */}
            <MotionStaggerGroup
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 border-t border-rule pt-6 font-mono text-xs"
              staggerDelay={0.055}
            >
              {[
                { label: "Invoice Dispatch", note: "HSN taxes + batch lots" },
                { label: "Expiry Risk", note: "Nearest expiry leaves first" },
                { label: "Credit Tally", note: "Partial UPI/cash settlements" },
                { label: "Field Network", note: "Slow 4G & retry double-clicks" },
              ].map((step, i) => (
                <MotionStaggerItem key={step.label} yOffset={8}>
                  <div className="p-4 rounded-[4px] border border-rule bg-canvas shadow-paper space-y-1.5 h-full">
                    <div className="text-xs text-brand font-semibold">
                      0{i + 1}
                    </div>
                    <div className="text-sm font-semibold text-ink">{step.label}</div>
                    <div className="font-sans text-[13.5px] sm:text-xs text-ink-muted">{step.note}</div>
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>
          </div>
        </div>

        {/* FRAME 03B — THE SYSTEM ARCHITECTURE (Connected Layers, Interactive On Desktop & Mobile) */}
        <div className="pt-14 space-y-8">
          <MotionHairline className="mb-8" />
          <MotionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <div className="font-mono text-xs text-ink-subtle font-medium">
                  03B — System Architecture
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-ink">
                  Tenant-isolated data pipeline across REST, SSE, and MongoDB
                </h3>
              </div>
              <p className="lg:col-span-6 text-sm text-ink-muted leading-relaxed">
                Select any boundary below to inspect verified session, idempotency, dual-mode batch allocation, and persistence behavior.
              </p>
            </div>
          </MotionReveal>

          {/* Connected Data Flow Bus (Desktop & Mobile Visual Pipe Tracing 01 -> 04) */}
          <div className="relative pt-3 pb-1" aria-hidden="true">
            <div className="h-[2px] w-full bg-rule rounded-full overflow-hidden">
              <div
                className="h-full bg-brand origin-left transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `scaleX(${(selectedLayerIdx + 0.5) / ARCHITECTURE_NODES.length})`,
                }}
              />
            </div>
            <div className="grid grid-cols-4 -mt-[7px]">
              {ARCHITECTURE_NODES.map((node, i) => {
                const reached = i <= selectedLayerIdx;
                const active = i === selectedLayerIdx;
                return (
                  <div key={node.id} className="flex justify-center">
                    <span
                      className={`w-3 h-3 rounded-full border-2 transition-all duration-[220ms] ${
                        active
                          ? "bg-brand border-surface scale-125 shadow-xs"
                          : reached
                          ? "bg-brand border-brand"
                          : "bg-surface border-rule-strong"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4 Connected Nodes — Stacks Vertically & Reads at Full Text Size on 360px Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {ARCHITECTURE_NODES.map((node) => {
              const selected = node.id === selectedLayerId;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedLayerId(node.id)}
                  className={`btn-tactile relative text-left p-4 rounded-[4px] border cursor-pointer transition-[background-color,border-color,box-shadow] space-y-1.5 min-h-[76px] overflow-hidden ${
                    selected
                      ? "bg-brand-soft/65 border-brand text-ink shadow-paper"
                      : "bg-canvas border-rule hover:border-rule-strong text-ink-muted shadow-xs"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="bharat-arch-active-bar"
                      transition={isReduced ? { duration: 0.01 } : adaptiveSpring}
                      className="absolute top-0 left-0 right-0 h-[2.5px] bg-brand"
                      aria-hidden="true"
                    />
                  )}
                  <div className="font-mono text-[0.70rem] text-brand font-semibold">
                    {node.layer}
                  </div>
                  <div className="text-sm font-semibold text-ink leading-snug">
                    {node.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="border-l-2 border-brand pl-4 sm:pl-5 py-3 bg-canvas/75 rounded-r-[4px] pr-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs text-brand font-semibold">
                {activeLayer.layer} — {activeLayer.title}
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[0.72rem]">
                <span className="text-ink-subtle mr-1">
                  0{selectedLayerIdx + 1} / 0{ARCHITECTURE_NODES.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepLayer(-1)}
                  aria-label="Previous architecture boundary"
                  className="btn-tactile inline-flex items-center justify-center w-8 h-8 rounded-[3px] border border-rule bg-surface hover:border-rule-strong text-ink cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLayer(1)}
                  aria-label="Next architecture boundary"
                  className="btn-tactile inline-flex items-center justify-center w-8 h-8 rounded-[3px] border border-rule bg-surface hover:border-rule-strong text-ink cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={activeLayer.id}
                initial={isReduced ? false : { opacity: 0.68, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={isReduced ? undefined : { opacity: 0.68, y: -4 }}
                transition={{ duration: isReduced ? 0.01 : 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="text-[15px] sm:text-base text-ink-muted leading-relaxed max-w-4xl"
              >
                {activeLayer.detail}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* FRAME 03C — ENGINEERING DECISIONS (Editorial Unfolding Rows) */}
        <div className="border-t border-rule pt-14 space-y-8">
          <MotionReveal yOffset={10}>
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-xs text-ink-subtle font-medium">
                03C — Engineering Decisions
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-ink">
                What failed under real wholesale use and how the system changed
              </h3>
            </div>
          </MotionReveal>

          <MotionStaggerGroup
            className="divide-y divide-rule border-y border-rule"
            staggerDelay={0.04}
          >
            {decisions.map((d) => {
              const isOpen = openDecisionNum === d.number;
              const panelId = `bharat-dec-${d.number}`;
              return (
                <MotionStaggerItem key={d.number} yOffset={6}>
                  <div
                    className={`transition-[background-color,box-shadow] duration-[180ms] border-l-2 ${
                      isOpen
                        ? "bg-surface border-l-brand shadow-paper"
                        : "bg-canvas/90 border-l-transparent"
                    }`}
                  >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenDecisionNum((prev) =>
                        prev === d.number ? "" : d.number
                      )
                    }
                    className="w-full py-5 px-3 grid grid-cols-12 gap-4 items-center text-left cursor-pointer hover:bg-surface/80 transition-colors"
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono text-sm font-semibold text-brand">
                      {d.number}
                    </span>
                    <span className="col-span-9 sm:col-span-5 text-[15px] sm:text-base font-semibold text-ink">
                      {d.problem}
                    </span>
                    <span className="hidden sm:block sm:col-span-5 text-xs sm:text-sm text-brand font-medium">
                      {d.solution}
                    </span>
                    <span className="col-span-1 flex justify-end text-ink-subtle">
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-[180ms] ${
                          isOpen ? "rotate-180 text-brand" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    data-open={isOpen}
                    className="accordion-content"
                  >
                    <div className="accordion-inner">
                      <div className="px-3 pb-6 pt-3 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-rule/60">
                        <div className="space-y-1.5">
                          <div className="font-mono text-[13px] sm:text-xs text-danger font-medium">
                            Observed Impact
                          </div>
                          <p className="text-[15px] sm:text-sm text-ink-muted leading-relaxed">
                            {d.impact}
                          </p>
                        </div>
                        <div className="space-y-1.5">
                          <div className="font-mono text-[13px] sm:text-xs text-brand font-medium">
                            Decision &amp; Code Mechanism ({d.solution})
                          </div>
                          <p className="text-[15px] sm:text-sm text-ink leading-relaxed">
                            {d.technicalDetails}
                          </p>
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

        {/* FRAME 03D & 03E — VERIFIED PERFORMANCE & OUTCOME */}
        <div className="border-t border-rule pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1">
              <div className="font-mono text-xs text-ink-subtle font-medium">
                03D — Verified Performance
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-ink">
                Measured before &amp; after on multi-year ledger datasets
              </h3>
            </div>
            <MetricComparisonList metrics={bharatEnterprise.metrics ?? []} />
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10 space-y-5">
            <div className="space-y-1">
              <div className="font-mono text-xs text-ink-subtle font-medium">
                03E — Operational Outcome
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-ink">
                Built &amp; hardened for daily warehouse workflows
              </h3>
            </div>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {bharatEnterprise.sections.whatILearned}
            </p>
            <div className="pt-2 border-t border-rule font-mono text-xs space-y-1.5 text-ink-muted">
              <div>
                <span className="text-ink font-semibold">Workflows Supported:</span>{" "}
                GST invoicing, chronological customer ledgers, UPI/cash collections, supplier purchasing, expiry FIFO &amp; manual batch picks, RBAC, and PDF/Excel exports.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
