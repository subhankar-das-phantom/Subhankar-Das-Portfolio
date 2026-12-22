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
  { label: "Home", href: "/" },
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

  // Lock background scroll & enable Escape dismiss while mobile drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-200 ${
          isScrolled || !isHome || isOpen
            ? "bg-canvas/95 md:bg-[var(--nav-glass)] md:backdrop-blur-md border-b border-rule"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Left: Restrained human wordmark */}
          <Link
            href="/"
            onClick={() => setOpenForPath(null)}
            className="text-[15px] font-medium tracking-[-0.015em] text-ink hover:text-brand transition-colors whitespace-nowrap py-2"
          >
            {siteConfig.displayName}
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-7">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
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

          {/* Mobile controls — 44px minimum thumb tap targets */}
          <div className="flex md:hidden items-center gap-1.5">
            <HeroThemeSwitcher variant="dropdown" compact />
            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center w-11 h-11 text-ink-muted hover:text-ink active:text-brand transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {!isHome && <ScrollProgress />}

        {/* Mobile menu panel */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden border-t border-rule bg-canvas/98 backdrop-blur-lg px-5 py-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] space-y-5 max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto"
            >
              <ul className="divide-y divide-rule border-y border-rule">
                {NAV_LINKS.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenForPath(null)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between py-4 min-h-[52px] text-[19px] tracking-[-0.015em] transition-colors ${
                          active ? "text-brand font-medium" : "text-ink"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="w-1.5 h-1.5 rotate-45 bg-brand" aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center justify-between gap-4 text-[13.5px] text-ink-subtle">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="py-2 min-h-[44px] inline-flex items-center hover:text-ink transition-colors"
                >
                  Email
                </a>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 min-h-[44px] inline-flex items-center hover:text-ink transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 min-h-[44px] inline-flex items-center hover:text-ink transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Tap-outside backdrop scrim so mobile users can dismiss the drawer effortlessly */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpenForPath(null)}
            aria-hidden="true"
            className="md:hidden fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>
    </>
  );
}
