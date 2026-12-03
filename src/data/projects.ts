export type ProjectType =
  | "real-world-product"
  | "systems"
  | "independent"
  | "academic"
  | "personal";

export type VolumeMotif =
  | "ledger-arch"
  | "systems-pipeline"
  | "concurrency-guard"
  | "transparency-flow"
  | "wallet-engine"
  | "atomic-seating";

export interface ProjectVolumeMeta {
  volume: string;
  catalogCode: string;
  motif: VolumeMotif;
  keyInvariant: string;
  highlightBadge: string;
}

export interface ProjectMetric {
  before: string;
  after: string;
  label: string;
  detail: string;
  highlight?: string;
}

export interface ProjectArchitectureDecision {
  number: string;
  problem: string;
  impact: string;
  solution: string;
  technicalDetails: string;
}

export interface ProjectScreenshot {
  src: string;
  label: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  headline: string;
  category: ProjectType;
  categoryLabel: string;
  secondaryDiscipline?: string;
  role: string;
  timeline: string;
  summary: string;
  description: string;
  volumeMeta: ProjectVolumeMeta;
  origin?: {
    type: string;
    domain: string;
    firstUser: string;
    adoption: string;
  };
  features: string[];
  evolution?: {
    stage: string;
    title: string;
    note: string;
  }[];
  screenshots?: ProjectScreenshot[];
  metrics?: ProjectMetric[];
  architectureDecisions?: ProjectArchitectureDecision[];
  stack: {
    frontend: string[];
    backend: string[];
    database: string[];
    infrastructure: string[];
  };
  links: {
    live?: string;
    github: string;
  };
  sections: {
    overview: string;
    theProblem: string;
    whatIBuilt: string;
    keyDecisions: string;
    architecture: string;
    dataAndSecurity: string;
    whatILearned: string;
  };
}

