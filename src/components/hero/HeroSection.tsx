import Link from "next/link";
import { BookOpen } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionHeroItem, MotionTap } from "@/components/motion/MotionReveal";
import { MaskedTextReveal } from "@/components/motion/MaskedTextReveal";
import { HeroDotMatrix } from "@/components/hero/HeroDotMatrix";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative border-b border-rule material-archival-hero pt-4 sm:pt-10 lg:pt-14 pb-8 sm:pb-14 lg:pb-20"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Quiet Editorial Byline Strip */}
        <MotionHeroItem delay={0.02} yOffset={6}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-3.5 sm:pb-6 border-b border-rule text-[11px] sm:text-sm text-ink-muted">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="font-medium text-ink">
                <span className="sm:hidden">Full-Stack &amp; Native Systems</span>
                <span className="hidden sm:inline">Full-Stack Developer / Software Engineer</span>
              </span>
              <span className="text-rule-strong" aria-hidden="true">/</span>
              <span className="text-ink-subtle">BCA (Hons.) Student</span>
            </div>
            <div className="text-ink-subtle font-mono text-[11px] sm:text-xs">
              <span className="sm:hidden">Andal, IN</span>
              <span className="hidden sm:inline">
                {siteConfig.location}, {siteConfig.country}
              </span>
            </div>
          </div>
        </MotionHeroItem>

        {/* Responsive Editorial Hero Spread:
            - Mobile (<1024px): Headline/thesis -> inline kinetic SD-> specimen -> 2-col CTAs cleanly above the fold
            - Desktop (1024px+): 7-column copy stack on left, 5-column dot-matrix field on right */}
        <div className="pt-5 sm:pt-10 lg:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-4 sm:gap-y-6 lg:gap-y-7 items-center">
          {/* Row 1 Left: Display Statement & Architecture Thesis */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 space-y-3.5 sm:space-y-6 lg:space-y-7 lg:self-end">
            <h1 className="text-[2.2rem] sm:text-[3.75rem] md:text-[4.5rem] lg:text-[5.5rem] xl:text-[6.35rem] font-semibold tracking-[-0.045em] leading-[0.95] text-ink">
              <MaskedTextReveal
                lines={["I build software"]}
                delay={0.03}
                staggerDelay={0.05}
              />
              <span className="block overflow-hidden pb-[0.06em]">
                <MotionHeroItem as="span" delay={0.09} yOffset={12} className="inline-block">
                  <span>that gets used.</span>
                </MotionHeroItem>
              </span>
            </h1>

            <MotionHeroItem delay={0.13} yOffset={8}>
              <div className="space-y-2.5 sm:space-y-4 max-w-xl">
                <p className="text-[0.95rem] sm:text-xl text-ink-muted leading-snug sm:leading-relaxed">
                  I engineer production-oriented applications, transactional backend systems, and local-first native software.
                </p>
                <p className="text-xs sm:text-sm text-ink-subtle border-l-2 border-brand pl-3 sm:pl-3.5 py-0.5 leading-snug sm:leading-relaxed">
                  {siteConfig.status}
                </p>
              </div>
            </MotionHeroItem>
          </div>

          {/* Inline Dot-Matrix Artwork Region:
              Appears between copy & actions on Mobile (<1024px), right column spanning both rows on Desktop */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 scroll-parallax-soft py-0.5 lg:py-0">
            <HeroDotMatrix />
          </div>

          {/* Row 2 Left: Side-by-side Mobile / Asymmetric Desktop Action Bar & Journal Quick Links */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start">
            <MotionHeroItem delay={0.17} yOffset={8}>
              <div className="space-y-3 sm:space-y-4 pt-0.5">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                  <MotionTap className="w-full sm:w-auto">
                    <Link
                      href="#archive"
                      className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[44px] sm:min-h-[46px]"
                    >
                      Explore Work
                    </Link>
                  </MotionTap>
                  <MotionTap className="w-full sm:w-auto">
                    <Link
                      href="/resume"
                      className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-medium bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] min-h-[44px] sm:min-h-[46px]"
                    >
                      View Resume
                    </Link>
                  </MotionTap>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5 text-xs sm:text-sm">
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-2 text-ink-muted hover:text-brand py-1 min-h-[38px]"
                  >
                    <SocialIcon brand="github" size={15} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-2 text-ink-muted hover:text-brand py-1 min-h-[38px]"
                  >
                    <SocialIcon brand="linkedin" size={15} />
                    <span>LinkedIn</span>
                  </a>
                  <Link
                    href="/blog"
                    className="link-underline inline-flex items-center gap-1.5 text-ink-muted hover:text-brand py-1 min-h-[38px]"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                    <span>Engineering Journal</span>
                  </Link>
                </div>
              </div>
            </MotionHeroItem>
          </div>
        </div>
      </div>
    </section>
  );
}
