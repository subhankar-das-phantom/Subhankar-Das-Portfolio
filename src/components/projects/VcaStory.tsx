"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { vca } from "@/data/projects";
import { VcaInteractiveInspector } from "@/components/projects/VcaInteractiveInspector";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import {
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
} from "@/components/motion/MotionReveal";

export function VcaStory({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="vca-case-study"
      className="theme-charcoal material-graphite-mineral scroll-mt-20 py-20 sm:py-28 border-b border-rule text-[#ECEAE2]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 space-y-20 sm:space-y-24">
        {/* FRAME 04 HEADER VIEWPORT — Matte Graphite & Mineral Concrete Workbench */}
        <MotionReveal yOffset={10}>
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-[#363B41] pb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-mono text-[#AFB4BC]">
              Case Study 02 / Native Systems &amp; Applied AI / {vca.timeline}
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[1.01] text-[#ECEAE2]">
              VCA — Voice Controlled Actions.
            </h2>
            <p className="text-xl sm:text-2xl text-[#DE8A5E] font-medium tracking-[-0.015em]">
              Local-first voice automation for Windows.
            </p>
            <p className="text-base sm:text-lg text-[#AFB4BC] leading-relaxed max-w-2xl">
              Engineered in pure Rust for Windows 11 x64 around CPU-first hardware (AMD Ryzen 5 4600G, 16 GB shared DDR4 RAM) with zero Electron, Python, or SQLite dependencies—pairing ONNX neural speech recognition, a deterministic fast path, optional local LLM fallback, Win32 COM STA UIA, and Chrome MV3 Named Pipe IPC beneath a non-bypassable SafetyPolicy.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            {/* Custom Signal Waveform Hero Visual */}
            <div className="p-4 rounded-[4px] border border-[#363B41] bg-[#272B2F]/90 shadow-paper">
              <svg
                viewBox="0 0 360 74"
                className="w-full h-16"
                role="img"
                aria-label="Acoustic waveform splitting into sub-millisecond Rust parser fast-path and Win32 execution channels"
              >
                {[12, 22, 38, 16, 44, 24, 30, 14, 26].map((h, i) => (
                  <rect
                    key={i}
                    x={8 + i * 9}
                    y={37 - h / 2}
                    width="4"
                    height={h}
                    rx="1.5"
                    fill={i % 3 === 0 ? "#DE8A5E" : "#78A8D8"}
                    className="waveform-bar"
                    style={{ animationDelay: `${i * 0.14}s` }}
                  />
                ))}
                <line x1="94" y1="37" x2="146" y2="37" stroke="#78A8D8" strokeWidth="1.5" className="signal-flow-line" />
                <rect x="146" y="18" width="94" height="38" rx="3" fill="none" stroke="#78A8D8" strokeWidth="1.3" />
                <text x="193" y="34" textAnchor="middle" fill="#ECEAE2" className="text-[8.5px] font-mono font-bold">
                  0.0075 ms Parse
                </text>
                <text x="193" y="47" textAnchor="middle" fill="#AFB4BC" className="text-[7px] font-mono">
                  Bypass LLM hop
                </text>
                <line x1="240" y1="37" x2="270" y2="37" stroke="#DE8A5E" strokeWidth="1.5" className="signal-flow-line" />
                <rect x="270" y="14" width="80" height="19" rx="2" fill="none" stroke="#4A5159" strokeWidth="1.1" />
                <text x="310" y="26" textAnchor="middle" fill="#ECEAE2" className="text-[7.5px] font-mono">COM STA UIA</text>
                <rect x="270" y="41" width="80" height="19" rx="2" fill="none" stroke="#4A5159" strokeWidth="1.1" />
                <text x="310" y="53" textAnchor="middle" fill="#ECEAE2" className="text-[7.5px] font-mono">MV3 Named Pipe</text>
              </svg>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              {compact && (
                <Link
                  href="/work/vca"
                  className="btn-tactile inline-flex items-center justify-center px-5 py-3 bg-[#DE8A5E] hover:bg-[#EAA27C] text-[#202326] rounded-[4px] font-semibold min-h-[44px]"
                >
                  Full systems case study
                </Link>
              )}
              <a
                href={vca.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-3 border border-[#4A5159] bg-[#272B2F] hover:bg-[#2F3439] text-[#ECEAE2] rounded-[4px] font-medium min-h-[44px]"
              >
                <span>GitHub repository</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>
        </MotionReveal>

        {/* FRAME 04A & 04D — INTERACTIVE PIPELINE + SAFETY POLICY + HARDWARE BUDGET */}
        <div className="space-y-6">
          <MotionReveal yOffset={10}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <div className="font-mono text-xs text-[#AFB4BC]">
                  04A &amp; 04D — Interactive Pipeline &amp; SafetyPolicy Gate
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#ECEAE2]">
                  Audio capture through native execution &amp; policy enforcement
                </h3>
              </div>
              <p className="lg:col-span-6 text-sm text-[#AFB4BC] leading-relaxed">
                Select any stage in the pipeline to highlight connected nodes, inspect Safe / Confirm / Blocked boundaries, or review the 16 GB DDR4 budget.
              </p>
            </div>
          </MotionReveal>

          <VcaInteractiveInspector compact={compact} />
        </div>

        {/* FRAME 04B & 04C — DETERMINISTIC VS LLM BRANCHING + NATIVE WINDOWS EXECUTION */}
        <MotionReveal yOffset={10}>
          <div className="border-t border-[#363B41] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* 04B Branching Diagram */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-1.5">
              <div className="font-mono text-xs text-[#AFB4BC]">
                04B — Deterministic vs. Local AI Reasoning
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#ECEAE2]">
                Never pay multi-second LLM latency for predictable commands
              </h3>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-4 rounded-[4px] border border-[#78A8D8]/50 bg-[#272B2F]/90 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[#78A8D8] font-semibold">
                  <span>PATH A — Deterministic Pure-Rust Fast Path</span>
                  <span>0.0075 ms warm p50 (--release)</span>
                </div>
                <p className="font-sans text-sm text-[#C2C7CF] leading-relaxed">
                  Handles application launches, compound browser clauses, Turn-2 AI prompts, contextual corrections (&quot;use Edge instead&quot;), and STT aliases via DeterministicParser + ReferenceResolver with zero GPU/LLM invocation.
                </p>
              </div>

              <div className="p-4 rounded-[4px] border border-dashed border-[#DE8A5E]/60 bg-[#272B2F]/90 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[#DE8A5E] font-semibold">
                  <span>PATH B — Optional Local LLM Reasoning</span>
                  <span>Unresolved utterances only</span>
                </div>
                <p className="font-sans text-sm text-[#C2C7CF] leading-relaxed">
                  Escalates only ambiguous non-dictation speech to Ollama (`q35-2b-igpu` on Radeon iGPU, 26.3 tok/s) or `llama-server` (`Qwen3-4B-Q4_K_M` on 4 CPU threads, 10.9 tok/s), strictly schema-constrained and validated by Rust SafetyPolicy.
                </p>
              </div>
            </div>
          </div>

          {/* 04C Native Execution Systems */}
          <div className="lg:col-span-6 lg:border-l lg:border-[#363B41] lg:pl-10 space-y-5">
            <div className="space-y-1.5">
              <div className="font-mono text-xs text-[#C2C7CF]">
                04C — Native Windows &amp; Browser Execution
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#ECEAE2]">
                COM STA isolation, focus verification &amp; Chrome MV3 bridge
              </h3>
            </div>

            <div className="divide-y divide-[#363B41] border-y border-[#363B41] text-sm">
              <div className="py-4 space-y-1.5">
                <div className="font-mono text-[13px] sm:text-xs text-[#DE8A5E] font-semibold">
                  COM STA Worker (`vca-uia-sta`)
                </div>
                <p className="text-[#C2C7CF] leading-relaxed">
                  All Windows UI Automation queries run on a dedicated STA thread behind bounded `sync_channel(16)` (never blocking Tokio or OpenApplication launch fast paths), paired with `GetForegroundWindow` + UIPI elevation checks prior to UTF-16 `SendInput`.
                </p>
              </div>
              <div className="py-4 space-y-1.5">
                <div className="font-mono text-[13px] sm:text-xs text-[#DE8A5E] font-semibold">
                  Chrome MV3 Extension + Named Pipe (`\\.\pipe\vca-chrome-bridge`)
                </div>
                <p className="text-[#C2C7CF] leading-relaxed">
                  Bridges `chrome.debugger` with 32 MiB framing and pinned extension ID (`reject_remote_clients(true)`), hard-blocks `Runtime.evaluate`, reuses existing ChatGPT/Gemini threads (`10.1 ms`), and isolates Incognito tabs from normal profiles.
                </p>
              </div>
            </div>
          </div>
        </div>
        </MotionReveal>

        {/* FRAME 04E — STRICTLY LABELED TELEMETRY & VERIFICATION */}
        <div className="border-t border-[#363B41] pt-12 space-y-6">
          <MotionReveal>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <div className="font-mono text-xs text-[#AFB4BC]">
                  04E — Performance &amp; Verification (Traceable to Source Benchmarks)
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#ECEAE2] mt-1">
                  Separating release microbenchmarks, hardware STT, live execution &amp; unit gates
                </h3>
              </div>
              <span className="font-mono text-xs text-[#9BA2AB]">
                AMD Ryzen 5 4600G / 16 GB DDR4 / Win11 x64
              </span>
            </div>
          </MotionReveal>

          <MotionStaggerGroup
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs"
            staggerDelay={0.055}
          >
            <MotionStaggerItem yOffset={8}>
              <div className="p-4 rounded-[4px] border border-[#363B41] bg-[#272B2F]/90 space-y-1.5 h-full">
                <div className="text-[#78A8D8]">--release / Bench (n = 24)</div>
                <div className="text-lg font-semibold text-[#ECEAE2]">0.0075 ms p50</div>
                <p className="font-sans text-[13.5px] sm:text-xs text-[#C2C7CF] leading-relaxed">
                  Warm pure-Rust DeterministicParser parse latency (max 0.0099 ms); strictly excludes audio/OS time.
                </p>
              </div>
            </MotionStaggerItem>

            <MotionStaggerItem yOffset={8}>
              <div className="p-4 rounded-[4px] border border-[#363B41] bg-[#272B2F]/90 space-y-1.5 h-full">
                <div className="text-[#78A8D8]">--release / ONNX STT (4T CPU)</div>
                <div className="text-lg font-semibold text-[#ECEAE2]">144.17 ms p50</div>
                <p className="font-sans text-[13.5px] sm:text-xs text-[#C2C7CF] leading-relaxed">
                  Moonshine Base INT8 + Silero VAD on ~3s clips (RTF 0.044); ~1s clips 63.20 ms p50; RSS 171.12 MB.
                </p>
              </div>
            </MotionStaggerItem>

            <MotionStaggerItem yOffset={8}>
              <div className="p-4 rounded-[4px] border border-[#363B41] bg-[#272B2F]/90 space-y-1.5 h-full">
                <div className="text-[#DE8A5E]">--release / Live Windows / Chrome</div>
                <div className="text-lg font-semibold text-[#ECEAE2]">93.44 ms UIA / 24.55 ms Launch</div>
                <p className="font-sans text-[13.5px] sm:text-xs text-[#C2C7CF] leading-relaxed">
                  Live Win32 Notepad ShellExecuteExW launch (n = 5) and COM STA Notepad discovery (n = 20); Chrome live ChatGPT reuse 10.1 ms.
                </p>
              </div>
            </MotionStaggerItem>

            <MotionStaggerItem yOffset={8}>
              <div className="p-4 rounded-[4px] border border-[#363B41] bg-[#272B2F]/90 space-y-1.5 h-full">
                <div className="text-[#52B888]">cargo test / Clippy / Fmt</div>
                <div className="text-lg font-semibold text-[#ECEAE2]">414 passed / 0 failed</div>
                <p className="font-sans text-[13.5px] sm:text-xs text-[#C2C7CF] leading-relaxed">
                  10 opt-in Windows hardware tests ignored by default (2 run live); 0 Clippy warnings (-- -D warnings).
                </p>
              </div>
            </MotionStaggerItem>
          </MotionStaggerGroup>

          <div className="pt-2">
            <ProjectTechStrip
              technologies={[
                "Rust",
                "Win32 / COM UIA",
                "ONNX Runtime (CPU)",
                "Chrome MV3 / CDP",
                "WebSockets",
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
