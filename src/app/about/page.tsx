import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { educationInfo } from "@/data/education";
import { MapPin, ArrowUpRight } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Engineering Background & Progression",
  description:
    "How Subhankar Das progressed from building a Personal Finance Tracker to Accountly, Bharat Enterprise (billing SaaS), and VCA (native Rust desktop agent).",
};

export default function AboutPage() {
  const progression = [
    {
      index: "01",
      label: "Personal Project",
      timeline: "Sep 2025 – Nov 2025 · Ongoing updates",
      title: "Personal Finance Tracker",
      href: "/work/personal-finance-tracker",
      body: "Built first to solve my own daily annoyance with notes and brittle spreadsheets. Designing transaction models, category analytics, PDF/Excel exports, server caching, and virtualized lists here laid the foundation for everything I built afterward.",
    },
    {
      index: "02",
      label: "Real-World Product",
      timeline: "Dec 2025 – Present",
      title: "Bharat Enterprise",
      href: "/work/bharat-enterprise",
      body: "Started directly from the operational friction of a regional pharmaceutical distributor. Over continuous iterations driven by live billing and warehouse dispatch, it expanded from GST invoicing into chronological customer ledgers, delta-safe inventory, FIFO batch tracking, supplier purchasing, backend RBAC, multi-tenancy, and subscription infrastructure.",
      highlight: true,
    },
    {
      index: "03",
      label: "Academic Project",
      timeline: "May 2026 – Aug 2026",
      title: "EVORA",
      href: "/work/evora",
      body: "An academic MERN project at RICIS Institutions focused on modular service boundaries, Zod schema validation, role-based admin dashboards, atomic conditional seat reservation, and QR-code ticket passes.",
    },
    {
      index: "04",
      label: "Independent Product",
      timeline: "Aug 2026 – Sep 2026",
      title: "Accountly",
      href: "/work/accountly",
      body: "Adapted the single-user financial engine for a real college event use case where multiple organizers and contributors needed shared expense accountability—adding organization workspaces, Owner/Member roles, funding targets, privacy controls, audit logs, and cached public transparency dashboards.",
    },
    {
      index: "05",
      label: "Full-Stack TypeScript Engineering",
      timeline: "Oct 2026",
      title: "Shop Inventory Ledger",
      href: "/work/shop-inventory-ledger",
      body: "Formalized the immutable StockMovement accounting paradigm in a strict TypeScript monorepo—proving sum(IN) - sum(OUT) ledger parity, conditional atomic $gte decrements against concurrency races (409 Insufficient Stock), HTTP Idempotency-Key deduplication, OWASP CSV formula escaping, and GitHub Actions CI across 25 Vitest integration specs.",
    },
    {
      index: "06",
      label: "Native Systems Engineering · AI Agents & Applied ML",
      timeline: "Nov 2026 – Dec 2026",
      title: "VCA — Voice Controlled Actions",
      href: "/work/vca",
      body: "Engineered an AI-powered autonomous desktop & browser agent in native Rust for Windows 11 x64—combining local ONNX neural speech recognition (Moonshine INT8 & NVIDIA Parakeet TDT), a 0.0075 ms warm deterministic intent parser, optional local LLM fallback (Ollama on Radeon iGPU / llama-server CPU GGUF), isolated COM STA UI Automation, a Chrome MV3 Named Pipe bridge, and a Fluent-dark Win32 GUI.",
    },
  ];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-canvas">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Header */}
        <header className="space-y-4 border-b border-rule pb-8">
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-ink">
            About Subhankar
          </h1>
          <p className="text-base sm:text-lg text-ink-muted max-w-3xl leading-relaxed">
            Full-stack developer and BCA Honours student based in Andal, West Bengal. I focus on complete software products—from responsive UIs down to transactional database behavior, authorization boundaries, and query performance.
          </p>
        </header>

        {/* Portrait & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Portrait Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="border border-rule-strong rounded-[6px] bg-surface p-2 shadow-paper">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-surface-muted">
                <Image
                  src="/images/profile/subhankar.png"
                  alt="Subhankar Das"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 340px"
                />
              </div>
              <div className="p-3 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between text-ink font-semibold">
                  <span>{siteConfig.displayName}</span>
                  <span className="text-brand">Full-Stack</span>
                </div>
                <div className="flex items-center gap-1.5 text-[0.70rem] text-ink-subtle">
                  <MapPin className="w-3 h-3 text-accent" aria-hidden="true" />
                  <span>Andal, West Bengal, India</span>
                </div>
              </div>
            </div>

            <div className="border border-rule rounded-[6px] bg-surface p-5 space-y-3 font-mono text-xs">
              <div className="text-[0.70rem] text-ink-subtle uppercase tracking-wider border-b border-rule pb-2">
                Coordinates
              </div>
              <ul className="space-y-2.5 text-ink-muted">
                <li className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <SocialIcon brand="github" size={14} />
                    <span>GitHub</span>
                  </span>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand hover:underline inline-flex items-center gap-1"
                  >
                    <span>subhankar-das-phantom</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <SocialIcon brand="linkedin" size={14} />
                    <span>LinkedIn</span>
                  </span>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand hover:underline inline-flex items-center gap-1"
                  >
                    <span>subhankar-das</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <SocialIcon brand="email" size={14} />
                    <span>Email</span>
                  </span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-brand hover:underline truncate"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center justify-between pt-2 border-t border-rule">
                  <span>Resume</span>
                  <Link href="/resume" className="text-brand font-medium hover:underline">
                    View / Download CV
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                How real problems shaped what I build
              </h2>
              <div className="text-sm sm:text-base text-ink-muted leading-relaxed space-y-4">
                <p>
                  None of my core projects began as an exercise to fill a portfolio grid. Each one started because an existing workflow broke down—first my own expense notes, then a college event collection that lacked shared accountability, and then a pharmaceutical distributor struggling with billing drift, batch expiry dates, and manual customer ledgers.
                </p>
                <p>
                  When real people use your software every day, your priorities shift quickly. You stop thinking about isolated screens and start thinking about what happens when an operator double-clicks on a shaky connection, edits a finalized bill, or loads three years of ledger entries on a modest laptop.
                </p>
                <p>
                  Most of my work centers on React, Next.js, Node.js, Express, and MongoDB alongside TypeScript, Rust, JavaScript, Java, and SQL—with deep attention to transaction boundaries, backend RBAC, aggregation performance, native Windows systems programming, and maintainable interfaces.
                </p>
              </div>
            </div>

            {/* Chronological Progression */}
            <div className="space-y-4 border-t border-rule pt-8">
              <div className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink-subtle">
                Project Progression
              </div>
              <div className="divide-y divide-rule border-y border-rule">
                {progression.map((item) => (
                  <div
                    key={item.title}
                    className={`py-5 space-y-2 ${
                      item.highlight ? "pl-4 border-l-2 border-brand" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span
                        className={
                          item.highlight
                            ? "text-brand font-semibold"
                            : "text-accent font-medium"
                        }
                      >
                        {item.index} / {item.label}
                      </span>
                      <span className="text-ink-subtle">{item.timeline}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-ink">
                      <Link href={item.href} className="hover:text-brand transition-colors">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Academics */}
        <section className="border-t border-rule pt-12 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-1">
              <div className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-accent font-medium">
                Academics
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                {educationInfo.degree} — {educationInfo.university}
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-subtle">
              {educationInfo.institution} · {educationInfo.timeline}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 border border-rule rounded-[6px] divide-y sm:divide-y-0 sm:divide-x divide-rule bg-surface">
            {educationInfo.semesters.map((sem) => (
              <div key={sem.semester} className="p-4 space-y-1">
                <div className="font-mono text-[0.70rem] text-ink-subtle uppercase">
                  {sem.semester}
                </div>
                <div className="font-mono text-2xl font-semibold text-ink">
                  {sem.sgpa}
                </div>
                <div className="font-mono text-[0.68rem] text-ink-subtle">SGPA</div>
              </div>
            ))}
          </div>

          <p className="font-mono text-xs text-ink-muted">
            {educationInfo.averageNote}
          </p>

          <div className="pt-2 space-y-2">
            <div className="font-mono text-[0.70rem] uppercase tracking-wider text-ink-subtle">
              Core Coursework
            </div>
            <p className="text-sm font-mono text-ink leading-relaxed">
              {educationInfo.coursework.join(" · ")}
            </p>
          </div>
        </section>

        <footer className="border-t border-rule pt-8 flex items-center justify-between text-xs font-mono">
          <Link href="/work" className="text-ink-muted hover:text-ink">
            ← Selected Work
          </Link>
          <Link href="/contact" className="text-brand font-medium hover:underline">
            Contact &amp; Opportunities →
          </Link>
        </footer>
      </div>
    </div>
  );
}
