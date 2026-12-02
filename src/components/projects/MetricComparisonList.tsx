"use client";

import { useRef } from "react";
import type { ProjectMetric } from "@/data/projects";
import { useInViewOnce } from "@/hooks/useOptimizedAnimation";

const METRIC_RATIOS: Record<string, number> = {
  "Ageing Report Payload": 0.02, // ~5 KB vs ~2.3 MB (clamped visually legible minimum sliver)
  "Customer Ledger Cold-Start Query": 34.64 / 128.38,
  "Paginated Query": 23.02 / 56.01,
};

export function MetricComparisonList({ metrics }: { metrics: ProjectMetric[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const entered = useInViewOnce(containerRef, 0.2);

  return (
    <div ref={containerRef} className="divide-y divide-rule border-y border-rule">
      {metrics.map((metric) => {
        const ratio = METRIC_RATIOS[metric.label] ?? 0.35;

        return (
          <div
            key={metric.label}
            className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
          >
            <div className="sm:col-span-5 space-y-2">
              <div className="font-mono text-xs text-ink-subtle">
                {metric.label}
              </div>
              <div className="font-mono text-xl sm:text-2xl font-semibold tracking-tight text-ink flex items-baseline gap-2 flex-wrap">
                <span className="text-ink-subtle line-through text-base sm:text-lg font-normal">
                  {metric.before}
                </span>
                <span className="text-ink-subtle text-sm" aria-hidden="true">
                  →
                </span>
                <span>{metric.after}</span>
              </div>

              {/* Exact Proportional Before vs After Visualization Bar (GPU scaleX transform) */}
              <div className="space-y-1 pt-0.5 max-w-[240px]" aria-hidden="true">
                <div className="h-1.5 w-full rounded-[2px] bg-rule-strong/50 overflow-hidden">
                  <div
                    className="h-full bg-brand origin-left transition-transform duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: `scaleX(${entered ? ratio : 1})` }}
                  />
                </div>
              </div>

              {metric.highlight && (
                <div className="font-mono text-xs text-brand font-medium">
                  {metric.highlight}
                </div>
              )}
            </div>

            <p className="sm:col-span-7 text-xs sm:text-sm text-ink-muted leading-relaxed">
              {metric.detail}
            </p>
          </div>
        );
      })}
    </div>
  );
}
