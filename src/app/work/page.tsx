import Image from "next/image";
import Link from "next/link";
import { allProjects, bharatEnterprise, vca } from "@/data/projects";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selected Work & Systems",
  description:
    "Five software systems spanning a pharmaceutical billing SaaS, a native Rust Windows automation agent, an organization contribution ledger, a personal finance tracker, and an academic event platform.",
};

export default function WorkPage() {
  const webApplications = allProjects.filter(
    (p) => p.slug !== "bharat-enterprise" && p.slug !== "vca"
  );

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-canvas">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Header — Clean Direct Title */}
        <header className="space-y-4 border-b border-rule pb-8">
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-ink">
            Selected Work
          </h1>
          <p className="text-base sm:text-lg text-ink-muted max-w-3xl leading-relaxed">
            Five software systems spanning a pharmaceutical billing SaaS, a native Rust Windows automation agent, an organization contribution ledger, a personal finance tracker, and an academic event platform.
          </p>
        </header>

        {/* Flagship Pillar 01: Bharat Enterprise */}
        <article className="border-b border-rule pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-ink-subtle">
                <span className="text-brand font-semibold">
                  {bharatEnterprise.categoryLabel}
                </span>
                <span>{bharatEnterprise.timeline}</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
                  {bharatEnterprise.title}
                </h2>
                <p className="text-lg font-medium text-brand">
                  {bharatEnterprise.headline}
                </p>
              </div>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {bharatEnterprise.summary} {bharatEnterprise.description}
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-rule py-4 font-mono">
                <div>
                  <div className="text-[0.68rem] text-ink-subtle">Ageing Payload</div>
                  <div className="text-sm sm:text-base font-semibold text-ink">
                    ~2.3 MB → ~5 KB
                  </div>
                </div>
                <div>
                  <div className="text-[0.68rem] text-ink-subtle">Cold Ledger</div>
                  <div className="text-sm sm:text-base font-semibold text-ink">
                    128.38 → 34.64 ms
                  </div>
                </div>
                <div>
                  <div className="text-[0.68rem] text-ink-subtle">Paginated</div>
                  <div className="text-sm sm:text-base font-semibold text-ink">
                    56.01 → 23.02 ms
                  </div>
                </div>
              </div>

              <ProjectTechStrip
                technologies={[
                  ...bharatEnterprise.stack.frontend,
                  ...bharatEnterprise.stack.backend.slice(0, 3),
                  ...bharatEnterprise.stack.database.slice(0, 2),
                ]}
              />

              <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
                <Link
                  href="/work/bharat-enterprise"
                  className="btn-tactile inline-flex items-center justify-center px-4 py-2.5 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[44px]"
                >
                  Read Case Study
                </Link>
                {bharatEnterprise.links.live && (
                  <a
                    href={bharatEnterprise.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-brand font-medium min-h-[40px]"
                  >
                    Live App
                  </a>
                )}
                <a
                  href={bharatEnterprise.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-ink-muted hover:text-ink min-h-[40px]"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Link
                href="/work/bharat-enterprise"
                className="block rounded-[6px] overflow-hidden border border-rule-strong shadow-plate image-window plate-sheen"
              >
                <Image
                  src={bharatEnterprise.screenshots![0].src}
                  alt={bharatEnterprise.screenshots![0].alt}
                  width={2880}
                  height={1800}
                  priority
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 1024px) 100vw, 620px"
                />
              </Link>
              <p className="mt-3 font-mono text-xs text-ink-subtle">
                Bharat Enterprise — Executive Dashboard
              </p>
            </div>
          </div>
        </article>

        {/* Flagship Pillar 02: VCA */}
        <article className="border-b border-rule pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-ink-subtle">
                <span className="text-brand font-semibold">
                  {vca.categoryLabel}
                </span>
                <span>{vca.timeline}</span>
              </div>

              <div className="space-y-1.5">
                <div className="font-mono text-xs text-ink-muted">
                  {vca.secondaryDiscipline}
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
                  {vca.title} — Voice Controlled Actions
                </h2>
                <p className="text-lg font-medium text-brand">
                  {vca.headline}
                </p>
              </div>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {vca.summary} {vca.description}
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-rule py-4 font-mono">
                <div>
                  <div className="text-[0.68rem] text-ink-subtle">Warm Parser</div>
                  <div className="text-sm sm:text-base font-semibold text-ink">
                    0.0075 ms p50
                  </div>
                </div>
                <div>
                  <div className="text-[0.68rem] text-ink-subtle">ONNX 3s STT</div>
                  <div className="text-sm sm:text-base font-semibold text-ink">
                    144.17 ms p50
                  </div>
                </div>
                <div>
                  <div className="text-[0.68rem] text-ink-subtle">Cargo Tests</div>
                  <div className="text-sm sm:text-base font-semibold text-success">
                    414 passed
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs">
                <Link
                  href="/work/vca"
                  className="btn-tactile inline-flex items-center justify-center px-4 py-2.5 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[44px]"
                >
                  Read Systems Case Study
                </Link>
                <a
                  href={vca.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-ink-muted hover:text-ink min-h-[40px]"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-rule lg:pl-10 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-rule pb-6 text-xs">
                <div className="space-y-1">
                  <div className="font-mono text-brand font-semibold">
                    AI Models Integrated
                  </div>
                  <p className="text-ink-muted leading-relaxed">
                    Silero VAD v4 (ML VAD), Moonshine INT8 &amp; Parakeet TDT ONNX (CPU STT), plus optional Ollama (AMD Radeon iGPU) / llama-server (CPU GGUF).
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="font-mono text-ink font-semibold">
                    Deterministic Systems
                  </div>
                  <p className="text-ink-muted leading-relaxed">
                    Sub-ms NL intent parser, authoritative Rust SafetyPolicy, COM STA UIA worker, Chrome MV3 Named Pipe bridge, and Win32 GDI shell.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-xs font-mono text-ink">
                {vca.features.map((feat) => (
                  <span key={feat}>{feat}</span>
                ))}
              </div>

              <ProjectTechStrip
                technologies={[
                  "Rust",
                  "Win32 / COM UIA",
                  "ONNX Runtime (CPU)",
                  "Chrome MV3 / CDP",
                  "Ollama Local Server (Radeon iGPU)",
                  "llama-server (CPU GGUF)",
                ]}
              />
            </div>
          </div>
        </article>

        {/* Remaining Web Applications */}
        <div className="divide-y divide-rule border-b border-rule">
          {webApplications.map((project, idx) => (
            <article
              key={project.slug}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4 space-y-2.5">
                <div className="flex items-baseline gap-3 font-mono text-xs">
                  <span className="text-accent font-semibold">
                    {`0${idx + 3}`}
                  </span>
                  <span
                    className={
                      project.category === "academic"
                        ? "text-accent font-medium"
                        : "text-ink-muted"
                    }
                  >
                    {project.categoryLabel}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink">
                  {project.title}
                </h2>
                <p className="text-sm font-mono text-brand">{project.headline}</p>
                <p className="font-mono text-xs text-ink-subtle">
                  {project.timeline} ({project.role})
                </p>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <p className="text-sm sm:text-base text-ink leading-relaxed">
                  {project.summary}
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {project.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs font-mono text-ink py-3 border-y border-rule">
                  {project.features.map((feat) => (
                    <span key={feat}>{feat}</span>
                  ))}
                </div>

                <ProjectTechStrip
                  technologies={[
                    ...project.stack.frontend.slice(0, 4),
                    ...project.stack.backend.slice(0, 3),
                    ...project.stack.database.slice(0, 2),
                  ]}
                />

                <div className="flex flex-wrap items-center gap-5 pt-1 font-mono text-xs">
                  <Link
                    href={`/work/${project.slug}`}
                    className="link-underline text-ink font-semibold hover:text-brand min-h-[36px]"
                  >
                    Read Case Study
                  </Link>
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-brand min-h-[36px]"
                    >
                      Live Deployment
                    </a>
                  )}
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-ink-muted hover:text-ink min-h-[36px]"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
