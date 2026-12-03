"use client";

import { useEffect, useState } from "react";
import { ListFilter } from "lucide-react";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function ArticleToc({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-18% 0px -70% 0px", threshold: 0 }
    );

    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <>
      {/* Mobile / Tablet Compact Accordion ToC */}
      <details className="xl:hidden mb-8 border border-rule rounded-[4px] bg-surface px-4 py-3">
        <summary className="flex items-center justify-between gap-2 font-mono text-xs font-semibold text-ink cursor-pointer select-none min-h-[32px]">
          <span className="inline-flex items-center gap-2">
            <ListFilter className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
            <span>On this page ({headings.length})</span>
          </span>
        </summary>
        <nav aria-label="Table of contents" className="mt-3 pt-3 border-t border-rule">
          <ul className="space-y-1.5 text-xs">
            {headings.map((h) => (
              <li key={h.id} className={h.level === 3 ? "pl-4" : ""}>
                <a
                  href={`#${h.id}`}
                  className={`block py-1 transition-colors ${
                    activeId === h.id
                      ? "text-brand font-semibold"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </details>

      {/* Desktop Sticky Sidebar Rail */}
      <aside className="hidden xl:block">
        <nav
          aria-label="Table of contents"
          className="sticky top-24 border-l border-rule pl-4 space-y-2.5"
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle font-semibold">
            Contents
          </p>
          <ul className="space-y-1.5 text-xs leading-snug">
            {headings.map((h) => (
              <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                <a
                  href={`#${h.id}`}
                  className={`block py-0.5 transition-colors ${
                    activeId === h.id
                      ? "text-brand font-medium"
                      : "text-ink-subtle hover:text-ink"
                  }`}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
