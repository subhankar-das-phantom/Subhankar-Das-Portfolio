"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

export function Navbar() {
  const pathname = usePathname();
  const { isReduced, adaptiveSpring } = useOptimizedAnimation();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [homeSectionLabel, setHomeSectionLabel] = useState("Overview");

  const isOpen = openForPath === pathname;

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Discrete IntersectionObserver on "/" for calm active section label
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionMap: { id: string; label: string }[] = [
      { id: "hero", label: "Overview" },
      { id: "archive", label: "Selected Work" },
      { id: "more-work", label: "Project Index" },
      { id: "bharat-case-study", label: "Bharat Enterprise" },
      { id: "vca-case-study", label: "VCA Systems" },
      { id: "capabilities", label: "Capabilities" },
      { id: "academics", label: "About & Academics" },
      { id: "contact", label: "Contact" },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = sectionMap.find((s) => s.id === entry.target.id);
            if (found) setHomeSectionLabel(found.label);
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    for (const s of sectionMap) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpenForPath(null);
    if (returnFocus) {
      requestAnimationFrame(() => toggleButtonRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          toggleButtonRef.current?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          toggleButtonRef.current?.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeMenu]);

  const activeRouteLabel =
    pathname === "/"
      ? homeSectionLabel
      : pathname.startsWith("/work")
      ? "Work"
      : pathname.startsWith("/blog")
      ? "Journal"
      : pathname.startsWith("/about")
      ? "About"
      : pathname.startsWith("/resume")
      ? "Resume"
      : pathname.startsWith("/contact")
      ? "Contact"
      : "Index";

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-rule bg-canvas md:bg-[var(--nav-glass)] md:backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-[180ms] ${
        isScrolled ? "shadow-paper" : "shadow-none"
      }`}
    >
      <div
        className={`max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4 md:transition-[height] md:duration-[200ms] md:ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled ? "h-14 md:h-13" : "h-14 md:h-16"
        }`}
      >
        {/* Left: Editorial Wordmark + Quiet Animated Chapter Section Label */}
        <div className="flex items-baseline gap-3 min-w-0">
          <Link
            href="/"
            onClick={() => setOpenForPath(null)}
            className="font-serif text-[18px] sm:text-[19px] font-medium tracking-[-0.02em] text-ink hover:text-brand transition-colors whitespace-nowrap"
          >
            {siteConfig.displayName}
          </Link>
          <span className="hidden sm:inline text-rule-strong select-none" aria-hidden="true">
            /
          </span>
          <span className="hidden sm:inline-block overflow-hidden align-bottom">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeRouteLabel}
                initial={isReduced ? false : { opacity: 0.2, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={isReduced ? undefined : { opacity: 0.2, y: -4 }}
                transition={{ duration: isReduced ? 0.01 : 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block font-mono text-xs text-ink-subtle truncate"
              >
                {activeRouteLabel}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        {/* Right: Restrained Primary Editorial Destinations + Accessible Resume + Theme */}
        <nav aria-label="Primary navigation" className="flex items-center gap-1 md:gap-2 shrink-0">
          {[
            { label: "Home", href: "/", isActive: pathname === "/" },
            { label: "Work", href: "/work", isActive: pathname.startsWith("/work") },
            { label: "Journal", href: "/blog", isActive: pathname.startsWith("/blog") },
            { label: "Engineering", href: "/#bharat-case-study", isActive: false, hideMd: true },
            { label: "About", href: "/about", isActive: pathname.startsWith("/about") },
            { label: "Contact", href: "/contact", isActive: pathname.startsWith("/contact") },
          ].map((navItem) => (
            <Link
              key={navItem.href}
              href={navItem.href}
              className={`relative items-center px-2.5 py-2 min-h-[40px] text-xs font-medium transition-colors link-underline ${
                navItem.hideMd ? "hidden lg:inline-flex" : "hidden md:inline-flex"
              } ${
                navItem.isActive ? "text-ink font-semibold" : "text-ink-muted hover:text-ink"
              }`}
            >
              <span>{navItem.label}</span>
              {navItem.isActive && (
                <motion.span
                  layoutId="desktop-nav-underline"
                  transition={isReduced ? { duration: 0.01 } : adaptiveSpring}
                  className="absolute left-2.5 right-2.5 bottom-1.5 h-[1.5px] bg-brand rounded-full pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </Link>
          ))}
          <Link
            href="/resume"
            className={`hidden sm:inline-flex items-center px-3 py-1.5 min-h-[36px] text-xs font-mono border rounded-[3px] transition-colors ${
              pathname.startsWith("/resume")
                ? "border-brand text-brand font-semibold bg-brand-soft/40"
                : "border-rule text-ink-muted hover:border-rule-strong hover:text-ink"
            }`}
          >
            Resume
          </Link>

          <ThemeToggle className="hidden sm:inline-flex ml-1" />

          {/* Mobile / Tablet Compact Trigger */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={isOpen}
            aria-controls="site-nav-drawer"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden btn-tactile inline-flex items-center gap-2 min-h-[44px] px-3.5 text-[13px] font-medium text-ink border border-rule-strong rounded-[4px] bg-surface hover:border-ink-muted cursor-pointer"
          >
            <span>{isOpen ? "Close" : "Menu"}</span>
            {isOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {/* Scroll indicator rule along masthead edge */}
      <ScrollProgress />

      {/* Mobile Overlay Scrim + Slide-Down Drawer (Never Pushes Page Content Down) */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={isReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={isReduced ? undefined : { opacity: 0 }}
              transition={{ duration: isReduced ? 0.01 : 0.15 }}
              onClick={() => closeMenu(false)}
              aria-hidden="true"
              className="md:hidden fixed inset-0 top-14 z-40 bg-black/30"
            />
            <motion.div
              key="nav-drawer"
              id="site-nav-drawer"
              ref={drawerRef}
              role="region"
              aria-label="Mobile navigation drawer"
              initial={isReduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={isReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: isReduced ? 0.01 : 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden absolute left-0 right-0 top-full z-50 border-t border-b border-rule-strong bg-canvas px-5 py-5 space-y-5 max-h-[calc(100dvh-3.5rem)] overflow-y-auto shadow-plate"
            >
              <ul className="divide-y divide-rule border-y border-rule">
                {[
                  { label: "Home", href: "/" },
                  { label: "Selected Work", href: "/work" },
                  { label: "Engineering Journal", href: "/blog" },
                  { label: "Engineering Studies", href: "/#bharat-case-study" },
                  { label: "About & Academics", href: "/about" },
                  { label: "Resume / CV", href: "/resume" },
                  { label: "Contact", href: "/contact" },
                ].map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={isReduced ? false : { opacity: 0.7, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: isReduced ? 0.01 : 0.18,
                      delay: isReduced ? 0 : idx * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      ref={idx === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      onClick={() => closeMenu(false)}
                      className="flex items-center justify-between py-3.5 text-base font-medium text-ink hover:text-brand active:text-brand min-h-[44px]"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4 font-mono text-xs">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-1.5 text-brand font-medium py-1.5 min-h-[40px]"
                  >
                    <SocialIcon brand="email" size={14} />
                    <span>Email</span>
                  </a>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink-muted py-1.5 min-h-[40px]"
                  >
                    <SocialIcon brand="github" size={14} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink-muted py-1.5 min-h-[40px]"
                  >
                    <SocialIcon brand="linkedin" size={14} />
                    <span>LinkedIn</span>
                  </a>
                </div>
                <ThemeToggle className="inline-flex" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
