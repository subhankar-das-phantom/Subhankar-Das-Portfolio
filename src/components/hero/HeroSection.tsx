import Link from "next/link";
import { BookOpen } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionHeroItem, MotionTap } from "@/components/motion/MotionReveal";
import { HeroSystemsVisual } from "@/components/hero/HeroSystemsVisual";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative border-b border-rule material-archival-hero pt-4 sm:pt-6 lg:pt-7 pb-5 sm:pb-8 lg:pb-9"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Quiet Editorial Byline Strip */}
        <MotionHeroItem delay={0.02} yOffset={6}>
          <div className="flex items-center justify-between gap-2.5 pb-3 sm:pb-4 border-b border-rule font-mono text-[10.5px] sm:text-xs uppercase tracking-[0.06em] sm:tracking-[0.07em] text-ink-muted">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-medium text-ink whitespace-nowrap">
                <span className="sm:hidden">Full-Stack &amp; Systems</span>
                <span className="hidden sm:inline">Full-Stack Developer &amp; Systems</span>
              </span>
              <span className="hidden sm:inline text-rule-strong" aria-hidden="true">/</span>
              <span className="hidden sm:inline text-ink-subtle whitespace-nowrap">
                BCA (Hons.)
              </span>
            </div>
            <div className="flex items-center gap-2.5 shrink-0 whitespace-nowrap">
              <span className="h-3.5 w-px bg-rule-strong sm:hidden" aria-hidden="true" />
              <span className="text-ink-subtle">
                <span className="sm:hidden">Andal, {siteConfig.country}</span>
                <span className="hidden sm:inline">
                  {siteConfig.location}, {siteConfig.country}
                </span>
              </span>
            </div>
          </div>
        </MotionHeroItem>

        {/* Monumental Editorial Display Headline (Full width on Desktop for dramatic scale) */}
        <div className="pt-3.5 sm:pt-5 lg:pt-6">
          <MotionHeroItem delay={0.04} yOffset={12}>
            <h1 className="font-serif text-[3.15rem] min-[380px]:text-[3.55rem] sm:text-[4.65rem] md:text-[5.5rem] lg:text-[6.1rem] xl:text-[7.25rem] 2xl:text-[8rem] font-extrabold tracking-[-0.038em] leading-[0.9] text-ink">
              I build<br className="sm:hidden" />{" "}
              software<br className="hidden sm:block" />{" "}
              that<br className="sm:hidden" />{" "}
              gets <em className="italic font-extrabold">used</em>
              <span className="text-brand">.</span>
            </h1>
          </MotionHeroItem>
        </div>

        {/* Supporting Spread Below Headline:
            - Left (6 cols on lg+): Thesis, status, primary CTAs, links
            - Right (6 cols on lg+) / Bottom on mobile: Dot-free Systems Architecture Visual */}
        <div className="pt-4 sm:pt-5 lg:pt-5 grid grid-cols-1 lg:grid-cols-12 gap-x-8 lg:gap-x-10 xl:gap-x-14 gap-y-4 sm:gap-y-5 items-start">
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <MotionHeroItem delay={0.1} yOffset={8}>
              <div className="space-y-3 sm:space-y-3.5 max-w-xl">
                <p className="text-[15.5px] sm:text-lg text-ink-muted leading-relaxed">
                  I engineer production-oriented applications, transactional backend systems, and local-first native software.
                </p>
                <p className="text-[13.5px] sm:text-sm text-ink-subtle border-l-2 border-brand pl-3 sm:pl-3.5 py-0.5 leading-relaxed">
                  {siteConfig.status}
                </p>
              </div>
            </MotionHeroItem>

            <MotionHeroItem delay={0.15} yOffset={8}>
              <div className="space-y-3 pt-0.5">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
                  <MotionTap className="w-full sm:w-auto">
                    <Link
                      href="#archive"
                      className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center px-4 sm:px-6 py-3 text-[15px] sm:text-base font-serif font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[46px]"
                    >
                      Explore Work
                    </Link>
                  </MotionTap>
                  <MotionTap className="w-full sm:w-auto">
                    <Link
                      href="/resume"
                      className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center px-4 sm:px-6 py-3 text-[15px] sm:text-base font-serif font-medium bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] min-h-[46px]"
                    >
                      View Resume
                    </Link>
                  </MotionTap>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 pt-0.5 text-[13px] sm:text-sm">
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1.5 text-ink-muted hover:text-brand py-1 min-h-[36px]"
                  >
                    <SocialIcon brand="github" size={15} />
                    <span>GitHub</span>
                  </a>
                  <span className="h-3.5 w-px bg-rule-strong" aria-hidden="true" />
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1.5 text-ink-muted hover:text-brand py-1 min-h-[36px]"
                  >
                    <SocialIcon brand="linkedin" size={15} />
                    <span>LinkedIn</span>
                  </a>
                  <span className="h-3.5 w-px bg-rule-strong" aria-hidden="true" />
                  <Link
                    href="/blog"
                    className="link-underline inline-flex items-center gap-1.5 text-ink-muted hover:text-brand py-1 min-h-[36px]"
                  >
                    <BookOpen className="w-4 h-4 text-brand" aria-hidden="true" />
                    <span>Engineering Journal</span>
                  </Link>
                </div>
              </div>
            </MotionHeroItem>
          </div>

          <div className="lg:col-span-6 pt-3 mt-0.5 border-t border-rule/70 lg:border-t-0 lg:pt-0 lg:mt-0">
            <HeroSystemsVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
