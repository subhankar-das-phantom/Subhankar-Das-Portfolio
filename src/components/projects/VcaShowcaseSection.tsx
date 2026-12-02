import Link from "next/link";
import { vca } from "@/data/projects";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import { VcaInteractiveInspector } from "@/components/projects/VcaInteractiveInspector";

const AGENT_PILLARS = [
  {
    name: "Perception",
    detail: "WASAPI ring buffer → Silero VAD v4 → ONNX neural STT (Moonshine & Parakeet TDT)",
  },
  {
    name: "Understanding",
    detail: "0.0075 ms warm deterministic parser first; ambiguous clauses escalate to local LLM",
  },
  {
    name: "Decision-making",
    detail: "Authoritative Rust SafetyPolicy gates Safe, workflow-Confirm, and Blocked actions",
  },
  {
    name: "Execution",
    detail: "Isolated Win32 COM STA UIA + Chrome MV3 Named Pipe bridge with incognito isolation",
  },
  {
    name: "Resource Optimization",
    detail: "CPU-first Ryzen 5 4600G budget (16 GB shared RAM), zero Electron/Python, Model Offload",
  },
];

export function VcaShowcaseSection() {
  return (
    <section
      id="vca-systems"
      className="py-20 sm:py-28 border-b border-rule bg-surface-muted/35"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Header — Clean Typography, Zero Colored Left Borders */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-rule pb-10">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-xs text-ink-subtle">
              <span className="text-brand font-medium">{vca.categoryLabel}</span>
              {vca.secondaryDiscipline && <span>{vca.secondaryDiscipline}</span>}
              <span>{vca.timeline}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.038em] leading-[1.03] text-ink">
              VCA — Voice Controlled Actions
            </h2>

            <p className="text-lg sm:text-xl text-brand font-medium tracking-[-0.015em]">
              {vca.headline}
            </p>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-3xl">
              Built in native Rust for Windows 11 x64 around 16 GB shared-memory hardware (AMD Ryzen 5 4600G). Integrates local ONNX speech recognition and optional Ollama or llama-server inference only when commands cannot resolve deterministically in sub-millisecond Rust.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <Link
                href="/work/vca"
                className="btn-tactile inline-flex items-center justify-center px-4 py-2.5 text-xs font-mono font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[44px]"
              >
                Systems &amp; AI Case Study
              </Link>
              <a
                href={vca.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center px-4 py-2.5 text-xs font-mono font-medium bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] min-h-[44px]"
              >
                GitHub Repo
              </a>
            </div>
            <span className="font-mono text-xs text-ink-subtle">
              Applied ML Integration + Win32 Systems
            </span>
          </div>
        </div>

        {/* Interactive 10-Stage Local Pipeline & SafetyPolicy Flow */}
        <VcaInteractiveInspector compact />

        {/* Open Hairline Engineering Columns (No Card Wrapping) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-mono text-xs font-semibold text-ink">
                Autonomous Agent Architecture (5 Pillars)
              </h3>
              <span className="font-mono text-xs text-ink-subtle">
                Zero Python / Electron / SQLite
              </span>
            </div>

            <div className="divide-y divide-rule border-y border-rule">
              {AGENT_PILLARS.map((pillar, index) => (
                <div
                  key={pillar.name}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-4 font-mono text-xs font-semibold text-ink">
                    <span className="text-brand mr-2.5">{`0${index + 1}`}</span>
                    <span>{pillar.name}</span>
                  </div>
                  <div className="sm:col-span-8 text-xs sm:text-[0.82rem] text-ink-muted leading-relaxed">
                    {pillar.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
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

          <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10 space-y-4">
            <h3 className="font-mono text-xs font-semibold text-ink">
              Measured Benchmarks &amp; Verification (Release)
            </h3>

            <div className="divide-y divide-rule border-y border-rule">
              {vca.metrics?.map((m) => (
                <div key={m.label} className="py-4 space-y-1">
                  <div className="flex items-baseline justify-between gap-2 font-mono">
                    <span className="text-[0.68rem] uppercase tracking-wider text-ink-subtle">
                      {m.label}
                    </span>
                    <span className="text-xs font-medium text-brand">
                      {m.highlight}
                    </span>
                  </div>
                  <div className="font-mono text-lg font-semibold text-ink">
                    {m.after}
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {m.detail}
                  </p>
                </div>
              ))}
              <div className="py-4 font-mono text-xs text-ink-muted leading-relaxed">
                <strong className="text-ink">Static Analysis (Separate Gate):</strong>{" "}
                cargo clippy --all-targets -j 2 -- -D warnings passed with 0 warnings; cargo fmt --all -- --check passed with 0 diffs.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