export const bharatEnterprise: Project = {
  slug: "bharat-enterprise",
  title: "Bharat Enterprise",
  headline: "Billing & Business Operations SaaS",
  category: "real-world-product",
  categoryLabel: "Featured Real-World Product",
  role: "Independent Full-Stack Developer",
  timeline: "Dec 2025 – Present",
  summary: "Developed around the daily workflows of an active pharmaceutical distributor.",
  description:
    "A multi-tenant billing and business operations SaaS built for pharmaceutical wholesale distribution—covering GST tax invoicing, chronological customer ledgers, payments and collections, FIFO batch inventory, supplier purchasing, backend RBAC, audit tracking, and subscription billing.",
  volumeMeta: {
    volume: "VOL. 01",
    catalogCode: "SAAS · MULTI-TENANT · FIFO",
    motif: "ledger-arch",
    keyInvariant: "ACID Invoice ↔ Batch FIFO ↔ Chronological Ledger",
    highlightBadge: "~99.8% ageing payload reduction",
  },
  origin: {
    type: "real-business-workflow",
    domain: "Pharmaceutical wholesale & distribution",
    firstUser: "Active regional pharmaceutical distributor",
    adoption: "Evolved continuously through daily billing, dispatch, and reconciliation feedback",
  },
  features: [
    "GST invoicing",
    "Customer ledgers",
    "Payments and collections",
    "Inventory management",
    "Purchasing and supplier workflows",
    "Batch tracking",
    "FIFO allocation",
    "Employee management",
    "Backend RBAC",
    "Multi-tenant architecture",
    "Reporting and analytics",
    "PDF and spreadsheet exports",
    "Audit/activity tracking",
    "Subscription infrastructure",
  ],
  evolution: [
    {
      stage: "Billing",
      title: "GST Invoicing Core",
      note: "Itemized HSN tax invoices with CGST/SGST splits, dual-copy print layouts, and keyboard-oriented entry.",
    },
    {
      stage: "Customer Ledger",
      title: "Unified Customer Ledger",
      note: "Chronological debit/credit balance stream resolving manual tally mismatches across invoices and payments.",
    },
    {
      stage: "Inventory",
      title: "Delta-Safe Inventory",
      note: "Real-time SKU stock tracking with atomic signed delta adjustments on invoice edits and cancellations.",
    },
    {
      stage: "Batch Tracking",
      title: "Batch & FIFO Allocation",
      note: "Lot-level expiry tracking that automatically allocates outgoing invoice quantities across earliest-expiring stock.",
    },
    {
      stage: "Purchasing",
      title: "Supplier & Purchase Flow",
      note: "Vendor purchase bills ingesting new pharmaceutical batches with MRP, purchase rate, HSN, and expiry dates.",
    },
    {
      stage: "Collections",
      title: "Payments & Collections",
      note: "Partial settlements, UPI/cash payment modes, receivables ageing reports, and credit note handling.",
    },
    {
      stage: "RBAC",
      title: "Backend RBAC & Employees",
      note: "Server-enforced role permissions separating proprietor margins and employee controls from billing operators.",
    },
    {
      stage: "Multi-tenancy",
      title: "Tenant-Scoped Isolation",
      note: "Tenant boundaries enforced at the middleware and MongoDB query layer so distributor records never cross.",
    },
    {
      stage: "SaaS",
      title: "Subscription Infrastructure",
      note: "Operational multi-tenant SaaS with audit activity trails, Razorpay subscription billing, and PDF/XLSX exports.",
    },
  ],
  screenshots: [
    {
      src: "/images/projects/bharat-enterprise/dashboard-v2.png",
      label: "Executive Dashboard",
      caption: "Daily sales, monthly revenue, cash collections, receivables, and live trend telemetry.",
      alt: "Bharat Enterprise executive dashboard showing Q3 FY2026-27 KPIs, sales trend chart, and cash flow breakdown",
      width: 2880,
      height: 1800,
    },
    {
      src: "/images/projects/bharat-enterprise/invoice.png",
      label: "GST Tax Invoice",
      caption: "Format-aware 1x/2x/Thermal print selector, column controls, and itemized batch invoice preview.",
      alt: "Bharat Enterprise invoice details view showing INV-2026-001 payment summary, A4/A5/Thermal format bar, and itemized tax invoice",
      width: 2880,
      height: 1800,
    },
    {
      src: "/images/projects/bharat-enterprise/customer-ledger.png",
      label: "Customer Ledger",
      caption: "Chronological debit/credit customer profile, theme swatches, and printable khata ledger.",
      alt: "Bharat Enterprise customer profile and chronological ledger for Patel Medical & Surgicals",
      width: 2880,
      height: 1800,
    },
    {
      src: "/images/projects/bharat-enterprise/inventory.png",
      label: "Inventory Intelligence",
      caption: "Stock Risk & Buffer, Expiry Horizon, Sales Velocity, and stockout alert monitoring.",
      alt: "Bharat Enterprise Inventory Intelligence workspace showing stock health breakdown, risk buffer tabs, and catalog items",
      width: 2880,
      height: 1800,
    },
    {
      src: "/images/projects/bharat-enterprise/purchases.png",
      label: "Inward Purchases",
      caption: "Supplier procurement tracking NEFT/Bank Transfer orders, item counts, and COMPLETED bills.",
      alt: "Bharat Enterprise purchases view showing supplier bills, payment modes, completion status, and spend totals",
      width: 2880,
      height: 1800,
    },
    {
      src: "/images/projects/bharat-enterprise/analytics.png",
      label: "Reports & Analytics",
      caption: "Sales analytics, revenue growth telemetry, average invoice value, and monthly revenue breakdown.",
      alt: "Bharat Enterprise Reports & Intelligence Hub showing revenue metrics, daily sales trend, and monthly bars",
      width: 2880,
      height: 1800,
    },
  ],
  metrics: [
    {
      before: "~2.3 MB",
      after: "~5 KB",
      highlight: "~99.8% payload reduction",
      label: "Ageing Report Payload",
      detail:
        "Moved bucket calculations into MongoDB aggregation pipelines ($group, $switch, $project) with server pagination instead of transferring raw documents.",
    },
    {
      before: "128.38 ms",
      after: "34.64 ms",
      highlight: "~73% faster query",
      label: "Customer Ledger Cold-Start Query",
      detail:
        "Added ESR-aligned compound B-Tree indexes across Invoice, Payment, Credit Note, and Manual Entry collections, replacing COLLSCAN with IXSCAN.",
    },
    {
      before: "56.01 ms",
      after: "23.02 ms",
      highlight: "~59% faster path",
      label: "Paginated Query",
      detail:
        "Targeted compound indexing and bounded projections across multi-year ledger pages (warm-cache reads also dropped from 24.55 ms to 19.11 ms).",
    },
  ],
  architectureDecisions: [
    {
      number: "01",
      problem: "Ledger fragmentation across invoices, payments, credit notes, and adjustments",
      impact:
        "Balances drifted across separate collections and risked race conditions when reading and writing balances in memory.",
      solution: "Unified chronological customer ledger + atomic $inc deltas",
      technicalDetails:
        "Combined Invoices, Payments, Credit Notes, and ManualEntries into a chronological ledger with database-level atomic $inc updates and live balance aggregation.",
    },
    {
      number: "02",
      problem: "Inventory drift after invoice edits, cancellations, or credit note returns",
      impact:
        "Physical warehouse stock diverged from system totals whenever operators modified finalized bills or returned stock.",
      solution: "Dual-mode Batch FIFO / Manual allocation + StockMovement logs",
      technicalDetails:
        "Toggles cleanly via isBatchTrackingEnabled with lazy ProductInventoryMigration. Invoice updates and cancellations execute inside MongoDB session transactions—running allocateFifoStock (sorted earliest expiryDate first) or allocateManualStock, syncing Product.currentStockQty + stockVersion, and appending StockMovement audit records.",
    },
    {
      number: "03",
      problem: "Duplicate invoices from double-clicks or flaky warehouse network retries",
      impact:
        "Re-submitted requests risked creating duplicate tax invoices and double-debiting pharmacy accounts.",
      solution: "Idempotent request keys ({ tenantId, createRequestId })",
      technicalDetails:
        "Invoice creation sends a unique client createRequestId enforced by a unique compound index { tenantId: 1, createRequestId: 1 } so retries return the existing invoice safely.",
    },
    {
      number: "04",
      problem: "Oversized ageing (~2.3 MB) and product-list (34–82 KB) payloads",
      impact:
        "Unbounded document serialization and embedded stockHistory arrays slowed low-bandwidth devices and list views.",
      solution: "MongoDB aggregation pipelines, projection stripping, and pagination",
      technicalDetails:
        "Moved ageing bucketing into MongoDB pipelines (~2.3 MB to ~5 KB), stripped stockHistory from product list queries (to ~5–8 KB), and clamped collection pagination.",
    },
    {
      number: "05",
      problem: "Tenant isolation, RBAC margins, and browser token exposure",
      impact:
        "Multi-tenant businesses needed strict isolation, staff role limits, and protection against client-side XSS token extraction.",
      solution: "Tenant-scoped queries, backend RBAC, and httpOnly cookie sessions",
      technicalDetails:
        "Every query prefixes tenantId from verified sessions, requirePermission() enforces module RBAC, and v2.11.0 moved JWTs (including SSE streams) strictly into httpOnly cookies with CSRF origin checks.",
    },
    {
      number: "06",
      problem: "Multi-batch pharmaceutical expiry risk and inward purchase reversals",
      impact:
        "Manual lot picking risked dispatching near-expiry stock late or breaking stock accuracy across purchases and sales.",
      solution: "Dual-mode batch ledger + automated FIFO allocation",
      technicalDetails:
        "Tracks lot-level expiry and quantity, auto-allocates earliest-expiring stock via FIFO on invoice entry, and pairs inward purchases (DRAFT → COMPLETED → CANCELLED) with compensating StockMovement entries.",
    },
  ],
  stack: {
    frontend: ["React", "Tailwind CSS", "Recharts", "Virtual Scrolling"],
    backend: ["Node.js", "Express.js", "TypeScript", "REST APIs", "JWT", "bcrypt", "SSE"],
    database: ["MongoDB", "Mongoose", "MongoDB Transactions", "Aggregation Pipelines"],
    infrastructure: [
      "Vercel",
      "Render",
      "MongoDB Atlas",
      "Razorpay",
      "PDFKit",
      "Excel/XLSX",
    ],
  },
  links: {
    live: "https://billing-software-sigma.vercel.app/",
    github: "https://github.com/subhankar-das-phantom/Billing-Software",
  },
  sections: {
    overview:
      "Bharat Enterprise started from the daily operational reality of an active regional pharmaceutical distributor—not as a theoretical CRUD demo. Manual bills, scattered payment tallies, and batch expiry tracking broke down under daily wholesale volume. Through iterative deployment and feedback from live billing workflows, it evolved into a multi-tenant operational SaaS.",
    theProblem:
      "Wholesale pharmaceutical distribution combines strict regulatory and accounting rules: every line item carries a batch number, expiry date, HSN code, and GST slab; pharmacies buy on rolling credit and settle in partial installments; and operators regularly edit or return items after dispatch. Generic tools either skipped FIFO batch rules or bogged down on multi-year ledgers.",
    whatIBuilt:
      "A complete full-stack operations suite covering GST tax invoicing with dual-copy print views, chronological customer ledgers, collections and ageing reports, supplier purchasing, batch-level FIFO inventory, employee RBAC, audit logs, PDF/spreadsheet exports, and multi-tenant subscription infrastructure.",
    keyDecisions:
      "Enforcing invariants in the backend and database rather than relying on client validation. Financial ledgers, batch stock deductions, idempotent invoice writes, and tenant isolation all execute inside transactional, server-verified boundaries.",
    architecture:
      "React 19 + Vite SPA (using SWR, TanStack Query, TanStack Virtual, and BroadcastChannel cross-tab sync) communicating with a hybrid JavaScript/TypeScript Node.js + Express 5 API over MongoDB 6+ (Mongoose 9). Heavy reports run in MongoDB aggregation pipelines with ESR compound indexes, StockChangeStream broadcasts live stock updates over SSE, and a format-aware print engine supports A4, 2x A5 double-copy, 80mm/58mm thermal POS rolls, and 12-column canonical PDFKit/ExcelJS exports.",
    dataAndSecurity:
      "Multi-tenancy is enforced via session-derived tenantId filters on every query, paired with granular module RBAC (requirePermission), adminOnly hard-delete guards, cookie-only httpOnly JWT sessions (including SSE withCredentials), CSRF origin checks, disposable-email and honeypot signup guards, AES-256-GCM public share tokens, and universal pagination clamping.",
    whatILearned:
      "Building around a real business exposes failure modes no tutorial predicts: operators double-click during network drops, edit yesterday's bills, and need ageing reports over unstable connections. Designing for those realities forced real discipline around transactions, indexing, and payload boundaries.",
  },
};

