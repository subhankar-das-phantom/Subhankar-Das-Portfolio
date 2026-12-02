import Link from "next/link";
import { accountly, personalFinanceTracker, evora } from "@/data/projects";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";

export function OtherProjects() {
  return (
    <section className="py-20 sm:py-28 border-b border-rule bg-canvas">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Clean Header without Eyebrow Stamp */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-6">
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.038em] leading-[1.04] text-ink max-w-2xl">
            Web applications, ledgers, and academic engineering
          </h2>
          <Link
            href="/work"
            className="link-underline text-xs font-mono font-medium text-brand min-h-[40px]"
          >
            All case studies
          </Link>
        </div>

        {/* Hairline Editorial Ledger (Zero Nested Cards) */}
        <div className="divide-y divide-rule border-b border-rule">
          {/* 1. Accountly — Wide Asymmetric Row */}
          <article className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-ink-subtle">
                <span className="text-brand font-medium">{accountly.categoryLabel}</span>
                <span>{accountly.timeline}</span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-ink">
                  {accountly.title}
                </h3>
                <p className="text-base font-medium text-brand">
                  {accountly.headline}
                </p>
              </div>

              <p className="text-sm text-ink-muted leading-relaxed">
                {accountly.summary} {accountly.description}
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2 font-mono text-xs">
                {accountly.links.live && (
                  <a
                    href={accountly.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-brand font-medium min-h-[36px]"
                  >
                    Live App
                  </a>
                )}
                <a
                  href={accountly.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-ink-muted hover:text-ink min-h-[36px]"
                >
                  GitHub
                </a>
                <Link
                  href="/work/accountly"
                  className="link-underline text-ink font-medium hover:text-brand ml-auto min-h-[36px]"
                >
                  Case Study
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-rule lg:pl-10 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-rule pb-6">
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-ink font-semibold">Problem</div>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    College event collections relied on informal chat updates and editable sheets where contributors could not independently verify balances.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-ink font-semibold">Product</div>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    Multi-organization workspaces with Owner/Member roles, funding targets, contributor privacy controls, and public read-only views.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-ink font-semibold">Decisions</div>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    Explicit AuditLog trails, cached public summary routes via node-cache, virtualized tables, and PDF/Excel report exports.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs font-mono text-ink-muted">
                {accountly.features.map((feat) => (
                  <span key={feat} className="text-ink">
                    {feat}
                  </span>
                ))}
              </div>

              <ProjectTechStrip
                technologies={[
                  "React",
                  "JavaScript",
                  "Tailwind CSS",
                  "Recharts",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "JWT",
                  "PDFKit",
                  "Excel/XLSX",
                ]}
              />
            </div>
          </article>

          {/* 2 & 3. Asymmetric Hairline Split: Personal Finance Tracker & EVORA */}
          <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Personal Finance Tracker */}
            <article className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-ink-subtle">
                <span className="text-ink-muted font-medium">
                  {personalFinanceTracker.categoryLabel}
                </span>
                <span>{personalFinanceTracker.timeline}</span>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
                  {personalFinanceTracker.title}
                </h3>
                <p className="text-sm font-mono text-brand">
                  {personalFinanceTracker.headline}
                </p>
              </div>

              <p className="text-sm text-ink-muted leading-relaxed">
                {personalFinanceTracker.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 py-3 border-y border-rule text-xs font-mono text-ink">
                {personalFinanceTracker.features.map((feat) => (
                  <span key={feat}>{feat}</span>
                ))}
              </div>

              <ProjectTechStrip
                technologies={[
                  "React",
                  "Material UI",
                  "Tailwind CSS",
                  "Recharts",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "PDFKit",
                  "Excel/XLSX",
                ]}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 font-mono text-xs">
                <div className="flex items-center gap-5">
                  {personalFinanceTracker.links.live && (
                    <a
                      href={personalFinanceTracker.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-brand font-medium min-h-[36px]"
                    >
                      Live App
                    </a>
                  )}
                  <a
                    href={personalFinanceTracker.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-ink-muted hover:text-ink min-h-[36px]"
                  >
                    GitHub
                  </a>
                </div>
                <Link
                  href="/work/personal-finance-tracker"
                  className="link-underline text-ink font-medium hover:text-brand min-h-[36px]"
                >
                  Architecture Notes
                </Link>
              </div>
            </article>

            {/* EVORA — Explicitly Scoped Academic Coursework Project */}
            <article className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-ink-subtle">
                <span className="text-accent font-medium">
                  Academic MERN Coursework
                </span>
                <span>May – Aug 2026</span>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
                  {evora.title}
                </h3>
                <p className="text-sm font-mono text-ink-muted">
                  {evora.headline}
                </p>
              </div>

              <p className="text-sm text-ink-muted leading-relaxed">
                Developed at RICIS Institutions—strictly an academic coursework build rather than a commercial deployment—focused on modular MERN service boundaries, Zod validation, and atomic conditional seat booking.
              </p>

              <div className="grid grid-cols-2 gap-y-1.5 gap-x-4 py-3 border-y border-rule text-xs font-mono text-ink">
                {evora.features.map((feat) => (
                  <span key={feat}>{feat}</span>
                ))}
              </div>

              <ProjectTechStrip
                technologies={[
                  "React",
                  "JavaScript",
                  "Tailwind CSS",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "QR Code tooling",
                ]}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 font-mono text-xs">
                <div className="flex items-center gap-5">
                  {evora.links.live && (
                    <a
                      href={evora.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-brand font-medium min-h-[36px]"
                    >
                      Live Demo
                    </a>
                  )}
                  <a
                    href={evora.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-ink-muted hover:text-ink min-h-[36px]"
                  >
                    GitHub
                  </a>
                </div>
                <Link
                  href="/work/evora"
                  className="link-underline text-ink font-medium hover:text-brand min-h-[36px]"
                >
                  Project Notes
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
