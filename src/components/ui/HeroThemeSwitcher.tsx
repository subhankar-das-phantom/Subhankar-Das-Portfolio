"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, RotateCcw } from "lucide-react";
import { HERO_THEME_LIST, HERO_THEMES, useHeroTheme } from "@/lib/hero-theme";

interface HeroThemeSwitcherProps {
  variant?: "inline" | "dropdown";
  compact?: boolean;
  showReplay?: boolean;
  className?: string;
}

export function HeroThemeSwitcher({
  variant = "inline",
  compact = false,
  showReplay = false,
  className = "",
}: HeroThemeSwitcherProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { heroTheme, setHeroTheme, replayIntro } = useHeroTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || variant !== "dropdown") return;

    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, variant]);

  if (variant === "dropdown") {
    const current = HERO_THEMES[heroTheme];

    return (
      <div ref={containerRef} className={`relative inline-block ${className}`}>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Theme selector, current theme ${current.label}`}
          className="inline-flex items-center gap-2 px-3 py-1.5 min-h-[44px] sm:min-h-[36px] border border-rule-strong/80 hover:border-ink-subtle bg-surface/65 backdrop-blur-md text-[12.5px] text-ink transition-colors cursor-pointer"
        >
          <span
            className="w-2 h-2 rotate-45 shrink-0"
            style={{ backgroundColor: current.swatch }}
            aria-hidden="true"
          />
          <span className={compact ? "hidden sm:inline font-medium" : "font-medium"}>
            {current.label}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-ink-subtle transition-transform duration-150 ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              role="listbox"
              aria-label="Select visual theme"
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-full mt-2 w-[min(14.5rem,calc(100vw-2rem))] border border-rule-strong bg-canvas/96 backdrop-blur-xl shadow-plate p-1.5 z-50"
            >
              <div className="px-2.5 pt-1.5 pb-1.5 border-b border-rule/80 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                  Theme
                </span>
                <span className="font-mono text-[10px] text-ink-subtle">
                  {isHome ? "Replays intro" : "Palette only"}
                </span>
              </div>

              <div className="py-1 space-y-0.5">
                {HERO_THEME_LIST.map((item) => {
                  const active = heroTheme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setOpen(false);
                        setHeroTheme(item.id, { replay: true });
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-2.5 py-2.5 sm:py-2 min-h-[44px] sm:min-h-0 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-surface-muted text-ink"
                          : "text-ink-muted hover:bg-surface hover:text-ink"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="flex flex-col gap-[2px] shrink-0"
                          aria-hidden="true"
                        >
                          <span
                            className="block w-3.5 h-[3px]"
                            style={{ backgroundColor: item.swatch }}
                          />
                          <span
                            className="block w-2.5 h-[2px] opacity-85"
                            style={{ backgroundColor: item.accentSwatch }}
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[13px] font-medium leading-tight">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-ink-subtle truncate leading-tight mt-0.5">
                            {item.tagline}
                          </div>
                        </div>
                      </div>
                      {active && (
                        <Check
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: item.swatch }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {isHome && (
                <div className="pt-1 border-t border-rule/80">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      replayIntro();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-[12px] text-ink-subtle hover:text-ink hover:bg-surface transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Replay opening</span>
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      role="group"
      aria-label="Theme mode"
    >
      {HERO_THEME_LIST.map((item, idx) => {
        const active = heroTheme === item.id;
        return (
          <div key={item.id} className="inline-flex items-center">
            {idx > 0 && (
              <span
                className="mx-1.5 text-rule-strong select-none text-[11px]"
                aria-hidden="true"
              >
                /
              </span>
            )}
            <button
              type="button"
              onClick={() => setHeroTheme(item.id, { replay: true })}
              aria-pressed={active}
              title={`${item.label} — ${item.tagline}`}
              className={`relative py-2 sm:py-1 px-0.5 min-h-[44px] sm:min-h-0 inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap ${
                compact ? "min-w-[36px] sm:min-w-0 text-[12px]" : "text-[13px]"
              } ${
                active
                  ? "text-ink font-medium"
                  : "text-ink-subtle hover:text-ink-muted"
              }`}
            >
              <span className={compact ? "hidden sm:inline" : "inline"}>
                {item.label}
              </span>
              {compact && (
                <span
                  className="inline-block sm:hidden w-2 h-2 rotate-45 align-middle"
                  style={{
                    backgroundColor: active ? item.swatch : "transparent",
                    border: `1px solid ${item.swatch}`,
                  }}
                  aria-label={item.label}
                />
              )}
              {active && (
                <span
                  className="block absolute left-0 right-0 bottom-1.5 sm:-bottom-0.5 h-[1.5px]"
                  style={{ backgroundColor: item.swatch }}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        );
      })}

      {showReplay && isHome && (
        <button
          type="button"
          onClick={replayIntro}
          aria-label="Replay intro animation"
          title="Replay intro"
          className="ml-2 pl-2.5 sm:ml-3 sm:pl-3 border-l border-rule inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[40px] sm:min-w-0 sm:min-h-0 px-1 text-[12px] text-ink-subtle hover:text-ink transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span className="hidden sm:inline">Replay</span>
        </button>
      )}
    </div>
  );
}
