const STATS = [
  { target: 99.8, decimals: 1, suffix: "%", label: "Smaller API payload" },
  { target: 73, decimals: 0, suffix: "%", label: "Faster ledger query" },
  { target: 414, decimals: 0, suffix: "", label: "Passing Rust tests" },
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
  "Win32 / ONNX",
  "Docker",
  "Vitest",
];

export function ImpactStrip() {
  return (
    <section
      id="impact"
      className="py-16 sm:py-22 bg-canvas border-b border-rule"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1 border-l-2 border-brand/70 pl-5"
            >
              <span
                data-count-target={stat.target}
                data-count-decimals={stat.decimals}
                data-count-suffix={stat.suffix}
                className="font-display text-6xl sm:text-7xl tracking-[0.02em] leading-none text-ink tabular-nums"
              >
                {stat.target}
                {stat.suffix}
              </span>
              <span className="text-[13.5px] text-ink-subtle">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-rule flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <span className="text-[13px] text-brand font-medium mr-1">
            Stack
          </span>
          {CORE_STACK.map((tech) => (
            <span
              key={tech}
              className="text-[14px] text-ink-muted hover:text-ink transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
