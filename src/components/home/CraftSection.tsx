"use client";

import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

interface StrengthRow {
  num: string;
  title: string;
  proof: string;
  tags: string;
  detail: string;
  project: string;
  href: string;
}

const STRENGTHS: StrengthRow[] = [
  {
    num: "01",
    title: "ACID & Ledgers",
    proof: "Zero drift",
    tags: "Transactions · Idempotency · FIFO",
    detail:
      "Invoices, batch allocations, and balances commit atomically with retry-safe request keys.",
    project: "Bharat Enterprise",
    href: "/work/bharat-enterprise",
  },
  {
    num: "02",
    title: "Query Speed",
    proof: "2.3 MB → 5 KB",
    tags: "Aggregations · ESR Indexes",
    detail:
      "Server-side MongoDB pipelines cut ageing payloads 99.8% and cold ledger reads from 128 → 35 ms.",
    project: "Bharat Enterprise",
    href: "/work/bharat-enterprise",
  },
  {
    num: "03",
    title: "Native Rust",
    proof: "0.0075 ms parse",
    tags: "Win32 · ONNX · Zero Electron",
    detail:
      "Deterministic command fast path bypasses LLM hops on local hardware; 414/414 tests pass.",
    project: "VCA",
    href: "/work/vca",
  },
  {
    num: "04",
    title: "Security & Auth",
    proof: "Server-enforced",
    tags: "tenantId · RBAC · httpOnly",
    detail:
      "Session-derived multi-tenancy, module RBAC guards, CSRF checks, and cookie JWT streams.",
    project: "Bharat Enterprise",
    href: "/work/bharat-enterprise",
  },
  {
    num: "05",
    title: "End-to-End Delivery",
    proof: "Concept → live",
    tags: "React · TS · Node · MongoDB",
    detail:
      "Designed, deployed, and iterated directly around active wholesale billing workflows.",
    project: "View all work",
    href: "/work",
  },
];

export function CraftSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="strengths"
      className="relative py-20 sm:py-28 lg:py-32 bg-canvas border-b border-rule overflow-hidden"
    >
      {/* Subtle Loki branching SVG motif framing top seam */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 right-0 w-full h-24 opacity-25 pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M0,1 C260,1 380,62 620,62 C860,62 980,1 1440,1"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1"
        />
        <path
          d="M0,1 C320,18 460,92 720,92 C980,92 1140,18 1440,1"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 lg:pr-24 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-serif italic text-[17px] text-accent mb-1">
              Engineering
            </p>
            <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-[0.02em] leading-[0.86] text-ink">
              CORE STRENGTHS
            </h2>
          </div>
        </div>

        {/* Crisp, ultra-short interactive strength rows with Loki gold/emerald thread highlights */}
        <div
          data-craft-stack
          style={{ perspective: "1200px" }}
          className="border-t border-rule divide-y divide-rule"
        >
          {STRENGTHS.map((row, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={row.num}
                data-craft-band
                onMouseMove={handleMove}
                style={{ transformOrigin: "top center" }}
                className={`timeline-card-glow relative transition-colors overflow-hidden ${
                  isOpen ? "bg-surface/75" : "hover:bg-surface/40"
                }`}
              >
                {/* Thin left sacred-timeline indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-[2px] transition-opacity duration-200 ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    background:
                      "linear-gradient(180deg, var(--accent) 0%, var(--primary) 100%)",
                  }}
                />

                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="relative z-10 w-full py-5 sm:py-7 px-3 sm:px-5 flex items-center justify-between gap-3 sm:grid sm:grid-cols-12 text-left cursor-pointer"
                >
                  <div className="flex items-start gap-3 min-w-0 sm:contents">
                    <span className="pt-1 sm:pt-0 sm:col-span-1 font-mono text-[12px] text-accent shrink-0">
                      {row.num}
                    </span>

                    <div className="min-w-0 sm:contents">
                      <h3 className="sm:col-span-4 text-[1.18rem] min-[390px]:text-xl sm:text-2xl lg:text-[1.75rem] font-medium tracking-[-0.025em] text-ink leading-snug">
                        {row.title}
                      </h3>

                      <span className="block mt-0.5 sm:mt-0 sm:col-span-3 text-[12.5px] sm:text-[13.5px] font-medium text-brand">
                        {row.proof}
                      </span>
                    </div>
                  </div>

                  <span className="hidden lg:block lg:col-span-3 text-[13px] text-ink-subtle truncate">
                    {row.tags}
                  </span>

                  <div className="shrink-0 sm:col-span-1 flex items-center justify-end">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 sm:w-7 sm:h-7 border transition-colors ${
                        isOpen
                          ? "border-accent text-accent"
                          : "border-rule-strong text-ink-subtle"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </button>

                {/* Unfolded concise proof receipt */}
                <div
                  className="accordion-content relative z-10"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div className="accordion-inner">
                    <div className="pb-5 sm:pb-6 px-3 sm:px-5 grid grid-cols-12 gap-3">
                      <div className="hidden sm:block sm:col-span-1" />
                      <div className="col-span-12 sm:col-span-11 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-t border-rule/70 pt-4">
                        <p className="text-[14px] text-ink-muted max-w-2xl leading-relaxed">
                          {row.detail}
                        </p>
                        <Link
                          href={row.href}
                          className="link-underline shrink-0 self-start sm:self-auto inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-[13.5px] font-medium text-accent hover:text-brand transition-colors"
                        >
                          <span>{row.project}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
