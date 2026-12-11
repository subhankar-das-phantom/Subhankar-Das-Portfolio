import Link from "next/link";
import { Database, Laptop, Users } from "lucide-react";
import { HeroDesktop3DStage } from "@/components/hero/HeroDesktop3DStage";

interface WorkflowStage {
  id: string;
  labelLines: [string, string];
  caption: string;
  Icon: typeof Laptop;
  emphasized?: boolean;
}

interface FlagshipSpec {
  index: string;
  title: string;
  mobileTag: string;
  desktopTag: string;
  invariant: string;
  metric: string;
  href: string;
}

const WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    id: "workflows",
    labelLines: ["Business", "Workflows"],
    caption: "Domain Rules",
    Icon: Laptop,
  },
  {
    id: "systems",
    labelLines: ["Reliable", "Systems"],
    caption: "ACID & Rust",
    Icon: Database,
    emphasized: true,
  },
  {
    id: "users",
    labelLines: ["Real", "Users"],
    caption: "Daily Ops",
    Icon: Users,
  },
];

const FLAGSHIP_SPECS: readonly FlagshipSpec[] = [
  {
    index: "01",
    title: "Bharat Enterprise",
    mobileTag: "Live Business Software",
    desktopTag: "Multi-Tenant Billing & ERP",
    invariant: "ACID Invoice ↔ Batch FIFO ↔ Chronological Ledger",
    metric: "~99.8% ageing payload reduction",
    href: "/work/bharat-enterprise",
  },
  {
    index: "02",
    title: "VCA",
    mobileTag: "Native Rust Automation",
    desktopTag: "Rust Desktop & Browser Agent",
    invariant: "Deterministic 0.0075 ms Fast Path + SafetyPolicy",
    metric: "414/414 tests · Zero Electron",
    href: "/work/vca",
  },
];

function ArchitecturalArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 12"
      fill="none"
      aria-hidden="true"
      className={`h-3 w-full text-rule-strong ${className}`}
    >
      <line x1="1" y1="6" x2="36" y2="6" stroke="currentColor" strokeWidth="1.25" />
      <polyline
        points="32,2.5 36.5,6 32,9.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WorkflowPipeline({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(22px,40px)_minmax(0,1fr)_minmax(22px,40px)_minmax(0,1fr)] items-start gap-1.5 sm:gap-2">
      {WORKFLOW_STAGES.map((stage, idx) => {
        const Icon = stage.Icon;
        return (
          <div key={stage.id} className="contents">
            <div className="flex flex-col items-center text-center min-w-0">
              <div
                className={`inline-flex items-center justify-center rounded-[5px] border transition-colors ${
                  compact ? "w-11 h-11" : "w-11 h-11 xl:w-12 xl:h-12"
                } ${
                  stage.emphasized
                    ? "border-accent/60 bg-surface text-accent shadow-xs"
                    : "border-rule-strong bg-surface/90 text-ink shadow-xs"
                }`}
              >
                <Icon className="w-[19px] h-[19px]" strokeWidth={1.55} aria-hidden="true" />
              </div>
              <span className="mt-2 font-mono text-[10.5px] leading-[1.25] uppercase tracking-[0.04em] text-ink font-medium">
                {stage.labelLines[0]}
                <br />
                {stage.labelLines[1]}
              </span>
              {!compact && (
                <span className="mt-0.5 font-mono text-[10px] text-ink-subtle tracking-[0.02em]">
                  {stage.caption}
                </span>
              )}
            </div>
            {idx < WORKFLOW_STAGES.length - 1 && (
              <div className="flex items-center justify-center pt-[16px]" aria-hidden="true">
                <ArchitecturalArrow />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * HeroSystemsVisual renders a dot-free architectural overview strip on mobile
 * and an interactive production systems plate on desktop viewports.
 */
export function HeroSystemsVisual() {
  return (
    <div className="w-full">
      {/* Mobile (<1024px): Clean 3-stage solid-line workflow diagram + hairline flagship strip */}
      <div className="lg:hidden space-y-4">
        <WorkflowPipeline compact />

        <div className="pt-1 space-y-1.5">
          <div className="flex items-center gap-3 text-ink-muted">
            <span className="h-px flex-1 bg-rule" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle whitespace-nowrap">
              Production Focus
            </span>
            <span className="h-px flex-1 bg-rule" aria-hidden="true" />
          </div>

          <div className="flex flex-col items-center gap-1 text-center font-mono text-[11px] leading-relaxed tracking-[0.03em]">
            {FLAGSHIP_SPECS.map((spec) => (
              <Link
                key={spec.index}
                href={spec.href}
                className="group inline-flex flex-wrap items-center justify-center gap-x-1.5 px-2 py-0.5 text-ink-muted hover:text-brand transition-colors"
              >
                <span className="font-semibold text-ink group-hover:text-brand uppercase">
                  {spec.title}
                </span>
                <span className="text-rule-strong" aria-hidden="true">/</span>
                <span className="uppercase text-ink-subtle">{spec.mobileTag}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop (1024px+): Open 3D Monograph Studio Stage with subtle outer canvas bleed for unclipped scale */}
      <aside
        aria-label="Interactive 3D architectural monograph"
        className="hidden lg:block lg:-mx-4 xl:-mx-8 lg:w-[calc(100%+2rem)] xl:w-[calc(100%+4rem)]"
      >
        <HeroDesktop3DStage />
      </aside>
    </div>
  );
}
