import type { VolumeMotif } from "@/data/projects";

interface ProjectCoverMotifProps {
  motif: VolumeMotif;
  expanded?: boolean;
}

export function ProjectCoverMotif({
  motif,
  expanded = false,
}: ProjectCoverMotifProps) {
  const heightClass = expanded ? "h-44 sm:h-52" : "h-36 sm:h-40";

  if (motif === "ledger-arch") {
    return (
      <div
        className={`relative w-full ${heightClass} border border-rule bg-canvas rounded-[4px] p-3 flex flex-col justify-between overflow-hidden font-mono`}
      >
        <div className="flex items-center justify-between text-[0.62rem] text-ink-subtle">
          <span>TENANT PARTITION</span>
          <span className="text-brand font-semibold">ACID + FIFO</span>
        </div>

        <svg
          viewBox="0 0 320 96"
          className="w-full h-24"
          role="img"
          aria-label="Multi-tenant FIFO batch allocation and atomic ledger schematic"
        >
          <rect x="6" y="14" width="68" height="28" rx="3" fill="none" className="stroke-rule-strong" strokeWidth="1.2" />
          <text x="40" y="31" textAnchor="middle" className="fill-ink text-[8px]">Invoice TX</text>

          <line x1="74" y1="28" x2="108" y2="28" className="stroke-brand" strokeWidth="1.5" />
          <circle cx="91" cy="28" r="2.5" className="fill-accent" />

          <rect x="108" y="8" width="90" height="40" rx="3" fill="none" className="stroke-brand" strokeWidth="1.5" />
          <text x="153" y="23" textAnchor="middle" className="fill-brand text-[8px] font-bold">FIFO Lots</text>
          <rect x="116" y="30" width="22" height="10" rx="1.5" className="fill-brand-soft stroke-brand" strokeWidth="0.9" />
          <rect x="142" y="30" width="22" height="10" rx="1.5" fill="none" className="stroke-rule-strong" strokeWidth="0.9" />
          <rect x="168" y="30" width="22" height="10" rx="1.5" fill="none" className="stroke-rule" strokeWidth="0.9" />

          <line x1="198" y1="28" x2="230" y2="28" className="stroke-brand" strokeWidth="1.5" />

          <rect x="230" y="14" width="84" height="28" rx="3" fill="none" className="stroke-rule-strong" strokeWidth="1.2" />
          <text x="272" y="31" textAnchor="middle" className="fill-ink text-[8px]">Ledger $inc</text>

          <line x1="6" y1="68" x2="314" y2="68" className="stroke-rule" strokeDasharray="3 3" strokeWidth="1" />
          <rect x="6" y="76" width="308" height="8" rx="2" className="fill-surface-muted" />
          <rect x="6" y="76" width="22" height="8" rx="2" className="fill-brand" />
          <text x="36" y="83" className="fill-ink-subtle text-[7.5px]">Payload: ~2.3 MB raw → ~5 KB aggregated (-99.8%)</text>
        </svg>

        <div className="flex items-center justify-between text-[0.62rem] text-ink-muted">
          <span>createRequestId Guard</span>
          <span>128.38 → 34.64 ms</span>
        </div>
      </div>
    );
  }

  if (motif === "systems-pipeline") {
    return (
      <div
        className={`relative w-full ${heightClass} border border-rule bg-canvas rounded-[4px] p-3 flex flex-col justify-between overflow-hidden font-mono`}
      >
        <div className="flex items-center justify-between text-[0.62rem] text-ink-subtle">
          <span>RUST NATIVE PIPELINE</span>
          <span className="text-brand font-semibold">CPU-FIRST 16GB</span>
        </div>

        <svg
          viewBox="0 0 320 96"
          className="w-full h-24"
          role="img"
          aria-label="VCA voice recognition, deterministic fast path, SafetyPolicy, and COM STA pipeline"
        >
          {/* Waveform Bars */}
          {[14, 24, 34, 18, 28, 12, 20].map((h, i) => (
            <rect
              key={i}
              x={8 + i * 7}
              y={32 - h / 2}
              width="3.5"
              height={h}
              rx="1.5"
              className={i % 2 === 0 ? "fill-brand" : "fill-rule-strong"}
            />
          ))}
          <text x="32" y="58" textAnchor="middle" className="fill-ink-subtle text-[7px]">ONNX STT</text>

          <line x1="60" y1="32" x2="88" y2="32" className="stroke-brand" strokeWidth="1.5" />

          {/* Fast Path Node */}
          <rect x="88" y="14" width="84" height="36" rx="3" className="fill-brand-soft stroke-brand" strokeWidth="1.4" />
          <text x="130" y="29" textAnchor="middle" className="fill-brand text-[8px] font-bold">0.0075 ms</text>
          <text x="130" y="42" textAnchor="middle" className="fill-ink text-[7px]">Deterministic</text>

          {/* Optional LLM bypass dashed below */}
          <path d="M 130 50 L 130 72 L 210 72 L 210 50" fill="none" className="stroke-accent" strokeDasharray="3 2" strokeWidth="1.2" />
          <text x="170" y="83" textAnchor="middle" className="fill-accent text-[7px]">Fallback: Ollama iGPU / llama.cpp</text>

          <line x1="172" y1="32" x2="196" y2="32" className="stroke-brand" strokeWidth="1.5" />

          {/* SafetyPolicy Gate */}
          <rect x="196" y="14" width="52" height="36" rx="3" fill="none" className="stroke-accent" strokeWidth="1.4" />
          <text x="222" y="30" textAnchor="middle" className="fill-accent text-[7.5px] font-bold">Safety</text>
          <text x="222" y="41" textAnchor="middle" className="fill-ink-subtle text-[6.5px]">Policy</text>

          <line x1="248" y1="32" x2="266" y2="32" className="stroke-rule-strong" strokeWidth="1.5" />

          {/* COM STA / Chrome MV3 */}
          <rect x="266" y="12" width="48" height="17" rx="2" fill="none" className="stroke-rule-strong" strokeWidth="1.1" />
          <text x="290" y="23" textAnchor="middle" className="fill-ink text-[6.5px]">COM STA</text>
          <rect x="266" y="35" width="48" height="17" rx="2" fill="none" className="stroke-rule-strong" strokeWidth="1.1" />
          <text x="290" y="46" textAnchor="middle" className="fill-ink text-[6.5px]">MV3 Pipe</text>
        </svg>

        <div className="flex items-center justify-between text-[0.62rem] text-ink-muted">
          <span>Zero Electron / Python</span>
          <span>414 Tests Passed</span>
        </div>
      </div>
    );
  }

  if (motif === "concurrency-guard") {
    return (
      <div
        className={`relative w-full ${heightClass} border border-rule bg-canvas rounded-[4px] p-3 flex flex-col justify-between overflow-hidden font-mono`}
      >
        <div className="flex items-center justify-between text-[0.62rem] text-ink-subtle">
          <span>RACE CONDITION LOCK</span>
          <span className="text-brand font-semibold">APPEND-ONLY</span>
        </div>

        <svg
          viewBox="0 0 320 96"
          className="w-full h-24"
          role="img"
          aria-label="Guarded atomic $gte update serializing concurrent last-item sales"
        >
          <rect x="8" y="10" width="76" height="24" rx="3" fill="none" className="stroke-brand" strokeWidth="1.2" />
          <text x="46" y="25" textAnchor="middle" className="fill-ink text-[7.5px]">Cashier A: -1</text>

          <rect x="8" y="44" width="76" height="24" rx="3" fill="none" className="stroke-accent" strokeWidth="1.2" />
          <text x="46" y="59" textAnchor="middle" className="fill-ink text-[7.5px]">Cashier B: -1</text>

          <line x1="84" y1="22" x2="124" y2="39" className="stroke-brand" strokeWidth="1.3" />
          <line x1="84" y1="56" x2="124" y2="39" className="stroke-accent" strokeWidth="1.3" strokeDasharray="2 2" />

          <rect x="124" y="18" width="90" height="42" rx="3" className="fill-brand-soft stroke-brand" strokeWidth="1.5" />
          <text x="169" y="34" textAnchor="middle" className="fill-brand text-[7.5px] font-bold">{"$gte: qty"}</text>
          <text x="169" y="48" textAnchor="middle" className="fill-ink text-[7px]">stock = 1 -&gt; 0</text>

          <line x1="214" y1="28" x2="242" y2="22" className="stroke-brand" strokeWidth="1.4" />
          <line x1="214" y1="50" x2="242" y2="56" className="stroke-accent" strokeWidth="1.4" />

          <rect x="242" y="10" width="70" height="22" rx="3" fill="none" className="stroke-brand" strokeWidth="1.2" />
          <text x="277" y="24" textAnchor="middle" className="fill-brand text-[7px] font-bold">201 COMMIT</text>

          <rect x="242" y="45" width="70" height="22" rx="3" fill="none" className="stroke-accent" strokeWidth="1.2" />
          <text x="277" y="59" textAnchor="middle" className="fill-accent text-[7px] font-bold">409 REJECT</text>

          <text x="160" y="85" textAnchor="middle" className="fill-ink-subtle text-[7.5px]">
            Invariant: currentStock == sum(IN) - sum(OUT)
          </text>
        </svg>

        <div className="flex items-center justify-between text-[0.62rem] text-ink-muted">
          <span>Idempotency-Key Cache</span>
          <span>25/25 Vitest + CI</span>
        </div>
      </div>
    );
  }

  if (motif === "transparency-flow") {
    return (
      <div
        className={`relative w-full ${heightClass} border border-rule bg-canvas rounded-[4px] p-3 flex flex-col justify-between overflow-hidden font-mono`}
      >
        <div className="flex items-center justify-between text-[0.62rem] text-ink-subtle">
          <span>ORG BOUNDARY &amp; CACHE</span>
          <span className="text-brand font-semibold">RBAC + AUDIT</span>
        </div>

        <svg
          viewBox="0 0 320 96"
          className="w-full h-24"
          role="img"
          aria-label="Accountly private organization ledger projecting through privacy filters to cached public summary"
        >
          <rect x="8" y="14" width="84" height="48" rx="3" fill="none" className="stroke-rule-strong" strokeWidth="1.2" />
          <text x="50" y="30" textAnchor="middle" className="fill-ink text-[8px] font-bold">Org Ledger</text>
          <text x="50" y="43" textAnchor="middle" className="fill-ink-subtle text-[7px]">Owner / Member</text>
          <text x="50" y="54" textAnchor="middle" className="fill-brand text-[7px]">+ AuditLog</text>

          <line x1="92" y1="38" x2="128" y2="38" className="stroke-brand" strokeWidth="1.4" />

          <rect x="128" y="18" width="78" height="40" rx="3" className="fill-brand-soft stroke-brand" strokeWidth="1.3" />
          <text x="167" y="35" textAnchor="middle" className="fill-brand text-[7.5px] font-bold">Privacy Mask</text>
          <text x="167" y="47" textAnchor="middle" className="fill-ink text-[6.5px]">node-cache TTL</text>

          <line x1="206" y1="38" x2="236" y2="38" className="stroke-brand" strokeWidth="1.4" />

          <rect x="236" y="14" width="76" height="48" rx="3" fill="none" className="stroke-rule-strong" strokeWidth="1.2" />
          <text x="274" y="32" textAnchor="middle" className="fill-ink text-[8px]">Read-Only</text>
          <text x="274" y="44" textAnchor="middle" className="fill-ink-subtle text-[7px]">Public Board</text>
          <text x="274" y="55" textAnchor="middle" className="fill-accent text-[6.5px]">PDF / XLSX</text>

          <text x="160" y="83" textAnchor="middle" className="fill-ink-subtle text-[7.5px]">
            Public transparency totals without leaking private member fields
          </text>
        </svg>

        <div className="flex items-center justify-between text-[0.62rem] text-ink-muted">
          <span>Real College Event</span>
          <span>Live on Vercel</span>
        </div>
      </div>
    );
  }

  if (motif === "wallet-engine") {
    return (
      <div
        className={`relative w-full ${heightClass} border border-rule bg-canvas rounded-[4px] p-3 flex flex-col justify-between overflow-hidden font-mono`}
      >
        <div className="flex items-center justify-between text-[0.62rem] text-ink-subtle">
          <span>PERSONAL LEDGER PIPELINE</span>
          <span className="text-brand font-semibold">VIRTUALIZED</span>
        </div>

        <svg
          viewBox="0 0 320 96"
          className="w-full h-24"
          role="img"
          aria-label="Multi-wallet streams feeding virtualized analytics and SheetJS PDFKit exports"
        >
          <rect x="8" y="10" width="72" height="20" rx="2" fill="none" className="stroke-rule-strong" strokeWidth="1.1" />
          <text x="44" y="23" textAnchor="middle" className="fill-ink text-[7px]">Wallets &amp; EMI</text>
          <rect x="8" y="36" width="72" height="20" rx="2" fill="none" className="stroke-rule-strong" strokeWidth="1.1" />
          <text x="44" y="49" textAnchor="middle" className="fill-ink text-[7px]">Budgets</text>

          <line x1="80" y1="20" x2="118" y2="33" className="stroke-brand" strokeWidth="1.3" />
          <line x1="80" y1="46" x2="118" y2="33" className="stroke-brand" strokeWidth="1.3" />

          <rect x="118" y="13" width="90" height="42" rx="3" className="fill-brand-soft stroke-brand" strokeWidth="1.3" />
          <text x="163" y="30" textAnchor="middle" className="fill-brand text-[7.5px] font-bold">Node-Cache</text>
          <text x="163" y="43" textAnchor="middle" className="fill-ink text-[6.8px]">Virtual Scroll</text>

          <line x1="208" y1="33" x2="238" y2="33" className="stroke-brand" strokeWidth="1.3" />

          <rect x="238" y="13" width="74" height="42" rx="3" fill="none" className="stroke-rule-strong" strokeWidth="1.2" />
          <text x="275" y="30" textAnchor="middle" className="fill-ink text-[7.5px]">PDFKit</text>
          <text x="275" y="43" textAnchor="middle" className="fill-ink-subtle text-[7px]">SheetJS .xlsx</text>

          <text x="160" y="80" textAnchor="middle" className="fill-ink-subtle text-[7.5px]">
            Daily personal cashflow system preceding Accountly
          </text>
        </svg>

        <div className="flex items-center justify-between text-[0.62rem] text-ink-muted">
          <span>User-Scoped JWT</span>
          <span>Live on Vercel</span>
        </div>
      </div>
    );
  }

  // atomic-seating (EVORA)
  return (
    <div
      className={`relative w-full ${heightClass} border border-rule bg-canvas rounded-[4px] p-3 flex flex-col justify-between overflow-hidden font-mono`}
    >
      <div className="flex items-center justify-between text-[0.62rem] text-ink-subtle">
        <span>ATOMIC SEAT PREDICATE</span>
        <span className="text-brand font-semibold">ZOD + QR PASS</span>
      </div>

      <svg
        viewBox="0 0 320 96"
        className="w-full h-24"
        role="img"
        aria-label="EVORA seat allocation matrix enforced by atomic MongoDB conditional predicate and QR code pass"
      >
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => {
            const booked = row * 5 + col < 14;
            return (
              <rect
                key={`${row}-${col}`}
                x={10 + col * 14}
                y={12 + row * 12}
                width="10"
                height="8"
                rx="1.5"
                className={
                  booked ? "fill-brand stroke-brand" : "fill-surface-muted stroke-rule-strong"
                }
                strokeWidth="0.8"
              />
            );
          })
        )}

        <line x1="88" y1="36" x2="118" y2="36" className="stroke-brand" strokeWidth="1.3" />

        <rect x="118" y="16" width="112" height="40" rx="3" className="fill-brand-soft stroke-brand" strokeWidth="1.3" />
        <text x="174" y="33" textAnchor="middle" className="fill-brand text-[7px] font-bold">$expr Condition</text>
        <text x="174" y="45" textAnchor="middle" className="fill-ink text-[6.8px]">booked &lt; maxSeats</text>

        <line x1="230" y1="36" x2="254" y2="36" className="stroke-brand" strokeWidth="1.3" />

        <rect x="254" y="16" width="54" height="40" rx="3" fill="none" className="stroke-rule-strong" strokeWidth="1.2" />
        <rect x="264" y="24" width="12" height="12" className="fill-ink" />
        <rect x="282" y="24" width="12" height="12" className="fill-brand" />
        <rect x="264" y="40" width="30" height="8" className="fill-accent" />

        <text x="160" y="80" textAnchor="middle" className="fill-ink-subtle text-[7.5px]">
          Academic MERN platform · Modular controller → service → repo
        </text>
      </svg>

      <div className="flex items-center justify-between text-[0.62rem] text-ink-muted">
        <span>Admin &amp; Super Admin</span>
        <span>Live on Vercel</span>
      </div>
    </div>
  );
}