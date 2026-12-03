export interface EngineeringMetric {
  id: string;
  metric: string;
  before: string;
  after: string;
  change: string;
  changeLabel: string;
  headline: string;
  description: string;
  technicalContext: string;
}

export interface EngineeringChallenge {
  number: string;
  slug: string;
  title: string;
  pivotTitle: string;
  problem: string;
  decision: string;
  implementation: string;
  outcome: string;
}

export const performanceMetrics: EngineeringMetric[] = [
  {
    id: "ageing-report-payload",
    metric: "Ageing Report Payload",
    before: "~2.3 MB",
    after: "~5 KB",
    change: "~99.8% smaller",
    changeLabel: "Payload reduction",
    headline: "Server-side aggregation instead of shipping raw invoices",
    description:
      "Ageing summaries used to transmit full invoice and settlement history over the wire and group buckets in the browser. Moving grouping and projection into MongoDB pipelines reduced the response to summary rows only.",
    technicalContext:
      "MongoDB aggregation pipelines with $match, $project, and bounded pagination.",
  },
  {
    id: "cold-start-query",
    metric: "Customer Ledger Cold-Start Query",
    before: "128.38 ms",
    after: "34.64 ms",
    change: "~73% faster",
    changeLabel: "Cold-start latency improvement",
    headline: "Compound index alignment across tenant, customer, and chronology",
    description:
      "Opening an active pharmacy's ledger triggered collection scans and in-memory sorting. Aligning compound indexes with the exact tenant-scoped query predicate eliminated full scans on initial load.",
    technicalContext:
      "Compound index aligned with { tenantId, customerId, date } filter and sort order.",
  },
  {
    id: "paginated-query",
    metric: "Paginated Query",
    before: "56.01 ms",
    after: "23.02 ms",
    change: "~59% faster",
    changeLabel: "Paginated read improvement",
    headline: "Bounded pagination across dense transaction histories",
    description:
      "Paging through multi-year customer ledgers degraded as record depth grew. Tightening query filters, projections, and indexed pagination cut repeated page latency in half.",
    technicalContext:
      "Indexed range filtering with selective field projection on ledger pages.",
  },
];

export interface CapabilityDomain {
  number: string;
  id: string;
  title: string;
  summary: string;
  invariants: string[];
  projects: { label: string; href: string }[];
}

