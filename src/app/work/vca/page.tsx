import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { vca } from "@/data/projects";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import { VcaInteractiveInspector } from "@/components/projects/VcaInteractiveInspector";
import { generateSoftwareApplicationJsonLd } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VCA — Voice Controlled Actions · Systems & AI Agent Case Study",
  description:
    "AI-powered autonomous desktop and browser agent engineered in native Rust for Windows 11 x64—pairing Silero VAD, Moonshine/Parakeet ONNX speech recognition, sub-millisecond deterministic parsing, COM UIA, Chrome MV3 CDP, and local Ollama/llama-server reasoning.",
};

const AI_VS_SYSTEMS_MATRIX = [
  {
    component: "Silero VAD v4",
    classification: "Applied ML (CPU ONNX)",
    role: "ML-based voice activity detection & onset/hangover trimming (1.81 MB model)",
  },
  {
    component: "Moonshine INT8",
    classification: "Applied ML (CPU ONNX)",
    role: "Neural speech recognition default for fast local transcription (~63–144 ms p50)",
  },
  {
    component: "NVIDIA Parakeet TDT 0.6B v3",
    classification: "Applied ML (CPU ONNX)",
    role: "High-accuracy local INT8 transducer speech recognition via dynamic ONNX Runtime",
  },
  {
    component: "Ollama / llama-server",
    classification: "Local LLM Inference",
    role: "Optional constrained JSON reasoning (Ollama on AMD Radeon iGPU at 26.3 tok/s; llama-server CPU GGUF at 10.9 tok/s)",
  },
  {
    component: "Intent Resolution",
    classification: "Deterministic Systems",
    role: "Pure-Rust NL parser (0.0075 ms warm p50) + ReferenceResolver handle ordinary commands with zero LLM call",
  },
  {
    component: "Win32 UI Automation",
    classification: "Native OS Systems",
    role: "Isolated COM STA worker (vca-uia-sta) + pre-input HWND, PID, and UIPI elevation verification",
  },
  {
    component: "Chrome MV3 CDP Bridge",
    classification: "Browser Systems",
    role: "Extension-backed Native Messaging Named Pipe transport with same-chat tab reuse and incognito isolation",
  },
  {
    component: "SafetyPolicy Engine",
    classification: "Authoritative Guardrail",
    role: "Non-bypassable Risk Matrix (Safe / Confirm / Blocked) + UntrustedDataGuard boundary in Rust",
  },
];

const AGENT_PILLARS = [
  {
    step: "01",
    name: "Perception",
    summary:
      "Listens over non-blocking WASAPI ring buffers, trims speech via Silero VAD v4, and converts utterances into text using local ONNX neural speech models.",
  },
  {
    step: "02",
    name: "Understanding",
    summary:
      "Routes ordinary and compound commands through a 0.0075 ms warm deterministic parser first, escalating only ambiguous utterances to optional local LLM reasoning.",
  },
  {
    step: "03",
    name: "Decision-making",
    summary:
      "Evaluates every proposed action inside a central Rust SafetyPolicy to determine what executes directly, demands workflow-bound confirmation, or is hard-blocked.",
  },
  {
    step: "04",
    name: "Execution",
    summary:
      "Dispatches verified actions natively through Win32 APIs, an isolated COM STA UIA worker, and a Chrome MV3 Named Pipe chrome.debugger bridge.",
  },
  {
    step: "05",
    name: "Resource Optimization",
    summary:
      "Designed for shared-memory CPU-first hardware (Ryzen 5 4600G, 16 GB DDR4) with zero Electron overhead and runtime model Load / Offload controls.",
  },
];

