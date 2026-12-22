export type DiagramId =
  | "bharat-evolution"
  | "pft-to-accountly"
  | "vca-pipeline"
  | "bharat-batch-fifo"
  | "bharat-cookie-sse"
  | "shop-ledger";

const DIAGRAM_META: Record<DiagramId, { title: string; subtitle: string }> = {
  "bharat-evolution": {
    title: "Release Trunk & Merged Feature Branch Convergence (Dec 2025 – Oct 2026)",
    subtitle: "987 commits on master across 82 tagged releases (v1.0.0 → v2.11.0)",
  },
  "pft-to-accountly": {
    title: "Codebase Fork (Commit 86828b7) & Parallel Post-Fork Divergence",
    subtitle: "Single-user tracker vs organization-scoped shared transparency ledger",
  },
  "vca-pipeline": {
    title: "Local-First Voice Pipeline: Deterministic Fast Path vs Stage 06 Fallback",
    subtitle: "Audio capture, ONNX STT, SafetyPolicy boundary, COM STA UIA & Chrome MV3 pipe",
  },
  "bharat-batch-fifo": {
    title: "Dual-Mode Batch FIFO Engine & Lazy Stock Migration",
    subtitle: "Non-blocking product toggle + expiry-ordered Batch.remainingQty deductions inside MongoDB session",
  },
  "bharat-cookie-sse": {
    title: "v2.11.0 Auth & Cross-Origin SSE Hardening",
    subtitle: "Replacing localStorage + ?token= SSE URL params with cookie-only httpOnly transport",
  },
  "shop-ledger": {
    title: "Event-Sourced Inventory Guard & Hash-Verified Idempotency",
    subtitle: "Product metadata decoupled from StockBalance with conditional $gte updates & compensating rollback",
  },
};

export function ArchitectureDiagram({
  id,
  compact = false,
}: {
  id: DiagramId;
  compact?: boolean;
}) {
  const meta = DIAGRAM_META[id];

  return (
    <figure
      className={`${
        compact ? "my-0" : "my-8"
      } border border-rule-strong rounded-[4px] bg-surface overflow-hidden shadow-paper`}
    >
      <div className="px-4 py-2.5 border-b border-rule bg-surface-muted/50 flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="text-xs font-semibold text-ink">
          {meta.title}
        </figcaption>
        <span className="font-mono text-[11px] text-ink-subtle">
          {meta.subtitle}
        </span>
      </div>

      <div className="p-3 sm:p-5 bg-canvas/60 overflow-x-auto overscroll-x-contain">
        {id === "bharat-evolution" && <BharatEvolutionSvg />}
        {id === "pft-to-accountly" && <PftToAccountlySvg />}
        {id === "vca-pipeline" && <VcaPipelineSvg />}
        {id === "bharat-batch-fifo" && <BharatBatchFifoSvg />}
        {id === "bharat-cookie-sse" && <BharatCookieSseSvg />}
        {id === "shop-ledger" && <ShopLedgerSvg />}
      </div>
      <div className="sm:hidden px-3 py-1.5 border-t border-rule/60 bg-surface-muted/40 font-mono text-[10px] text-ink-subtle text-right">
        Swipe diagram →
      </div>
    </figure>
  );
}

