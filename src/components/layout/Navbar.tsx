"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { HeroThemeSwitcher } from "@/components/ui/HeroThemeSwitcher";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const isOpen = openForPath === pathname;
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ${
        isScrolled || !isHome || isOpen
          ? "bg-[var(--nav-glass)] backdrop-blur-md border-b border-rule"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
        {/* Left: Restrained human wordmark */}
        <Link
          href="/"
          onClick={() => setOpenForPath(null)}
          className="text-[15px] font-medium tracking-[-0.015em] text-ink hover:text-brand transition-colors whitespace-nowrap"
        >
          {siteConfig.displayName}
        </Link>

        {/* Right: Exactly 3 calm sentence-case links + quiet hairline theme switch */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[14px] tracking-[-0.01em] transition-colors py-1 ${
                    active
                      ? "text-ink font-medium"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-brand"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <span className="h-3.5 w-px bg-rule-strong" aria-hidden="true" />
          <HeroThemeSwitcher variant="dropdown" />
        </nav>

        {/* Mobile trigger */}
        <div className="flex md:hidden items-center gap-2.5">
          <HeroThemeSwitcher variant="dropdown" compact />
          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center w-9 h-9 text-ink-muted hover:text-ink transition-colors cursor-pointer"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {!isHome && <ScrollProgress />}

      {/* Mobile menu */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-t border-rule bg-canvas/98 backdrop-blur-lg px-5 py-6 space-y-5"
          >
            <ul className="divide-y divide-rule border-y border-rule">
              {NAV_LINKS.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpenForPath(null)}
                      className={`block py-3.5 text-lg tracking-[-0.015em] transition-colors ${
                        active ? "text-brand font-medium" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between text-[13px] text-ink-subtle">
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-ink transition-colors"
              >
                Email
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors"
              >
                GitHub
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
