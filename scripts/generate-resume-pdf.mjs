import fs from "fs";
import path from "path";

// Generates a valid standard PDF 1.4 document without external dependencies
function generateResumePdf() {
  const contentStream = `
BT
/F1 18 Tf
50 760 Td
(SUBHANKAR DAS) Tj
0 -18 Td
/F1 10.5 Tf
(Full-Stack Developer | BCA Honours Student) Tj
0 -14 Td
/F2 8.5 Tf
(Andal, West Bengal, India | subhankar.das.dev@gmail.com) Tj
0 -11 Td
(GitHub: https://github.com/subhankar-das-phantom | LinkedIn: https://www.linkedin.com/in/subhankar-das-610883317/) Tj

0 -22 Td
/F1 11 Tf
(SUMMARY) Tj
0 -13 Td
/F2 8.5 Tf
(Full-stack developer building real-world software across frontend, backend, databases, and business workflows.) Tj
0 -11 Td
(Focused on data correctness, transactional workflows, query performance, and maintainable product engineering.) Tj

0 -22 Td
/F1 11 Tf
(FEATURED PRODUCT & PROJECTS) Tj

0 -15 Td
/F1 10 Tf
(Bharat Enterprise - Billing & Business Operations SaaS \\(Dec 2025 - Present | Real-World Product\\)) Tj
0 -12 Td
/F2 8 Tf
(Live: https://billing-software-sigma.vercel.app/ | GitHub: subhankar-das-phantom/Billing-Software) Tj
0 -11 Td
(- Built for a pharmaceutical distributor: GST invoicing, customer ledgers, collections, inventory, and supplier purchasing.) Tj
0 -11 Td
(- Implemented batch tracking, automated FIFO allocation, employee management, backend RBAC, and multi-tenant isolation.) Tj
0 -11 Td
(- Enforced MongoDB transactions, atomic delta-based stock adjustments, and idempotent invoice creation.) Tj
0 -11 Td
(- Reduced ageing report payload from ~2.3 MB to ~5 KB \\(~99.8%\\) via MongoDB aggregation pipelines and pagination.) Tj
0 -11 Td
(- Cut customer ledger cold-start query from 128.38 ms to 34.64 ms \\(~73%\\) and paginated query from 56.01 ms to 23.02 ms \\(~59%\\).) Tj

0 -15 Td
/F1 10 Tf
(VCA - Voice Controlled Actions \\(Nov 2026 - Dec 2026 | Native Systems & AI Agent\\)) Tj
0 -12 Td
/F2 8 Tf
(GitHub: github.com/subhankar-das-phantom/VCA) Tj
0 -11 Td
(- Built a local-first Windows 11 agent in Rust integrating Silero VAD v4, Moonshine/Parakeet ONNX STT \\(144.17 ms 3s p50\\).) Tj
0 -11 Td
(- Resolved deterministic commands in 0.0075 ms warm intent parse before optional Ollama iGPU / llama-server CPU fallback.) Tj
0 -11 Td
(- Built COM STA UIA, Chrome MV3 Named Pipe bridge, SafetyPolicy, Win32 GUI & vca_setup \\(414 tests passed; 0 Clippy warnings\\).) Tj

0 -15 Td
/F1 10 Tf
(Accountly - Financial Transparency & Contribution Platform \\(Aug 2026 - Sep 2026 | Independent\\)) Tj
0 -12 Td
/F2 8 Tf
(Live: https://accountly-phi.vercel.app/#/login | GitHub: subhankar-das-phantom/Accountly) Tj
0 -11 Td
(- Originated from a real college event use case for collecting and tracking shared contributions and expenses.) Tj
0 -11 Td
(- Built organization workspaces, owner/member roles, contributor records, funding targets, privacy controls, and audit logs.) Tj
0 -11 Td
(- Added public transparency dashboards with server caching \\(node-cache\\), PDFKit reports, and virtual scrolling.) Tj

0 -15 Td
/F1 10 Tf
(Personal Finance Tracker \\(Sep 2025 - Nov 2025 | Personal Project\\)) Tj
0 -12 Td
/F2 8 Tf
(Live: https://personal-finance-tracker-black-pi.vercel.app/#/login | GitHub: subhankar-das-phantom/personal-finance-tracker) Tj
0 -11 Td
(- Built financial dashboards, category/monthly analytics, budget tracking, PDF reporting, and Excel import/export.) Tj
0 -11 Td
(- Implemented JWT authentication, protected APIs, node-cache caching, and virtual scrolling for large ledgers.) Tj

0 -15 Td
/F1 10 Tf
(EVORA - Academic MERN Event Management Platform \\(May 2026 - Aug 2026 | Academic Project\\)) Tj
0 -12 Td
/F2 8 Tf
(Live: https://evora-drab.vercel.app/ | GitHub: subhankar-das-phantom/Evora) Tj
0 -11 Td
(- Built event discovery, reservations, ticket tracking, admin dashboards, RBAC, atomic seat allocation, and QR tickets.) Tj

0 -20 Td
/F1 11 Tf
(EDUCATION) Tj
0 -13 Td
/F1 9.5 Tf
(Kazi Nazrul University \\(RICIS Institutions\\) - BCA Honours \\(2024 - 2027 Planned Path\\)) Tj
0 -12 Td
/F2 8 Tf
(Semester I: 8.50 | Semester II: 9.10 | Semester III: 8.77 | Semester IV: 9.09 \\(Simple mean: 8.87; not official CGPA\\)) Tj
0 -11 Td
(Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Core Java, C/C++) Tj

0 -20 Td
/F1 11 Tf
(TECHNICAL SKILLS) Tj
0 -13 Td
/F2 8 Tf
(Languages: JavaScript, TypeScript, Rust, Java, Python, C, C++, HTML, CSS) Tj
0 -11 Td
(Frontend: React, Next.js, Tailwind CSS, Material UI, EJS, Recharts) Tj
0 -11 Td
(Backend & Data: Node.js, Express.js, REST APIs, WebSockets, Win32/COM UIA, JWT, SSE, MongoDB, Mongoose, MySQL) Tj
0 -11 Td
(Engineering: MongoDB Transactions, Aggregation Pipelines, RBAC, Multi-tenancy, Rate Limiting, Caching, Idempotency) Tj
0 -11 Td
(Infrastructure & Tools: Docker, Git, GitHub, Vercel, Render, ONNX Runtime, Chrome MV3/CDP, Razorpay, PDFKit, Excel/XLSX) Tj
ET
`.trim();

  const streamLength = Buffer.byteLength(contentStream);

  const objects = [
    `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`,
    `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n`,
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n`,
    `4 0 obj\n<< /Length ${streamLength} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    `5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`,
    `6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
  ];

  let offset = 0;
  const header = `%PDF-1.4\n`;
  offset += Buffer.byteLength(header);

  const xref = [`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`];
  let body = "";

  for (const obj of objects) {
    const paddedOffset = String(offset).padStart(10, "0");
    xref.push(`${paddedOffset} 00000 n \n`);
    body += obj;
    offset += Buffer.byteLength(obj);
  }

  const startXref = offset;
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${startXref}\n%%EOF\n`;

  const pdfData = header + body + xref.join("") + trailer;
  const outputPath = path.join(process.cwd(), "public", "resume", "Subhankar-Das-Resume.pdf");
  fs.writeFileSync(outputPath, pdfData, "binary");
  console.log("PDF generated successfully at:", outputPath);
}

generateResumePdf();