export const capabilityDomains: CapabilityDomain[] = [
  {
    number: "01",
    id: "full-stack",
    title: "Full-Stack Product Development",
    summary:
      "End-to-end product delivery from responsive React / Next.js / TypeScript interfaces through REST / SSE APIs, authentication, and multi-format exports.",
    invariants: [
      "Optimistic UI updates paired with authoritative server-verified responses",
      "Format-aware print and binary exports (PDFKit, ExcelJS, canonical 12-col layouts)",
      "Virtualized dense tables (@tanstack/react-virtual) + SWR/TanStack Query caching",
    ],
    projects: [
      { label: "Bharat Enterprise", href: "/work/bharat-enterprise" },
      { label: "Shop Inventory Ledger", href: "/work/shop-inventory-ledger" },
      { label: "Personal Finance Tracker", href: "/work/personal-finance-tracker" },
    ],
  },
  {
    number: "02",
    id: "backend-architecture",
    title: "Backend Engineering & Transactions",
    summary:
      "Express / Node.js and TypeScript service layers modeled around ACID multi-document sessions, idempotent retry keys, and compensating rollbacks.",
    invariants: [
      "Database-enforced unique { tenantId, createRequestId } and HTTP Idempotency-Key caches",
      "Multi-document session.withTransaction wrapping Invoices, Batches, Ledgers & StockMovements",
      "Modular route → validation (Zod / express-validator) → service → repository separation",
    ],
    projects: [
      { label: "Bharat Enterprise", href: "/work/bharat-enterprise" },
      { label: "Shop Inventory Ledger", href: "/work/shop-inventory-ledger" },
      { label: "EVORA", href: "/work/evora" },
    ],
  },
  {
    number: "03",
    id: "data-integrity",
    title: "Data Integrity & Concurrency Control",
    summary:
      "Eliminating balance drift, overselling, and stale projections under concurrent cashiers, retroactive edits, and partial returns.",
    invariants: [
      "Guarded conditional atomic decrements ({ currentStock: { $gte: quantity } }) preventing negative stock",
      "Append-only immutable StockMovement trails proving sum(IN) - sum(OUT) ledger parity",
      "Automated FIFO earliest-expiring batch lot allocation across pharmaceutical inventory",
    ],
    projects: [
      { label: "Shop Inventory Ledger", href: "/work/shop-inventory-ledger" },
      { label: "Bharat Enterprise", href: "/work/bharat-enterprise" },
      { label: "EVORA", href: "/work/evora" },
    ],
  },
  {
    number: "04",
    id: "database-engineering",
    title: "Database Engineering",
    summary:
      "Designing compound B-Tree indexes aligned to MongoDB's ESR rule, server-side aggregation pipelines, and normalized schemas separating catalog metadata from balance streams.",
    invariants: [
      "Compound index alignment ({ tenantId, customerId, date } and { productId, movementDate, _id }) eliminating full collection scans",
      "Aggregation pipelines ($group, $switch, $project) running server-side instead of hydrating unbounded document arrays",
      "Clean boundary between static Product attributes, immutable StockMovement history, and materialized StockBalance projections",
    ],
    projects: [
      { label: "Bharat Enterprise", href: "/work/bharat-enterprise" },
      { label: "Shop Inventory Ledger", href: "/work/shop-inventory-ledger" },
    ],
  },
  {
    number: "05",
    id: "security-rbac",
    title: "Security & Access Control",
    summary:
      "Defense-in-depth access control preventing cross-tenant leakage, privilege escalation, CSRF, and client-side token exposure.",
    invariants: [
      "Strict session-derived tenantId and workspace filters at every controller & query boundary",
      "httpOnly cookie JWT transport across REST and SSE with CSRF origin validation",
      "Owner / Admin / Staff permission guards plus OWASP CSV formula injection neutralization",
    ],
    projects: [
      { label: "Bharat Enterprise", href: "/work/bharat-enterprise" },
      { label: "Accountly", href: "/work/accountly" },
      { label: "Shop Inventory Ledger", href: "/work/shop-inventory-ledger" },
    ],
  },
  {
    number: "06",
    id: "performance-queries",
    title: "Performance Optimisation",
    summary:
      "Cutting response payloads, browser latency, and native CPU/memory budgets using bounded pagination, node-cache layers, virtualized scrolling, and sub-millisecond fast paths.",
    invariants: [
      "Measured ageing payload reduction from ~2.3 MB to ~5 KB (~99.8% smaller)",
      "ESR compound indexing cutting cold-start ledger queries from 128.38 ms to 34.64 ms (~73%)",
      "Universal limit clamping (1..100) and stripped history arrays across product/catalog reads",
    ],
    projects: [
      { label: "Bharat Enterprise", href: "/work/bharat-enterprise" },
      { label: "Personal Finance Tracker", href: "/work/personal-finance-tracker" },
      { label: "Accountly", href: "/work/accountly" },
    ],
  },
  {
    number: "07",
    id: "native-systems",
    title: "Native Systems Programming",
    summary:
      "Zero-Electron native Rust tooling interacting cleanly with Win32 HWND focus/elevation gates, COM STA apartments, WASAPI audio, and Chrome Named Pipes.",
    invariants: [
      "Isolated vca-uia-sta thread on bounded sync_channel(16) eliminating COM deadlocks",
      "Pre-input GetForegroundWindow + UIPI integrity verification before UTF-16 SendInput",
      "Chrome MV3 extension + local \\\\.\\pipe\\vca-chrome-bridge (32 MiB framing, reject_remote_clients)",
    ],
    projects: [{ label: "VCA — Voice Controlled Actions", href: "/work/vca" }],
  },
  {
    number: "08",
    id: "applied-ai-safety",
    title: "Applied AI & Automation",
    summary:
      "Deploying neural speech recognition and optional local LLM inference inside deterministic sub-millisecond fast paths and strict security policies.",
    invariants: [
      "0.0075 ms warm pure-Rust deterministic intent parsing (--release vca bench, n = 24) bypasses LLM hops on known commands",
      "CPU-first 16 GB DDR4 budgeting across Silero VAD v4, Moonshine INT8 (144.17 ms 3s p50 release), Parakeet, and Ollama iGPU / llama-server CPU",
      "Authoritative SafetyPolicy + UntrustedDataGuard blocking arbitrary shell execution & Runtime.evaluate JS",
    ],
    projects: [{ label: "VCA — Voice Controlled Actions", href: "/work/vca" }],
  },
];

