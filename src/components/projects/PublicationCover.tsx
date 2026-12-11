import type { Project } from "@/data/projects";

interface PublicationCoverProps {
  project: Project;
  variant?: "shelf" | "spread";
  editionLabel?: string;
}

function CoverGraphic({ slug, isDarkCover }: { slug: string; isDarkCover?: boolean }) {
  if (slug === "bharat-enterprise") {
    return (
      <svg
        viewBox="0 0 280 124"
        className="w-full h-28"
        role="img"
        aria-label="Abstract architectural diagram of Bharat Enterprise FIFO batch lots and ACID chronological ledger"
      >
        {/* Horizontal ledger lines */}
        <line x1="8" y1="22" x2="272" y2="22" className="stroke-rule" strokeWidth="1" />
        <line x1="8" y1="62" x2="272" y2="62" className="stroke-rule" strokeWidth="1" />
        <line x1="8" y1="102" x2="272" y2="102" className="stroke-rule" strokeWidth="1" />

        {/* Multi-tenant ledger partitions */}
        <rect x="14" y="30" width="58" height="24" rx="2" fill="none" className="stroke-ink" strokeWidth="1.3" />
        <text x="43" y="45" textAnchor="middle" className="fill-ink text-[8px] font-mono">Invoice</text>

        <line x1="72" y1="42" x2="104" y2="42" className="stroke-brand cover-motif-flow" strokeWidth="1.6" />
        <circle cx="88" cy="42" r="2.5" className="fill-accent" />

        {/* Expiring Batch FIFO Blocks */}
        <rect x="104" y="28" width="22" height="28" rx="1.5" className="fill-brand stroke-brand" />
        <rect x="130" y="33" width="22" height="23" rx="1.5" className="fill-brand-soft stroke-brand" strokeWidth="1" />
        <rect x="156" y="38" width="22" height="18" rx="1.5" fill="none" className="stroke-rule-strong" strokeWidth="1" />

        <line x1="178" y1="42" x2="206" y2="42" className="stroke-brand cover-motif-flow" strokeWidth="1.6" />
        <rect x="206" y="30" width="60" height="24" rx="2" fill="none" className="stroke-ink" strokeWidth="1.3" />
        <text x="236" y="45" textAnchor="middle" className="fill-ink text-[8px] font-mono">Ledger</text>

        {/* Payload Reduction Comparison Rule */}
        <rect x="14" y="78" width="252" height="6" rx="1" className="fill-surface-muted" />
        <rect x="14" y="78" width="16" height="6" rx="1" className="fill-accent" />
        <text x="38" y="83" className="fill-ink-subtle text-[7.5px] font-mono">
          Ageing payload ~2.3 MB to ~5 KB
        </text>
      </svg>
    );
  }

  if (slug === "vca") {
    const strokeMuted = isDarkCover ? "rgba(255,255,255,0.2)" : "var(--border-strong)";
    const textMuted = isDarkCover ? "#A6ABB2" : "var(--text-secondary)";
    return (
      <svg
        viewBox="0 0 280 124"
        className="w-full h-28"
        role="img"
        aria-label="Abstract acoustic waveform converging into VCA deterministic fast-path and Win32 execution bridge"
      >
        {/* Acoustic Wave Spectrum */}
        {[16, 28, 42, 22, 36, 18, 30, 14].map((h, idx) => (
          <rect
            key={idx}
            x={12 + idx * 8}
            y={52 - h / 2}
            width="4"
            height={h}
            rx="1.5"
            fill={idx % 2 === 0 ? "#6FA6DF" : "#E18A5B"}
            opacity={0.9 - idx * 0.04}
            className="cover-motif-wave"
            style={{ animationDelay: `${idx * 0.14}s` }}
          />
        ))}

        {/* Convergence vector into Deterministic Fast Path vs LLM Branch */}
        <path
          d="M 80 52 L 116 52 M 116 52 L 154 32 L 204 32 M 116 52 L 154 78 L 204 78"
          fill="none"
          stroke={strokeMuted}
          strokeWidth="1.5"
          className="cover-motif-flow"
        />
        <circle cx="116" cy="52" r="4" fill="#6FA6DF" />
        <circle cx="154" cy="32" r="4" fill="#6FA6DF" />
        <circle cx="154" cy="78" r="3.5" fill="#E18A5B" />

        {/* Fast Path & SafetyPolicy Plates */}
        <rect x="164" y="20" width="96" height="22" rx="2" fill="none" stroke="#6FA6DF" strokeWidth="1.2" />
        <text x="212" y="34" textAnchor="middle" fill="#ECEAE4" className="text-[7.5px] font-mono">
          0.0075ms Rust Path
        </text>

        <rect x="164" y="67" width="96" height="22" rx="2" fill="none" stroke="#E18A5B" strokeDasharray="3 2" strokeWidth="1.2" />
        <text x="212" y="81" textAnchor="middle" fill={textMuted} className="text-[7.5px] font-mono">
          Optional Local LLM
        </text>

        <text x="12" y="112" fill={textMuted} className="text-[7px] font-mono">
          SILERO VAD + ONNX STT → SAFETY POLICY → WIN32 / MV3 PIPE
        </text>
      </svg>
    );
  }

  if (slug === "accountly") {
    return (
      <svg
        viewBox="0 0 280 124"
        className="w-full h-28"
        role="img"
        aria-label="Accountly workspace boundary filtering private contributions to public summary projection"
      >
        <rect x="12" y="18" width="76" height="68" rx="2" fill="none" className="stroke-ink" strokeWidth="1.2" />
        <text x="50" y="34" textAnchor="middle" className="fill-ink text-[7.5px] font-mono">Contributors</text>
        <line x1="22" y1="45" x2="78" y2="45" className="stroke-rule" strokeWidth="1" />
        <line x1="22" y1="55" x2="68" y2="55" className="stroke-rule" strokeWidth="1" />
        <line x1="22" y1="65" x2="74" y2="65" className="stroke-rule" strokeWidth="1" />

        {/* Privacy Membrane */}
        <line x1="128" y1="10" x2="128" y2="94" className="stroke-accent" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="128" y="108" textAnchor="middle" className="fill-accent text-[7px] font-mono">PRIVACY VEIL</text>

        <line x1="88" y1="52" x2="178" y2="52" className="stroke-brand cover-motif-flow" strokeWidth="1.5" />
        <circle cx="128" cy="52" r="3" className="fill-brand" />

        <rect x="178" y="24" width="90" height="56" rx="2" className="fill-brand-soft stroke-brand" strokeWidth="1.2" />
        <text x="223" y="45" textAnchor="middle" className="fill-brand text-[8px] font-mono font-bold">Public Totals</text>
        <text x="223" y="60" textAnchor="middle" className="fill-ink-muted text-[7px] font-mono">AuditLog + Cache</text>
      </svg>
    );
  }

  if (slug === "personal-finance-tracker") {
    return (
      <svg
        viewBox="0 0 280 124"
        className="w-full h-28"
        role="img"
        aria-label="Personal Finance Tracker multi-wallet streams and virtualized ledger geometry"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect
              x="14"
              y={18 + i * 16}
              width={60 + ((i * 29) % 70)}
              height="9"
              rx="1.5"
              className={i === 1 ? "fill-accent" : i % 2 === 0 ? "fill-brand" : "fill-rule-strong"}
            />
          </g>
        ))}
        <line x1="162" y1="14" x2="162" y2="98" className="stroke-rule" strokeWidth="1" />
        <circle cx="216" cy="54" r="30" fill="none" className="stroke-rule-strong" strokeWidth="5" />
        <path
          d="M 216 24 A 30 30 0 0 1 245 62"
          fill="none"
          className="stroke-brand"
          strokeWidth="5"
        />
        <text x="216" y="57" textAnchor="middle" className="fill-ink text-[7.5px] font-mono">
          XLSX / PDF
        </text>
      </svg>
    );
  }

  // EVORA
  return (
    <svg
      viewBox="0 0 280 124"
      className="w-full h-28"
      role="img"
      aria-label="EVORA atomic seat reservation grid and QR ticket pass schematic"
    >
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => {
          const isReserved = row * 6 + col < 13;
          return (
            <rect
              key={`${row}-${col}`}
              x={16 + col * 18}
              y={24 + row * 18}
              width="12"
              height="12"
              rx="1.5"
              className={
                isReserved
                  ? "fill-brand stroke-brand"
                  : "fill-surface-muted stroke-rule-strong"
              }
              strokeWidth="0.9"
            />
          );
        })
      )}
      <line x1="130" y1="50" x2="178" y2="50" className="stroke-brand cover-motif-flow" strokeWidth="1.5" />
      <rect x="178" y="24" width="84" height="52" rx="2" fill="none" className="stroke-ink" strokeWidth="1.3" />
      <text x="220" y="46" textAnchor="middle" className="fill-brand text-[8px] font-mono font-bold">$expr Guard</text>
      <text x="220" y="61" textAnchor="middle" className="fill-ink-subtle text-[7px] font-mono">QR Ticket Pass</text>
    </svg>
  );
}

