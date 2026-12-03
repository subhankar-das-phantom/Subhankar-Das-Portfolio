"use client";

import { useState } from "react";
import { Share2, Link as LinkIcon, Check, AlertCircle } from "lucide-react";

export function ShareArticleActions({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const copyLink = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(url);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 2600);
    }
  };

  const nativeShare = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    await copyLink();
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={copyLink}
        aria-live="polite"
        className={`btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border rounded-[3px] cursor-pointer min-h-[36px] ${
          status === "copied"
            ? "bg-success-soft text-success border-success/40"
            : status === "error"
            ? "bg-danger-soft text-danger border-danger/40"
            : "bg-surface hover:bg-surface-muted text-ink border-rule-strong"
        }`}
      >
        {status === "copied" ? (
          <>
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Link copied</span>
          </>
        ) : status === "error" ? (
          <>
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy blocked</span>
          </>
        ) : (
          <>
            <LinkIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={nativeShare}
        className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-surface hover:bg-surface-muted text-ink-muted hover:text-ink border border-rule rounded-[3px] cursor-pointer min-h-[36px]"
      >
        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Share</span>
      </button>
    </div>
  );
}
