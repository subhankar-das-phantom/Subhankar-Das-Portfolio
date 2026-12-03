"use client";

import { useState, useRef, useEffect } from "react";
import { ShieldCheck, ShieldAlert, ShieldBan, Cpu, GitBranch, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

interface PipelineStageItem {
  stage: string;
  group: "Perception" | "Understanding" | "Decision & Execution";
  name: string;
  budget: string;
  subsystem: string;
  detail: string;
  bypassedByFastPath?: boolean;
}

const TEN_STAGES: PipelineStageItem[] = [
  {
    stage: "01",
    group: "Perception",
    name: "Audio Capture",
    budget: "< 20 ms drain",
    subsystem: "cpal + BoundedAudioRing + rubato",
    detail: "Captures native 48 kHz WASAPI audio inside a lock-free ring buffer and resamples via pure-Rust FFT to 16 kHz mono.",
  },
  {
    stage: "02",
    group: "Perception",
    name: "End-of-Utterance",
    budget: "< 1 ms PTT + < 15 ms VAD",
    subsystem: "WH_KEYBOARD_LL + Silero VAD v4",
    detail: "Hardware key-up event triggers immediate release (with 40 ms active-only watchdog); Silero VAD trims pre-roll and silence.",
  },
  {
    stage: "03",
    group: "Perception",
    name: "Neural Speech Recognition",
    budget: "144.17 ms p50 (~3s)",
    subsystem: "vca-speech-worker (CPU ONNX)",
    detail: "Runs Moonshine INT8 (default) or NVIDIA Parakeet TDT 0.6B v3 over bounded 4-thread CPU ONNX Runtime with zero CUDA.",
  },
  {
    stage: "04",
    group: "Understanding",
    name: "Deterministic Parser",
    budget: "0.0075 ms warm p50",
    subsystem: "DeterministicParser (pure Rust)",
    detail: "Matches desktop launches, compound clauses, Turn-2 AI prompts, and STT aliases directly in Rust—skipping Stage 06 LLM.",
  },
  {
    stage: "05",
    group: "Understanding",
    name: "Reference Resolution",
    budget: "0.0142 ms p50",
    subsystem: "TaskContext + ReferenceResolver",
    detail: "Resolves contextual corrections ('use Edge instead', 'do the same') or requests clarification when multiple targets fit.",
  },
  {
    stage: "06",
    group: "Understanding",
    name: "Optional Local LLM",
    budget: "Unresolved only",
    subsystem: "Ollama (Radeon iGPU) / llama-server (CPU)",
    detail: "Invoked only on ambiguous non-dictation speech; outputs strictly schema-constrained ActionProposal JSON.",
    bypassedByFastPath: true,
  },
  {
    stage: "07",
    group: "Decision & Execution",
    name: "SafetyPolicy & Dictation Gate",
    budget: "< 1 ms check",
    subsystem: "SafetyPolicy + UntrustedDataGuard",
    detail: "Classifies actions into Safe / Confirm / Blocked; isolates DictationMode as literal text with zero auto-submit.",
  },
  {
    stage: "08",
    group: "Decision & Execution",
    name: "Execution & Cancellation",
    budget: "< 5 ms dispatch",
    subsystem: "ExecutionEngine + TaskToken",
    detail: "Stamps SessionId, WorkflowId, ActionId, and generation counter so mid-flight Stop or corrections abort stale work cleanly.",
  },
  {
    stage: "09",
    group: "Decision & Execution",
    name: "Win32 UIA & Chrome MV3",
    budget: "Stage 4→8 < 200 ms",
    subsystem: "vca-uia-sta + Named Pipe Bridge",
    detail: "Dispatches ShellExecuteExW, per-char UTF-16 SendInput, COM STA UIA patterns, or Chrome chrome.debugger over Named Pipe.",
  },
  {
    stage: "10",
    group: "Decision & Execution",
    name: "Target Verification",
    budget: "< 20–50 ms verify",
    subsystem: "GetForegroundWindow + DOM / UIA Check",
    detail: "Confirms matching HWND/PID/UIPI elevation, editable control state, or active CDP tab identity cleanly after dispatch.",
  },
];

interface PolicyScenario {
  id: string;
  utterance: string;
  origin: string;
  guardCheck: string;
  verdict: "Safe" | "Confirm" | "Blocked";
  route: string;
  reason: string;
}

const POLICY_SCENARIOS: PolicyScenario[] = [
  {
    id: "safe-app",
    utterance: '"Open Chrome and go to GitHub"',
    origin: "Verified Voice / Deterministic Fast Path",
    guardCheck: "HTTP/HTTPS scheme verified · ApplicationRegistry target valid",
    verdict: "Safe",
    route: "Auto-Execute via ShellExecuteExW / Chrome MV3 Bridge",
    reason:
      "Read/launch/navigation actions inside registered bounds execute immediately without modal interruption or LLM wait.",
  },
  {
    id: "safe-dictation",
    utterance: '"Ask ChatGPT to summarize this release log"',
    origin: "Same-Chat AI Thread Continuation + Active Tab Check",
    guardCheck: "Non-elevated foreground / non-incognito tab verified; zero auto-submit leak",
    verdict: "Safe",
    route: "Type into nested composer via shallow DOM.describeNode + explicit Submit",
    reason:
      "Active ChatGPT/Gemini threads reuse directly (`10.1 ms` attach) while DictationMode keeps spoken text literal-only.",
  },
  {
    id: "confirm-modal",
    utterance: '"Click Don\'t Save" / Overwrite target file',
    origin: "Context-Dependent Destructive UI Interaction",
    guardCheck: "UntrustedDataGuard verifies clean accessible label (zero prompt injection)",
    verdict: "Confirm",
    route: "Halt -> WaitingForUser -> Native Win32 Confirmation Modal",
    reason:
      "High-destructive interactions require explicit Approve & Execute click pinned strictly to (workflow_id, generation, window_hwnd).",
  },
  {
    id: "blocked-shell",
    utterance: '"Run arbitrary cmd.exe script" / Runtime.evaluate JS',
    origin: "Model Proposal or Untrusted Webpage Injection",
    guardCheck: "Hard exclusion in ProposedActionKind + CdpClient arbitrary JS blocklist",
    verdict: "Blocked",
    route: "Hard Rejected at Validation Boundary — Zero Execution",
    reason:
      "Rust SafetyPolicy never allows cmd.exe interpolation, project folder deletes, UAC modifications, or Runtime.evaluate CDP injection.",
  },
];

export function VcaInteractiveInspector({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [viewMode, setViewMode] = useState<"pipeline" | "safety" | "hardware">("pipeline");
  const [activeStageIdx, setActiveStageIdx] = useState(3); // Default to Stage 04 (0.0075 ms fast-path inflection point)
  const [activePolicyIdx, setActivePolicyIdx] = useState(0);
  const [traceMode, setTraceMode] = useState<"idle" | "fast" | "llm">("idle");
  const stageRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const traceTimerRef = useRef<number | null>(null);
  const { isReduced, isMobile, adaptiveSpring } = useOptimizedAnimation();

  const stopTrace = () => {
    if (traceTimerRef.current !== null) {
      window.clearInterval(traceTimerRef.current);
      traceTimerRef.current = null;
    }
    setTraceMode("idle");
  };

  useEffect(() => {
    return () => {
      if (traceTimerRef.current !== null) window.clearInterval(traceTimerRef.current);
    };
  }, []);

  const runSignalTrace = (mode: "fast" | "llm") => {
    stopTrace();
    const hops = mode === "fast" ? [0, 1, 2, 3, 4, 6, 7, 8, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    setTraceMode(mode);
    setActiveStageIdx(hops[0]);
    let cursor = 0;

    traceTimerRef.current = window.setInterval(
      () => {
        cursor += 1;
        if (cursor >= hops.length) {
          stopTrace();
          return;
        }
        setActiveStageIdx(hops[cursor]);
      },
      isReduced ? 90 : 210
    );
  };

  const activeStage = TEN_STAGES[activeStageIdx];
  const activePolicy = POLICY_SCENARIOS[activePolicyIdx];

  // Upstream / Downstream connectivity highlighter (Direct Manipulation Node Graph)
  const isConnectedStage = (idx: number) => {
    if (idx === activeStageIdx) return "active";
    if (activeStageIdx === 3 && (idx === 2 || idx === 4 || idx === 6)) return "linked"; // Deterministic Parser links STT -> Ref -> Safety (bypasses LLM)
    if (Math.abs(idx - activeStageIdx) === 1) return "linked";
    return "idle";
  };

  const handleStageKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      next = (idx + 1) % TEN_STAGES.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      next = (idx - 1 + TEN_STAGES.length) % TEN_STAGES.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = TEN_STAGES.length - 1;
    } else {
      return;
    }
    stopTrace();
    setActiveStageIdx(next);
    stageRefs.current[next]?.focus();
  };

  return (
    <div className="border border-rule rounded-[6px] bg-surface shadow-paper overflow-hidden">
      {/* Mode Switcher Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-rule bg-surface-muted/40 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-ink font-semibold">
          {viewMode === "pipeline" ? (
            <GitBranch className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
          ) : viewMode === "safety" ? (
            <ShieldCheck className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
          ) : (
            <Cpu className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
          )}
          <span>
            {viewMode === "pipeline"
              ? "Interactive 10-Stage Local Execution Diagram"
              : viewMode === "safety"
              ? "Authoritative SafetyPolicy Decision Flow"
              : "CPU-First Hardware & Memory Budget (16 GB DDR4)"}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="VCA architecture inspection view"
          className="inline-flex flex-wrap border border-rule rounded-[4px] bg-canvas p-0.5 font-mono text-xs"
        >
          {(
            [
              { id: "pipeline", label: "10-Stage Pipeline" },
              { id: "safety", label: "SafetyPolicy Flow" },
              { id: "hardware", label: "Hardware Budget" },
            ] as const
          ).map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setViewMode(tab.id)}
                className={`relative px-3 py-1.5 rounded-[3px] transition-colors cursor-pointer min-h-[36px] ${
                  active ? "text-inverse-fg font-medium" : "text-ink-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={compact ? "vca-mode-pill-compact" : "vca-mode-pill-full"}
                    transition={isReduced ? { duration: 0.01 } : adaptiveSpring}
                    className="absolute inset-0 rounded-[3px] bg-brand"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
      {viewMode === "pipeline" ? (
        <motion.div
          key="view-pipeline"
          initial={isReduced ? false : { opacity: 0.72, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={isReduced ? undefined : { opacity: 0.72, y: -4 }}
          transition={{ duration: isReduced ? 0.01 : 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="p-4 sm:p-6 space-y-5"
        >
          {/* Desktop Arc Bypass Legend & Interactive Packet Simulator */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-[0.72rem] font-mono text-ink-subtle">
            <span>
              Click any node or run a live trace across Stages 01–10:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => runSignalTrace("fast")}
                className={`btn-tactile inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] border text-[0.70rem] cursor-pointer min-h-[34px] ${
                  traceMode === "fast"
                    ? "bg-brand-soft border-brand text-brand font-semibold"
                    : "bg-canvas border-rule text-ink hover:border-rule-strong"
                }`}
              >
                <Play className="w-3 h-3 text-brand" aria-hidden="true" />
                <span>{traceMode === "fast" ? "Tracing Fast Path..." : "Trace Fast Path (0.0075 ms)"}</span>
              </button>
              <button
                type="button"
                onClick={() => runSignalTrace("llm")}
                className={`btn-tactile inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] border text-[0.70rem] cursor-pointer min-h-[34px] ${
                  traceMode === "llm"
                    ? "bg-accent-soft border-accent text-accent font-semibold"
                    : "bg-canvas border-rule text-ink-muted hover:text-ink hover:border-rule-strong"
                }`}
              >
                <Play className="w-3 h-3 text-accent" aria-hidden="true" />
                <span>{traceMode === "llm" ? "Tracing LLM Hop..." : "Trace Local LLM Path"}</span>
              </button>
            </div>
          </div>

          {/* 10 Interactive Stage Nodes */}
          <div
            role="tablist"
            aria-label="VCA 10-stage local execution stages"
            className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2"
          >
            {TEN_STAGES.map((item, idx) => {
              const isSelected = idx === activeStageIdx;
              const conn = isConnectedStage(idx);
              return (
                <button
                  key={item.stage}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    stopTrace();
                    setActiveStageIdx(idx);
                  }}
                  onKeyDown={(e) => handleStageKeyDown(e, idx)}
                  className={`btn-tactile relative overflow-hidden text-left p-2.5 rounded-[4px] border font-mono cursor-pointer transition-colors min-h-[58px] flex flex-col justify-between ${
                    isSelected
                      ? "bg-brand-soft/65 border-brand text-ink"
                      : conn === "linked"
                      ? "bg-surface border-brand/50 text-ink"
                      : item.bypassedByFastPath
                      ? "bg-surface-muted/60 border-dashed border-rule-strong text-ink-muted hover:text-ink"
                      : "bg-canvas border-rule text-ink-muted hover:border-rule-strong hover:text-ink"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[0.68rem]">
                    <span
                      className={
                        isSelected ? "text-accent font-semibold" : "text-ink-subtle"
                      }
                    >
                      {item.stage}
                    </span>
                    {item.bypassedByFastPath && (
                      <span className="text-[0.60rem] uppercase text-ink-subtle">
                        Opt
                      </span>
                    )}
                  </div>
                  <div className="text-[0.72rem] font-semibold leading-tight text-ink line-clamp-2 pt-1">
                    {item.name}
                  </div>
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-brand origin-left transition-transform duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isSelected ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Selected Stage Specification Detail */}
          <div className="border border-rule rounded-[4px] bg-canvas p-4 sm:p-5">
            <AnimatePresence initial={false}>
              <motion.div
                key={activeStage.stage}
                initial={isReduced ? false : { opacity: 0.72, y: isMobile ? 2 : 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: isReduced ? 0.01 : isMobile ? 0.14 : 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-mono text-xs text-accent font-medium">
                      {`Stage ${activeStage.stage} — ${activeStage.group}`}
                    </div>
                    <div className="flex md:hidden items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          stopTrace();
                          setActiveStageIdx((i) => (i - 1 + TEN_STAGES.length) % TEN_STAGES.length);
                        }}
                        aria-label="Previous pipeline stage"
                        className="btn-tactile inline-flex items-center justify-center w-8 h-8 rounded-[3px] border border-rule bg-surface text-ink cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          stopTrace();
                          setActiveStageIdx((i) => (i + 1) % TEN_STAGES.length);
                        }}
                        aria-label="Next pipeline stage"
                        className="btn-tactile inline-flex items-center justify-center w-8 h-8 rounded-[3px] border border-rule bg-surface text-ink cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-base sm:text-lg font-semibold text-ink">
                    {activeStage.name}
                  </div>
                  <div className="font-mono text-xs text-brand font-medium">
                    {activeStage.budget}
                  </div>
                </div>

                <div className="md:col-span-8 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-ink font-medium">
                    <Cpu className="w-3.5 h-3.5 text-ink-subtle" aria-hidden="true" />
                    <span>{activeStage.subsystem}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {activeStage.detail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      ) : viewMode === "safety" ? (
        <motion.div
          key="view-safety"
          initial={isReduced ? false : { opacity: 0.72, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={isReduced ? undefined : { opacity: 0.72, y: -4 }}
          transition={{ duration: isReduced ? 0.01 : 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="p-4 sm:p-6 space-y-5"
        >
          <div className="text-xs font-mono text-ink-subtle">
            Select an action scenario to trace how UntrustedDataGuard &amp; Rust SafetyPolicy classify risk before OS/browser execution:
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {POLICY_SCENARIOS.map((sc, idx) => {
              const isSelected = idx === activePolicyIdx;
              const verdictColor =
                sc.verdict === "Safe"
                  ? "text-success"
                  : sc.verdict === "Confirm"
                  ? "text-brand"
                  : "text-danger";

              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setActivePolicyIdx(idx)}
                  aria-pressed={isSelected}
                  className={`btn-tactile text-left p-3.5 rounded-[4px] border cursor-pointer transition-colors min-h-[68px] flex flex-col justify-between gap-2 ${
                    isSelected
                      ? "bg-brand-soft/45 border-brand"
                      : "bg-canvas border-rule hover:border-rule-strong"
                  }`}
                >
                  <span className={`font-mono text-xs font-semibold ${verdictColor}`}>
                    {sc.verdict}
                  </span>
                  <span className="font-mono text-xs text-ink leading-snug">
                    {sc.utterance}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Traced Policy Flow Breakdown — Clean Hairline Grid */}
          <div className="border border-rule rounded-[4px] bg-canvas p-4 sm:p-5">
            <AnimatePresence initial={false}>
              <motion.div
                key={activePolicy.id}
                initial={isReduced ? false : { opacity: 0.72, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: isReduced ? 0.01 : 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule border border-rule rounded-[4px] bg-surface font-mono text-xs">
                  <div className="p-3.5 space-y-1">
                    <div className="text-[0.70rem] text-ink-subtle">
                      01 / Source &amp; Quarantine
                    </div>
                    <div className="font-semibold text-ink">{activePolicy.origin}</div>
                    <div className="text-[0.72rem] text-ink-muted">{activePolicy.guardCheck}</div>
                  </div>

                  <div className="p-3.5 space-y-1">
                    <div className="text-[0.70rem] text-ink-subtle">
                      02 / SafetyPolicy Verdict
                    </div>
                    <div className="inline-flex items-center gap-1.5 font-semibold text-sm">
                      {activePolicy.verdict === "Safe" && (
                        <>
                          <ShieldCheck className="w-4 h-4 text-success" aria-hidden="true" />
                          <span className="text-success">Safe — Auto-Execute</span>
                        </>
                      )}
                      {activePolicy.verdict === "Confirm" && (
                        <>
                          <ShieldAlert className="w-4 h-4 text-brand" aria-hidden="true" />
                          <span className="text-brand">Confirm — Workflow Modal</span>
                        </>
                      )}
                      {activePolicy.verdict === "Blocked" && (
                        <>
                          <ShieldBan className="w-4 h-4 text-danger" aria-hidden="true" />
                          <span className="text-danger">Blocked — Hard Rejected</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="p-3.5 space-y-1">
                    <div className="text-[0.70rem] text-ink-subtle">
                      03 / Dispatch Path
                    </div>
                    <div className="font-semibold text-ink">{activePolicy.route}</div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {activePolicy.reason}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="view-hardware"
          initial={isReduced ? false : { opacity: 0.72, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={isReduced ? undefined : { opacity: 0.72, y: -4 }}
          transition={{ duration: isReduced ? 0.01 : 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="p-4 sm:p-6 space-y-5"
        >
          <div className="text-xs font-mono text-ink-subtle">
            Engineered for AMD Ryzen 5 4600G (16 GB shared DDR4 RAM) with explicit Use / Offload controls and zero Electron or Python processes:
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="border border-rule rounded-[4px] bg-canvas p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-brand font-semibold">Speech Worker</span>
                <span className="text-ink-subtle">CPU ONNX (4 threads)</span>
              </div>
              <div className="text-sm font-semibold text-ink">
                Silero VAD v4 + Moonshine INT8 / Parakeet TDT
              </div>
              <div className="h-1.5 w-full rounded-[2px] bg-surface-muted overflow-hidden" aria-hidden="true">
                <motion.div
                  initial={isReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 0.22 }}
                  transition={{ duration: isReduced ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-brand origin-left"
                />
              </div>
              <p className="font-sans text-xs text-ink-muted leading-relaxed">
                144.17 ms p50 on ~3s clips (RTF 0.044) alongside continuous WASAPI ring capture with zero CUDA contention.
              </p>
            </div>

            <div className="border border-rule rounded-[4px] bg-canvas p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-accent font-semibold">Optional Reasoning</span>
                <span className="text-ink-subtle">Explicit Offload</span>
              </div>
              <div className="text-sm font-semibold text-ink">
                Ollama (Radeon iGPU) / llama-server (CPU GGUF)
              </div>
              <div className="h-1.5 w-full rounded-[2px] bg-surface-muted overflow-hidden" aria-hidden="true">
                <motion.div
                  initial={isReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 0.68 }}
                  transition={{ duration: isReduced ? 0.01 : 0.52, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-accent origin-left"
                />
              </div>
              <p className="font-sans text-xs text-ink-muted leading-relaxed">
                Skipped completely on deterministic commands (`0.0075 ms`). When active, tracked under Win32 Job-object lifecycle cleanup.
              </p>
            </div>

            <div className="border border-rule rounded-[4px] bg-canvas p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-ink font-semibold">Shell &amp; Bridge</span>
                <span className="text-success font-semibold">Native Win32</span>
              </div>
              <div className="text-sm font-semibold text-ink">
                BitBlt GDI UI + Named Pipe MV3
              </div>
              <div className="h-1.5 w-full rounded-[2px] bg-surface-muted overflow-hidden" aria-hidden="true">
                <motion.div
                  initial={isReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 0.08 }}
                  transition={{ duration: isReduced ? 0.01 : 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-success origin-left"
                />
              </div>
              <p className="font-sans text-xs text-ink-muted leading-relaxed">
                Zero Chromium/Electron renderer overhead, zero SQLite lock contention (TOML persistence), isolated COM STA worker.
              </p>
            </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
