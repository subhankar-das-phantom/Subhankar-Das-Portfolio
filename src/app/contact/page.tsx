import Link from "next/link";
import { Clock, FileText, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Opportunities & Engineering Inquiries",
  description:
    "Contact Subhankar Das for software development internships and junior full-stack engineering roles.",
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-canvas">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-14">
        <header className="space-y-5 border-b border-rule pb-8">
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-ink">
            Get in touch
          </h1>

          <div className="space-y-3 text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
            <p>
              I&apos;m currently open to software development internships and junior full-stack engineering roles where I can contribute across frontend, backend, databases, and product engineering.
            </p>
            <p>
              I&apos;m particularly interested in teams where I can take ownership, solve operational product problems, and keep improving the systems I build.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
            <Link
              href="/resume"
              className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[42px]"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Resume</span>
            </Link>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] min-h-[42px]"
            >
              <SocialIcon brand="github" size={14} />
              <span>GitHub</span>
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] min-h-[42px]"
            >
              <SocialIcon brand="linkedin" size={14} />
              <span>LinkedIn</span>
            </a>
          </div>
        </header>

        {/* Direct Inbox Block */}
        <section className="border-b border-rule pb-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="inline-flex items-center gap-2 text-ink-subtle">
              <SocialIcon brand="email" size={15} />
              <span>Primary Email</span>
            </span>
            <span className="text-ink-subtle">Direct Inbox</span>
          </div>

          <div className="space-y-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="block text-xl sm:text-3xl font-mono font-semibold tracking-tight text-ink hover:text-brand transition-colors break-all"
            >
              {siteConfig.email}
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn-tactile inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[40px]"
              >
                <SocialIcon brand="email" size={14} />
                <span>Send Email</span>
              </a>
              <a
                href={siteConfig.links.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono text-ink bg-surface hover:bg-surface-muted border border-rule-strong rounded-[4px] min-h-[40px]"
              >
                <span>Open in Gmail</span>
              </a>
              <CopyEmailButton email={siteConfig.email} />
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-5 text-xs font-mono text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
              <span>IST (UTC+05:30)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>Andal, West Bengal, India</span>
            </span>
          </div>
        </section>

        {/* Network Links */}
        <section className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-rule">
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="py-5 sm:pr-8 space-y-2 transition-colors group"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle">
              <SocialIcon brand="linkedin" size={15} />
              <span>LinkedIn</span>
            </div>
            <div className="text-base font-semibold text-ink group-hover:text-brand link-underline inline-block">
              subhankar-das-610883317
            </div>
            <p className="text-xs text-ink-muted">
              Engineering background, education, and direct messages.
            </p>
          </a>

          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="py-5 sm:pl-8 space-y-2 transition-colors group"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle">
              <SocialIcon brand="github" size={15} />
              <span>GitHub</span>
            </div>
            <div className="text-base font-semibold text-ink group-hover:text-brand link-underline inline-block">
              subhankar-das-phantom
            </div>
            <p className="text-xs text-ink-muted">
              Source repositories, commits, and project documentation.
            </p>
          </a>
        </section>
      </div>
    </div>
  );
}
