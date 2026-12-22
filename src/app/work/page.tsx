import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { allProjects, bharatEnterprise, vca } from "@/data/projects";
import { ProjectCoverMotif } from "@/components/projects/ProjectCoverMotif";
import { TechBadge } from "@/components/ui/TechBadge";
import { SocialIcon } from "@/components/ui/SocialIcon";

export const metadata: Metadata = {
  title: "Selected Work & Systems",
  description:
    "Six audited software systems spanning a pharmaceutical billing SaaS, a native Rust Windows automation agent, an append-only TypeScript inventory ledger, an organization contribution platform, a personal finance tracker, and an academic event platform.",
};

const STACK_TAGS: Record<string, string[]> = {
  "bharat-enterprise": ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  vca: ["Rust", "ONNX", "Win32", "Chrome MV3"],
  "shop-inventory-ledger": ["TypeScript", "React", "Node.js", "MongoDB", "Vitest"],
  accountly: ["React", "Express", "MongoDB", "Caching", "PDFKit"],
  "personal-finance-tracker": ["React", "Material UI", "Node.js", "MongoDB", "ExcelJS"],
  evora: ["React", "Node.js", "MongoDB", "Zod", "Atomic $expr"],
};

export default function WorkPage() {
  const remaining = allProjects.filter(
    (p) => p.slug !== "bharat-enterprise" && p.slug !== "vca"
  );

  return (
    <div className="relative bg-canvas min-h-screen overflow-hidden">
      {/* Subtle hero-theme ambient wash */}
      <div
        className="absolute inset-x-0 top-0 h-[440px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 0%, var(--hero-glow-a), transparent 72%)",
          opacity: 0.65,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-20 pb-20 sm:pb-24 space-y-12 sm:space-y-20">
        {/* Masthead */}
        <header className="space-y-4 border-b border-rule pb-7 sm:pb-8">
          <p className="font-serif italic text-[18px] text-accent">
            Archive · {allProjects.length} systems
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
            <h1 className="font-display font-extrabold text-[clamp(3.1rem,9vw,7.5rem)] tracking-[0.02em] leading-[0.84] text-ink">
              SELECTED WORK
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-ink-muted max-w-md leading-relaxed">
              Multi-tenant SaaS, native Rust automation, append-only ledgers, and full-stack web software built around real workflows.
            </p>
          </div>
        </header>

        {/* Flagship 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* 01 Bharat Enterprise */}
          <article className="timeline-card-glow group flex flex-col justify-between overflow-hidden rounded-xl border border-rule-strong/80 bg-surface hover:border-accent/60 transition-colors shadow-paper">
            <Link
              href={`/work/${bharatEnterprise.slug}`}
              className="relative block aspect-[16/9] w-full overflow-hidden border-b border-rule bg-canvas"
            >
              <Image
                src="/images/projects/bharat-enterprise/dashboard-v2.png"
                alt="Bharat Enterprise executive dashboard"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top opacity-92 group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 50%, var(--surface) 100%)",
                }}
              />
              <span className="absolute top-4 left-4 px-2.5 py-1 bg-canvas/85 backdrop-blur-md border border-rule font-mono text-[11px] text-brand">
                <span className="text-accent">01</span> · {bharatEnterprise.timeline}
              </span>
            </Link>

            <div className="p-5 sm:p-8 flex flex-col gap-5 sm:gap-6 flex-1 justify-between">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12.5px] text-ink-subtle mb-1">
                      {bharatEnterprise.categoryLabel}
                    </p>
                    <Link href={`/work/${bharatEnterprise.slug}`}>
                      <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[0.02em] leading-[0.88] text-ink group-hover:text-brand transition-colors">
                        {bharatEnterprise.title}
                      </h2>
                    </Link>
                  </div>
                  <Link
                    href={`/work/${bharatEnterprise.slug}`}
                    aria-label="Open Bharat Enterprise case study"
                    className="shrink-0 inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 border border-rule-strong text-ink-muted group-hover:text-accent group-hover:border-accent transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <p className="text-[14.5px] text-ink-muted leading-relaxed">
                  {bharatEnterprise.summary} GST invoicing, chronological customer ledgers, FIFO batch inventory, RBAC, and tenant isolation.
                </p>

                <div className="grid grid-cols-1 min-[390px]:grid-cols-3 gap-3 sm:gap-4 border-y border-rule py-4 font-mono">
                  <div>
                    <div className="text-[11px] text-ink-subtle">Payload</div>
                    <div className="text-[13px] sm:text-[14px] font-medium text-ink">2.3 MB → 5 KB</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-ink-subtle">Cold Ledger</div>
                    <div className="text-[13px] sm:text-[14px] font-medium text-ink">128 → 35 ms</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-ink-subtle">Paginated</div>
                    <div className="text-[13px] sm:text-[14px] font-medium text-ink">56 → 23 ms</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-[12.5px] text-ink-muted">
                  {STACK_TAGS[bharatEnterprise.slug].map((t) => (
                    <TechBadge key={t} name={t} size={13} />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-rule text-[13.5px]">
                <Link
                  href={`/work/${bharatEnterprise.slug}`}
                  className="link-underline inline-flex items-center gap-1.5 font-medium text-ink hover:text-brand transition-colors"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                </Link>
                <div className="flex items-center gap-4 text-ink-subtle">
                  {bharatEnterprise.links.live && (
                    <a
                      href={bharatEnterprise.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-ink transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live</span>
                    </a>
                  )}
                  <a
                    href={bharatEnterprise.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
                  >
                    <SocialIcon brand="github" size={14} />
                    <span>Source</span>
                  </a>
                </div>
              </div>
            </div>
          </article>

          {/* 02 VCA */}
          <article className="timeline-card-glow group flex flex-col justify-between overflow-hidden rounded-xl border border-rule-strong/80 bg-surface hover:border-accent/60 transition-colors shadow-paper">
            <Link
              href={`/work/${vca.slug}`}
              className="relative flex items-center justify-center aspect-[16/9] w-full overflow-hidden border-b border-rule bg-canvas"
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, var(--hero-glow-a) 0%, transparent 66%)",
                }}
              />
              <div className="relative z-10 flex items-center gap-1.5 sm:gap-2 h-24" aria-hidden="true">
                {[26, 48, 36, 82, 98, 60, 100, 72, 46, 88, 56, 34, 70, 42, 22].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }}
                    className="waveform-bar w-1.5 sm:w-2 bg-brand/85 group-hover:bg-brand transition-colors"
                  />
                ))}
              </div>
              <span className="absolute top-4 left-4 px-2.5 py-1 bg-canvas/85 backdrop-blur-md border border-rule font-mono text-[11px] text-brand">
                <span className="text-accent">02</span> · {vca.timeline}
              </span>
              <span className="absolute bottom-4 right-5 font-mono text-[11px] text-ink-subtle">
                Zero Electron · Win32
              </span>
            </Link>

            <div className="p-5 sm:p-8 flex flex-col gap-5 sm:gap-6 flex-1 justify-between">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12.5px] text-ink-subtle mb-1">
                      {vca.categoryLabel}
                    </p>
                    <Link href={`/work/${vca.slug}`}>
                      <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[0.02em] leading-[0.88] text-ink group-hover:text-brand transition-colors">
                        {vca.title}
                      </h2>
                    </Link>
                  </div>
                  <Link
                    href={`/work/${vca.slug}`}
                    aria-label="Open VCA case study"
                    className="shrink-0 inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 border border-rule-strong text-ink-muted group-hover:text-accent group-hover:border-accent transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <p className="text-[14.5px] text-ink-muted leading-relaxed">
                  Local-first native Rust Windows automation agent pairing Moonshine/Parakeet ONNX STT, sub-ms intent parsing, COM STA UIA, and a Chrome MV3 Named Pipe bridge.
                </p>

                <div className="grid grid-cols-1 min-[390px]:grid-cols-3 gap-3 sm:gap-4 border-y border-rule py-4 font-mono">
                  <div>
                    <div className="text-[11px] text-ink-subtle">Parser p50</div>
                    <div className="text-[13px] sm:text-[14px] font-medium text-ink">0.0075 ms</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-ink-subtle">3s ONNX STT</div>
                    <div className="text-[13px] sm:text-[14px] font-medium text-ink">144.17 ms</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-ink-subtle">Cargo Tests</div>
                    <div className="text-[13px] sm:text-[14px] font-medium text-brand">414 passed</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-[12.5px] text-ink-muted">
                  {STACK_TAGS[vca.slug].map((t) => (
                    <TechBadge key={t} name={t} size={13} />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-rule text-[13.5px]">
                <Link
                  href={`/work/${vca.slug}`}
                  className="link-underline inline-flex items-center gap-1.5 font-medium text-ink hover:text-brand transition-colors"
                >
                  <span>Systems case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                </Link>
                <a
                  href={vca.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-subtle hover:text-ink transition-colors"
                >
                  <SocialIcon brand="github" size={14} />
                  <span>Source</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Remaining 4 Systems — Clean Exhibition Rows */}
        <div className="space-y-2">
          <div className="timeline-branch-rule h-px w-full" aria-hidden="true" />
          <div className="divide-y divide-rule border-b border-rule">
            {remaining.map((project, idx) => (
              <article
                key={project.slug}
                className="group py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="block overflow-hidden rounded-lg border border-rule bg-surface/60 group-hover:border-accent/55 transition-colors p-3"
                  >
                    <ProjectCoverMotif motif={project.volumeMeta.motif} />
                  </Link>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif italic text-xl text-accent">
                        0{idx + 3}
                      </span>
                      <span className="text-[12.5px] text-ink-subtle">
                        {project.categoryLabel}
                      </span>
                    </div>
                    <span className="font-mono text-[11.5px] text-ink-subtle">
                      {project.timeline}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link href={`/work/${project.slug}`}>
                        <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-[0.02em] leading-[0.88] text-ink group-hover:text-brand transition-colors">
                          {project.title}
                        </h2>
                      </Link>
                      <p className="mt-2 text-[14.5px] text-ink-muted max-w-2xl leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={`Open ${project.title}`}
                      className="shrink-0 inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 border border-rule-strong text-ink-muted group-hover:text-accent group-hover:border-accent transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-rule/80">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-ink-muted">
                      {STACK_TAGS[project.slug]?.map((t) => (
                        <TechBadge key={t} name={t} size={13} />
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-[13px] text-ink-subtle shrink-0">
                      <Link
                        href={`/work/${project.slug}`}
                        className="link-underline text-ink hover:text-brand font-medium transition-colors"
                      >
                        Details
                      </Link>
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-ink transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live</span>
                        </a>
                      )}
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-ink transition-colors"
                        aria-label={`${project.title} GitHub`}
                      >
                        <SocialIcon brand="github" size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
