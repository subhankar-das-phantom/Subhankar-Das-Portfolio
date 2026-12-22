import Link from "next/link";
import { siteConfig } from "@/data/site";
import { HeroThemeSwitcher } from "@/components/ui/HeroThemeSwitcher";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-canvas">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-9 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-3 text-[13px] text-ink-subtle">
          <span className="font-medium text-ink tracking-[-0.01em]">
            {siteConfig.displayName}
          </span>
          <span aria-hidden="true">·</span>
          <span>© {currentYear}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-[13px] text-ink-muted">
          <Link href="/work" className="hover:text-ink transition-colors">
            Work
          </Link>
          <Link href="/blog" className="hover:text-ink transition-colors">
            Journal
          </Link>
          <Link href="/about" className="hover:text-ink transition-colors">
            About
          </Link>
          <Link href="/resume" className="hover:text-ink transition-colors">
            Resume
          </Link>
          <Link href="/contact" className="hover:text-ink transition-colors">
            Contact
          </Link>
        </div>

        <HeroThemeSwitcher compact showReplay />
      </div>
    </footer>
  );
}
