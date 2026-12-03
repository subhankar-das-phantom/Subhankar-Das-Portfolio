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
import { Download, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume / Curriculum Vitae",
  description:
    "Resume of Subhankar Das — Full-Stack Developer and BCA Honours student.",
};

export default function ResumePage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-canvas min-h-screen">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        {/* Top Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand transition-colors min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to Overview</span>
          </Link>

          <a
            href={siteConfig.links.resume}
            download="Subhankar-Das-Resume.pdf"
            className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[42px]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>

        {/* Printable CV Sheet */}
        <div className="border border-rule-strong rounded-[6px] bg-surface p-7 sm:p-12 space-y-10 shadow-paper print:border-none print:p-0 print:shadow-none">
          {/* Header */}
          <header className="border-b border-rule pb-6 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
                  {siteConfig.displayName}
                </h1>
                <p className="text-sm sm:text-base font-mono text-brand pt-1">
                  {siteConfig.role} · {educationInfo.degree} Student
                </p>
              </div>
              <div className="text-xs font-mono text-ink-muted sm:text-right space-y-1">
                <p>
                  {siteConfig.location}, {siteConfig.country}
                </p>
                <p>
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-brand">
                    {siteConfig.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-ink-subtle pt-1">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand underline"
              >
                github.com/subhankar-das-phantom
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand underline"
              >
                linkedin.com/in/subhankar-das-610883317
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b border-rule pb-1.5">
              Summary
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              Full-stack developer building real-world software across frontend interfaces, backend APIs, databases, and business workflows. Focused on data correctness, transactional workflows, backend RBAC, and query performance optimization.
            </p>
          </section>

          {/* Projects */}
          <section className="space-y-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b border-rule pb-1.5">
              Featured Product &amp; Systems
            </h2>

            {/* Bharat Enterprise */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink">
                  {bharatEnterprise.title} — {bharatEnterprise.headline}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {bharatEnterprise.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-brand">
                {bharatEnterprise.role} · Pharmaceutical Distribution Operations
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs text-ink-muted leading-relaxed">
                <li>
                  Built and evolved a multi-tenant SaaS for GST invoicing, chronological customer ledgers, payments and collections, supplier purchasing, inventory, employee RBAC, audit tracking, and Razorpay subscriptions.
                </li>
                <li>
                  Implemented MongoDB transactions, atomic delta-based stock adjustments, idempotent invoice creation, and automated FIFO batch allocation.
                </li>
                <li>
                  Reduced ageing report payload from ~2.3 MB to ~5 KB (~99.8%) via MongoDB aggregation pipelines and pagination; cut cold-start customer ledger query from 128.38 ms to 34.64 ms (~73% faster) and paginated query from 56.01 ms to 23.02 ms (~59% faster).
                </li>
              </ul>
            </div>

            {/* VCA */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink">
                  VCA — Voice Controlled Actions ({vca.headline})
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {vca.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-brand">
                {vca.role} · Native Systems Engineering · AI Agents &amp; Applied ML
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs text-ink-muted leading-relaxed">
                <li>
                  Engineered a local-first Windows 11 desktop &amp; browser agent in Rust integrating Silero VAD v4, Moonshine INT8 (144.17 ms p50 for ~3s audio), and NVIDIA Parakeet TDT ONNX speech models over CPU threads.
                </li>
                <li>
                  Decoupled ordinary commands via a 0.0075 ms warm deterministic parser before optional constrained JSON LLM fallback (Ollama local server on AMD Radeon iGPU / llama-server CPU GGUF), gated by COM STA UIA, a Chrome MV3 Named Pipe bridge, Rust SafetyPolicy, Win32 GUI, and vca_setup installer (414 passing tests; 0 Clippy warnings).
                </li>
              </ul>
            </div>

            {/* Shop Inventory Ledger */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink">
                  {shopInventoryLedger.title} — {shopInventoryLedger.headline}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {shopInventoryLedger.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-brand">
                {shopInventoryLedger.role} · Strict TypeScript Monorepo + CI
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs text-ink-muted leading-relaxed">
                <li>
                  Built an append-only immutable StockMovement ledger with conditional $gte atomic stock decrements (preventing race overselling), HTTP Idempotency-Key replay cache, Owner/Staff RBAC, and OWASP formula-safe multi-format exports verified across 25 passing Vitest tests in GitHub Actions CI.
                </li>
              </ul>
            </div>

            {/* Accountly */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink">
                  {accountly.title} — {accountly.headline}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {accountly.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-brand">
                {accountly.role} · Independent Product (College Event Origin)
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs text-ink-muted leading-relaxed">
                <li>
                  Built organization workspaces, Owner/Member roles, shared financial transactions, contributor records, funding targets, privacy controls, and audit logs.
                </li>
                <li>
                  Added public transparency dashboards with server-side caching (node-cache), PDFKit/ExcelJS exports, and TanStack Virtual scrolling.
                </li>
              </ul>
            </div>

            {/* Personal Finance Tracker */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink">
                  {personalFinanceTracker.title}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {personalFinanceTracker.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-brand">
                {personalFinanceTracker.role} · Personal Product
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs text-ink-muted leading-relaxed">
                <li>
                  Engineered financial dashboards, category and monthly analytics, budget tracking, PDF reporting, Excel import/export, JWT-protected APIs, caching, and virtual scrolling.
                </li>
              </ul>
            </div>

            {/* EVORA */}
            <div className="space-y-2 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink">
                  {evora.title} — {evora.headline}
                </h3>
                <span className="font-mono text-xs text-ink-subtle">
                  {evora.timeline}
                </span>
              </div>
              <p className="text-xs font-mono text-brand">
                {evora.role} · Academic MERN Project (RICIS Institutions)
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs text-ink-muted leading-relaxed">
                <li>
                  Implemented event discovery, reservations, ticket tracking, admin dashboards, RBAC, atomic conditional seat allocation, and QR-code ticket generation.
                </li>
              </ul>
            </div>
          </section>

          {/* Education */}
          <section className="space-y-3">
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
              <p className="text-ink-muted font-mono">{educationInfo.averageNote}</p>
              <p className="text-ink-muted pt-1">
                <strong>Coursework:</strong> {educationInfo.coursework.join(", ")}.
              </p>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink border-b border-rule pb-1.5">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div>
                <span className="text-ink-subtle">Languages:</span>{" "}
                <span className="text-ink">
                  JavaScript, TypeScript, Rust, Java, Python, C, C++, HTML, CSS
                </span>
              </div>
              <div>
                <span className="text-ink-subtle">Frontend:</span>{" "}
                <span className="text-ink">
                  React, Next.js, Tailwind CSS, Material UI, EJS, Recharts
                </span>
              </div>
              <div>
                <span className="text-ink-subtle">Backend:</span>{" "}
                <span className="text-ink">
                  Node.js, Express.js, REST APIs, WebSockets, Win32 / COM UIA, JWT, bcrypt, SSE
                </span>
              </div>
              <div>
                <span className="text-ink-subtle">Data:</span>{" "}
                <span className="text-ink">MongoDB, Mongoose, MySQL</span>
              </div>
              <div>
                <span className="text-ink-subtle">Engineering:</span>{" "}
                <span className="text-ink">
                  MongoDB Transactions, Aggregation Pipelines, RBAC, Multi-tenancy, Rate Limiting, Caching, Virtual Scrolling, Idempotency
                </span>
              </div>
              <div>
                <span className="text-ink-subtle">Infrastructure &amp; Tools:</span>{" "}
                <span className="text-ink">
                  Docker, Git, GitHub, Vercel, Render, MongoDB Atlas, ONNX Runtime, Chrome MV3 / CDP, Razorpay, PDFKit, Excel/XLSX, QR Code tooling
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
