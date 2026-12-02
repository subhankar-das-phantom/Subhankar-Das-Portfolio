import Link from "next/link";
import { bharatEnterprise } from "@/data/projects";
import { BharatMediaGallery } from "@/components/projects/BharatMediaGallery";
import { MetricComparisonList } from "@/components/projects/MetricComparisonList";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";

export function BharatEnterpriseHero() {
  return (
    <section className="py-20 sm:py-28 border-b border-rule bg-surface">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Case Study Header — Direct Hierarchy, Zero Eyebrow Stamp */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-rule pb-10">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-xs text-ink-subtle">
              <span className="text-brand font-medium">{bharatEnterprise.categoryLabel}</span>
              <span>{bharatEnterprise.timeline}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.038em] leading-[1.02] text-ink">
              {bharatEnterprise.title}
            </h2>

            <p className="text-lg sm:text-xl text-brand font-medium tracking-[-0.015em]">
              {bharatEnterprise.headline}
            </p>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-3xl">
              Shaped around the daily operations of a pharmaceutical distributor. Handles GST tax invoicing, chronological customer ledgers, payments and collections, batch-tracked FIFO inventory, supplier purchasing, backend RBAC, tenant isolation, and subscription billing.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <a
                href={bharatEnterprise.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center px-4 py-2.5 text-xs font-mono font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[44px]"
              >
                Live Product
              </a>
              <a
                href={bharatEnterprise.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center px-4 py-2.5 text-xs font-mono font-medium bg-canvas hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] min-h-[44px]"
              >
                GitHub Repo
              </a>
            </div>
            <Link
              href="/work/bharat-enterprise"
              className="link-underline inline-flex items-center text-xs font-mono font-medium text-brand pt-1 min-h-[36px]"
            >
              Read architectural case study
            </Link>
          </div>
        </div>

        {/* Product Screens + Connected Evolution */}
        <BharatMediaGallery
          screenshots={bharatEnterprise.screenshots ?? []}
          evolution={bharatEnterprise.evolution ?? []}
        />

        {/* Workflow Context + Documented Performance Evidence */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4 border-t border-rule">
          <div className="lg:col-span-5 space-y-6 pt-6 lg:pt-8">
            <div className="space-y-2">
              <div className="font-mono text-xs text-ink font-semibold">
                Warehouse &amp; Billing Context
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                Pharmaceutical wholesalers ship medicines carrying strict batch numbers and expiry dates while managing rolling credit ledgers for retail pharmacies. Every constraint in Bharat Enterprise emerged from warehouse dispatch and daily reconciliation edge cases.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-rule">
              <div className="font-mono text-xs text-ink font-semibold">
                Implemented Capabilities
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs font-mono text-ink-muted">
                {bharatEnterprise.features.map((feature) => (
                  <li key={feature} className="py-0.5 text-ink">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-rule">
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
            </div>
          </div>

          <div className="lg:col-span-7 pt-6 lg:pt-8 lg:border-l lg:border-rule lg:pl-10 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-mono text-xs font-semibold text-ink">
                Measured Query &amp; Payload Improvements
              </div>
              <span className="font-mono text-xs text-ink-subtle">
                Multi-year ledger datasets
              </span>
            </div>

            <MetricComparisonList metrics={bharatEnterprise.metrics ?? []} />
          </div>
        </div>
      </div>
    </section>
  );
}