export const accountly: Project = {
  slug: "accountly",
  title: "Accountly",
  headline: "Financial Transparency & Contribution Platform",
  category: "independent",
  categoryLabel: "Independent Product",
  role: "Lead Full-Stack Developer",
  timeline: "Aug 2026 – Sep 2026",
  summary:
    "Originated from a real college event use case involving collection and tracking of shared contributions and expenses.",
  description:
    "An evolution of the Personal Finance Tracker architecture built for shared group finances: multi-organization workspaces, owner/member roles, contributor records, funding targets, privacy controls, audit logs, and public read-only transparency dashboards.",
  volumeMeta: {
    volume: "VOL. 04",
    catalogCode: "WORKSPACE · AUDIT · CACHE",
    motif: "transparency-flow",
    keyInvariant: "Private Admin Mutations ↔ Cached Public Projections",
    highlightBadge: "Owner/Member RBAC + AuditLog",
  },
  origin: {
    type: "college-event-use-case",
    domain: "Shared contributions & group expense accountability",
    firstUser: "College event organizers & student contributors",
    adoption: "Built to replace opaque spreadsheets and chat updates during event fundraising",
  },
  features: [
    "Organisation workspaces",
    "Owner/member roles",
    "Shared financial transactions",
    "Contributor records",
    "Public transparency dashboard",
    "Funding targets",
    "Privacy controls",
    "Audit logs",
    "Financial reports",
  ],
  stack: {
    frontend: ["React", "JavaScript", "Tailwind CSS", "Recharts", "Virtual Scrolling"],
    backend: ["Node.js", "Express.js", "REST APIs", "JWT", "bcrypt", "Caching"],
    database: ["MongoDB", "Mongoose"],
    infrastructure: ["Vercel", "Render", "MongoDB Atlas", "PDFKit", "Excel/XLSX"],
  },
  links: {
    live: "https://accountly-phi.vercel.app/#/login",
    github: "https://github.com/subhankar-das-phantom/Accountly",
  },
  sections: {
    overview:
      "Accountly grew out of a real college event problem: collecting contributions from dozens of participants while giving everyone clear visibility into how funds were spent. Extending the transaction architecture I first built in Personal Finance Tracker, I turned it into an organization-scoped transparency platform.",
    theProblem:
      "Group collections usually end up in editable spreadsheets and fragmented chat screenshots. Contributors cannot independently verify total collections against expenses, while organizers spend hours answering balance questions or masking private contributor details.",
    whatIBuilt:
      "Organization workspaces with Owner and Member roles, shared income/expense transactions, structured contributor records, funding target progress, configurable contributor privacy controls (transparent vs. anonymized views), chronological audit logs, public read-only dashboards, and PDF/Excel reporting.",
    keyDecisions:
      "Separating private administrative mutations from cacheable public transparency endpoints, backed by an explicit AuditLog trail and granular privacy flags so public viewers can verify totals without leaking private member info.",
    architecture:
      "React + Vite frontend using Recharts, SWR, and TanStack React Virtual for large transaction tables, paired with an Express + MongoDB backend using node-cache middleware on /api/public/organizations/:slug/* routes, Helmet, rate limiting, PDFKit, and ExcelJS.",
    dataAndSecurity:
      "JWT authentication with bcrypt password hashing, membership role checks (Owner/Member), Helmet security headers, API rate limiting, and explicit read-only projection on public transparency endpoints.",
    whatILearned:
      "Shared money software is a trust and permissions problem first. Designing privacy controls, organization boundaries, and cached public read routes directly prepared me for multi-tenant RBAC in Bharat Enterprise.",
  },
};

