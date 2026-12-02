import Link from "next/link";
import { siteConfig } from "@/data/site";
import { MotionHeroItem, MotionTap } from "@/components/motion/MotionReveal";
import { MaskedTextReveal } from "@/components/motion/MaskedTextReveal";
import { HeroLayeredShowcase } from "@/components/hero/HeroLayeredShowcase";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function HeroSection() {
  return (
    <section className="relative border-b border-rule pt-8 sm:pt-14 lg:pt-16 pb-16 sm:pb-24 lg:pb-28 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Corner-Pinned Engineering Identity */}
        <MotionHeroItem delay={0.02} yOffset={8}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-6 sm:pb-8 border-b border-rule text-xs font-mono text-ink-muted">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-semibold text-ink">Subhankar Das</span>
              <span className="text-ink-subtle">Full-Stack &amp; Native Systems</span>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-ink-subtle">
              <span>BCA Honours</span>
              <span>Andal, West Bengal, India</span>
            </div>
          </div>
        </MotionHeroItem>

        {/* Monolithic Edge-to-Edge Headline — Single Bold Sans Typeface */}
        <div className="pt-10 sm:pt-14 lg:pt-16">
          <h1 className="text-[2.85rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6.75rem] xl:text-[7.5rem] font-semibold tracking-[-0.048em] leading-[0.91] text-ink">
            <MaskedTextReveal
              lines={["I build software"]}
              delay={0.04}
              staggerDelay={0.07}
            />
            <span className="block overflow-hidden pb-[0.08em]">
              <MotionHeroItem as="span" delay={0.12} yOffset={16} className="inline-block">
                <span>that gets used.</span>
              </MotionHeroItem>
            </span>
          </h1>
        </div>

        {/* Calm Spec & Action Rail with Open Space */}
        <MotionHeroItem delay={0.18} yOffset={10}>
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-rule pt-7 sm:pt-8">
            <div className="lg:col-span-6 space-y-2.5">
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                Software across web interfaces, Node/MongoDB backends, and local-first Rust tooling—built for daily operational reliability rather than static demos.
              </p>
              <p className="font-mono text-xs text-ink-subtle">
                Open to software engineering internships and junior full-stack opportunities.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-center gap-3">
              <MotionTap>
                <Link
                  href="/work"
                  className="btn-tactile inline-flex items-center justify-center px-5 py-3 text-xs font-mono font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[44px]"
                >
                  View Work
                </Link>
              </MotionTap>

              <MotionTap>
                <Link
                  href="/resume"
                  className="btn-tactile inline-flex items-center justify-center px-5 py-3 text-xs font-mono font-medium bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] min-h-[44px]"
                >
                  View Resume
                </Link>
              </MotionTap>

              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-mono text-ink-muted hover:text-brand rounded-[4px] min-h-[44px]"
              >
                <SocialIcon brand="github" size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-mono text-ink-muted hover:text-brand rounded-[4px] min-h-[44px]"
              >
                <SocialIcon brand="linkedin" size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </MotionHeroItem>

        {/* Centered Focal Bharat Enterprise Visual Stage */}
        <MotionHeroItem delay={0.24} yOffset={12} className="mt-12 sm:mt-16 lg:mt-20">
          <HeroLayeredShowcase />
        </MotionHeroItem>
      </div>
    </section>
  );
}
