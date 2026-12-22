"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function ContactFinale() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-32 lg:py-36 bg-canvas"
    >
      <div
        className="timeline-branch-rule absolute top-0 left-0 right-0 h-px pointer-events-none"
        aria-hidden="true"
      />
      {/* Dramatic theme horizon wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 65%, var(--hero-glow-a), transparent 72%)",
        }}
        aria-hidden="true"
      />

      {/* Giant faint background watermark */}
      <div
        className="absolute inset-x-0 bottom-[-0.18em] flex justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display text-[clamp(5rem,21vw,22rem)] leading-none tracking-[0.04em] text-ink/[0.03] whitespace-nowrap">
          SUBHANKAR
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-6">
        <p className="font-serif italic text-[18px] text-accent">
          Available for SWE internships &amp; full-stack roles
        </p>

        <h2
          data-contact-title
          className="font-display font-extrabold text-[clamp(3.1rem,13vw,11rem)] tracking-[0.02em] leading-[0.84] text-ink"
        >
          GET IN TOUCH
        </h2>

        <div className="pt-4 sm:pt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={handleCopy}
            className="btn-tactile inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3.5 max-w-full bg-brand hover:bg-brand-hover text-[#080B09] text-[13px] sm:text-[14.5px] font-medium cursor-pointer min-h-[48px]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Email copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="break-all sm:break-normal">{siteConfig.email}</span>
              </>
            )}
          </button>

          <Link
            href="/resume"
            className="link-underline min-h-[44px] inline-flex items-center text-[14.5px] text-ink-muted hover:text-ink transition-colors"
          >
            View resume
          </Link>
        </div>

        <div className="pt-2 sm:pt-4 flex items-center justify-center gap-6 sm:gap-7 text-[13.5px] text-ink-muted">
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-1.5 hover:text-ink transition-colors"
          >
            <SocialIcon brand="github" size={14} />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-1.5 hover:text-ink transition-colors"
          >
            <SocialIcon brand="linkedin" size={14} />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