export const personalFinanceTracker: Project = {
  slug: "personal-finance-tracker",
  title: "Personal Finance Tracker",
  headline: "Personal Budgeting, Analytics & Multi-Wallet Tracking",
  category: "personal",
  categoryLabel: "Personal Product",
  role: "Full-Stack Developer",
  timeline: "Sep 2025 – Nov 2025 · Ongoing updates",
  summary:
    "Built out of daily personal necessity when notes and ad-hoc spreadsheets stopped scaling.",
  description:
    "A full-stack personal finance management application featuring financial dashboards, category and monthly analytics, budget tracking, multi-wallet transfers and debt/EMI records, PDF reporting, Excel import/export, server-side caching, and virtual scrolling.",
  volumeMeta: {
    volume: "VOL. 05",
    catalogCode: "FINANCE · CACHE · VIRTUALIZED",
    motif: "wallet-engine",
    keyInvariant: "User-Scoped Multi-Wallet Transfers & Excel Round-Trip",
    highlightBadge: "TanStack Virtual + node-cache",
  },
  origin: {
    type: "personal-necessity",
    domain: "Personal budgeting & cashflow sovereignty",
    firstUser: "Daily personal use",
    adoption: "Continuously maintained and extended with multi-wallet and debt/EMI tracking",
  },
  features: [
    "Financial dashboards",
    "Category and monthly analytics",
    "Budget tracking",
    "PDF reporting",
    "Excel import/export",
    "Authentication",
    "Protected APIs",
    "Caching",
    "Virtual scrolling",
  ],
  stack: {
    frontend: ["React", "JavaScript", "Material UI", "Tailwind CSS", "Recharts", "Virtual Scrolling"],
    backend: ["Node.js", "Express.js", "REST APIs", "JWT", "bcrypt", "Caching"],
    database: ["MongoDB", "Mongoose"],
    infrastructure: ["Vercel", "Render", "MongoDB Atlas", "PDFKit", "Excel/XLSX"],
  },
  links: {
    live: "https://personal-finance-tracker-black-pi.vercel.app/#/login",
    github: "https://github.com/subhankar-das-phantom/personal-finance-tracker",
  },
  sections: {
    overview:
      "Personal Finance Tracker was the starting point of my full-stack financial systems work. Built to replace scattered notes and brittle spreadsheets, it gave me a daily feedback loop on UX speed, data modeling, and reliable financial exports.",
    theProblem:
      "Generic budgeting apps locked historical exports behind paywalls, slowed down when transaction lists grew large, and lacked flexible spreadsheet round-tripping.",
    whatIBuilt:
      "A responsive personal finance system with interactive Recharts dashboards, category and monthly analytics, monthly budget goals, multi-wallet and debt/EMI tracking, PDF statement generation via PDFKit, Excel import/export via SheetJS and ExcelJS, and virtualized scrolling via TanStack Virtual.",
    keyDecisions:
      "Adding virtual scrolling (@tanstack/react-virtual) on the client and node-cache with Mongoose indexes on the backend so growing transaction histories stayed responsive without paying unnecessary latency on repeat views.",
    architecture:
      "React 19 + Vite frontend combining Material UI, Tailwind CSS, SWR, and Recharts, backed by Express APIs with JWT authentication, Helmet, rate limiting, node-cache, PDFKit, and ExcelJS over MongoDB Atlas.",
    dataAndSecurity:
      "JWT-authenticated user sessions, bcryptjs password hashing, strict user-scoped query filtering, Helmet security headers, and express-rate-limit protection on auth and API routes.",
    whatILearned:
      "Using software you built yourself every day exposes rough edges immediately. The patterns I worked out here—clean schemas, export pipelines, caching, and virtualized tables—directly shaped Accountly and Bharat Enterprise.",
  },
};

