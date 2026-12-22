import Link from "next/link";
import { ArrowUpRight, GitBranch, Tag } from "lucide-react";
import { projectTimeline } from "@/data/blog/project-timeline";

const STATUS_BADGE = {
  released: {
    label: "Released",
    classes: "bg-success-soft text-success border-success/35",
  },
  "pre-release": {
    label: "Pre-Release (Cargo v0.1.0)",
    classes: "bg-accent-soft/60 text-accent border-accent/35",
  },
  "in-development": {
    label: "In-Dev Branch (Unmerged) + PFT",
    classes: "bg-brand-soft text-brand border-brand/35",
  },
} as const;

export function ProjectTimeline() {
  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="border-t border-rule material-editorial-index py-14 sm:py-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-rule pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs text-brand font-medium">
              Chronological Provenance
            </p>
            <h2
              id="timeline-heading"
              className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink"
            >
              The work, over time.
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Reconstructed strictly from Git commit timestamps, tagged releases, and repository changelogs — distinguishing shipped trunks from pre-release and unmerged branch work.
            </p>
          </div>
          <div className="font-mono text-xs text-ink-subtle shrink-0">
            Sep 2025 — Dec 2026
          </div>
        </div>

        {/* Clean Responsive Spine Timeline (Single-Col Mobile, Spacious Split Desktop) */}
        <ol className="relative space-y-0 divide-y divide-rule border-b border-rule">
          {projectTimeline.map((item, idx) => {
            const badge = STATUS_BADGE[item.status];
            return (
              <li
                key={item.id}
                className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
              >
                {/* Period + Ordinal */}
                <div className="md:col-span-3 flex flex-wrap md:flex-col items-baseline gap-2 md:gap-1">
                  <span className="font-mono text-xs text-ink-subtle">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-ink">
                    {item.period}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-[3px] border ${badge.classes} md:mt-1`}
                  >
                    {item.status === "in-development" ? (
                      <GitBranch className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Tag className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{badge.label}</span>
                  </span>
                </div>

                {/* Milestone Summary */}
                <div className="md:col-span-6 space-y-1.5">
                  <div className="font-mono text-xs text-brand font-medium">
                    {item.project}
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-ink tracking-tight">
                    {item.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* Provenance Links */}
                <div className="md:col-span-3 flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-2 pt-1 md:pt-0 text-xs font-mono">
                  {item.evidenceUrl ? (
                    <a
                      href={item.evidenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-0 text-ink-muted hover:text-brand transition-colors break-all sm:break-normal"
                    >
                      <span>{item.evidenceLabel}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-ink-subtle">{item.evidenceLabel}</span>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    {item.articleSlug && (
                      <Link
                        href={`/blog/${item.articleSlug}`}
                        className="min-h-[40px] sm:min-h-0 inline-flex items-center text-brand font-medium hover:underline"
                      >
                        Read note
                      </Link>
                    )}
                    {item.caseStudyHref && (
                      <Link
                        href={item.caseStudyHref}
                        className="min-h-[40px] sm:min-h-0 inline-flex items-center text-ink-subtle hover:text-ink transition-colors"
                      >
                        Case study
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
