"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "@/data/site";
import { HERO_THEMES, useHeroTheme } from "@/lib/hero-theme";
import { HeroNameLockup } from "@/components/hero/HeroNameLockup";
import { HeroThemeSwitcher } from "@/components/ui/HeroThemeSwitcher";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function HeroSection() {
  const { heroTheme, isIntroPlaying } = useHeroTheme();
  const activeHero = HERO_THEMES[heroTheme];

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-canvas border-b border-rule"
    >
      {/* Background plate (GSAP scales gently on scroll) */}
      <div
        data-hero-bg
        className="absolute inset-0 z-0 pointer-events-none lg:will-change-transform"
      >
        <motion.div
          key={activeHero.id}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-full"
        >
          <Image
            src={activeHero.bgImage}
            alt={activeHero.bgAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-75"
          />
        </motion.div>

        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 76% 62% at 50% 50%, rgba(8,10,9,0.22) 0%, rgba(8,10,9,0.68) 72%, var(--bg) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, var(--bg) 100%)",
          }}
        />
      </div>

      {/* Exact dead-center wordmark layer — pixel-locked to HeroIntroOverlay for 0px jump */}
      <div
        data-hero-word
        className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-3 sm:px-4 lg:will-change-transform"
      >
        <HeroNameLockup asHeading />
      </div>

      {/* Top breathing space */}
      <div className="h-[calc(4rem+env(safe-area-inset-top))] shrink-0" aria-hidden="true" />

      {/* Minimal lower-hero editorial caption & CTAs — visible promptly with crisp snap */}
      <motion.div
        initial={false}
        animate={{
          opacity: isIntroPlaying ? 0.01 : 1,
          y: isIntroPlaying ? 6 : 0,
        }}
        transition={{ duration: 0.2, delay: 0, ease: [0.22, 1, 0.36, 1] }}
        data-hero-copy
        className="relative z-20 mt-auto max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pb-9"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 border-t border-rule/80 pt-4 sm:pt-5">
          {/* Natural human typography */}
          <div className="space-y-1">
            <p className="text-[18px] sm:text-[22px] tracking-[-0.02em] text-ink font-normal leading-snug">
              Full-Stack Developer{" "}
              <span className="font-serif italic text-brand font-normal">
                &amp; systems builder
              </span>
            </p>
            <p className="text-[13.5px] sm:text-[14px] text-ink-muted">
              Web platforms, transactional backends, and native Rust tools.
            </p>
          </div>

          {/* Clean understated actions */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-7">
            <Link
              href="#work"
              className="link-underline inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-[14px] font-medium text-ink hover:text-brand transition-colors"
            >
              <span>Explore work</span>
              <ArrowUpRight className="w-4 h-4 text-brand" aria-hidden="true" />
            </Link>

            <Link
              href="/resume"
              className="link-underline inline-flex items-center min-h-[44px] sm:min-h-0 text-[14px] text-ink-muted hover:text-ink transition-colors"
            >
              Resume
            </Link>

            <span className="hidden sm:inline h-3.5 w-px bg-rule-strong" aria-hidden="true" />

            <div className="hidden sm:flex items-center gap-3.5 text-ink-muted">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-ink transition-colors"
              >
                <SocialIcon brand="github" size={15} />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-ink transition-colors"
              >
                <SocialIcon brand="linkedin" size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom quiet control strip */}
        <div className="mt-3 sm:mt-5 flex items-center justify-between gap-3">
          <HeroThemeSwitcher showReplay />
          <div className="flex sm:hidden items-center gap-1 text-ink-muted">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center w-10 h-10 hover:text-ink transition-colors"
            >
              <SocialIcon brand="github" size={16} />
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center w-10 h-10 hover:text-ink transition-colors"
            >
              <SocialIcon brand="linkedin" size={16} />
            </a>
          </div>
          <a
            href="#work"
            className="hidden sm:inline-flex items-center gap-1.5 text-[12px] text-ink-subtle hover:text-ink transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