export const evora: Project = {
  slug: "evora",
  title: "EVORA",
  headline: "Academic MERN Event Management Platform",
  category: "academic",
  categoryLabel: "Academic Project",
  role: "Full-Stack Developer & Team Lead",
  timeline: "May 2026 – Aug 2026 · Academic Project",
  summary:
    "An academic MERN engineering project built at RICIS Institutions to explore modular backend design, atomic seat allocation, and QR ticket passes.",
  description:
    "Academic event discovery and ticketing platform featuring event discovery, seat reservations, ticket tracking, Admin and Super Admin dashboards, role-based access control, atomic conditional seat allocation, and QR-code ticket generation.",
  volumeMeta: {
    volume: "VOL. 06",
    catalogCode: "MERN · ATOMIC $EXPR · QR PASS",
    motif: "atomic-seating",
    keyInvariant: "findOneAndUpdate($expr: bookedSeats < maxSeats)",
    highlightBadge: "Zero Seat Oversell + Zod Contracts",
  },
  origin: {
    type: "academic-project",
    domain: "Event discovery & reservation workflows (Academic)",
    firstUser: "Academic evaluation & coursework demonstration",
    adoption: "Academic MERN project built during BCA coursework at RICIS Institutions",
  },
  features: [
    "Event discovery",
    "Reservations",
    "Ticket tracking",
    "Admin dashboards",
    "Role-based access",
    "Atomic seat allocation",
    "QR-code ticket generation",
  ],
  stack: {
    frontend: ["React", "JavaScript", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "REST APIs", "JWT", "bcrypt", "Validation", "Rate Limiting"],
    database: ["MongoDB", "Mongoose"],
    infrastructure: ["Vercel", "Render", "MongoDB Atlas", "QR Code tooling"],
  },
  links: {
    live: "https://evora-drab.vercel.app/",
    github: "https://github.com/subhankar-das-phantom/Evora",
  },
  sections: {
    overview:
      "EVORA is an academic MERN project developed as part of my BCA coursework to practice modular backend architecture, strict request validation, role-based admin flows, and concurrency-safe seat booking.",
    theProblem:
      "In concurrent ticket booking, checking bookedSeats < maxSeats in application code and saving separately creates a race condition where two parallel requests can oversell the last remaining seat.",
    whatIBuilt:
      "A modular MERN platform with public event discovery, user bookings and ticket tracking, Admin and Super Admin management dashboards, Zod schema validation on both client and server, Multer/Sharp media processing, and QR-code ticket pass generation.",
    keyDecisions:
      "Replacing read-then-write seat checks with a single atomic findOneAndUpdate predicate ($expr comparing bookedSeats < maxSeats, incrementing bookedSeats atomically) so MongoDB enforces capacity under concurrent booking attempts.",
    architecture:
      "Organized into clean backend feature modules (auth, admin, events, bookings, users, media) split across controller, service, repository, validation, and model layers, paired with a React + Zustand + SWR frontend.",
    dataAndSecurity:
      "Role-based access separating attendees, Admins, and Super Admins (including first-time admin password reset flows), JWT auth, bcryptjs hashing, Zod validation, Helmet, and express-rate-limit.",
    whatILearned:
      "As an academic project, EVORA gave me structured practice in modular layering, Zod validation contracts, and atomic database predicates—clearly distinct from the real-world operational feedback loops of Bharat Enterprise.",
  },
};