const PIPELINE_TEN_STAGES = [
  {
    stage: "01",
    name: "Audio Capture",
    budget: "< 20 ms drain",
    detail: "cpal WASAPI (48 kHz native) -> lock-free BoundedAudioRing -> rubato FFT resample to 16 kHz mono.",
  },
  {
    stage: "02",
    name: "End-of-Utterance",
    budget: "< 1 ms PTT + < 15 ms VAD",
    detail: "WH_KEYBOARD_LL push-to-talk key-up (with active-only GetAsyncKeyState watchdog) + Silero VAD v4 trimming.",
  },
  {
    stage: "03",
    name: "Neural Speech Transcription",
    budget: "144.17 ms p50 (~3s)",
    detail: "Dedicated vca-speech-worker running Moonshine INT8 or NVIDIA Parakeet TDT 0.6B v3 on CPU ONNX Runtime (4 threads).",
  },
  {
    stage: "04",
    name: "Intent Resolution",
    budget: "0.0075 ms p50 warm",
    detail: "Pure-Rust DeterministicParser resolves desktop, compound, Turn-2 AI, and incognito clauses without waking an LLM.",
  },
  {
    stage: "05",
    name: "Contextual Reference Resolution",
    budget: "0.0142 ms p50",
    detail: "Bounded TaskContext + ReferenceResolver resolve 'use Edge instead' corrections and ambiguous target clarifications.",
  },
  {
    stage: "06",
    name: "Optional Local LLM Fallback",
    budget: "Unresolved only",
    detail: "Loopback Ollama (AMD Radeon iGPU) or llama-server (CPU AVX2 GGUF) emits deny_unknown_fields ActionProposal JSON.",
  },
  {
    stage: "07",
    name: "Safety Policy & Dictation Gate",
    budget: "< 1 ms validation",
    detail: "Rust SafetyPolicy classifies Safe / Confirm / Blocked; DictationMode isolates literal text with zero auto-submit.",
  },
  {
    stage: "08",
    name: "Execution & Cancellation Engine",
    budget: "< 5 ms dispatch",
    detail: "ExecutionEngine stamps ActionId, CancellationToken, and generation counter so mid-flight Stop/edits abort cleanly.",
  },
  {
    stage: "09",
    name: "Native OS & Chrome Dispatch",
    budget: "Stage 4→8 < 200 ms",
    detail: "Dispatches ShellExecuteExW, per-char UTF-16 SendInput, COM STA UIA patterns, or Chrome Named Pipe CDP commands.",
  },
  {
    stage: "10",
    name: "Target & Readiness Verification",
    budget: "< 20–50 ms confirm",
    detail: "Post-dispatch validation verifies GetForegroundWindow, PID/UIPI level, editable UIA controls, or CDP DOM targets.",
  },
];

const RISK_MATRIX = [
  {
    tier: "Safe · Auto-Execute",
    tone: "text-success",
    examples:
      "OpenApplication, FocusApplication, SearchWeb, NavigateBrowser, TypeText (verified target), SubmitPrompt (explicit instruction), Enter/ExitDictation, CancelTask",
  },
  {
    tier: "Confirm · Workflow Modal",
    tone: "text-brand",
    examples:
      "Delete non-project files, OverwriteFile, ExternalPurchaseOrSend, CloseApplication (when enabled) — strictly bound to (workflow_id, generation)",
  },
  {
    tier: "Blocked · Hard Rejected",
    tone: "text-danger",
    examples:
      "Arbitrary cmd.exe shell commands, DeletePath inside registered project folders, security/UAC tampering, Runtime.evaluate arbitrary CDP JavaScript",
  },
];

