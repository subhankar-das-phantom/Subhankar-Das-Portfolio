"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email address copied" : "Copy email address"}
      aria-live="polite"
      className={`btn-tactile inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono border rounded-[4px] cursor-pointer min-h-[44px] ${
        copied
          ? "bg-success-soft text-success border-success/40"
          : "text-ink bg-surface-muted hover:bg-canvas border-rule-strong"
      }`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
          <span className="text-success font-semibold">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
