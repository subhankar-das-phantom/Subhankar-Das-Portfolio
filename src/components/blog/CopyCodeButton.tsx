"use client";

import { useState } from "react";
import { Copy, Check, AlertCircle } from "lucide-react";

export function CopyCodeButton({ code }: { code: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(code);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 1800);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 2400);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={
        status === "copied"
          ? "Code snippet copied"
          : status === "error"
          ? "Clipboard permission blocked"
          : "Copy code snippet"
      }
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono rounded-[3px] border transition-colors cursor-pointer min-h-[28px] ${
        status === "copied"
          ? "bg-success-soft text-success border-success/40"
          : status === "error"
          ? "bg-danger-soft text-danger border-danger/40"
          : "bg-canvas hover:bg-surface-muted text-ink-muted hover:text-ink border-rule"
      }`}
    >
      {status === "copied" ? (
        <>
          <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : status === "error" ? (
        <>
          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>Copy blocked</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
