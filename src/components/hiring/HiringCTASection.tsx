import Link from "next/link";
import { siteConfig } from "@/data/site";
import { FileText } from "lucide-react";
import { MotionTap } from "@/components/motion/MotionReveal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";

export function HiringCTASection() {
  return (
    <section className="py-20 sm:py-28 bg-surface">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Closing Statement */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.038em] leading-[1.02] text-ink">
              Let&apos;s build software that matters.
            </h2>

            <div className="space-y-3 text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
              <p>
                Open to software engineering internships and junior full-stack roles contributing across frontend interfaces, backend APIs, data consistency, and systems tooling.
              </p>
              <p>
                Interested in teams where engineers own production outcomes and iterate closely with users.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MotionTap>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="btn-tactile inline-flex items-center gap-2 px-5 py-3 text-xs font-mono font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[44px]"
                >
                  <SocialIcon brand="email" size={15} />
                  <span>{siteConfig.email}</span>
                </a>
              </MotionTap>

              <CopyEmailButton email={siteConfig.email} />

              <MotionTap>
                <Link
                  href="/resume"
                  className="btn-tactile inline-flex items-center gap-2 px-5 py-3 text-xs font-mono font-medium bg-canvas hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] min-h-[44px]"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Resume</span>
                </Link>
              </MotionTap>
            </div>
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-10 space-y-4">
            <div className="font-mono text-xs font-semibold text-ink">
              Direct Channels
            </div>
            <ul className="divide-y divide-rule border-y border-rule font-mono text-xs">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center justify-between py-3.5 text-ink hover:text-brand transition-colors min-h-[44px]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <SocialIcon brand="email" size={15} />
                    <span>{siteConfig.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3.5 text-ink hover:text-brand transition-colors min-h-[44px]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <SocialIcon brand="linkedin" size={15} />
                    <span>LinkedIn</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3.5 text-ink hover:text-brand transition-colors min-h-[44px]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <SocialIcon brand="github" size={15} />
                    <span>GitHub</span>
                  </span>
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="flex items-center justify-between py-3.5 text-brand font-medium hover:underline min-h-[44px]"
                >
                  <span>Contact page</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
