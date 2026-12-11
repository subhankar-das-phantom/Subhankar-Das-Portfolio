import Link from "next/link";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-surface">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Identity */}
          <div className="md:col-span-5 space-y-2">
            <h2 className="text-lg font-semibold tracking-tight text-ink">
              {siteConfig.displayName}
            </h2>
            <p className="text-[13px] sm:text-xs font-mono text-ink-muted">
              {siteConfig.role} — {siteConfig.subRole}
            </p>
            <p className="text-[13px] sm:text-xs text-ink-subtle pt-1">
              {siteConfig.location}, {siteConfig.country}
            </p>
          </div>

          {/* Navigation Index */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[13px] sm:text-xs font-semibold text-ink">
              Navigation
            </p>
            <ul className="space-y-2.5 sm:space-y-2 text-[13px] sm:text-xs font-mono">
              <li>
                <Link href="/work" className="text-ink-muted hover:text-ink transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-ink-muted hover:text-ink transition-colors">
                  Engineering Journal
                </Link>
              </li>
              <li>
                <Link href="/#engineering" className="text-ink-muted hover:text-ink transition-colors">
                  Production Engineering
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-ink-muted hover:text-ink transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/resume" className="text-ink-muted hover:text-ink transition-colors">
                  Resume / CV
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-ink-muted hover:text-ink transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Coordinates */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[13px] sm:text-xs font-semibold text-ink">
              Coordinates
            </p>
            <ul className="space-y-2.5 text-[13px] sm:text-xs font-mono">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-ink-muted hover:text-brand transition-colors link-underline"
                >
                  <SocialIcon brand="email" size={14} />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink-muted hover:text-brand transition-colors link-underline"
                >
                  <SocialIcon brand="github" size={14} />
                  <span>github.com/subhankar-das-phantom</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink-muted hover:text-brand transition-colors link-underline"
                >
                  <SocialIcon brand="linkedin" size={14} />
                  <span>linkedin.com/in/subhankar-das</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 mt-10 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-ink-subtle">
          <p>© {currentYear} Subhankar Das.</p>
          <ThemeToggle className="inline-flex" />
        </div>
      </div>
    </footer>
  );
}
