"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

interface ScenarioResult {
  id: "race" | "idempotency" | "parity";
  label: string;
  initialStock: number;
  requests: string[];
  outcome: { title: string; status: string; stockAfter: number; detail: string; accent?: boolean }[];
  invariant: string;
}

const SCENARIOS: ScenarioResult[] = [
  {
    id: "race",
    label: "Concurrency Race (stock = 1)",
    initialStock: 1,
    requests: [
      "Cashier A: POST /movements { type: SALE_OUT, qty: 1 }",
      "Cashier B: POST /movements { type: SALE_OUT, qty: 1 } (same millisecond)",
    ],
    outcome: [
      {
        title: "Cashier A — WiredTiger Lock First",
        status: "201 COMMITTED",
        stockAfter: 0,
        detail: "Matched { productId, currentStock: { $gte: 1 } }, decremented stock 1 -> 0, wrote immutable SALE_OUT movement.",
      },
      {
        title: "Cashier B — Conditional Predicate Failed",
        status: "409 INSUFFICIENT STOCK",
        stockAfter: 0,
        detail: "Evaluated 0 >= 1 -> 0 matched docs -> rejected cleanly with zero negative stock or orphan ledger record.",
        accent: true,
      },
    ],
    invariant: "Verified in concurrency.test.ts: 10 concurrent requests for 4 items commit 4 and reject 6.",
  },
  {
    id: "idempotency",
    label: "HTTP Idempotency-Key Retry",
    initialStock: 12,
    requests: [
      "POS Drop: POST /movements (Idempotency-Key: req_84a1, qty: 2)",
      "Network Retry: Same Idempotency-Key: req_84a1, qty: 2",
    ],
    outcome: [
      {
        title: "First Execution — Persisted",
        status: "201 COMMITTED",
        stockAfter: 10,
        detail: "Created SALE_OUT movement (-2) and stored response fingerprint under key req_84a1.",
      },
      {
        title: "Retry Execution — Cached Replay",
        status: "200 REPLAYED",
        stockAfter: 10,
        detail: "Returned cached result without inserting a second StockMovement or double-decrementing balance.",
      },
    ],
    invariant: "Altered payload reusing an existing key rejects deterministically with 409 Conflict (idempotency.test.ts).",
  },
  {
    id: "parity",
    label: "Append-Only Parity Proof",
    initialStock: 0,
    requests: [
      "PURCHASE_IN (+50) -> SALE_OUT (-14) -> RETURN_IN (+2) -> ADJUSTMENT_OUT (-1)",
    ],
    outcome: [
      {
        title: "Mathematical Derivation: sum(IN) - sum(OUT)",
        status: "52 - 15 = 37",
        stockAfter: 37,
        detail: "No editable 'stock' input exists on Product forms; physical balance derives strictly from StockMovement deltas.",
      },
      {
        title: "StockBalance Materialized Projection",
        status: "100% PARITY VERIFIED",
        stockAfter: 37,
        detail: "Checked inside transactional session.withTransaction / compensating atomic rollback and verified via npm run verify.",
      },
    ],
    invariant: "Verified across 6 double-entry invariant specs in stockLedger.test.ts.",
  },
];

export function ShopLedgerInteractive() {
  const [scenarioId, setScenarioId] = useState<ScenarioResult["id"]>("race");
  const { isReduced, adaptiveSpring } = useOptimizedAnimation();

  const current = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];

  return (
    <div className="border border-rule-strong rounded-[6px] bg-surface p-5 sm:p-7 shadow-paper space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
        <div className="font-mono text-xs">
          <span className="text-brand font-semibold mr-2">LEDGER SIMULATION //</span>
          <span className="text-ink font-semibold">Interactive Concurrency &amp; Parity Spec</span>
        </div>

        <div className="flex flex-wrap gap-1.5 font-mono text-xs p-1 rounded-[4px] border border-rule bg-canvas">
          {SCENARIOS.map((s) => {
            const active = s.id === scenarioId;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={active}
                onClick={() => setScenarioId(s.id)}
                className={`btn-tactile relative px-3 py-1.5 rounded-[3px] cursor-pointer min-h-[36px] transition-colors ${
                  active ? "text-inverse-fg font-semibold" : "text-ink-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="ledger-scenario-pill"
                    transition={isReduced ? { duration: 0.01 } : adaptiveSpring}
                    className="absolute inset-0 rounded-[3px] bg-brand"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence initial={false}>
        <motion.div
          key={current.id}
          initial={isReduced ? false : { opacity: 0.72, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: isReduced ? 0.01 : 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5"
        >
          <div className="border border-rule rounded-[4px] bg-canvas p-4 font-mono text-xs space-y-1.5">
            <div className="text-[0.68rem] uppercase tracking-wider text-ink-subtle">
              Incoming Operation Trace (Initial Stock: {current.initialStock})
            </div>
            {current.requests.map((req) => (
              <div key={req} className="text-ink">
                {req}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {current.outcome.map((item) => (
              <div
                key={item.title}
                className={`p-4 rounded-[4px] border font-mono space-y-2 ${
                  item.accent
                    ? "border-accent/50 bg-accent-soft/30"
                    : "border-brand/40 bg-brand-soft/35"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-ink">{item.title}</span>
                  <span
                    className={`font-semibold ${
                      item.accent ? "text-accent" : "text-brand"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="text-xs text-ink-muted leading-relaxed font-sans">
                  {item.detail}
                </div>
                <div className="text-[0.68rem] text-ink-subtle pt-1 border-t border-rule/60">
                  Projected Balance After: <strong className="text-ink">{item.stockAfter}</strong>
                </div>
              </div>
            ))}
          </div>

          <div className="font-mono text-xs text-brand">
            PROOF: <span className="text-ink">{current.invariant}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}