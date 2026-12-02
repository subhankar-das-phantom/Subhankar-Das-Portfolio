"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";
import { Download, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { useReducedMotion, useIsMobile } from "@/hooks/useOptimizedAnimation";

export function Navbar() {
  const pathname = usePathname();
  const isReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerShown, setDrawerShown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isOpen = openForPath === pathname;

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      const mountFrame = requestAnimationFrame(() => {
        setDrawerMounted(true);
        if (isReduced) {
          setDrawerShown(true);
        } else {
          requestAnimationFrame(() => setDrawerShown(true));
        }
      });
      return () => cancelAnimationFrame(mountFrame);
    } else {
      const hideFrame = requestAnimationFrame(() => setDrawerShown(false));
      const delay = isReduced ? 0 : 220;
      const timer = window.setTimeout(() => setDrawerMounted(false), delay);
      return () => {
        cancelAnimationFrame(hideFrame);
        window.clearTimeout(timer);
      };
    }
  }, [isOpen, isReduced]);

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
    }, 60);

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
        const headerEl = toggleButtonRef.current;

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          headerEl?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          headerEl?.focus();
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
      ? "Overview"
      : pathname.startsWith("/work")
      ? "Work"
      : pathname.startsWith("/about")
      ? "About"
      : pathname.startsWith("/resume")
      ? "Resume"
      : pathname.startsWith("/contact")
      ? "Contact"
      : "Index";

  return (
    <>
      <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
        {/* Minimal Top Morphing Frosted-Glass Pill Bar */}
        <div
          className={`pointer-events-auto relative mx-auto transition-[max-width,border-radius,background-color,box-shadow] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] border ${
            isOpen
              ? "max-w-[1360px] rounded-[6px] border-rule-strong bg-surface shadow-plate"
              : isScrolled
              ? "max-w-[780px] rounded-[6px] border-rule-strong bg-[var(--nav-glass)] backdrop-blur-md shadow-paper"
              : "max-w-[820px] rounded-[6px] border-rule bg-[var(--nav-glass)] backdrop-blur-md"
          }`}
        >
          <ScrollProgress />

          <div className="h-14 px-4 sm:px-5 flex items-center justify-between gap-4">
            {/* Left: Bare Identity + Current Location (Zero Decorative Dots) */}
            <div className="flex items-center gap-2.5 min-w-0">
              <Link
                href="/"
                onClick={() => setOpenForPath(null)}
                className="text-sm font-semibold tracking-[-0.025em] text-ink hover:text-brand transition-colors whitespace-nowrap"
              >
                {siteConfig.displayName}
              </Link>
              <span className="hidden sm:inline font-mono text-xs text-rule-strong select-none">
                /
              </span>
              <span className="hidden sm:inline font-mono text-xs text-ink-subtle truncate">
                {activeRouteLabel}
              </span>
            </div>

            {/* Right: Focused Links + Theme + Morph Menu Trigger */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Link
                href="/work"
                className={`hidden md:inline-flex items-center px-3 py-2 min-h-[40px] font-mono text-xs transition-colors whitespace-nowrap link-underline ${
                  pathname.startsWith("/work")
                    ? "text-ink font-semibold"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Work
              </Link>
              <Link
                href="/resume"
                className={`hidden md:inline-flex items-center px-3 py-2 min-h-[40px] font-mono text-xs transition-colors whitespace-nowrap link-underline ${
                  pathname.startsWith("/resume")
                    ? "text-ink font-semibold"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Resume
              </Link>

              <ThemeToggle className="hidden sm:inline-flex" />

              {/* Morph Trigger */}
              <button
                ref={toggleButtonRef}
                type="button"
                onClick={() =>
                  setOpenForPath((prev) => (prev === pathname ? null : pathname))
                }
                aria-expanded={isOpen}
                aria-controls="site-nav-drawer"
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                className={`btn-tactile inline-flex items-center gap-2 h-10 px-3.5 rounded-[4px] border font-mono text-xs font-medium cursor-pointer whitespace-nowrap ${
                  isOpen
                    ? "bg-inverse text-inverse-fg border-inverse"
                    : "bg-surface text-ink border-rule hover:border-rule-strong hover:bg-surface-muted"
                }`}
              >
                <span>{isOpen ? "Close" : "Menu"}</span>
                {isOpen ? (
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Menu className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Morphing Directory Drawer Expanding Seamlessly Inside the Dock Container */}
          {drawerMounted && (
            <div
              id="site-nav-drawer"
              ref={drawerRef}
              role="region"
              aria-label="Site navigation index"
              style={{ transformOrigin: "top right" }}
              className={`border-t border-rule max-h-[calc(100vh-5.5rem)] overflow-y-auto transition-[opacity,transform] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                drawerShown
                  ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                  : "opacity-0 -translate-y-2 scale-[0.988] pointer-events-none"
              }`}
            >
              <div className="px-5 sm:px-8 lg:px-10 py-7 lg:py-9">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Directory Links */}
                  <nav aria-label="Primary navigation" className="lg:col-span-8">
                    <ul className="divide-y divide-rule border-b border-rule">
                      {siteConfig.navigation.map((item, idx) => {
                        const isActive =
                          item.href === "/"
                            ? pathname === "/"
                            : item.href.startsWith("/#")
                            ? false
                            : pathname.startsWith(item.href);
                        const staggerDelay =
                          drawerShown && !isReduced && !isMobile ? `${idx * 24}ms` : "0ms";

                        return (
                          <li
                            key={item.href}
                            style={{ transitionDelay: staggerDelay }}
                            className={`transition-[opacity,transform] duration-[200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              drawerShown
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-1.5"
                            }`}
                          >
                            <Link
                              ref={idx === 0 ? firstLinkRef : undefined}
                              href={item.href}
                              onClick={() => closeMenu(false)}
                              className="group flex items-baseline justify-between gap-4 py-3.5 transition-colors hover:text-brand min-h-[44px]"
                            >
                              <div className="flex items-baseline gap-4 min-w-0">
                                <span
                                  className={`text-xl sm:text-2xl font-medium tracking-[-0.02em] ${
                                    isActive ? "text-brand" : "text-ink group-hover:text-brand"
                                  }`}
                                >
                                  {item.label}
                                </span>
                                <span className="hidden md:inline text-xs text-ink-muted truncate">
                                  {item.description}
                                </span>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>

                  {/* Coordinates & Quick Actions */}
                  <div className="lg:col-span-4 space-y-5 lg:border-l lg:border-rule lg:pl-8">
                    <div className="space-y-1.5">
                      <p className="text-sm text-ink leading-relaxed">
                        {siteConfig.status}
                      </p>
                      <p className="font-mono text-xs text-ink-muted">
                        {siteConfig.location}, {siteConfig.country}
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-rule">
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={siteConfig.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-tactile inline-flex items-center gap-2 px-3 py-2 text-xs font-mono text-ink bg-canvas border border-rule rounded-[4px] hover:border-rule-strong min-h-[44px]"
                        >
                          <SocialIcon brand="github" size={15} />
                          <span>GitHub</span>
                        </a>
                        <a
                          href={siteConfig.links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-tactile inline-flex items-center gap-2 px-3 py-2 text-xs font-mono text-ink bg-canvas border border-rule rounded-[4px] hover:border-rule-strong min-h-[44px]"
                        >
                          <SocialIcon brand="linkedin" size={15} />
                          <span>LinkedIn</span>
                        </a>
                        <a
                          href={siteConfig.links.resume}
                          download="Subhankar-Das-Resume.pdf"
                          className="btn-tactile inline-flex items-center gap-2 px-3 py-2 text-xs font-mono text-inverse-fg bg-brand hover:bg-brand-hover rounded-[4px] min-h-[44px]"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Resume PDF</span>
                        </a>
                      </div>

                      <div className="pt-1">
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="font-mono text-xs text-brand link-underline py-1"
                        >
                          {siteConfig.email}
                        </a>
                      </div>

                      <div className="sm:hidden pt-3 border-t border-rule flex items-center justify-between">
                        <span className="font-mono text-xs text-ink-subtle">
                          Appearance
                        </span>
                        <ThemeToggle />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Scrim when morphed menu is expanded */}
      {drawerMounted && (
        <div
          onClick={() => closeMenu(false)}
          className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-[1px] transition-opacity duration-[180ms] ${
            drawerShown
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          aria-hidden="true"
        />
      )}
    </>
  );
}
