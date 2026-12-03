import fs from "fs";
import path from "path";
import os from "os";
import { execFileSync } from "child_process";

const CANONICAL_EMAIL = "subhankar.das.dev@gmail.com";

function findBrowserExecutable() {
  const localAppData = process.env.LOCALAPPDATA || "";
  const candidates = [
    path.join(localAppData, "ms-playwright", "chromium-1181", "chrome-win", "chrome.exe"),
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  for (const exe of candidates) {
    if (exe && fs.existsSync(exe)) return exe;
  }
  throw new Error("No Chromium/Edge executable found for Photo CV PDF generation.");
}

function generatePhotoCvPdf() {
  const root = process.cwd();
  const photoPath = path.join(root, "public", "images", "profile", "cv-headshot.jpg");
  if (!fs.existsSync(photoPath)) {
    throw new Error(`Missing extracted CV headshot at ${photoPath}`);
  }
  const photoBase64 = fs.readFileSync(photoPath).toString("base64");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Subhankar Das | Full-Stack Developer</title>
  <style>
    @page {
      size: letter;
      margin: 0.34in 0.44in 0.34in 0.44in;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: "Georgia", "Liberation Serif", "Times New Roman", serif;
      font-size: 8.6pt;
      line-height: 1.36;
      color: #1A1D21;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    a {
      color: #1B3B6F;
      text-decoration: underline;
      text-underline-offset: 1.5px;
    }
    .running-meta {
      text-align: center;
      font-size: 7.4pt;
      color: #6B7280;
      margin-bottom: 8px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 10px;
    }
    .header-left {
      flex: 1;
    }
    h1 {
      font-size: 20.5pt;
      font-weight: 700;
      letter-spacing: 0.015em;
      color: #0F172A;
      line-height: 1.1;
      margin-bottom: 2px;
    }
    .subtitle {
      font-size: 9pt;
      font-weight: 700;
      color: #1B3B6F;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      margin-bottom: 4px;
    }
    .contact-line {
      font-size: 8.3pt;
      color: #374151;
      margin-bottom: 2px;
    }
    .links-line {
      font-size: 8.3pt;
      color: #111827;
    }
    .links-line strong {
      font-weight: 700;
      color: #111827;
    }
    .photo-box {
      width: 66px;
      height: 78px;
      border: 1px solid #94A3B8;
      padding: 2px;
      background: #FFFFFF;
      flex-shrink: 0;
    }
    .photo-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
    }
    .section {
      margin-bottom: 9px;
    }
    .section-title {
      font-size: 9pt;
      font-weight: 700;
      color: #1B3B6F;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      border-bottom: 1.25px solid #1B3B6F;
      padding-bottom: 1.5px;
      margin-bottom: 5px;
    }
    .role-head {
      font-size: 9pt;
      color: #0F172A;
      margin-bottom: 1px;
    }
    .role-head strong {
      font-weight: 700;
    }
    .tech-italic {
      font-style: italic;
      color: #374151;
      font-size: 8.1pt;
      margin-bottom: 4px;
    }
    ul.bullets {
      margin-left: 14px;
    }
    ul.bullets li {
      margin-bottom: 2.5px;
      font-size: 8.2pt;
    }
    table.proj-grid {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      border: 0.75px solid #CBD5E1;
    }
    table.proj-grid td {
      width: 50%;
      vertical-align: top;
      padding: 6px 8px;
      border: 0.75px solid #CBD5E1;
      background-color: #F4F6F9;
      font-size: 8pt;
      line-height: 1.32;
    }
    .proj-title {
      font-weight: 700;
      font-size: 8.5pt;
      color: #0F172A;
      margin-bottom: 2px;
    }
    .proj-desc {
      color: #1F2937;
      margin-bottom: 3px;
    }
    .proj-links {
      font-size: 8pt;
    }
    .edu-grid {
      display: flex;
      gap: 20px;
      justify-content: space-between;
    }
    .edu-col-main {
      flex: 1.45;
    }
    .edu-col-side {
      flex: 1;
    }
    .edu-degree {
      font-weight: 700;
      font-size: 8.6pt;
      color: #0F172A;
    }
    .edu-sub {
      font-size: 8.1pt;
      color: #374151;
      margin-bottom: 1.5px;
    }
    .skills-line {
      font-size: 8.1pt;
      line-height: 1.4;
      color: #1F2937;
    }
    .skills-line strong {
      color: #0F172A;
    }
    .certs-line {
      font-size: 8.1pt;
      color: #1F2937;
    }
    .closing-note {
      text-align: center;
      font-style: italic;
      font-size: 7.7pt;
      color: #4B5563;
      margin-top: 4px;
    }
    .footer-meta {
      text-align: center;
      font-size: 7.4pt;
      color: #6B7280;
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <div class="running-meta">Subhankar Das &nbsp;|&nbsp; Full-Stack &amp; Native Systems Developer</div>

  <header class="header">
    <div class="header-left">
      <h1>SUBHANKAR DAS</h1>
      <div class="subtitle">FULL-STACK &amp; NATIVE SYSTEMS DEVELOPER</div>
      <div class="contact-line">
        Andal, West Bengal, India &nbsp;|&nbsp; <a href="mailto:${CANONICAL_EMAIL}">${CANONICAL_EMAIL}</a>
      </div>
      <div class="links-line">
        <strong>LinkedIn</strong> <a href="https://www.linkedin.com/in/subhankar-das-610883317/">linkedin.com/in/subhankar-das-610883317</a>
        &nbsp;&nbsp;|&nbsp;&nbsp;
        <strong>GitHub</strong> <a href="https://github.com/subhankar-das-phantom">github.com/subhankar-das-phantom</a>
      </div>
    </div>
    <div class="photo-box">
      <img src="data:image/jpeg;base64,${photoBase64}" alt="Subhankar Das" />
    </div>
  </header>

  <section class="section">
    <div class="section-title">PROFILE</div>
    <p style="font-size: 8.3pt;">
      3rd-year BCA (Hons.) student and independent developer engineering production-oriented full-stack web platforms and local-first native Rust software. Built Bharat Enterprise, a billing and business-operations SaaS shaped around a pharmaceutical distributor workflow, alongside deterministic desktop automation (VCA) and transactional inventory ledgers.
    </p>
  </section>

  <section class="section">
    <div class="section-title">FEATURED PRODUCT EXPERIENCE</div>
    <div class="role-head">
      <strong>Bharat Enterprise — Billing &amp; Business Operations SaaS</strong> &nbsp;|&nbsp; Independent Full-Stack Developer &nbsp;|&nbsp; Dec 2025 – Present
    </div>
    <div class="tech-italic">
      React, Node.js, Express, MongoDB, TypeScript, Tailwind CSS, Cookie-Only JWT, RBAC, Multi-Tenancy, SSE, Razorpay
    </div>
    <ul class="bullets">
      <li>Built and evolved a multi-tenant platform covering GST invoicing, customer ledgers, collections, purchasing, batch/FIFO inventory allocation, analytics, and format-aware A4/A5/thermal printing across 82 tagged Git releases (v1.0.0–v2.11.0).</li>
      <li>Reduced ageing-report payload size from ~2.3 MB to ~5 KB (~99.8%) and lowered cold-start customer ledger latency from 128.38 ms to 34.64 ms (~73% faster; paginated 56.01 ms to 23.02 ms) via aggregation pipelines, projection, and compound B-tree indexing.</li>
      <li>Enforced MongoDB ACID transactions, atomic delta-based stock deductions, idempotent invoice creation, lazy flat-stock-to-batch migration, and granular backend-enforced RBAC.</li>
      <li>Hardened authentication in v2.11.0 by eliminating <code>localStorage</code> JWTs and URL query tokens in favor of cookie-only <code>httpOnly</code> REST and cross-origin SSE streams with CSRF origin checks and disposable-email signup guards.</li>
    </ul>
  </section>

  <section class="section">
    <div class="section-title">SELECTED PROJECTS</div>
    <table class="proj-grid">
      <tr>
        <td>
          <div class="proj-title">VCA — Voice Controlled Actions (Rust)</div>
          <div class="proj-desc">Local-first Windows 11 voice automation agent integrating Silero VAD v4, ONNX INT8 Moonshine/Parakeet STT (144.17 ms ~3s p50), 0.0075 ms warm deterministic parser, COM STA UIA, Chrome MV3 Named Pipe bridge, SafetyPolicy, and pure Win32 GUI (414 tests passed; 0 Clippy warnings).</div>
          <div class="proj-links"><a href="https://github.com/subhankar-das-phantom/VCA">GitHub</a></div>
        </td>
        <td>
          <div class="proj-title">Shop Inventory Ledger</div>
          <div class="proj-desc">Standalone TypeScript event-sourced inventory service decoupling immutable <code>StockMovement</code> events from derived <code>StockBalance</code> views with conditional atomic <code>$gte</code> stock guards, SHA-256 idempotency, compensating rollbacks, OWASP CSV escaping, and 25 passing Vitest specs.</div>
          <div class="proj-links"><a href="https://github.com/subhankar-das-phantom/Shopinventoryledger">GitHub</a></div>
        </td>
      </tr>
      <tr>
        <td>
          <div class="proj-title">Accountly &amp; Personal Finance Tracker</div>
          <div class="proj-desc">PFT (JWT, budgets, analytics, <code>node-cache</code>, <code>@tanstack/react-virtual</code>, Debt/EMI engine) forked (Aug 2026) into Accountly for shared contributions with org workspaces, RBAC, configurable public privacy veils, audit logs, and SSE sync.</div>
          <div class="proj-links">
            <a href="https://github.com/subhankar-das-phantom/Accountly">Accountly GitHub</a> &nbsp;
            <a href="https://accountly-phi.vercel.app/#/login">Live</a> &nbsp;|&nbsp;
            <a href="https://github.com/subhankar-das-phantom/personal-finance-tracker">PFT GitHub</a> &nbsp;
            <a href="https://personal-finance-tracker-black-pi.vercel.app/#/login">Live</a>
          </div>
        </td>
        <td>
          <div class="proj-title">EVORA — Academic Event Platform</div>
          <div class="proj-desc">MERN event-management platform featuring event discovery, student bookings, admin approvals, role-based access, QR-verified e-tickets, and atomic capacity reservation.</div>
          <div class="proj-links">
            <a href="https://github.com/subhankar-das-phantom/Evora">GitHub</a> &nbsp;&nbsp;
            <a href="https://evora-drab.vercel.app/">Live</a>
          </div>
        </td>
      </tr>
    </table>
  </section>

  <section class="section">
    <div class="section-title">EDUCATION &amp; ACADEMICS</div>
    <div class="edu-grid">
      <div class="edu-col-main">
        <div class="edu-degree">Bachelor of Computer Applications (BCA Hons.)</div>
        <div class="edu-sub">RICIS Institutions, Andal (Kazi Nazrul University) &nbsp;|&nbsp; 2024 – Present (In Progress)</div>
        <div class="edu-sub"><strong>SGPA:</strong> Sem I – 8.50 &nbsp;|&nbsp; Sem II – 9.10 &nbsp;|&nbsp; Sem III – 8.77 &nbsp;|&nbsp; Sem IV – 9.09</div>
        <div class="edu-sub"><strong>Coursework:</strong> Data Structures &amp; Algorithms, DBMS, Operating Systems, Computer Networks, Java, C/C++.</div>
      </div>
      <div class="edu-col-side">
        <div class="edu-degree">Senior Secondary (XII), CBSE</div>
        <div class="edu-sub">Gyan Bharati School, Raniganj &nbsp;|&nbsp; Science &nbsp;|&nbsp; 70%</div>
      </div>
    </div>
  </section>

  <section class="section" style="margin-bottom: 7px;">
    <div class="section-title">TECHNICAL SKILLS</div>
    <div class="skills-line">
      <strong>Languages:</strong> JavaScript, TypeScript, Rust, Java, Python, C, C++ &nbsp;
      <strong>Frontend:</strong> React, Next.js, Tailwind CSS, Material UI, EJS, Recharts &nbsp;
      <strong>Backend &amp; Systems:</strong> Node.js, Express, REST APIs, SSE, Win32/COM UIA, Chrome MV3/CDP &nbsp;
      <strong>Data &amp; Engineering:</strong> MongoDB, Mongoose, MySQL, Transactions, Aggregation, RBAC, Multi-Tenancy, Idempotency, Git/GitHub, PDFKit
    </div>
  </section>

  <section class="section" style="margin-bottom: 4px;">
    <div class="section-title">CERTIFICATIONS &amp; ACTIVITIES</div>
    <div class="certs-line">
      Cyber Security Seminar – TDO Tech Education Pvt. Ltd. (2025) &nbsp;|&nbsp; IBM IT Fundamentals – Anudip Foundation (2024–25) &nbsp;|&nbsp; Competitive Arm Wrestling
    </div>
    <div class="closing-note">
      Open links for live demos and source code. Full engineering history and release changelogs available on GitHub and <a href="mailto:${CANONICAL_EMAIL}">${CANONICAL_EMAIL}</a>.
    </div>
  </section>

  <div class="footer-meta">Subhankar Das &nbsp;|&nbsp; Full-Stack &amp; Native Systems Developer</div>
</body>
</html>`;

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cv-chrome-"));
  const tmpHtml = path.join(tmpDir, "subhankar-photo-cv.html");
  const outPdf = path.join(root, "public", "resume", "Subhankar_Das_CV_with_Photo.pdf");
  const stagedPdf = path.join(tmpDir, "out.pdf");
  fs.writeFileSync(tmpHtml, html, "utf8");

  const browserExe = findBrowserExecutable();
  const fileUrl = `file:///${tmpHtml.replace(/\\/g, "/")}`;

  execFileSync(
    browserExe,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      `--user-data-dir=${path.join(tmpDir, "profile")}`,
      "--no-pdf-header-footer",
      `--print-to-pdf=${stagedPdf}`,
      fileUrl,
    ],
    { stdio: "pipe" }
  );

  if (!fs.existsSync(stagedPdf)) {
    throw new Error("Headless Chromium failed to generate staged Photo CV PDF.");
  }
  if (fs.existsSync(outPdf)) {
    fs.chmodSync(outPdf, 0o666);
  }
  fs.copyFileSync(stagedPdf, outPdf);
  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.log("Regenerated Photo CV PDF cleanly:", outPdf);
}

generatePhotoCvPdf();