export default function VcaCaseStudy() {
  const jsonLd = generateSoftwareApplicationJsonLd({
    name: "VCA — Voice Controlled Actions",
    headline: vca.headline,
    description: vca.description,
    url: vca.links.github,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Windows 11 x64",
  });

  return (
    <article className="py-12 sm:py-16 lg:py-20 bg-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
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
            <span className="text-brand font-medium">{vca.categoryLabel}</span>
            {vca.secondaryDiscipline && (
              <>
                <span className="text-rule-strong"> · </span>
                <span className="text-ink-muted font-medium">
                  {vca.secondaryDiscipline}
                </span>
              </>
            )}
            <span className="text-rule-strong"> / </span>
            <span className="text-ink-subtle">{vca.timeline}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.035em] text-ink">
            VCA — Voice Controlled Actions
          </h1>

          <p className="font-serif text-xl sm:text-2xl text-brand">
            {vca.headline}
          </p>

          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-3xl">
            {vca.summary} {vca.description}
          </p>

          <ProjectTechStrip
            technologies={[
              "Rust",
              "Win32 / COM UIA",
              "ONNX Runtime (CPU)",
              "Chrome MV3 / CDP",
              "WebSockets",
              ...vca.stack.database,
              ...vca.stack.infrastructure,
            ]}
          />

          {/* Verified Release Measurements — Parser vs STT vs Automated Test Suite clearly separated */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-rule rounded-[6px] divide-y md:divide-y-0 md:divide-x divide-rule bg-surface">
            {vca.metrics?.map((m) => (
              <div key={m.label} className="p-5 font-mono space-y-1.5">
                <div className="text-[0.70rem] text-ink-subtle uppercase tracking-wider">
                  {m.label}
                </div>
                <div className="text-lg sm:text-xl font-semibold text-ink">
                  {m.after}
                </div>
                <div className="text-xs text-brand font-medium">
                  {m.highlight}
                </div>
                <p className="text-[0.72rem] font-sans text-ink-muted leading-relaxed pt-1">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
            <a
              href={vca.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-5 py-3 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[44px]"
            >
              <span>View GitHub Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <span className="px-3.5 py-2.5 border border-rule rounded-[4px] bg-surface text-ink-muted">
              Windows 11 x64 Native · Ryzen 5 4600G Target · Zero Electron / Python
            </span>
          </div>
        </header>

        {/* AI Agents + Applied ML vs Native Systems Breakdown */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <div className="font-mono text-xs text-accent font-semibold">
                01 / AI &amp; Systems Positioning
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                Applied AI where it helps, deterministic systems everywhere else
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              <p>{vca.sections.overview}</p>
              <p>{vca.sections.theProblem}</p>
              <div className="border-l-2 border-brand pl-4 py-1 text-xs sm:text-sm font-mono text-ink bg-surface-muted/50 rounded-r-[4px]">
                Scope Distinction: VCA is an Applied AI &amp; Systems Engineering project integrating pre-trained ONNX speech models (Silero, Moonshine, Parakeet) and local LLMs (Ollama / llama-server)—not training custom foundation model weights.
              </div>
            </div>
          </div>

          {/* Table: Where AI runs vs Native Engineering */}
          <div className="border border-rule rounded-[6px] bg-surface overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-rule font-mono text-[0.70rem] uppercase tracking-wider text-ink-subtle bg-surface-muted/40">
                  <th className="py-3 px-4 font-semibold">Component</th>
                  <th className="py-3 px-4 font-semibold">Classification</th>
                  <th className="py-3 px-4 font-semibold">Responsibility in VCA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule text-xs sm:text-sm">
                {AI_VS_SYSTEMS_MATRIX.map((row) => (
                  <tr key={row.component}>
                    <td className="py-3 px-4 font-mono font-semibold text-ink whitespace-nowrap">
                      {row.component}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-brand whitespace-nowrap">
                      {row.classification}
                    </td>
                    <td className="py-3 px-4 text-ink-muted leading-relaxed">
                      {row.role}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5-Pillar Agent Model */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-rule rounded-[6px] divide-y sm:divide-y-0 sm:divide-x divide-rule bg-surface">
            {AGENT_PILLARS.map((pillar) => (
              <div key={pillar.step} className="p-4 space-y-2">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-accent font-semibold">{pillar.step}</span>
                  <span className="text-ink font-semibold">{pillar.name}</span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Full 10-Stage Visual Execution Pipeline */}
        <section className="space-y-8 border-t border-rule pt-12">
          <div className="space-y-2 max-w-3xl">
            <div className="font-mono text-xs text-accent font-semibold">
              02 / 10-Stage Local Execution Pipeline
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              End-to-end architecture from WASAPI audio to verified Win32 &amp; Chrome dispatch
            </h2>
          </div>

          <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-3xl">
            {vca.sections.whatIBuilt} Note the critical benchmark boundary: the <span className="font-mono text-ink">0.0075 ms p50</span> metric isolates Stage 04 warm intent parsing; Stage 03 speech inference (<span className="font-mono text-ink">144.17 ms p50</span> for ~3s audio) and OS readiness are measured and reported separately.
          </p>

          <VcaInteractiveInspector />

          <div className="border border-rule rounded-[6px] bg-surface divide-y divide-rule">
            {PIPELINE_TEN_STAGES.map((item) => (
              <div
                key={item.stage}
                className="p-4 sm:px-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
              >
                <div className="md:col-span-1 font-mono text-xs text-accent font-semibold">
                  Stage {item.stage}
                </div>
                <div className="md:col-span-3 text-sm font-semibold text-ink">
                  {item.name}
                </div>
                <div className="md:col-span-2 font-mono text-[0.72rem] text-brand font-medium">
                  {item.budget}
                </div>
                <div className="md:col-span-6 font-mono text-xs text-ink-muted leading-relaxed">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architectural Pivots */}
        <section className="space-y-8 border-t border-rule pt-12">
          <div className="space-y-2 max-w-3xl">
            <div className="font-mono text-xs text-accent font-semibold">
              03 / Architectural Decisions
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              Engineering constraints solved on CPU-first Windows 11 hardware
            </h2>
          </div>

          <div className="divide-y divide-rule border-y border-rule">
            {vca.architectureDecisions?.map((d) => (
              <div
                key={d.number}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-2 font-mono text-xs text-accent font-semibold">
                  Decision {d.number}
                </div>
                <div className="md:col-span-5 space-y-1.5">
                  <div className="font-mono text-[0.68rem] uppercase text-danger font-medium">
                    Constraint
                  </div>
                  <h3 className="text-sm font-semibold text-ink">{d.problem}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">{d.impact}</p>
                </div>
                <div className="md:col-span-5 space-y-1.5">
                  <div className="font-mono text-[0.68rem] uppercase text-success font-medium">
                    Design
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

        {/* Verification Matrix & Safety Perimeter */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-rule pt-12">
          <div className="lg:col-span-4 space-y-2">
            <div className="font-mono text-xs text-accent font-semibold">
              04 / Safety &amp; Verification Gates
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              Authoritative Rust SafetyPolicy &amp; Reproducible Gates
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2 text-sm text-ink-muted leading-relaxed">
              <p>{vca.sections.architecture}</p>
              <p>{vca.sections.dataAndSecurity}</p>
            </div>

            {/* Verification breakdown separating Tests vs Clippy vs Local LLM Backends */}
            <div className="border border-rule rounded-[6px] bg-surface p-5 space-y-3 font-mono text-xs">
              <div className="text-[0.70rem] uppercase tracking-wider text-ink-subtle font-semibold">
                Independent Verification &amp; Acceleration Telemetry (Ryzen 5 4600G, Release)
              </div>
              <ul className="space-y-2 text-ink-muted leading-relaxed">
                <li>
                  <strong className="text-ink">Automated Test Suite (cargo test -j 2):</strong>{" "}
                  414 passed, 0 failed across unit &amp; integration binaries (10 opt-in live hardware tests ignored by default).
                </li>
                <li>
                  <strong className="text-ink">Static Analysis (cargo clippy &amp; rustfmt):</strong>{" "}
                  cargo clippy --all-targets -- -D warnings passed with 0 warnings; cargo fmt --all -- --check passed with 0 diffs.
                </li>
                <li>
                  <strong className="text-ink">Local LLM Option A — Ollama Local Server (AMD Radeon iGPU):</strong>{" "}
                  Tested with q35-2b-igpu:latest (52-case eval): warm TTFT p50 = 602.0 ms, full JSON p50 = 1,786.8 ms, 26.3 tok/s.
                </li>
                <li>
                  <strong className="text-ink">Local LLM Option B — llama-server (CPU AVX2, 4 Threads):</strong>{" "}
                  Tested with Qwen3-4B-Q4_K_M GGUF (52-case eval): warm TTFT p50 = 875.1 ms, full JSON p50 = 4,037.2 ms, 10.9 tok/s.
                </li>
              </ul>
            </div>

            <div className="border border-rule rounded-[6px] bg-surface divide-y divide-rule">
              {RISK_MATRIX.map((row) => (
                <div key={row.tier} className="p-4 space-y-1">
                  <div className={`font-mono text-xs font-semibold uppercase tracking-wider ${row.tone}`}>
                    {row.tier}
                  </div>
                  <p className="font-mono text-xs text-ink-muted leading-relaxed">
                    {row.examples}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 pt-2">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                Key Takeaways
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {vca.sections.whatILearned}
              </p>
            </div>
          </div>
        </section>

        <footer className="border-t border-rule pt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
          <Link href="/work" className="text-ink-muted hover:text-ink">
            ← Return to Selected Work
          </Link>
          <a
            href={vca.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand font-medium hover:underline inline-flex items-center gap-1"
          >
            <span>Open VCA on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </article>
  );
}
