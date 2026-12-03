import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { shopInventoryLedger } from "@/data/projects";
import { ProjectCoverMotif } from "@/components/projects/ProjectCoverMotif";
import { ShopLedgerInteractive } from "@/components/projects/ShopLedgerInteractive";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import { generateSoftwareApplicationJsonLd } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Inventory Ledger — Accounting-Grade Append-Only Architecture",
  description:
    "Case study of Shop Inventory Ledger: immutable append-only StockMovement engine, guarded atomic $gte concurrency protection, HTTP Idempotency-Key replay cache, and 25 passing Vitest specs in CI.",
};

export default function ShopInventoryLedgerCaseStudy() {
  const jsonLd = generateSoftwareApplicationJsonLd({
    name: shopInventoryLedger.title,
    headline: shopInventoryLedger.headline,
    description: shopInventoryLedger.description,
    url: shopInventoryLedger.links.live ?? shopInventoryLedger.links.github,
  });

  return (
    <article className="py-12 sm:py-16 lg:py-20 bg-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <div>
          <Link
            href="/work"
            className="link-underline inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>
        </div>

        <header className="space-y-6 border-b border-rule pb-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-ink-subtle">
            <span className="text-brand font-semibold">
              {shopInventoryLedger.volumeMeta.volume}
            </span>
            <span>·</span>
            <span className="text-brand font-medium">
              {shopInventoryLedger.categoryLabel}
            </span>
            <span>·</span>
            <span>{shopInventoryLedger.timeline}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-ink">
            {shopInventoryLedger.title}
          </h1>

          <p className="text-xl sm:text-2xl text-brand font-medium tracking-[-0.015em]">
            {shopInventoryLedger.headline}
          </p>

          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-3xl">
            {shopInventoryLedger.summary} {shopInventoryLedger.description}
          </p>

          <ProjectTechStrip
            technologies={[
              ...shopInventoryLedger.stack.frontend,
              ...shopInventoryLedger.stack.backend.slice(0, 4),
              ...shopInventoryLedger.stack.database,
              ...shopInventoryLedger.stack.infrastructure.slice(0, 4),
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
            {shopInventoryLedger.links.live && (
              <a
                href={shopInventoryLedger.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center px-5 py-3 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[44px]"
              >
                Open Live Deployment
              </a>
            )}
            <a
              href={shopInventoryLedger.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center justify-center px-5 py-3 bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] font-medium min-h-[44px]"
            >
              View GitHub Repository
            </a>
          </div>
        </header>

        {/* Interactive Concurrency & Ledger Parity Simulation + Blueprint Motif */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-xs font-semibold text-ink">
                01 / Immutable Ledger Blueprint
              </div>
              <ProjectCoverMotif motif="concurrency-guard" expanded />
              <div className="divide-y divide-rule border-y border-rule font-mono text-xs">
                {shopInventoryLedger.metrics?.map((m) => (
                  <div key={m.label} className="py-3 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-ink-subtle">{m.label}</span>
                      <span className="text-brand font-semibold">{m.after}</span>
                    </div>
                    <p className="text-ink-muted font-sans text-xs leading-relaxed">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ShopLedgerInteractive />
            </div>
          </div>
        </section>

        {/* Deep Narrative Breakdown */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 border-t border-rule pt-12">
          <div className="space-y-3">
            <h2 className="font-mono text-xs font-semibold text-brand">
              02 / Problem &amp; Data Model
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {shopInventoryLedger.sections.overview}
            </p>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {shopInventoryLedger.sections.theProblem}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs font-semibold text-brand">
              03 / Key Decisions &amp; Security
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {shopInventoryLedger.sections.keyDecisions}
            </p>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {shopInventoryLedger.sections.dataAndSecurity}
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 border-t border-rule pt-12">
          <div className="space-y-3">
            <h2 className="font-mono text-xs font-semibold text-brand">
              04 / Full-Stack Architecture &amp; CI
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {shopInventoryLedger.sections.architecture}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs font-semibold text-brand">
              05 / Automated Test Proof (25/25 Passed)
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {shopInventoryLedger.sections.whatILearned}
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}