function BharatEvolutionSvg() {
  const milestones = [
    { x: 64, tag: "Dec 2025", label: "Initial MERN", sub: "1549f60 (pre-tag)" },
    { x: 215, tag: "v1.0 – v1.3", label: "Credit & Tenant", sub: "-99.8% ageing" },
    { x: 375, tag: "v1.13 – v1.23", label: "B-Tree & SSE Fix", sub: "-73% ledger" },
    { x: 535, tag: "v2.0 – v2.10", label: "FIFO & Printing", sub: "Batch.ts · A4/A5" },
    { x: 688, tag: "v2.11.0", label: "Cookie Auth", sub: "82 tags · 81 rel" },
  ];

  return (
    <svg
      viewBox="0 0 760 228"
      role="img"
      aria-label="Bharat Enterprise release evolution diagram across pre-tag MERN commits, v1.0.0–v1.3.0 multi-tenant reports, v2.0.0 FIFO batch engine, and v2.11.0 cookie hardening"
      className="w-full min-w-[460px] sm:min-w-0 h-auto"
    >
      {/* Main master timeline placed lower so all labels sit unobstructed above */}
      <line x1="42" y1="102" x2="718" y2="102" stroke="var(--accent)" strokeWidth="2.5" />

      {/* Merged branch curves joining cleanly into trunk circles from below */}
      <path d="M 125 162 C 155 162, 165 102, 215 102" fill="none" stroke="var(--primary)" strokeWidth="1.75" strokeDasharray="4 3" />
      <path d="M 315 162 C 345 162, 345 102, 375 102" fill="none" stroke="var(--primary)" strokeWidth="1.75" strokeDasharray="4 3" />
      <path d="M 515 162 C 525 162, 528 102, 535 102" fill="none" stroke="var(--primary)" strokeWidth="1.75" strokeDasharray="4 3" />

      {/* Trunk Milestones (All text strictly above line y=102) */}
      {milestones.map((n, idx) => (
        <g key={n.tag} transform={`translate(${n.x}, 102)`}>
          <circle
            r={idx === 4 ? 7 : 5.5}
            fill={idx === 4 ? "var(--primary)" : "var(--surface)"}
            stroke={idx === 4 ? "var(--primary)" : "var(--accent)"}
            strokeWidth="2.5"
          />
          <text
            y="-52"
            textAnchor="middle"
            className="fill-brand font-mono text-[10px] font-semibold"
          >
            {n.tag}
          </text>
          <text
            y="-34"
            textAnchor="middle"
            className="fill-ink text-[11px] font-semibold"
          >
            {n.label}
          </text>
          <text
            y="-18"
            textAnchor="middle"
            className="fill-ink-subtle font-mono text-[9.5px]"
          >
            {n.sub}
          </text>
        </g>
      ))}

      {/* Merged Feature Branch Labels cleanly below */}
      {[
        { x: 125, name: "refactor-new", desc: "getTenantId + SWR clear" },
        { x: 315, name: "credit-refactor", desc: "Aggregations + round2()" },
        { x: 515, name: "batchandpurchase + sub.", desc: "FIFO + SaaS gating" },
      ].map((b) => (
        <g key={b.name} transform={`translate(${b.x}, 178)`}>
          <rect
            x="-82"
            y="-16"
            width="164"
            height="42"
            rx="4"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text y="0" textAnchor="middle" className="fill-brand font-mono text-[10px] font-semibold">
            {b.name}
          </text>
          <text y="15" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
            {b.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PftToAccountlySvg() {
  return (
    <svg
      viewBox="0 0 740 210"
      role="img"
      aria-label="Diagram comparing Personal Finance Tracker baseline, August 2026 fork commit 86828b7 into Accountly, and continued divergence of both repositories"
      className="w-full min-w-[520px] h-auto"
    >
      {/* Shared PFT origin box */}
      <rect x="20" y="68" width="175" height="72" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="107" y="92" textAnchor="middle" className="fill-ink text-[11px] font-semibold">
        Personal Finance Tracker
      </text>
      <text x="107" y="108" textAnchor="middle" className="fill-ink-muted font-mono text-[9.5px]">
        Sep 2025 · 4e1ad62
      </text>
      <text x="107" y="123" textAnchor="middle" className="fill-ink-subtle font-mono text-[9px]">
        JWT · node-cache · virtual list
      </text>

      {/* Fork diamond */}
      <line x1="195" y1="104" x2="275" y2="104" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="275" y="84" width="120" height="40" rx="4" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.5" />
      <text x="335" y="101" textAnchor="middle" className="fill-brand font-mono text-[10px] font-semibold">
        Fork 86828b7
      </text>
      <text x="335" y="115" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        2026-08-16
      </text>

      {/* Upper path: Accountly */}
      <path d="M 395 96 L 455 54 L 490 54" fill="none" stroke="var(--primary)" strokeWidth="2" />
      <rect x="490" y="18" width="230" height="74" rx="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.5" />
      <text x="605" y="38" textAnchor="middle" className="fill-brand text-[11px] font-semibold">
        Accountly (Shared Org Ledger)
      </text>
      <text x="605" y="54" textAnchor="middle" className="fill-ink-muted font-mono text-[9.5px]">
        organizationId · OWNER/MEMBER RBAC
      </text>
      <text x="605" y="69" textAnchor="middle" className="fill-ink-muted font-mono text-[9.5px]">
        Privacy Veil · 19-Enum AuditLog
      </text>
      <text x="605" y="83" textAnchor="middle" className="fill-ink-subtle font-mono text-[9px]">
        Distributions · SSE Sync (Sep 2026)
      </text>

      {/* Lower path: Continued PFT */}
      <path d="M 395 112 L 455 154 L 490 154" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <rect x="490" y="118" width="230" height="74" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="605" y="138" textAnchor="middle" className="fill-accent text-[11px] font-semibold">
        PFT Post-Fork Evolution
      </text>
      <text x="605" y="154" textAnchor="middle" className="fill-ink-muted font-mono text-[9.5px]">
        Multi-Wallets &amp; Atomic Transfers
      </text>
      <text x="605" y="169" textAnchor="middle" className="fill-ink-muted font-mono text-[9.5px]">
        Debt / EMI Engine (bbfc86b)
      </text>
      <text x="605" y="183" textAnchor="middle" className="fill-ink-subtle font-mono text-[9px]">
        Race Condition Suite · PWA (Nov 2026)
      </text>
    </svg>
  );
}

function VcaPipelineSvg() {
  return (
    <svg
      viewBox="0 0 760 210"
      role="img"
      aria-label="VCA local Rust architecture showing WASAPI audio capture, Silero VAD, ONNX STT, 0.0075ms deterministic parser, optional Stage 06 LLM fallback, SafetyPolicy, and Win32 UIA or Chrome Named Pipe execution"
      className="w-full min-w-[560px] h-auto"
    >
      {/* Main deterministic horizontal spine */}
      <line x1="125" y1="62" x2="625" y2="62" stroke="var(--accent)" strokeWidth="2" />
      {/* Stage boxes */}
      {[
        { x: 20, w: 105, title: "Audio + VAD", sub: "cpal 48kHz · Silero" },
        { x: 150, w: 120, title: "ONNX INT8 STT", sub: "Moonshine / Parakeet" },
        { x: 295, w: 135, title: "Deterministic Parser", sub: "0.0075 ms p50", highlight: true },
        { x: 455, w: 115, title: "SafetyPolicy", sub: "UntrustedDataGuard" },
        { x: 595, w: 145, title: "Isolated Executors", sub: "COM STA UIA · MV3 Pipe" },
      ].map((s) => (
        <g key={s.title}>
          <rect
            x={s.x}
            y="28"
            width={s.w}
            height="68"
            rx="4"
            fill="var(--surface)"
            stroke={s.highlight ? "var(--primary)" : "var(--border-strong)"}
            strokeWidth={s.highlight ? "2" : "1.25"}
          />
          <text
            x={s.x + s.w / 2}
            y="55"
            textAnchor="middle"
            className={`${s.highlight ? "fill-brand" : "fill-ink"} text-[10.5px] font-semibold`}
          >
            {s.title}
          </text>
          <text
            x={s.x + s.w / 2}
            y="74"
            textAnchor="middle"
            className="fill-ink-subtle font-mono text-[9px]"
          >
            {s.sub}
          </text>
        </g>
      ))}

      {/* Optional Stage 06 Fallback branch below parser */}
      <path
        d="M 362 96 L 362 132 M 445 162 L 512 162 L 512 96"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <rect x="245" y="132" width="235" height="58" rx="4" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.25" />
      <text x="362" y="153" textAnchor="middle" className="fill-brand font-mono text-[10px] font-semibold">
        Stage 06 Optional Fallback (Unresolved Queries Only)
      </text>
      <text x="362" y="169" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        Ollama iGPU (q35-2b · 26.3 tok/s) / llama-server CPU (10.9 tok/s)
      </text>
    </svg>
  );
}

function BharatBatchFifoSvg() {
  return (
    <svg
      viewBox="0 0 740 205"
      role="img"
      aria-label="Bharat Enterprise dual-mode batch FIFO architecture showing lazy migration from unbatched product stock to expiry-sorted Batch allocations inside a MongoDB transaction"
      className="w-full min-w-[520px] h-auto"
    >
      <rect x="20" y="34" width="165" height="62" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
      <text x="102" y="59" textAnchor="middle" className="fill-ink text-[10.5px] font-semibold">
        Invoice Line Item
      </text>
      <text x="102" y="76" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        isBatchTrackingEnabled?
      </text>

      {/* Upper non-batch branch */}
      <path d="M 185 52 L 245 52" stroke="var(--accent)" strokeWidth="1.75" />
      <rect x="245" y="24" width="205" height="56" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.25" />
      <text x="347" y="46" textAnchor="middle" className="fill-accent text-[10.5px] font-semibold">
        Standard Stock Mode
      </text>
      <text x="347" y="63" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        Atomic $inc on Product.currentStockQty
      </text>

      {/* Lower batch branch */}
      <path d="M 185 78 L 215 78 L 215 138 L 245 138" fill="none" stroke="var(--primary)" strokeWidth="1.75" />
      <rect x="245" y="102" width="205" height="74" rx="4" fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="1.5" />
      <text x="347" y="123" textAnchor="middle" className="fill-brand text-[10.5px] font-semibold">
        Dual-Mode Batch FIFO / Manual
      </text>
      <text x="347" y="139" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        Lazy unallocated {"->"} Batch JIT seed
      </text>
      <text x="347" y="154" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        allocateFifoStock (expiryDate ASC)
      </text>
      <text x="347" y="167" textAnchor="middle" className="fill-ink-subtle font-mono text-[8.5px]">
        or explicit manual lot allocations
      </text>

      {/* Commit Transaction sink */}
      <path d="M 450 52 L 495 52 L 495 96 L 520 96 M 450 138 L 495 138 L 495 96" fill="none" stroke="var(--border-strong)" strokeWidth="1.75" />
      <rect x="520" y="54" width="200" height="84" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.75" />
      <text x="620" y="79" textAnchor="middle" className="fill-ink text-[10.5px] font-semibold">
        MongoDB ACID Session
      </text>
      <text x="620" y="96" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        1. $inc Batch.remainingQty (-qty)
      </text>
      <text x="620" y="110" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        2. Sync Product.currentStockQty
      </text>
      <text x="620" y="124" textAnchor="middle" className="fill-brand font-mono text-[9px]">
        3. Append StockMovement Ledger
      </text>
    </svg>
  );
}

function BharatCookieSseSvg() {
  return (
    <svg
      viewBox="0 0 740 190"
      role="img"
      aria-label="Comparison diagram between pre-v2.11.0 localStorage JWT plus query string SSE tokens and v2.11.0 cookie-only httpOnly REST plus withCredentials SSE with CSRF origin guard"
      className="w-full min-w-[520px] h-auto"
    >
      {/* Before */}
      <rect x="20" y="20" width="320" height="145" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.25" />
      <text x="180" y="44" textAnchor="middle" className="fill-danger font-mono text-[10.5px] font-semibold">
        BEFORE (Pre-v2.11.0 Double Exposure)
      </text>
      <text x="180" y="72" textAnchor="middle" className="fill-ink text-[10px]">
        1. Login returned JWT in JSON + localStorage
      </text>
      <text x="180" y="96" textAnchor="middle" className="fill-ink text-[10px]">
        2. EventSource passed ?token=&lt;JWT&gt; in URL query
      </text>
      <text x="180" y="120" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        Risk: XSS token read + proxy/access-log JWT leak
      </text>
      <text x="180" y="142" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        Loose string checks on SSE &amp; signup
      </text>

      {/* Arrow */}
      <line x1="348" y1="92" x2="392" y2="92" stroke="var(--brand)" strokeWidth="2.5" />
      <polygon points="392,86 402,92 392,98" fill="var(--primary)" />

      {/* After */}
      <rect x="408" y="20" width="312" height="145" rx="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.75" />
      <text x="564" y="44" textAnchor="middle" className="fill-brand font-mono text-[10.5px] font-semibold">
        v2.11.0 COOKIE-ONLY + ORIGIN GUARD
      </text>
      <text x="564" y="72" textAnchor="middle" className="fill-ink text-[10px]">
        1. Set-Cookie: httpOnly, SameSite (no body JWT)
      </text>
      <text x="564" y="96" textAnchor="middle" className="fill-ink text-[10px]">
        2. EventSource(..., {"{ withCredentials: true }"})
      </text>
      <text x="564" y="120" textAnchor="middle" className="fill-ink-muted font-mono text-[9px]">
        3. verifyRequestOrigin + 1mb clamp + 1..100 paging
      </text>
      <text x="564" y="142" textAnchor="middle" className="fill-accent font-mono text-[9px]">
        4. O(1) Disposable Email Set + Honeypot Signup Guard
      </text>
    </svg>
  );
}

function ShopLedgerSvg() {
  return (
    <svg
      viewBox="0 0 740 190"
      role="img"
      aria-label="Shop Inventory Ledger architecture diagram showing IdempotencyKey SHA-256 verification, conditional $gte StockBalance atomic update, immutable StockMovement log, and compensating rollback"
      className="w-full min-w-[520px] h-auto"
    >
      <line x1="175" y1="92" x2="555" y2="92" stroke="var(--accent)" strokeWidth="2" />
      {[
        { x: 20, w: 155, title: "1. Idempotency Gate", sub: "SHA-256 hashPayload()", foot: "Replay or 409 mismatch" },
        { x: 200, w: 175, title: "2. Conditional Guard", sub: "currentStock: { $gte: qty }", foot: "409 Insufficient Stock", accent: true },
        { x: 400, w: 165, title: "3. Immutable Event", sub: "StockMovement.create", foot: "sum(IN)-sum(OUT) parity" },
        { x: 585, w: 135, title: "Fallback Rollback", sub: "No Replica Set?", foot: "Compensating $inc undo" },
      ].map((s) => (
        <g key={s.title}>
          <rect
            x={s.x}
            y="42"
            width={s.w}
            height="100"
            rx="4"
            fill="var(--surface)"
            stroke={s.accent ? "var(--primary)" : "var(--border-strong)"}
            strokeWidth={s.accent ? "2" : "1.25"}
          />
          <text
            x={s.x + s.w / 2}
            y="72"
            textAnchor="middle"
            className={`${s.accent ? "fill-brand" : "fill-ink"} text-[10.5px] font-semibold`}
          >
            {s.title}
          </text>
          <text
            x={s.x + s.w / 2}
            y="95"
            textAnchor="middle"
            className="fill-ink-muted font-mono text-[9.5px]"
          >
            {s.sub}
          </text>
          <text
            x={s.x + s.w / 2}
            y="120"
            textAnchor="middle"
            className="fill-ink-subtle font-mono text-[9px]"
          >
            {s.foot}
          </text>
        </g>
      ))}
    </svg>
  );
}
