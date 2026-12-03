"use client";

import { useState } from "react";
import { Copy, Check, AlertCircle } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 2600);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={
        status === "copied"
          ? "Email address copied"
          : status === "error"
          ? "Clipboard permission blocked; use Email link instead"
          : "Copy email address"
      }
      aria-live="polite"
      className={`btn-tactile inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-mono border rounded-[4px] cursor-pointer min-h-[46px] ${
        status === "copied"
          ? "bg-success-soft text-success border-success/40 confirm-pulse"
          : status === "error"
          ? "bg-danger-soft text-danger border-danger/40"
          : "text-ink bg-canvas hover:bg-surface-muted border-rule-strong"
      }`}
    >
      {status === "copied" ? (
        <>
          <Check className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
          <span className="text-success font-semibold">Copied</span>
        </>
      ) : status === "error" ? (
        <>
          <AlertCircle className="w-3.5 h-3.5 text-danger shrink-0" aria-hidden="true" />
          <span>Copy blocked</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
