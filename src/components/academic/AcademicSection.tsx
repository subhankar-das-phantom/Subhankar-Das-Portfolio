import Image from "next/image";
import Link from "next/link";
import { educationInfo } from "@/data/education";
import {
  MotionHairline,
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from "@/components/motion/MotionReveal";

export function AcademicSection() {
  return (
    <section
      id="academics"
      className="py-20 sm:py-24 border-b border-rule material-reading-paper"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* About Narrative Row */}
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <div className="max-w-[260px] rounded-[6px] overflow-hidden border border-rule-strong bg-canvas shadow-paper image-window">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/images/profile/subhankar.png"
                    alt="Subhankar Das, Full-Stack Developer"
                    fill
                    loading="eager"
                    className="object-cover"
                    sizes="260px"
                  />
                </div>
              </div>
              <div className="font-mono text-xs text-ink-subtle">
                Subhankar Das, Andal, West Bengal
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.035em] leading-[1.08] text-ink">
                Each system grew out of the limits of the previous one.
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-ink-muted leading-relaxed max-w-3xl">
                <p>
                  I started building applications to replace friction I ran into daily. Spreadsheets broke down for personal expenses, so I built Personal Finance Tracker with my own ledger, budgets, and Excel round-tripping.
                </p>
                <p>
                  When a college event needed shared contributions and expense visibility without exposing member details, single-user accounting broke down. That became Accountly: organization workspaces, Owner and Member roles, audit logs, and cached public summaries.
                </p>
                <p>
                  Shipping Bharat Enterprise for an active pharmaceutical distributor raised the stakes again: GST tax rules, batch expiry dates with FIFO allocation, retroactive invoice edits, ACID transactions, and slow links exposing multi-megabyte payloads. Shop Inventory Ledger formalized those immutable event patterns in strict TypeScript (verified across 25 automated Vitest concurrency and idempotency specs), while VCA brought that same systems discipline directly to Windows 11 in native Rust.
                </p>
              </div>

              <div className="pt-1">
                <Link
                  href="/about"
                  className="link-underline inline-flex items-center text-xs font-mono font-medium text-brand min-h-[36px]"
                >
                  Read background and project progression
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Hairline Academics & Engineering Milestones */}
        <MotionHairline />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink">
                {educationInfo.degree} — {educationInfo.university}
              </h3>
              <span className="font-mono text-xs text-ink-subtle">
                {educationInfo.institution} ({educationInfo.timeline})
              </span>
            </div>

            {/* Clean Hairline Ledger Strip */}
            <MotionStaggerGroup
              className="grid grid-cols-2 sm:grid-cols-4 border-y border-rule divide-y sm:divide-y-0 sm:divide-x divide-rule"
              staggerDelay={0.06}
            >
              {educationInfo.semesters.map((sem) => (
                <MotionStaggerItem
                  key={sem.semester}
                  yOffset={8}
                  className="py-4 sm:px-4 first:sm:pl-0 space-y-1"
                >
                  <div className="font-mono text-xs text-ink-subtle font-medium">
                    {sem.semester}
                  </div>
                  <div className="font-mono text-2xl font-semibold text-ink tracking-tight">
                    {sem.sgpa}
                  </div>
                  <div className="font-mono text-xs text-ink-subtle">
                    SGPA
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>

            <p className="font-mono text-xs text-ink-muted leading-relaxed">
              {educationInfo.averageNote}
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10 space-y-4">
            <div className="font-mono text-xs font-semibold text-ink">
              Engineering Milestones
            </div>
            <MotionStaggerGroup staggerDelay={0.055}>
              <ul className="divide-y divide-rule border-y border-rule">
                {educationInfo.achievements.map((item) => (
                  <MotionStaggerItem key={item.title} yOffset={8}>
                    <li className="py-4 space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-[15px] sm:text-sm font-semibold text-ink">
                          {item.title}
                        </span>
                        <span className="font-mono text-xs text-ink-subtle">
                          {item.context}
                        </span>
                      </div>
                      <p className="text-[13.5px] sm:text-xs text-ink-muted leading-relaxed">
                        {item.detail}
                      </p>
                    </li>
                  </MotionStaggerItem>
                ))}
              </ul>
            </MotionStaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
