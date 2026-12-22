import Link from "next/link";
import { siteConfig } from "@/data/site";
import { educationInfo } from "@/data/education";
import {
  bharatEnterprise,
  vca,
  shopInventoryLedger,
  accountly,
  personalFinanceTracker,
  evora,
} from "@/data/projects";
import { Download, ArrowLeft, FileText, ExternalLink } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume & Detailed CV",
  description:
    "ATS-friendly 1-page Software Engineer Resume and 2-page Detailed Curriculum Vitae for Subhankar Das — Full-Stack Developer & Native Systems Engineer.",
};

export default function ResumePage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-canvas min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6 sm:space-y-8">
        {/* Top Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-rule pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand transition-colors min-h-[44px] sm:min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to Overview</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <a
              href={siteConfig.links.resume}
              download="Subhankar-Das-Resume.pdf"
              className="btn-tactile inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[44px] flex-1 sm:flex-initial"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>ATS Resume (1-Page)</span>
            </a>
            <a
              href={siteConfig.links.detailedCv}
              download="Subhankar-Das-Detailed-CV.pdf"
              className="btn-tactile inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono font-medium bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] min-h-[44px] flex-1 sm:flex-initial"
            >
              <FileText className="w-3.5 h-3.5 text-brand shrink-0" aria-hidden="true" />
              <span>Detailed CV (2-Page)</span>
            </a>
          </div>
        </div>

        {/* Printable Web CV Sheet */}
        <div className="border border-rule-strong rounded-[6px] bg-surface p-5 sm:p-10 lg:p-12 space-y-8 sm:space-y-9 shadow-paper print:border-none print:p-0 print:shadow-none">
          {/* Header */}
          <header className="border-b border-rule pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-6">
              <div className="min-w-0">
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                  {siteConfig.displayName}
                </h1>
                <p className="text-sm sm:text-base font-mono text-brand pt-1">
                  Full-Stack Software Engineer (React, TypeScript, Node.js, MongoDB) &amp; Native Systems (Rust)
                </p>
              </div>
              <div className="text-xs font-mono text-ink-muted sm:text-right space-y-1 shrink-0">
                <p>
                  {siteConfig.location}, {siteConfig.country}
                </p>
                <p>
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-brand underline">
                    {siteConfig.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1.5 text-xs font-mono text-ink-subtle pt-1">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand underline break-all"
              >
                github.com/subhankar-das-phantom
                <ExternalLink className="inline w-3 h-3 ml-1 opacity-75 align-[-1px]" aria-hidden="true" />
              </a>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand underline break-all"
              >
                linkedin.com/in/subhankar-das-610883317
                <ExternalLink className="inline w-3 h-3 ml-1 opacity-75 align-[-1px]" aria-hidden="true" />
              </a>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <a
                href="https://subhankar-das.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand underline break-all"
              >
                subhankar-das.vercel.app
                <ExternalLink className="inline w-3 h-3 ml-1 opacity-75 align-[-1px]" aria-hidden="true" />
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b border-rule pb-1.5">
              Summary
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              BCA (Hons.) student ({educationInfo.calculatedAverage} average SGPA across Semesters I–IV) and independent full-stack &amp; systems engineer focused on production-oriented business applications, transactional database invariants, backend authorization, query latency optimization, and local-first Windows systems in Rust. Open to software engineering internships and junior developer roles.
            </p>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b border-rule pb-1.5">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono leading-relaxed">
              <div>
                <span className="text-ink-subtle font-semibold">Languages:</span>{" "}
                <span className="text-ink">
                  TypeScript, JavaScript, Rust, Java, Python, C, C++, SQL, HTML / HTML5, CSS / CSS3
                </span>
              </div>
              <div>
                <span className="text-ink-subtle font-semibold">Frontend:</span>{" "}
                <span className="text-ink">
                  React 19, Next.js, Tailwind CSS, Vite, SWR, TanStack Query, TanStack Virtual, Zustand, Material UI, EJS, Recharts, Chart.js
                </span>
              </div>
              <div>
                <span className="text-ink-subtle font-semibold">Backend &amp; Systems:</span>{" "}
                <span className="text-ink">
                  Node.js, Express.js (Express), REST APIs, Server-Sent Events (SSE), WebSockets, Middleware, Zod Schema Validation, JWT Authentication &amp; Authorization, bcrypt, Caching (node-cache), Rate Limiting, Helmet, Win32 API, COM STA UI Automation
                </span>
              </div>
              <div>
                <span className="text-ink-subtle font-semibold">Databases &amp; Security:</span>{" "}
                <span className="text-ink">
                  MongoDB (NoSQL), Mongoose, MySQL, ACID Transactions, Aggregation Pipelines, ESR Compound B-Tree Indexing, RBAC, Multi-Tenancy, Idempotency Keys, API Security, CSRF Protection, AES-256-GCM
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-ink-subtle font-semibold">Testing, AI &amp; DevOps:</span>{" "}
                <span className="text-ink">
                  Vitest, Cargo Test, Unit &amp; Integration Testing, Performance Optimization, Git, GitHub, GitHub Actions (CI/CD), Docker, ONNX Runtime (Silero VAD, Moonshine INT8, Parakeet TDT), Chrome MV3 / Named Pipes, Ollama, JSON, Razorpay, PDFKit, ExcelJS, SheetJS, Vercel, Render
                </span>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b border-rule pb-1.5">
              Projects
            </h2>

            {/* Bharat Enterprise */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-base font-semibold text-ink">
                  {bharatEnterprise.title} — {bharatEnterprise.headline}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {bharatEnterprise.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-ink-subtle flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-brand font-medium">
                  {bharatEnterprise.role} · Pharmaceutical Distribution
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href={bharatEnterprise.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Live App
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href={bharatEnterprise.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  GitHub Repo
                </a>
              </p>
              <ul className="list-disc list-inside space-y-1 text-[13px] text-ink-muted leading-relaxed">
                <li>
                  Built and shipped a multi-tenant operations SaaS shaped around a regional pharmaceutical distributor across 987 trunk commits and 82 tagged Git releases (v1.0.0–v2.11.0), covering GST invoicing, chronological ledgers, collections, purchases, RBAC, and A4/A5/thermal printing.
                </li>
                <li>
                  Reduced ageing-report payload from ~2.3 MB to ~5 KB (~99.8%) via MongoDB aggregation pipelines and pagination; cut cold-start customer ledger query from 128.38 ms to 34.64 ms (~73% faster) and paginated query from 56.01 ms to 23.02 ms (~59% faster) via ESR compound B-Tree indexes.
                </li>
                <li>
                  Enforced MongoDB ACID transactions, automated FIFO batch expiry allocation, atomic stock deltas, unique idempotent invoice keys, and v2.11.0 cookie-only httpOnly REST + withCredentials cross-origin SSE auth with CSRF origin checks and AES-256-GCM share links.
                </li>
              </ul>
            </div>

            {/* VCA */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-base font-semibold text-ink">
                  VCA — Voice Controlled Actions ({vca.headline})
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {vca.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-ink-subtle flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-brand font-medium">
                  {vca.role} · Windows 11 x64 Native Systems
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href={vca.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  GitHub Repo
                </a>
              </p>
              <ul className="list-disc list-inside space-y-1 text-[13px] text-ink-muted leading-relaxed">
                <li>
                  Architected a local-first Windows 11 agent in pure Rust (zero Electron, Python, or SQLite) pairing Silero VAD v4 and Moonshine INT8 / Parakeet TDT ONNX speech models (144.17 ms p50 for ~3s CPU audio) behind a 0.0075 ms warm deterministic parser before optional constrained-JSON local LLM fallback (Ollama / llama-server).
                </li>
                <li>
                  Isolated Windows UI Automation on a dedicated COM STA thread (HWND/UIPI checks), built a Chrome MV3 Named Pipe bridge (32 MiB framing, blocking JS eval), enforced Rust SafetyPolicy &amp; UntrustedDataGuard, and shipped a Fluent-dark Win32 GUI + installer (414 passing tests; 0 Clippy warnings).
                </li>
              </ul>
            </div>

            {/* Shop Inventory Ledger */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-base font-semibold text-ink">
                  {shopInventoryLedger.title} — {shopInventoryLedger.headline}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {shopInventoryLedger.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-ink-subtle flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-brand font-medium">
                  {shopInventoryLedger.role} · Strict TypeScript Monorepo + CI
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href={shopInventoryLedger.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Live App
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href={shopInventoryLedger.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  GitHub Repo
                </a>
              </p>
              <ul className="list-disc list-inside space-y-1 text-[13px] text-ink-muted leading-relaxed">
                <li>
                  Designed an append-only immutable StockMovement ledger enforcing sum(IN) - sum(OUT) parity with conditional atomic $gte stock decrements preventing concurrent overselling (HTTP 409), HTTP Idempotency-Key deduplication, Owner/Staff RBAC, OWASP CSV formula escaping, PDF/XLSX exports, and 25 passing Vitest integration tests across 5 CI suites (mongo:7.0).
                </li>
              </ul>
            </div>

            {/* Accountly */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-base font-semibold text-ink">
                  {accountly.title} — {accountly.headline}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {accountly.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-ink-subtle flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-brand font-medium">
                  {accountly.role} · Independent Product (College Event Origin)
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href={accountly.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Live App
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href={accountly.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  GitHub Repo
                </a>
              </p>
              <ul className="list-disc list-inside space-y-1 text-[13px] text-ink-muted leading-relaxed">
                <li>
                  Developed multi-organization workspaces, Owner/Member RBAC, structured contributor records, funding targets, configurable privacy controls, 19 AuditLog ActionEnums, 25-row useSWRInfinite lazy paging, cached public transparency dashboards (node-cache), Helmet + rate limiting, TanStack Virtual scrolling, and PDFKit/ExcelJS exports.
                </li>
              </ul>
            </div>

            {/* Personal Finance Tracker */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-base font-semibold text-ink">
                  {personalFinanceTracker.title}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {personalFinanceTracker.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-ink-subtle flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-brand font-medium">
                  {personalFinanceTracker.role} · Personal Product
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href={personalFinanceTracker.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Live App
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href={personalFinanceTracker.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  GitHub Repo
                </a>
              </p>
              <ul className="list-disc list-inside space-y-1 text-[13px] text-ink-muted leading-relaxed">
                <li>
                  Constructed financial dashboards, category and monthly analytics, budget goals, multi-wallet &amp; debt/EMI tracking, PDF reporting, ExcelJS/SheetJS import/export, JWT-protected APIs, caching, and virtual scrolling.
                </li>
              </ul>
            </div>

            {/* EVORA */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-base font-semibold text-ink">
                  {evora.title} — {evora.headline}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {evora.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-ink-subtle flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-brand font-medium">
                  {evora.role} · Academic MERN Project (RICIS Institutions)
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href={evora.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Live App
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href={evora.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  GitHub Repo
                </a>
              </p>
              <ul className="list-disc list-inside space-y-1 text-[13px] text-ink-muted leading-relaxed">
                <li>
                  Led modular MERN event discovery, bookings, Zustand state management, Admin/Super Admin RBAC, client/server Zod validation, atomic findOneAndUpdate($expr: bookedSeats &lt; maxSeats) seat reservation (0 oversold seats), and QR-code ticket passes.
                </li>
              </ul>
            </div>
          </section>

          {/* Education */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b border-rule pb-1.5">
              Education
            </h2>
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="font-semibold text-sm text-ink">
                  {educationInfo.degree} — {educationInfo.university}
                </div>
                <div className="font-mono text-ink-subtle">{educationInfo.timeline}</div>
              </div>
              <p className="font-mono text-brand">
                {educationInfo.institution} · {educationInfo.location}
              </p>
              <div className="pt-1 flex flex-wrap gap-2 font-mono">
                {educationInfo.semesters.map((sem) => (
                  <span
                    key={sem.semester}
                    className="px-2.5 py-1 bg-surface-muted border border-rule rounded-[4px] text-ink"
                  >
                    {sem.semester}: <strong>{sem.sgpa}</strong>
                  </span>
                ))}
              </div>
              <p className="text-ink-muted font-mono">
                {educationInfo.averageNote} (4-Semester Average: {educationInfo.calculatedAverage})
              </p>
              <p className="text-ink-muted pt-1">
                <strong className="text-ink">Coursework:</strong> Data Structures &amp; Algorithms (DSA), Database Management Systems (DBMS), Operating Systems, Computer Networks, Core Java &amp; Object-Oriented Programming (OOP), C / C++ Programming, Web Architecture, Computer Architecture.
              </p>
            </div>

            <div className="pt-2 border-t border-rule/70 flex flex-wrap items-baseline justify-between gap-2 text-xs">
              <div className="font-semibold text-sm text-ink">
                Senior Secondary (Class XII, CBSE) — Gyan Bharati School, Raniganj
              </div>
              <div className="font-mono text-ink-subtle">Science (Computer Science) · 61.4% (307/500) · May 2024</div>
            </div>

            <div className="pt-2 border-t border-rule/70 flex flex-wrap items-baseline justify-between gap-2 text-xs">
              <div className="font-semibold text-sm text-ink">
                Secondary (Class X, CBSE) — Eastern Railway High School, Andal
              </div>
              <div className="font-mono text-ink-subtle">70.2% (351/500) · July 2022</div>
            </div>
          </section>

          {/* Certifications & Activities */}
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b border-rule pb-1.5">
              Certifications &amp; Activities
            </h2>
            <ul className="list-disc list-inside space-y-1 text-[13px] text-ink-muted">
              <li>
                <strong className="text-ink">Cyber Security Seminar</strong> — TDO Tech Education Pvt. Ltd. (2025)
              </li>
              <li>
                <strong className="text-ink">IBM IT Fundamentals</strong> — Anudip Foundation (2024–25)
              </li>
              <li>
                <strong className="text-ink">Activities:</strong> Competitive Arm Wrestling
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
