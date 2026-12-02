import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "brand" | "accent" | "academic" | "outline" | "personal";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const variantStyles = {
    default: "bg-surface-muted text-ink border-rule",
    brand: "bg-brand-soft text-brand border-rule-strong",
    accent: "bg-accent-soft text-accent border-rule",
    academic: "bg-surface text-ink-muted border-rule-strong border-dashed",
    outline: "bg-transparent text-ink-muted border-rule",
    personal: "bg-surface-muted text-ink-muted border-rule",
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[0.70rem] font-mono tracking-wider uppercase border rounded-[4px] ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
