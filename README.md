# Subhankar Das — Software & Systems Engineering Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion** (`motion/react`). Designed with an editorial technical aesthetic featuring light/dark theme persistence, key-lit product frames, de-cardified hairline grids, and accessible reduced-motion support.

## Architecture & Routes

All public routes prerender statically via Next.js App Router (`16/16` static build targets):

| Route | Purpose |
| --- | --- |
| `/` | Overview featuring the Hero product showcase, Bharat Enterprise interactive media gallery, VCA systems & `SafetyPolicy` explorer, project index, architectural troubleshooting sequence, technology stack, academic record, GitHub contribution graph, and contact CTA |
| `/work` | Engineering index across all featured systems and web applications |
| `/work/bharat-enterprise` | **Bharat Enterprise** — Multi-tenant pharmaceutical wholesale billing & business operations SaaS (GST invoicing, chronological customer ledgers, FIFO inventory, RBAC, and MongoDB query/payload optimizations) |
| `/work/vca` | **VCA (Voice Controlled Actions)** — Native Rust Windows 11 desktop & Chrome MV3 browser automation agent (local ONNX STT, sub-millisecond deterministic parser, optional local LLM fallback, isolated COM STA UI Automation, and `SafetyPolicy`) |
| `/work/accountly` | **Accountly** — Organizational financial transparency & contribution platform with Owner/Member roles and audit logs |
| `/work/personal-finance-tracker` | **Personal Finance Tracker** — Multi-wallet budgeting, analytics, Excel export/import, and server-side caching |
| `/work/evora` | **EVORA** — Academic MERN event discovery, atomic conditional seat reservation, and QR ticketing platform |
| `/about` | Engineering progression timeline, Kazi Nazrul University BCA Honours grades (`Sem I–IV`, `8.87` average), and core coursework |
| `/resume` | Printable curriculum vitae view and static PDF download (`/resume/Subhankar-Das-Resume.pdf`) |
| `/contact` | Direct email (`subhankar.das.dev@gmail.com`) with one-click copy, Gmail compose link, GitHub, and LinkedIn |

## Tech Stack

- **Framework:** Next.js `16.3.5` (Turbopack) & React `19.2.8`
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `^4` (`@tailwindcss/postcss`) with custom CSS design tokens in `src/app/globals.css`
- **Motion:** `motion` `^13.3.0` paired with `useOptimizedAnimation` and `prefers-reduced-motion` safeguards
- **Typography:** `Geist`, `Newsreader`, and `JetBrains Mono` via `next/font/google`
- **Icons & Assets:** `lucide-react` `^1.46.0` plus local SVG brand marks in `public/logos/`

## Project Structure

```text
├── public/
│   ├── images/          # Product captures (Bharat Enterprise, web projects, portrait)
│   ├── logos/           # Local SVG technology icons
│   └── resume/          # Generated static PDF resume
├── scripts/
│   ├── download-logos.js       # Downloads/regenerates local SVG logos in public/logos/
│   └── generate-resume-pdf.mjs # Dependency-free PDF 1.4 generator for public/resume/
└── src/
    ├── app/             # App Router routes, layout, metadata, sitemap, globals.css
    ├── components/      # UI, hero showcase, project galleries, engineering inspectors, motion primitives
    ├── data/            # Canonical structured data (site, projects, engineering, technologies, education)
    ├── hooks/           # Adaptive animation and viewport visibility hooks
    └── lib/             # Metadata and JSON-LD generators
```

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

```bash
npm run dev     # Start Next.js development server
npm run lint    # Run ESLint across the repository
npm run build   # Build production static bundle
npm run start   # Serve the production build
```

Utility scripts:

```bash
node scripts/generate-resume-pdf.mjs  # Regenerate public/resume/Subhankar-Das-Resume.pdf
node scripts/download-logos.js        # Refresh SVG icons in public/logos/
```

## Contact

- **Email:** [subhankar.das.dev@gmail.com](mailto:subhankar.das.dev@gmail.com)
- **GitHub:** [github.com/subhankar-das-phantom](https://github.com/subhankar-das-phantom)
- **LinkedIn:** [linkedin.com/in/subhankar-das-610883317](https://www.linkedin.com/in/subhankar-das-610883317/)
