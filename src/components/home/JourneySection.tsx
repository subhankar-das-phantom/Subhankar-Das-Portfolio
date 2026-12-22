import { TechBadge } from "@/components/ui/TechBadge";

const MILESTONES = [
  {
    year: "2024",
    role: "Academic foundation",
    title: "BCA (Hons.) — Kazi Nazrul University",
    detail: "8.87 avg SGPA across Semesters I–IV alongside shipping real software.",
  },
  {
    year: "2025",
    role: "First daily-use products",
    title: "Personal Finance Tracker → Accountly",
    detail: "Evolved from personal spreadsheets into shared group transparency workspaces.",
  },
  {
    year: "2025–26",
    role: "Production operational SaaS",
    title: "Bharat Enterprise",
    detail: "Multi-tenant GST billing, ledgers & FIFO batch inventory for pharma wholesale.",
  },
  {
    year: "2026",
    role: "Native systems & applied AI",
    title: "VCA",
    detail: "Zero-Electron native Rust desktop & browser automation agent (414 tests).",
  },
];

const PROOF_METRICS = [
  { target: 99.8, decimals: 1, suffix: "%", label: "Smaller API payload" },
  { target: 73, decimals: 0, suffix: "%", label: "Faster ledger query" },
  { target: 414, decimals: 0, suffix: "", label: "Passing Rust tests" },
  { target: 8.87, decimals: 2, suffix: "", label: "BCA honours avg" },
];

const CORE_STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "Rust",
  "Tailwind CSS",
  "Win32",
  "ONNX",
  "Docker",
  "Vitest",
];

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative py-20 sm:py-28 lg:py-32 bg-surface/25 border-b border-rule overflow-hidden"
    >
      <div
        className="timeline-branch-rule absolute top-0 left-0 right-0 h-px pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 lg:pr-24 space-y-16 sm:space-y-20">
        {/* Top split: sticky chapter header + growing timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28 lg:self-start">
            <p className="font-serif italic text-[17px] text-accent">Timeline</p>
            <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-[0.02em] leading-[0.86] text-ink">
              BUILD<br />LOG
            </h2>
            <p className="text-[14.5px] text-ink-subtle max-w-xs leading-relaxed">
              Academic foundations, shipped products, and systems engineering work.
            </p>
            {/* Subtle Loki branching SVG ornament */}
            <svg
              viewBox="0 0 280 80"
              className="w-56 h-16 opacity-35 mt-4 hidden lg:block"
              aria-hidden="true"
            >
              <path
                d="M0,40 C70,40 100,14 170,14 C220,14 245,28 280,28"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.2"
              />
              <path
                d="M0,40 C70,40 110,66 190,66 C230,66 250,52 280,52"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="1.2"
              />
              <circle cx="0" cy="40" r="3" fill="var(--accent)" />
            </svg>
          </div>

          <div className="lg:col-span-7 relative pl-8 sm:pl-12">
            {/* Growing vertical sacred timeline stem (emerald -> gold), mathematically centered with diamond ticks */}
            <div
              className="absolute left-[10px] sm:left-[12px] top-2 bottom-2 w-px bg-rule"
              aria-hidden="true"
            >
              <div
                data-journey-stem
                className="w-full h-full origin-top scale-y-0"
                style={{
                  background:
                    "linear-gradient(180deg, var(--primary) 0%, var(--accent) 55%, var(--primary) 100%)",
                }}
              />
            </div>

            <ol className="space-y-5 sm:space-y-7">
              {MILESTONES.map((m) => (
                <li
                  key={m.year}
                  data-journey-item
                  className="relative group"
                >
                  <span
                    data-journey-dot
                    className="absolute left-[-21.5px] sm:left-[-35.5px] -translate-x-1/2 top-7 w-[9px] h-[9px] rotate-45 bg-canvas border border-rule-strong transition-colors"
                    aria-hidden="true"
                  />

                  <div className="p-5 sm:p-7 rounded-xl border border-rule bg-surface/80 hover:border-brand/55 transition-colors">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <span className="font-display text-3xl sm:text-4xl tracking-[0.03em] text-brand leading-none">
                        {m.year}
                      </span>
                      <span className="text-[12px] text-ink-subtle">
                        {m.role}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-ink">
                      {m.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-ink-muted max-w-xl">
                      {m.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Integrated Proof Grid + Stack Rail */}
        <div
          id="impact"
          className="rounded-2xl border border-rule bg-surface/60 p-5 sm:p-10 space-y-7 sm:space-y-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-6">
            {PROOF_METRICS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1 border-l-2 border-brand/70 pl-3.5 sm:pl-5"
              >
                <span
                  data-count-target={stat.target}
                  data-count-decimals={stat.decimals}
                  data-count-suffix={stat.suffix}
                  className="font-display text-[2.6rem] min-[390px]:text-5xl sm:text-6xl lg:text-[4.25rem] tracking-[0.02em] leading-none text-ink tabular-nums"
                >
                  {stat.target}
                  {stat.suffix}
                </span>
                <span className="text-[12.5px] sm:text-[13px] text-ink-subtle">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-rule flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-3">
            <span className="font-serif italic text-[16px] text-accent mr-1">
              Stack
            </span>
            {CORE_STACK.map((tech) => (
              <TechBadge
                key={tech}
                name={tech}
                size={15}
                className="text-[13.5px] text-ink-muted hover:text-ink transition-colors"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