export const engineeringChallenges: EngineeringChallenge[] = [
  {
    number: "01",
    slug: "ledger-fragmentation",
    title: "Ledger fragmentation",
    pivotTitle: "Unified customer ledger",
    problem:
      "Invoices, payments, credit notes, and manual adjustments lived across separate collections, and in-memory read-modify-write updates risked lost-update balance drift.",
    decision:
      "Unify customer events into a chronological ledger stream and move balance mutations to atomic database operators.",
    implementation:
      "Aggregated Invoices, Payments, Credit Notes, and ManualEntries chronologically while enforcing atomic $inc balance deltas inside MongoDB sessions.",
    outcome:
      "Consistent running customer balances across sales, partial settlements, and credit returns with zero lost-update races.",
  },
  {
    number: "02",
    slug: "inventory-drift",
    title: "Inventory drift after invoice edits",
    pivotTitle: "Atomic delta-based stock adjustments",
    problem:
      "Editing finalized invoices, cancelling bills, or issuing credit notes risked double-deducting stock or leaving product counts out of sync with warehouse bins.",
    decision:
      "Restore and compare exact line-item deltas inside multi-document ACID transactions alongside an immutable StockMovement audit log.",
    implementation:
      "Wrapped Invoice, Product, Batch, StockMovement, and Customer updates in MongoDB session.withTransaction, logging pre/post stock snapshots per movement.",
    outcome:
      "Warehouse stock stays synchronized across invoice edits, cancellations, inward purchases, and sales returns.",
  },
  {
    number: "03",
    slug: "duplicate-requests",
    title: "Duplicate requests",
    pivotTitle: "Idempotent request handling",
    problem:
      "Double-clicks or flaky warehouse connections could replay invoice submissions, risking duplicate tax invoice numbers and double-debited customer ledgers.",
    decision:
      "Enforce database-backed idempotency at the API boundary rather than relying solely on disabled UI buttons.",
    implementation:
      "Clients generate a unique createRequestId guarded by a unique compound index { tenantId: 1, createRequestId: 1 } so retries return the existing invoice.",
    outcome:
      "Safe network retries during peak billing without duplicate invoices or double stock deductions.",
  },
  {
    number: "04",
    slug: "large-report-payloads",
    title: "Large report payloads",
    pivotTitle: "MongoDB aggregation and pagination",
    problem:
      "Ageing reports transferred ~2.3 MB of raw documents for client-side grouping, and embedded stockHistory inflated product list responses to 34–82 KB.",
    decision:
      "Push grouping and projection into MongoDB pipelines, enforce ESR compound B-Tree indexes, and clamp collection pagination.",
    implementation:
      "Built $group/$switch/$project pipelines for ageing buckets, stripped stockHistory from list projections, parallelized queries with countDocuments, and clamped page limits.",
    outcome:
      "Ageing report payload dropped from ~2.3 MB to ~5 KB (~99.8%), cold-start customer ledger queries fell from 128.38 ms to 34.64 ms (~73% faster), and paginated queries dropped from 56.01 ms to 23.02 ms (~59% faster).",
  },
  {
    number: "05",
    slug: "sensitive-employee-data",
    title: "Sensitive employee data",
    pivotTitle: "Backend RBAC and tenant-scoped access",
    problem:
      "Multiple distributor tenants and staff roles shared one SaaS backend, requiring strict tenant isolation, permission enforcement, and protection against XSS token theft.",
    decision:
      "Enforce tenantId and module RBAC permissions on every backend route and keep JWT sessions strictly in httpOnly cookies.",
    implementation:
      "Resolved tenantId strictly from verified sessions, enforced requirePermission() + adminOnly guards, added CSRF origin checks, and moved REST + SSE auth to httpOnly cookies.",
    outcome:
      "Strict tenant separation, granular staff access control, and zero client-accessible auth tokens in localStorage or SSE query strings.",
  },
  {
    number: "06",
    slug: "complex-batch-inventory",
    title: "Complex batch inventory",
    pivotTitle: "Batch ledger and FIFO allocation",
    problem:
      "Pharmaceutical SKUs arrive in batches with distinct expiry dates and purchase prices; manual lot selection risked dispatching newer cartons ahead of expiring stock.",
    decision:
      "Track stock per batch lot with automated First-In, First-Out (FIFO) allocation and zero-downtime lazy migration from unbatched products.",
    implementation:
      "Sorted unexpired lots by earliest expiry during billing, recorded lot-level StockMovement entries, and supported DRAFT → COMPLETED → CANCELLED inward purchase lifecycles.",
    outcome:
      "Automated batch traceability on GST invoices, 30/60/90-day expiry risk analytics, and reduced near-expiry write-offs.",
  },
  {
    number: "07",
    slug: "slow-repeated-data-access",
    title: "Slow repeated data access",
    pivotTitle: "Caching and query optimisation",
    problem:
      "Repeated dashboard switches, public transparency lookups in Accountly, and long transaction tables triggered redundant network work and DOM lag.",
    decision:
      "Layer server-side caching, stale-while-revalidate client caches with BroadcastChannel invalidation, and virtualized row rendering.",
    implementation:
      "Used node-cache middleware on Accountly public routes, SWR + TanStack Query (60s analytics staleTime) + BroadcastChannel sync in Bharat Enterprise, and TanStack Virtual scrolling.",
    outcome:
      "Instant repeat reads, 0ms cached tab transitions, and smooth scrolling across large invoice, product, and transaction tables.",
  },
];
