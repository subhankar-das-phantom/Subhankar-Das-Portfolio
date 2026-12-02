import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { bharatEnterprise } from "@/data/projects";
import { BharatMediaGallery } from "@/components/projects/BharatMediaGallery";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import { generateSoftwareApplicationJsonLd } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bharat Enterprise — Engineering Case Study",
  description:
    "Case study of Bharat Enterprise, a multi-tenant GST billing, customer ledger, and FIFO pharmaceutical batch inventory SaaS built around real distributor workflows.",
};

export default function BharatEnterpriseCaseStudy() {
  const jsonLd = generateSoftwareApplicationJsonLd({
    name: bharatEnterprise.title,
    headline: bharatEnterprise.headline,
    description: bharatEnterprise.description,
    url: bharatEnterprise.links.live ?? bharatEnterprise.links.github,
  });

  return (
    <article className="py-12 sm:py-16 lg:py-20 bg-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Back link */}
        <div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand transition-colors min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-6 border-b border-rule pb-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs">
            <span className="text-accent font-semibold uppercase tracking-[0.12em]">
              Case Study
            </span>
            <span className="text-rule-strong"> / </span>
            <span className="text-brand font-medium">
              {bharatEnterprise.categoryLabel}
            </span>
            <span className="text-rule-strong"> / </span>
            <span className="text-ink-subtle">{bharatEnterprise.timeline}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.035em] text-ink">
            {bharatEnterprise.title}
          </h1>

          <p className="font-serif text-xl sm:text-2xl text-brand">
            {bharatEnterprise.headline}
          </p>

          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-3xl">
            {bharatEnterprise.summary} {bharatEnterprise.description}
          </p>

          <ProjectTechStrip
            technologies={[
              "React",
              "Tailwind CSS",
              "Recharts",
              "Virtual Scrolling",
              "Node.js",
              "Express.js",
              "TypeScript",
              "MongoDB",
              "Mongoose",
              "JWT",
              "SSE",
              "Razorpay",
              "PDFKit",
              "Excel/XLSX",
            ]}
          />

          {/* Documented Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border border-rule rounded-[6px] divide-y sm:divide-y-0 sm:divide-x divide-rule bg-surface">
            {bharatEnterprise.metrics?.map((m) => (
              <div key={m.label} className="p-5 font-mono space-y-1">
                <div className="text-[0.70rem] text-ink-subtle uppercase tracking-wider">
                  {m.label}
                </div>
                <div className="text-lg sm:text-xl font-semibold text-ink">
                  {m.before} → {m.after}
                </div>
                <div className="text-xs text-brand font-medium">
                  {m.highlight}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
            <a
              href={bharatEnterprise.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-5 py-3 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[44px]"
            >
              <span>Open Live Product</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={bharatEnterprise.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-5 py-3 bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] font-medium min-h-[44px]"
            >
              <span>View GitHub Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Genuine Product Screens + Product Evolution */}
        <BharatMediaGallery
          screenshots={bharatEnterprise.screenshots ?? []}
          evolution={bharatEnterprise.evolution ?? []}
        />

        {/* Origin & Problem */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-rule pt-12">
          <div className="lg:col-span-4 space-y-2">
            <div className="font-mono text-xs text-accent font-semibold">
              01 / Real-World Context
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              Originating from an active pharmaceutical distributor
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-ink-muted leading-relaxed">
            <p>{bharatEnterprise.sections.overview}</p>
            <p>{bharatEnterprise.sections.theProblem}</p>

            <div className="border border-rule rounded-[6px] bg-surface p-5 font-mono text-xs grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-ink-subtle block text-[0.68rem] uppercase">
                  Domain
                </span>
                <span className="text-ink font-medium">
                  {bharatEnterprise.origin?.domain}
                </span>
              </div>
              <div>
                <span className="text-ink-subtle block text-[0.68rem] uppercase">
                  First User
                </span>
                <span className="text-ink font-medium">
                  {bharatEnterprise.origin?.firstUser}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-ink-subtle block text-[0.68rem] uppercase">
                  Adoption
                </span>
                <span className="text-ink font-medium">
                  {bharatEnterprise.origin?.adoption}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Architectural Decisions */}
        <section className="space-y-8 border-t border-rule pt-12">
          <div className="space-y-2 max-w-3xl">
            <div className="font-mono text-xs text-accent font-semibold">
              02 / What Broke &amp; How It Changed
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              Architectural pivots driven by daily warehouse &amp; billing workflows
            </h2>
          </div>

          <div className="divide-y divide-rule border-y border-rule">
            {bharatEnterprise.architectureDecisions?.map((d) => (
              <div
                key={d.number}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-2 font-mono text-xs text-accent font-semibold">
                  Decision {d.number}
                </div>
                <div className="md:col-span-5 space-y-1.5">
                  <div className="font-mono text-[0.68rem] uppercase text-danger font-medium">
                    Problem
                  </div>
                  <h3 className="text-sm font-semibold text-ink">{d.problem}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {d.impact}
                  </p>
                </div>
                <div className="md:col-span-5 space-y-1.5">
                  <div className="font-mono text-[0.68rem] uppercase text-brand font-medium">
                    Solution
                  </div>
                  <h4 className="text-sm font-semibold text-ink">{d.solution}</h4>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {d.technicalDetails}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture, Security & Lessons */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-rule pt-12">
          <div className="lg:col-span-4 space-y-2">
            <div className="font-mono text-xs text-accent font-semibold">
              03 / Systems &amp; Lessons
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              Transactions, security boundaries, and field lessons
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-ink-muted leading-relaxed">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-1.5">
                Architecture &amp; Read/Write Separation
              </h3>
              <p>{bharatEnterprise.sections.architecture}</p>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-1.5">
                Data Isolation &amp; RBAC
              </h3>
              <p>{bharatEnterprise.sections.dataAndSecurity}</p>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-1.5">
                What I Learned
              </h3>
              <p>{bharatEnterprise.sections.whatILearned}</p>
            </div>
          </div>
        </section>

        {/* Footer nav */}
        <footer className="border-t border-rule pt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <Link href="/work" className="text-ink-muted hover:text-ink">
            ← Return to Selected Work
          </Link>
          <a
            href={bharatEnterprise.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand font-medium hover:underline inline-flex items-center gap-1"
          >
            <span>Open Bharat Enterprise</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </article>
  );
}
