import Link from "next/link";
import { ArrowUpRight, Clock, FileText, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contact — Opportunities & Engineering Inquiries",
  description:
    "Contact Subhankar Das for software development internships and junior full-stack engineering roles.",
};

export default function ContactPage() {
  return (
    <div className="relative bg-canvas min-h-[calc(100svh-4rem)] overflow-hidden flex flex-col justify-center">
      {/* Subtle ambient hero-theme horizon wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 18%, var(--hero-glow-a), transparent 72%)",
          opacity: 0.65,
        }}
        aria-hidden="true"
      />

      {/* Giant faint background watermark */}
      <div
        className="absolute inset-x-0 bottom-[-0.18em] flex justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display font-extrabold text-[clamp(5rem,21vw,22rem)] leading-none tracking-[0.03em] text-ink/[0.03] whitespace-nowrap">
          SUBHANKAR
        </span>
      </div>

      <div className="relative z-10 max-w-[1160px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-20 space-y-10 sm:space-y-12">
        <header className="space-y-4 border-b border-rule pb-7 sm:pb-8">
          <p className="font-serif italic text-[18px] sm:text-[19px] text-accent">
            Available for SWE internships &amp; full-stack roles
          </p>
          <h1 className="font-display font-extrabold text-[clamp(3.1rem,10vw,8.5rem)] tracking-[0.02em] leading-[0.84] text-ink">
            GET IN TOUCH
          </h1>
          <p className="text-[14.5px] sm:text-[16.5px] text-ink-muted max-w-xl leading-relaxed">
            Reach out for internships, junior full-stack roles, or engineering collaborations. Direct email is the fastest way.
          </p>
        </header>

        {/* Primary Email Block */}
        <section className="rounded-xl border border-rule-strong/80 bg-surface/85 backdrop-blur-sm p-5 sm:p-9 shadow-paper space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-ink-subtle">
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>Direct inbox</span>
            </span>
            <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                <span>IST (UTC+5:30)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Andal, West Bengal</span>
              </span>
            </div>
          </div>

          <a
            href={`mailto:${siteConfig.email}`}
            className="block font-display font-extrabold text-[clamp(1.55rem,5vw,3.6rem)] tracking-[0.02em] text-ink hover:text-brand transition-colors break-all leading-none"
          >
            {siteConfig.email}
          </a>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${siteConfig.email}`}
              className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-hover text-[#080B09] text-[13.5px] font-medium min-h-[46px]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send email</span>
            </a>
            <a
              href={siteConfig.links.gmailCompose}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2.5 text-[13.5px] text-ink bg-canvas hover:bg-surface-muted border border-rule-strong min-h-[46px]"
            >
              <span>Open in Gmail</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            </a>
            <CopyEmailButton email={siteConfig.email} />
          </div>
        </section>

        {/* 3 Direct Links */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <Link
            href="/resume"
            className="timeline-card-glow group rounded-xl border border-rule bg-surface/65 hover:border-accent/60 p-6 transition-colors space-y-2"
          >
            <div className="flex items-center justify-between text-ink-subtle">
              <FileText className="w-4 h-4 text-accent" aria-hidden="true" />
              <ArrowUpRight className="w-4 h-4 group-hover:text-brand transition-colors" aria-hidden="true" />
            </div>
            <div className="text-[18px] font-medium text-ink group-hover:text-brand transition-colors">
              Resume / CV
            </div>
            <p className="text-[13px] text-ink-muted">
              Education, benchmarks &amp; PDF downloads.
            </p>
          </Link>

          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="timeline-card-glow group rounded-xl border border-rule bg-surface/65 hover:border-accent/60 p-6 transition-colors space-y-2"
          >
            <div className="flex items-center justify-between text-ink-subtle">
              <SocialIcon brand="github" size={16} />
              <ArrowUpRight className="w-4 h-4 group-hover:text-brand transition-colors" aria-hidden="true" />
            </div>
            <div className="text-[18px] font-medium text-ink group-hover:text-brand transition-colors">
              GitHub
            </div>
            <p className="text-[13px] text-ink-muted truncate">
              subhankar-das-phantom
            </p>
          </a>

          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="timeline-card-glow group rounded-xl border border-rule bg-surface/65 hover:border-accent/60 p-6 transition-colors space-y-2"
          >
            <div className="flex items-center justify-between text-ink-subtle">
              <SocialIcon brand="linkedin" size={16} />
              <ArrowUpRight className="w-4 h-4 group-hover:text-brand transition-colors" aria-hidden="true" />
            </div>
            <div className="text-[18px] font-medium text-ink group-hover:text-brand transition-colors">
              LinkedIn
            </div>
            <p className="text-[13px] text-ink-muted truncate">
              subhankar-das-610883317
            </p>
          </a>
        </section>
      </div>
    </div>
  );
}