export const vca: Project = {
  slug: "vca",
  title: "VCA",
  headline: "Native AI-Powered Desktop & Browser Automation Agent",
  category: "systems",
  categoryLabel: "Native Systems Engineering",
  secondaryDiscipline: "AI Agents & Applied ML",
  role: "Independent Systems & AI Agent Engineer",
  timeline: "Nov 2026 – Dec 2026",
  summary:
    "Native Rust, local-first desktop and browser automation agent for Windows 11 x64—combining neural speech recognition, deterministic sub-millisecond intent parsing, optional local LLM fallback, Win32 COM UIA, and Chrome MV3 automation.",
  description:
    "Built around CPU-first Windows 11 hardware (AMD Ryzen 5 4600G, 16 GB shared DDR4 RAM) with zero Python, Node/Electron, or SQLite dependencies. Integrates and optimizes Silero VAD v4, Moonshine INT8, NVIDIA Parakeet TDT 0.6B v3, and optional Ollama / llama-server models beneath an authoritative Rust SafetyPolicy and fluent dark Win32 UI.",
  volumeMeta: {
    volume: "VOL. 02",
    catalogCode: "RUST · WIN32 · ONNX · MV3",
    motif: "systems-pipeline",
    keyInvariant: "Deterministic 0.0075 ms Fast Path + SafetyPolicy Boundary",
    highlightBadge: "414/414 tests · Zero Electron",
  },
  origin: {
    type: "local-first-desktop-systems",
    domain: "AI Agent Engineering · Applied ML Integration · Native Windows Systems",
    firstUser: "Local Windows 11 desktop, IDE, and browser automation workflows",
    adoption:
      "Completed across Phases 0–8 (414 passing automated tests) with live-verified Parakeet/Moonshine ONNX STT, Chrome MV3 Named Pipe bridge, Fluent-dark Win32 GUI, and vca_setup installer",
  },
  features: [
    "Global push-to-talk (WH_KEYBOARD_LL)",
    "Silero VAD v4 + 16 kHz FFT resampling",
    "ONNX STT (Moonshine INT8 & Parakeet TDT)",
    "Deterministic parser (0.0075 ms warm p50)",
    "COM STA Windows UI Automation",
    "Chrome MV3 + Named Pipe CDP bridge",
    "Same-chat AI reuse & incognito isolation",
    "Optional LLM (Ollama iGPU / llama-server CPU)",
    "Authoritative Rust SafetyPolicy & Risk Gates",
  ],
  metrics: [
    {
      before: "Zero LLM hop",
      after: "0.0075 ms p50",
      highlight: "Sub-millisecond intent parsing",
      label: "Warm Intent Parser (Deterministic)",
      detail:
        "Measures pure-Rust warm intent parsing (DeterministicParser::parse in release) for recognized commands—strictly separate from audio capture, neural STT, and end-to-end OS/browser execution.",
    },
    {
      before: "Cloud STT round-trip",
      after: "144.17 ms p50",
      highlight: "Moonshine Base INT8 · RTF 0.044",
      label: "Local Speech Transcription (~3s audio)",
      detail:
        "CPU ONNX Runtime (4 intra threads, zero CUDA) paired with Silero VAD v4; ~1s clips transcribe in 63.20 ms p50 alongside concurrent WASAPI capture with 0 dropped samples.",
    },
    {
      before: "Static lint verified separately",
      after: "414 passed, 0 failed",
      highlight: "10 live hardware tests opt-in ignored",
      label: "Automated Cargo Test Suite",
      detail:
        "Run via cargo test -j 2 across unit, parser, safety, adversarial injection, Chrome Named Pipe bridge, and Win32 runtime tests. Clippy (cargo clippy --all-targets -- -D warnings: 0 warnings) and formatting passed separately.",
    },
  ],
  architectureDecisions: [
    {
      number: "01",
      problem: "Multi-second latency & unpredictability from routing every command through an LLM",
      impact:
        "Sending deterministic commands ('Open Chrome', 'Use Edge instead') to an LLM wastes seconds and competes for RAM/GPU bandwidth on shared-memory hardware.",
      solution: "Deterministic pure-Rust fast path + optional constrained JSON LLM fallback",
      technicalDetails:
        "Recognized commands resolve purely in Rust via DeterministicParser (0.0075 ms warm p50) and ReferenceResolver. Only unresolved utterances invoke optional loopback Ollama (AMD Radeon iGPU) or llama-server (CPU GGUF).",
    },
    {
      number: "02",
      problem: "COM STA UI Automation freezes and blind SendInput dropping or mis-targeting keystrokes",
      impact:
        "Calling UIA on Tokio threads deadlocks COM apartments, while SetForegroundWindow fails silently or injects text into elevated/wrong windows.",
      solution: "Dedicated vca-uia-sta worker + pre-input HWND/elevation verification",
      technicalDetails:
        "All Windows UIA calls isolate onto a bounded sync_channel(16) STA thread (max_depth = 10, max_nodes = 256, UIA kept off OpenApplication fast path) paired with GetForegroundWindow, UIPI integrity checks, and per-character UTF-16 SendInput.",
    },
    {
      number: "03",
      problem: "Chrome 136+ restricts remote debugging on default User Data profiles & prompts repeatedly",
      impact:
        "Users lost logged-in browser sessions (ChatGPT/Gemini) or faced blocked CDP attachment when launching clean automation profiles.",
      solution: "Pinned MV3 Chrome extension + Windows Named Pipe Native Messaging transport",
      technicalDetails:
        "Extension (appenmknalkpliajihhbmolknikffipc) bridges chrome.debugger over \\\\.\\pipe\\vca-chrome-bridge (32 MiB response framing), blocks Runtime.evaluate JS execution on both Rust/JS sides, reuses active AI chat tabs cleanly, and isolates incognito tabs.",
    },
    {
      number: "04",
      problem: "Electron/WebView2 shells waste RAM and contend with ONNX/LLM models on integrated GPUs",
      impact:
        "Extra browser renderer processes compete for shared DDR4 memory with Parakeet/Moonshine ONNX and Ollama iGPU compute on Ryzen 5 4600G.",
      solution: "Native Win32 double-buffered UI + zero-dependency vca_setup installer",
      technicalDetails:
        "Built directly on windows = 0.62.2 with BitBlt GDI dark chrome (#0D1117), a non-activating floating listening waveform pill, Shell_NotifyIconW tray, TOML persistence, and native vca_setup.exe upgrades over locked binaries.",
    },
  ],
  stack: {
    frontend: ["Win32 API", "GDI / DWM", "Chrome MV3 / CDP"],
    backend: ["Rust", "Tokio", "Win32 / COM UIA", "ONNX Runtime (CPU)", "WebSockets"],
    database: ["TOML Config", "Silero VAD v4", "Parakeet TDT & Moonshine INT8"],
    infrastructure: [
      "Ollama Local Server (Radeon iGPU)",
      "llama-server (CPU GGUF)",
      "vca_setup.exe",
      "GitHub",
    ],
  },
  links: {
    github: "https://github.com/subhankar-das-phantom/VCA",
  },
  sections: {
    overview:
      "VCA (Voice Controlled Actions) is an AI-powered autonomous desktop agent engineered in native Rust for Windows 11 x64. Rather than training custom foundation weights from scratch, VCA integrates and optimizes pre-trained neural speech and local reasoning models inside a disciplined, zero-Electron systems architecture.",
    theProblem:
      "Desktop voice assistants usually fail on real hardware in two ways: either they route trivial commands through slow cloud or local LLMs, or they inject blind keystrokes across focus transitions, UIPI boundaries, and locked browser profiles.",
    whatIBuilt:
      "A 10-stage local execution pipeline separating AI inference where it adds value (ML VAD, neural speech recognition, and ambiguous intent fallback) from pure-Rust systems engineering (sub-millisecond intent parsing, bounded context resolution, safety enforcement, Win32 UI Automation, and a Chrome MV3 CDP bridge) wrapped in a Fluent-dark native GUI and installer.",
    keyDecisions:
      "Keeping the deterministic command fast path completely decoupled from optional local LLM inference while gating both beneath an authoritative Rust SafetyPolicy and UntrustedDataGuard—so web DOM text, UIA labels, and clipboard payloads can never invoke OS actions.",
    architecture:
      "A shared VcaRuntime coordinator drives identical engine behavior from both CLI (`vca listen`) and a dedicated Win32 UI thread (`BitBlt` dark canvas + non-activating Listening Waveform Overlay Pill) over bounded `mpsc::channel(64)` commands, atomic `RuntimeSnapshot`, generation-stamped `CancellationToken` tasks, and Win32 Job-Object tracking for VCA-owned `ollama serve` processes.",
    dataAndSecurity:
      "Every action classifies as Safe, Confirm (workflow_id + generation bound modal), or Blocked (no arbitrary cmd.exe shell, no project folder deletes). Dictation text is redacted in UI runtime logs, Chrome extension origins pin to exact extension IDs over local Named Pipes (`reject_remote_clients(true)`), `Runtime.evaluate` JS injection is hard-blocked, and incognito execution stays isolated from normal browser tabs.",
    whatILearned:
      "Optimizing applied AI agents for 16 GB shared-memory hardware (`AMD Ryzen 5 4600G`) comes down to systems fundamentals: tight memory budgets, COM threading apartments (`vca-uia-sta`), Windows UIPI focus/elevation gates, `32 MiB` Named Pipe framing limits, and knowing exactly when NOT to call an LLM.",
  },
};

