import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { personalFinanceTracker } from "@/data/projects";
import { ProjectCoverMotif } from "@/components/projects/ProjectCoverMotif";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Finance Tracker — Engineering Case Study",
  description:
    "Personal finance application with analytics dashboards, budgets, PDF reporting, Excel import/export, caching, and virtual scrolling.",
};

export default function PersonalFinanceTrackerCaseStudy() {
  return (
    <article className="py-12 sm:py-16 lg:py-20 bg-canvas">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-14">
        <div>
          <Link
            href="/work"
            className="link-underline inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>
        </div>

        <header className="space-y-5 border-b border-rule pb-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-ink-subtle">
            <span className="text-brand font-semibold">
              {personalFinanceTracker.volumeMeta.volume}
            </span>
            <span>·</span>
            <span className="text-ink-muted font-medium">
              {personalFinanceTracker.categoryLabel}
            </span>
            <span>·</span>
            <span>{personalFinanceTracker.timeline}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-ink">
            {personalFinanceTracker.title}
          </h1>

          <p className="text-xl sm:text-2xl text-brand font-medium tracking-[-0.015em]">
            {personalFinanceTracker.headline}
          </p>

          <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
            {personalFinanceTracker.summary} {personalFinanceTracker.description}
          </p>

          <ProjectCoverMotif motif={personalFinanceTracker.volumeMeta.motif} expanded />

          <ProjectTechStrip
            technologies={[
              ...personalFinanceTracker.stack.frontend,
              ...personalFinanceTracker.stack.backend,
              ...personalFinanceTracker.stack.database,
              ...personalFinanceTracker.stack.infrastructure,
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
            <a
              href={personalFinanceTracker.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[42px]"
            >
              <span>Open Live App</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={personalFinanceTracker.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] font-medium min-h-[42px]"
            >
              <span>View GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </header>

        <section className="space-y-3">
          <div className="font-mono text-xs text-accent font-semibold">
            01 / Origin &amp; Need
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Built Because Notes &amp; Spreadsheets Were Not Enough
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {personalFinanceTracker.sections.overview}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {personalFinanceTracker.sections.theProblem}
          </p>
        </section>

        <section className="space-y-4 border-t border-rule pt-10">
          <div className="font-mono text-xs text-accent font-semibold">
            02 / Architecture &amp; Capabilities
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Analytics, Exports, Caching &amp; Virtualized Lists
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {personalFinanceTracker.sections.whatIBuilt}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {personalFinanceTracker.sections.keyDecisions}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {personalFinanceTracker.sections.architecture}
          </p>

          <div className="border border-rule rounded-[6px] bg-surface p-5 space-y-3">
            <div className="font-mono text-xs text-brand font-semibold uppercase tracking-wider">
              Implemented Features
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono text-ink">
              {personalFinanceTracker.features.map((f) => (
                <span key={f} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-brand shrink-0" aria-hidden="true" />
                  <span>{f}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-3 border-t border-rule pt-10">
          <div className="font-mono text-xs text-accent font-semibold">
            03 / Security &amp; Lessons
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Protected APIs &amp; Daily Product Feedback
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {personalFinanceTracker.sections.dataAndSecurity}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {personalFinanceTracker.sections.whatILearned}
          </p>
        </section>

        <footer className="border-t border-rule pt-6 flex items-center justify-between text-xs font-mono">
          <Link href="/work" className="text-ink-muted hover:text-ink">
            ← Return to Work
          </Link>
          <a
            href={personalFinanceTracker.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:underline"
          >
            Launch Tracker →
          </a>
        </footer>
      </div>
    </article>
  );
}
