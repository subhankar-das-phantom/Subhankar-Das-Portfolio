"use client";

import { useEffect, useState } from "react";

interface Chapter {
  id: string;
  label: string;
}

const CHAPTERS: Chapter[] = [
  { id: "hero", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "strengths", label: "Strengths" },
  { id: "journey", label: "Timeline" },
  { id: "contact", label: "Contact" },
];

/**
 * Restrained vertical chapter rail pinned along the right edge on desktop (lg+).
 * Crisp hairline diamond markers — zero glowing/pulsing neon dots.
 */
export function TimelineScrollGuide() {
  const [activeId, setActiveId] = useState("hero");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);

      const probe = scrollTop + window.innerHeight * 0.35;
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= probe) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.offsetTop, behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Page chapters"
      className="hidden lg:flex fixed right-6 xl:right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end pointer-events-none"
    >
      <div className="relative flex flex-col items-center gap-7 py-2 pointer-events-auto">
        <div
          className="absolute top-2 bottom-2 right-[5px] w-px bg-rule"
          aria-hidden="true"
        >
          <div
            className="w-full origin-top transition-[transform] duration-100 ease-out"
            style={{
              height: "100%",
              transform: `scaleY(${progress})`,
              background:
                "linear-gradient(180deg, var(--primary) 0%, var(--accent) 55%, var(--primary) 100%)",
            }}
          />
        </div>

        {CHAPTERS.map((ch) => {
          const active = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpTo(ch.id)}
              aria-label={`Jump to ${ch.label}`}
              aria-current={active ? "location" : undefined}
              className="group relative flex items-center gap-3 cursor-pointer"
            >
              <span
                className={`text-[11px] tracking-[0.02em] transition-all duration-200 whitespace-nowrap ${
                  active
                    ? "opacity-100 translate-x-0 text-ink font-medium"
                    : "opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-ink-subtle"
                }`}
              >
                {ch.label}
              </span>

              <span className="relative flex items-center justify-center w-[11px] h-[11px]">
                <span
                  className={`w-[6px] h-[6px] rotate-45 border transition-all duration-200 ${
                    active
                      ? "scale-125 border-[var(--accent)] bg-[var(--accent)]"
                      : "border-rule-strong bg-canvas group-hover:border-[var(--accent)]"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