export const shopInventoryLedger: Project = {
  slug: "shop-inventory-ledger",
  title: "Shop Inventory Ledger",
  headline: "Accounting-Grade Append-Only Inventory Engine",
  category: "independent",
  categoryLabel: "Full-Stack Engineering",
  role: "Full-Stack TypeScript Engineer",
  timeline: "Oct 2026",
  summary:
    "Treats physical inventory strictly as an immutable append-only financial ledger where stock counts can never be manually overwritten.",
  description:
    "Full-stack TypeScript monorepo (React 19 + Node/Express + MongoDB) enforcing accounting parity sum(IN) - sum(OUT), conditional $gte atomic stock decrements preventing race-condition overselling, HTTP Idempotency-Key replay protection, RBAC (Owner/Staff), OWASP CSV formula protection, and GitHub Actions CI across 25 Vitest integration tests.",
  volumeMeta: {
    volume: "VOL. 03",
    catalogCode: "TS · APPEND-ONLY · CI 25/25",
    motif: "concurrency-guard",
    keyInvariant: "currentStock = sum(IN) - sum(OUT) · Guarded $gte",
    highlightBadge: "25/25 Vitest + mongo:7.0 CI",
  },
  origin: {
    type: "accounting-systems-architecture",
    domain: "Immutable retail inventory & concurrency safety",
    firstUser: "Small shop owners & counter staff workflows",
    adoption: "Deployed live with automated parity audit CLI and GitHub Actions CI",
  },
  features: [
    "Append-only StockMovement event log",
    "Guarded conditional $gte atomic updates",
    "HTTP Idempotency-Key deduplication",
    "Hybrid ACID transactions + compensating rollback",
    "Owner / Staff backend RBAC",
    "ESR compound ledger indexing",
    "OWASP formula-safe CSV, XLSX, PDF, JSON exports",
    "GitHub Actions CI (mongo:7.0 + 25 Vitest specs)",
  ],
  metrics: [
    {
      before: "Unchecked read-modify-write",
      after: "1 committed / 1 HTTP 409",
      highlight: "Zero negative stock under race",
      label: "Concurrent Last-Item Checkout",
      detail:
        "Verified via Vitest concurrency suite firing simultaneous sales for final unit (and 10 concurrent requests for 4 items): conditional findOneAndUpdate({ currentStock: { $gte: quantity } }) prevents oversell.",
    },
    {
      before: "Double submission on retry",
      after: "Cached deterministic replay",
      highlight: "409 Conflict on altered body",
      label: "HTTP Idempotency-Key Guard",
      detail:
        "Retries sharing an Idempotency-Key return the prior response without duplicate StockMovement records, while mismatched payload bodies abort cleanly.",
    },
    {
      before: "Manual inspection only",
      after: "25 passed / 5 test suites",
      highlight: "GitHub Actions CI + mongo:7.0",
      label: "Automated Vitest Verification",
      detail:
        "Covers double-entry ledger parity, race conditions, idempotency, RBAC route guards, duplicate SKU rejection (409), preferences persistence, and OWASP CSV sanitization.",
    },
  ],
  stack: {
    frontend: ["React", "TypeScript", "Tailwind CSS", "Recharts"],
    backend: ["Node.js", "Express.js", "TypeScript", "REST APIs", "JWT", "bcrypt", "Validation"],
    database: ["MongoDB", "Mongoose", "MongoDB Transactions"],
    infrastructure: ["Vercel", "MongoDB Atlas", "Vitest", "GitHub Actions CI", "PDFKit", "Excel/XLSX"],
  },
  links: {
    live: "https://shopinventoryledger.vercel.app",
    github: "https://github.com/subhankar-das-phantom/Shopinventoryledger",
  },
  sections: {
    overview:
      "Shop Inventory Ledger applies financial accounting rigor to physical shop stock: users cannot type or overwrite quantity counters on a product form. Every stock change appends an immutable StockMovement record, and StockBalance projections stay mathematically tied to sum(IN) - sum(OUT).",
    theProblem:
      "Simple inventory CRUD apps allow arbitrary stock counter edits (hiding shrinkage or errors) and check stock < requestedQty in application code before decrementing—causing negative stock when two cashiers hit the final unit simultaneously.",
    whatIBuilt:
      "A TypeScript monorepo separating Product catalog metadata, immutable StockMovement events, and transactional StockBalance projections behind Zod validation, Owner/Staff RBAC, OWASP CSV formula escaping, XLSX/PDF exports, a CLI parity verifier (npm run verify), and a 25-test Vitest + GitHub Actions CI suite.",
    keyDecisions:
      "Splitting static Product metadata from StockBalance, using database-level { currentStock: { $gte: quantity } } atomic guards so races serialize in WiredTiger, supporting both replica-set ACID transactions and standalone compensating rollback, and aligning compound B-Tree indexes { productId: 1, movementDate: -1, _id: -1 } to MongoDB's ESR rule.",
    architecture:
      "React 19 + TypeScript + Vite SPA (SWR, Recharts, Tailwind CSS v4) paired with an Express + TypeScript backend over MongoDB 7+, enforcing cookie auth, rate limits, Zod validation, and structured AppError responses across clean service/model modules.",
    dataAndSecurity:
      "Strict Owner vs Staff route enforcement verified across 10 authorization tests, unique SKU enforcement (409 Conflict), JWT + bcryptjs auth, OWASP spreadsheet formula prefix neutralization (=, +, -, @), and server-side Idempotency-Key payload fingerprinting.",
    whatILearned:
      "Building verifiable invariants first—paired with concurrent Promise.allSettled tests against mongodb-memory-server—turns subtle race conditions and retry bugs from rare production surprises into repeatable automated assertions.",
  },
};

/**
 * Curated 5-publication collection featured in the Frame 01 Book Archive.
 */
export const bookArchiveProjects: Project[] = [
  bharatEnterprise,
  vca,
  accountly,
  personalFinanceTracker,
  evora,
];

/**
 * Full 6-system engineering catalog featured in Frame 02 Interactive Rows & /work.
 */
export const allProjects: Project[] = [
  bharatEnterprise,
  vca,
  shopInventoryLedger,
  accountly,
  personalFinanceTracker,
  evora,
];
