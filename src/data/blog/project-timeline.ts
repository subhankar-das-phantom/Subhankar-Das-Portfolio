export interface TimelineMilestone {
  id: string;
  period: string;
  project: string;
  headline: string;
  summary: string;
  status: "released" | "pre-release" | "in-development";
  evidenceLabel: string;
  evidenceUrl?: string;
  articleSlug?: string;
  caseStudyHref?: string;
}

export const projectTimeline: TimelineMilestone[] = [
  {
    id: "pft-foundation",
    period: "Sep – Nov 2025",
    project: "Personal Finance Tracker",
    headline: "Prototype -> virtualized ledger & cache",
    summary:
      "Started as a single-user MERN tracker (4e1ad62) for expenses and monthly budgets, then migrated transaction lists from react-window to @tanstack/react-virtual (2451067) with backend node-cache response caching (4f78d93).",
    status: "released",
    evidenceLabel: "Commit 4e1ad62 · 2451067",
    evidenceUrl:
      "https://github.com/subhankar-das-phantom/personal-finance-tracker/commit/4e1ad62",
    articleSlug: "personal-finance-to-accountly",
    caseStudyHref: "/work/personal-finance-tracker",
  },
  {
    id: "bharat-foundation",
    period: "Dec 2025 – Apr 2026",
    project: "Bharat Enterprise",
    headline: "Initial billing workflows & multi-tenancy refactor",
    summary:
      "Built initial MERN GST invoicing and customer workflows (1549f60), followed by the refactor-new branch (ea2519c) scoping every controller, report, cache key, and employee lookup by getTenantId(req).",
    status: "released",
    evidenceLabel: "Commit 1549f60 · branch refactor-new",
    evidenceUrl: "https://github.com/subhankar-das-phantom/Billing-Software",
    articleSlug: "bharat-enterprise-evolution",
    caseStudyHref: "/work/bharat-enterprise",
  },
  {
    id: "bharat-v1-and-evora",
    period: "May 2026",
    project: "Bharat v1.0.0–v1.7.1 & Evora",
    headline: "Aggregations (-99.8% ageing payload) & campus ticketing",
    summary:
      "Credit-note deductions (v1.0.0), credit-refactor paginated MongoDB ageing pipelines shrinking ~2.3 MB payloads to ~5 KB (v1.1.0), and tenant-unique indexes (v1.2.0–v1.3.0). Initiated Evora event ticketing on May 19.",
    status: "released",
    evidenceLabel: "Git tag v1.1.0 · credit-refactor",
    evidenceUrl: "https://github.com/subhankar-das-phantom/Billing-Software/releases/tag/v1.1.0",
    articleSlug: "bharat-enterprise-evolution",
    caseStudyHref: "/work/evora",
  },
  {
    id: "bharat-indexes-and-saas",
    period: "Jun – Jul 2026",
    project: "Bharat v1.10.0 – v1.21.0",
    headline: "Compound B-tree ledger indexing (-73%) & SaaS trials",
    summary:
      "Eliminated collection scans in customer ledgers (v1.13.1: 128.38 ms -> 34.64 ms cold start) alongside copysubscription&referal Razorpay/trial prototyping while PFT migrated to SWR hooks.",
    status: "released",
    evidenceLabel: "Git tag v1.13.1",
    evidenceUrl: "https://github.com/subhankar-das-phantom/Billing-Software/releases/tag/v1.13.1",
    articleSlug: "bharat-enterprise-evolution",
    caseStudyHref: "/work/bharat-enterprise",
  },
  {
    id: "accountly-fork",
    period: "Aug 2026",
    project: "Accountly & Bharat v1.22.0 – v1.26.0",
    headline: "Forking PFT into a multi-org ledger with privacy controls",
    summary:
      "Forked PFT (commit 86828b7) into Accountly with organizations, OWNER/MEMBER RBAC, configurable public contributor anonymity veils, and a 19-enum audit log. Shipped Bharat batch tracking (v1.24.0) and SSE backoff fixes.",
    status: "released",
    evidenceLabel: "Commit 86828b7 · Git tag v1.24.0",
    evidenceUrl: "https://github.com/subhankar-das-phantom/Accountly/commit/86828b7",
    articleSlug: "personal-finance-to-accountly",
    caseStudyHref: "/work/accountly",
  },
  {
    id: "bharat-v2-fifo",
    period: "Sep 2026",
    project: "Bharat v2.0.0 – v2.9.6 & Accountly SSE",
    headline: "Dual-mode batch FIFO engine, purchases & distributions",
    summary:
      "Landed batchandpurchase & subscription&referal branches into Bharat v2.0.0 (Sep 2): supplier purchase reversals, expiry-ordered FIFO allocation, lazy batch migration, and AES-256-GCM public sharing (v2.8.0).",
    status: "released",
    evidenceLabel: "Git tag v2.0.0 · v2.8.0",
    evidenceUrl: "https://github.com/subhankar-das-phantom/Billing-Software/releases/tag/v2.0.0",
    articleSlug: "bharat-dual-mode-batch-fifo",
    caseStudyHref: "/work/bharat-enterprise",
  },
  {
    id: "oct-security-and-shop",
    period: "Oct 2026",
    project: "Bharat v2.10–v2.11 & Shop Inventory Ledger",
    headline: "Cookie-only SSE auth (v2.11.0) & atomic stock ledger",
    summary:
      "Replaced Bharat localStorage JWTs and SSE ?token= query strings with httpOnly cookies + CSRF checks (v2.11.0, Oct 28). Built standalone Shop Inventory Ledger (Oct 27) with conditional $gte stock guards and 25 Vitest specs.",
    status: "released",
    evidenceLabel: "Git tag v2.11.0 · Shop commit df313df",
    evidenceUrl: "https://github.com/subhankar-das-phantom/Billing-Software/releases/tag/v2.11.0",
    articleSlug: "bharat-security-cookie-hardening",
    caseStudyHref: "/work/shop-inventory-ledger",
  },
  {
    id: "nov-control-plane-branch-and-pft",
    period: "Nov 2026",
    project: "PFT Debt/EMI + Bharat Control Plane Branch",
    headline: "PFT amortization engine & unmerged v3.0.0 branch exploration",
    summary:
      "Shipped PFT Debt/EMI amortization schedules and concurrency tests (bbfc86b, Nov 26). Separately prototyped Bharat's standalone Control Plane (feature/super-admin-control-plane, Nov 5–10) — experimental / unmerged branch work not part of v2.11.0 releases.",
    status: "in-development",
    evidenceLabel: "PFT bbfc86b · Unmerged branch feature/super-admin-control-plane",
    evidenceUrl: "https://github.com/subhankar-das-phantom/Billing-Software/tree/feature/super-admin-control-plane",
    articleSlug: "bharat-enterprise-evolution",
  },
  {
    id: "vca-rust-agent",
    period: "Nov – Dec 2026",
    project: "VCA — Voice Controlled Actions",
    headline: "Local-first Rust Windows 11 voice agent (Cargo v0.1.0)",
    summary:
      "Built WASAPI capture, Silero VAD, ONNX Moonshine/Parakeet STT, 0.0075 ms warm deterministic intent parser, SafetyPolicy, COM STA UIA, Chrome MV3 Named Pipe bridge, and Win32 GUI (414 tests passed; 0 Clippy warnings).",
    status: "pre-release",
    evidenceLabel: "Cargo v0.1.0 (0 Git tags · 414 tests)",
    evidenceUrl: "https://github.com/subhankar-das-phantom/VCA",
    articleSlug: "vca-local-first-rust-agent",
    caseStudyHref: "/work/vca",
  },
];