export function PublicationCover({
  project,
  variant = "shelf",
  editionLabel,
}: PublicationCoverProps) {
  const isVca = project.slug === "vca";
  const isBharat = project.slug === "bharat-enterprise";
  const isAccountly = project.slug === "accountly";
  const isPft = project.slug === "personal-finance-tracker";

  /* Distinct physical stock paper per edition (laid ledger, diagonal twill cotton, graphite mineral) */
  const coverSurface = isVca
    ? "bg-[#202326] text-[#ECEAE2] border-[#383E44] material-graphite-mineral"
    : isBharat
    ? "material-book-stock-ledger text-ink border-rule-strong"
    : isAccountly
    ? "material-book-stock-twill text-ink border-rule-strong"
    : isPft
    ? "material-book-stock-twill text-ink border-rule-strong"
    : "material-book-stock-ledger text-ink border-rule-strong";

  /* Material bookcloth binding bands along the spine */
  const spineBand = isVca
    ? "bg-[#A84E24]"
    : isBharat
    ? "bg-[#1E4E79]"
    : isAccountly
    ? "bg-[#3A3F45]"
    : isPft
    ? "bg-[#9E4922]"
    : "bg-[#2F4E6C]";

  const cleanTimeline = project.timeline.replace(" · ", " / ");

  return (
    <div
      data-cover-variant={variant}
      className={`relative w-full h-full flex overflow-hidden rounded-[3px] border ${coverSurface} ${
        variant === "shelf" ? "shadow-paper" : ""
      }`}
    >
      {/* Left Physical Bookcloth Spine */}
      <div
        className={`w-3.5 sm:w-4 shrink-0 ${spineBand} book-cloth-spine flex flex-col justify-between items-center py-4`}
        aria-hidden="true"
      >
        <span className="w-[1px] h-7 bg-white/30" />
        <span className="w-1.5 h-1.5 rounded-full bg-white/35" />
        <span className="w-[1px] h-7 bg-white/30" />
      </div>

      {/* Debossed Hinge Crease */}
      <div
        className="w-[2px] shrink-0 bg-black/10 dark:bg-white/10"
        aria-hidden="true"
      />

      {/* Publication Cover Plane */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0">
        {/* Top Colophon Header */}
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2 text-xs font-mono">
            <span className={`whitespace-nowrap shrink-0 ${isVca ? "text-[#DE8A5E] font-semibold" : "text-brand font-semibold"}`}>
              {editionLabel ?? project.volumeMeta.volume.replace("VOL. ", "EDITION ")}
            </span>
            <span className={`truncate text-right ${isVca ? "text-[#AFB4BC]" : "text-ink-subtle"}`}>
              {cleanTimeline}
            </span>
          </div>

          <div className="space-y-1.5">
            <p className={`text-xs font-medium ${isVca ? "text-[#78A8D8]" : "text-ink-muted"}`}>
              {project.categoryLabel}
              {project.secondaryDiscipline ? ` / ${project.secondaryDiscipline}` : ""}
            </p>
            <h3
              className={`font-semibold tracking-[-0.03em] leading-[1.06] ${
                isBharat || isVca
                  ? "text-2xl sm:text-[1.75rem]"
                  : "text-xl sm:text-2xl"
              } ${isVca ? "text-[#ECEAE2]" : "text-ink"}`}
            >
              {project.title}
            </h3>
            <p className={`text-[13.5px] sm:text-sm leading-relaxed line-clamp-2 ${isVca ? "text-[#C2C7CF]" : "text-ink-muted"}`}>
              {project.headline}
            </p>
          </div>
        </div>

        {/* Original Domain Architectural Artwork */}
        <div
          className={`py-2 border-y ${
            isVca ? "border-[#363B41]" : "border-rule"
          }`}
        >
          <CoverGraphic slug={project.slug} isDarkCover={isVca} />
        </div>

        {/* Bottom Bookplate Metadata & Editorial Cue */}
        <div className="space-y-2">
          <p
            className={`text-[13px] sm:text-xs leading-relaxed line-clamp-2 ${
              isVca ? "text-[#C2C7CF]" : "text-ink-muted"
            }`}
          >
            {project.summary}
          </p>
          <div className="flex items-center justify-between gap-2 pt-1 font-mono text-xs">
            <span
              className={`truncate ${
                isVca ? "text-[#78A8D8]" : "text-ink-subtle"
              }`}
            >
              {project.volumeMeta.highlightBadge.replace(" · ", " — ")}
            </span>
            {variant === "shelf" && (
              <span
                className={`font-semibold shrink-0 group-hover:underline underline-offset-4 ${
                  isVca ? "text-[#DE8A5E]" : "text-brand"
                }`}
              >
                Open brief
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Physical Right Paper Fore-Edge Stack (Desktop & Tablet) */}
      {variant === "shelf" && (
        <div
          className={`hidden sm:block w-1.5 shrink-0 border-l ${
            isVca
              ? "border-[#363B41] book-fore-edge-dark"
              : "border-rule book-fore-edge"
          }`}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
