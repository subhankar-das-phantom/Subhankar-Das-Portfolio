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
