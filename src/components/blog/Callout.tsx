import type { ReactNode } from "react";
import { AlertTriangle, Compass, FileCode2, Info } from "lucide-react";

type CalloutVariant = "note" | "decision" | "warning" | "unmerged";

const VARIANT_CONFIG: Record<
  CalloutVariant,
  {
    label: string;
    borderClass: string;
    bgClass: string;
    iconColorClass: string;
    Icon: typeof Info;
  }
> = {
  note: {
    label: "Implementation Note",
    borderClass: "border-accent",
    bgClass: "bg-accent-soft/35",
    iconColorClass: "text-accent",
    Icon: FileCode2,
  },
  decision: {
    label: "Engineering Decision",
    borderClass: "border-brand",
    bgClass: "bg-brand-soft/45",
    iconColorClass: "text-brand",
    Icon: Compass,
  },
  warning: {
    label: "Production Gotcha",
    borderClass: "border-danger",
    bgClass: "bg-danger-soft",
    iconColorClass: "text-danger",
    Icon: AlertTriangle,
  },
  unmerged: {
    label: "Experimental / Unmerged Branch",
    borderClass: "border-rule-strong",
    bgClass: "bg-surface-muted/70",
    iconColorClass: "text-ink-muted",
    Icon: Info,
  },
};

export function Callout({
  variant = "note",
  title,
  children,
}: {
  variant?: CalloutVariant;
  title?: string;
  children: ReactNode;
}) {
  const cfg = VARIANT_CONFIG[variant];
  const Icon = cfg.Icon;

  return (
    <aside
      aria-label={title ?? cfg.label}
      className={`my-7 border-l-2 ${cfg.borderClass} ${cfg.bgClass} rounded-r-[4px] px-4 py-3.5 sm:px-5 sm:py-4 space-y-1.5`}
    >
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider font-semibold text-ink">
        <Icon className={`w-3.5 h-3.5 shrink-0 ${cfg.iconColorClass}`} aria-hidden="true" />
        <span>{title ?? cfg.label}</span>
      </div>
      <div className="text-sm text-ink-muted leading-relaxed [&>p]:m-0 [&>p+p]:mt-2 [&_strong]:text-ink">
        {children}
      </div>
    </aside>
  );
}
