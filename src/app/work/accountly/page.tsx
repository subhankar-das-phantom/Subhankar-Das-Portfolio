import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { accountly } from "@/data/projects";
import { ProjectCoverMotif } from "@/components/projects/ProjectCoverMotif";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accountly — Engineering Case Study",
  description:
    "Financial transparency and contribution platform built from a college event use case with organization workspaces, privacy controls, audit logs, and public dashboards.",
};

export default function AccountlyCaseStudy() {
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
            <span className="text-brand font-semibold">{accountly.volumeMeta.volume}</span>
            <span>·</span>
            <span className="text-brand font-medium">{accountly.categoryLabel}</span>
            <span>·</span>
            <span>{accountly.timeline}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-ink">
            {accountly.title}
          </h1>

          <p className="text-xl sm:text-2xl text-brand font-medium tracking-[-0.015em]">
            {accountly.headline}
          </p>

          <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
            {accountly.summary} {accountly.description}
          </p>

          <ProjectCoverMotif motif={accountly.volumeMeta.motif} expanded />

          <ProjectTechStrip
            technologies={[
              ...accountly.stack.frontend,
              ...accountly.stack.backend,
              ...accountly.stack.database,
              ...accountly.stack.infrastructure,
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
            <a
              href={accountly.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[42px]"
            >
              <span>Open Live App</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={accountly.links.github}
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
            01 / Origin &amp; Problem
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            College Event Contribution &amp; Expense Accountability
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {accountly.sections.overview}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {accountly.sections.theProblem}
          </p>
        </section>

        <section className="space-y-5 border-t border-rule pt-10">
          <div className="font-mono text-xs text-accent font-semibold">
            02 / Product &amp; Engineering Decisions
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Workspaces, Privacy Controls, Audit Trails &amp; Cached Public Views
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {accountly.sections.whatIBuilt}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {accountly.sections.keyDecisions}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {accountly.sections.architecture}
          </p>

          <div className="border border-rule rounded-[6px] bg-surface p-5 space-y-3">
            <div className="font-mono text-xs text-brand font-semibold uppercase tracking-wider">
              Implemented Capabilities
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono text-ink">
              {accountly.features.map((f) => (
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
            03 / Security &amp; Takeaways
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Access Boundaries &amp; Lessons Learned
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {accountly.sections.dataAndSecurity}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {accountly.sections.whatILearned}
          </p>
        </section>

        <footer className="border-t border-rule pt-6 flex items-center justify-between text-xs font-mono">
          <Link href="/work" className="text-ink-muted hover:text-ink">
            ← Return to Work
          </Link>
          <a
            href={accountly.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:underline"
          >
            Launch Accountly →
          </a>
        </footer>
      </div>
    </article>
  );
}
