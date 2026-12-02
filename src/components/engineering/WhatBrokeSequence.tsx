"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { engineeringChallenges } from "@/data/engineering";

const FLOW_NODES = [
  {
    id: "boundary",
    step: "01 / Boundary",
    title: "Idempotency + Cookies",
    summary:
      "Verifies httpOnly JWT session, tenantId, RBAC permission, CSRF origin, and createRequestId before DB writes.",
    relatedSlugs: ["duplicate-requests", "sensitive-employee-data"],
  },
  {
    id: "inventory",
    step: "02 / Inventory",
    title: "FIFO + StockMovement",
    summary:
      "Allocates earliest-expiring lots or applies atomic $inc deltas with immutable pre/post StockMovement logs.",
    relatedSlugs: ["complex-batch-inventory", "inventory-drift"],
  },
  {
    id: "persistence",
    step: "03 / Persistence",
    title: "ACID Session Commit",
    summary:
      "Updates Invoice, Batch, StockMovement, and Customer balance together inside MongoDB session.withTransaction.",
    relatedSlugs: ["ledger-fragmentation", "inventory-drift"],
  },
  {
    id: "reporting",
    step: "04 / Reporting",
    title: "Indexed Aggregation",
    summary:
      "Streams bounded ~5 KB ageing summaries, 34.64 ms cold-start ledgers, and live StockChangeStream SSE updates.",
    relatedSlugs: ["large-report-payloads", "slow-repeated-data-access"],
  },
];

export function WhatBrokeSequence() {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [openSlugs, setOpenSlugs] = useState<string[]>([
    engineeringChallenges[0].slug,
  ]);
  const [expandAll, setExpandAll] = useState(false);

  const activeNode = FLOW_NODES.find((n) => n.id === activeNodeId) ?? null;

  const toggleSlug = (slug: string) => {
    setExpandAll(false);
    setOpenSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const handleSelectNode = (nodeId: string) => {
    if (activeNodeId === nodeId) {
      setActiveNodeId(null);
      return;
    }
    setActiveNodeId(nodeId);
    const node = FLOW_NODES.find((n) => n.id === nodeId);
    if (node) {
      setExpandAll(false);
      setOpenSlugs(node.relatedSlugs);
    }
  };

  const toggleExpandAll = () => {
    if (expandAll) {
      setExpandAll(false);
      setOpenSlugs([engineeringChallenges[0].slug]);
    } else {
      setExpandAll(true);
      setOpenSlugs(engineeringChallenges.map((c) => c.slug));
    }
  };

  const nodeIndex = activeNode
    ? FLOW_NODES.findIndex((n) => n.id === activeNode.id)
    : -1;
  const flowScale = nodeIndex >= 0 ? (nodeIndex + 1) / FLOW_NODES.length : 1;

  return (
    <section
      id="engineering"
      className="py-16 sm:py-20 lg:py-24 border-b border-rule bg-surface"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-rule pb-8">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.038em] leading-[1.03] text-ink">
              Production bugs and architectural fixes
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-ink-muted leading-relaxed">
            Running billing software inside a daily wholesale warehouse exposes failure modes CRUD tutorials skip. Select any stage below to filter related postmortems and fixes.
          </p>
        </div>

        {/* Hairline Write & Read Flow Schematic (Zero Nested Cards) */}
        <div className="border-y border-rule py-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="text-ink font-semibold tracking-wide">
              Write &amp; Read Execution Path — Bharat Enterprise
            </span>
            <span className="text-ink-subtle">
              {activeNode
                ? `Filtering decisions linked to ${activeNode.title}`
                : "Select a stage to inspect linked pivots"}
            </span>
          </div>

          <div
            className="hidden lg:block h-[2px] w-full bg-rule overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <div
              className="h-full bg-brand origin-left transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `scaleX(${flowScale})` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-rule border-t border-rule font-mono text-xs">
            {FLOW_NODES.map((node) => {
              const isSelected = activeNodeId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectNode(node.id)}
                  className={`btn-tactile text-left p-4 space-y-1.5 cursor-pointer transition-colors min-h-[44px] ${
                    isSelected
                      ? "bg-brand-soft/45 text-ink"
                      : "bg-transparent hover:bg-canvas"
                  }`}
                >
                  <div className="text-brand text-[0.68rem] font-medium">
                    {node.step}
                  </div>
                  <div className="font-semibold text-ink">{node.title}</div>
                  <p className="font-sans text-xs text-ink-muted leading-snug">
                    {node.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Progressive Disclosure Architectural Decision Records (7 Challenges) */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-ink-subtle">
              Technical Decision Records ({engineeringChallenges.length} pivots)
            </span>
            <button
              type="button"
              onClick={toggleExpandAll}
              className="btn-tactile font-mono text-xs text-brand hover:underline px-2 py-1.5 min-h-[36px] cursor-pointer"
            >
              {expandAll ? "Collapse records" : "Expand all 7 records"}
            </button>
          </div>

          <div className="divide-y divide-rule border-y border-rule">
            {engineeringChallenges.map((item) => {
              const isOpen = expandAll || openSlugs.includes(item.slug);
              const isHighlighted =
                activeNode?.relatedSlugs.includes(item.slug) ?? false;

              return (
                <div
                  key={item.slug}
                  className={`transition-colors ${
                    isHighlighted ? "bg-brand-soft/20" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`decision-panel-${item.slug}`}
                    onClick={() => toggleSlug(item.slug)}
                    className="w-full py-5 px-1 sm:px-2 text-left flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 cursor-pointer hover:bg-surface-muted/40 transition-colors min-h-[60px]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8 items-baseline flex-1 min-w-0">
                      <div className="lg:col-span-4 flex items-center gap-2 font-mono text-xs">
                        <span className="text-accent font-semibold">
                          {item.number}
                        </span>
                        <span className="text-rule-strong"> / </span>
                        <span className="text-ink-subtle truncate">
                          {item.title}
                        </span>
                      </div>

                      <h3 className="lg:col-span-8 text-base sm:text-lg font-semibold tracking-[-0.02em] text-ink">
                        {item.pivotTitle}
                      </h3>
                    </div>

                    <ChevronDown
                      className={`w-4 h-4 text-ink-subtle shrink-0 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-180 text-brand" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`decision-panel-${item.slug}`}
                    data-open={isOpen}
                    className="accordion-content"
                  >
                    <div className="accordion-inner">
                      <div className="pb-6 pt-1 px-1 sm:px-2 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8">
                        <div className="lg:col-span-4 font-mono text-xs text-ink-subtle hidden lg:block">
                          Pivot {item.number} Detail
                        </div>

                        <div className="lg:col-span-4 space-y-2">
                          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                            <span className="font-mono text-[0.68rem] uppercase tracking-wider text-danger font-semibold mr-2">
                              Problem:
                            </span>
                            {item.problem}
                          </p>
                          <p className="text-xs sm:text-sm text-ink leading-relaxed">
                            <span className="font-mono text-[0.68rem] uppercase tracking-wider text-ink-subtle font-semibold mr-2">
                              Decision:
                            </span>
                            {item.decision}
                          </p>
                        </div>

                        <div className="lg:col-span-4 space-y-2">
                          <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                            <span className="font-mono text-[0.68rem] uppercase tracking-wider text-brand font-semibold mr-2">
                              Implementation:
                            </span>
                            {item.implementation}
                          </p>
                          <p className="text-xs sm:text-sm text-ink leading-relaxed">
                            <span className="font-mono text-[0.68rem] uppercase tracking-wider text-success font-semibold mr-2">
                              Outcome:
                            </span>
                            {item.outcome}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
