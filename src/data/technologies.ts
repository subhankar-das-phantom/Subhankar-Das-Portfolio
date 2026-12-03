export type TechCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Data"
  | "Engineering"
  | "Infrastructure and tools";

export interface Technology {
  name: string;
  category: TechCategory;
  logo?: string;
  url?: string;
}

export const canonicalTechnologies: Technology[] = [
  // Languages
  { name: "JavaScript", category: "Languages", logo: "/logos/javascript.svg", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "Java", category: "Languages", logo: "/logos/java.svg", url: "https://www.java.com/" },
  { name: "Python", category: "Languages", logo: "/logos/python.svg", url: "https://www.python.org/" },
  { name: "C", category: "Languages", logo: "/logos/c.svg", url: "https://en.cppreference.com/w/c" },
  { name: "C++", category: "Languages", logo: "/logos/cpp.svg", url: "https://en.cppreference.com/w/cpp" },
  { name: "Rust", category: "Languages", logo: "/logos/rust.svg", url: "https://www.rust-lang.org/" },
  { name: "HTML", category: "Languages", logo: "/logos/html5.svg", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { name: "CSS", category: "Languages", logo: "/logos/css3.svg", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { name: "TypeScript", category: "Languages", logo: "/logos/typescript.svg", url: "https://www.typescriptlang.org/" },

  // Frontend
  { name: "React", category: "Frontend", logo: "/logos/react.svg", url: "https://react.dev/" },
  { name: "Next.js", category: "Frontend", logo: "/logos/nextjs.svg", url: "https://nextjs.org/" },
  { name: "Tailwind CSS", category: "Frontend", logo: "/logos/tailwind.svg", url: "https://tailwindcss.com/" },
  { name: "Material UI", category: "Frontend", logo: "/logos/materialui.svg", url: "https://mui.com/" },
  { name: "EJS", category: "Frontend", url: "https://ejs.co/" },
  { name: "Recharts", category: "Frontend", url: "https://recharts.org/" },
  { name: "Vite", category: "Frontend", logo: "/logos/vite.svg", url: "https://vitejs.dev/" },
  { name: "Chart.js", category: "Frontend", logo: "/logos/chartjs.svg", url: "https://www.chartjs.org/" },

  // Backend
  { name: "Node.js", category: "Backend", logo: "/logos/nodejs.svg", url: "https://nodejs.org/" },
  { name: "Express.js", category: "Backend", logo: "/logos/express.svg", url: "https://expressjs.com/" },
  { name: "REST APIs", category: "Backend" },
  { name: "WebSockets", category: "Backend" },
  { name: "Win32 / COM UIA", category: "Backend" },
  { name: "JWT", category: "Backend", logo: "/logos/jwt.svg", url: "https://jwt.io/" },
  { name: "bcrypt", category: "Backend" },
  { name: "SSE", category: "Backend" },

  // Data
  { name: "MongoDB", category: "Data", logo: "/logos/mongodb.svg", url: "https://www.mongodb.com/" },
  { name: "Mongoose", category: "Data", url: "https://mongoosejs.com/" },
  { name: "MySQL", category: "Data", logo: "/logos/mysql.svg", url: "https://www.mysql.com/" },

  // Engineering
  { name: "MongoDB Transactions", category: "Engineering" },
  { name: "Aggregation Pipelines", category: "Engineering" },
  { name: "RBAC", category: "Engineering" },
  { name: "Multi-tenancy", category: "Engineering" },
  { name: "API Security", category: "Engineering" },
  { name: "Validation", category: "Engineering" },
  { name: "Rate Limiting", category: "Engineering" },
  { name: "Caching", category: "Engineering" },
  { name: "Virtual Scrolling", category: "Engineering" },
  { name: "Performance Optimisation", category: "Engineering" },
  { name: "Idempotent Request Handling", category: "Engineering" },

  // Infrastructure and tools
  { name: "Docker", category: "Infrastructure and tools", logo: "/logos/docker.svg", url: "https://www.docker.com/" },
  { name: "Git", category: "Infrastructure and tools", logo: "/logos/git.svg", url: "https://git-scm.com/" },
  { name: "GitHub", category: "Infrastructure and tools", logo: "/logos/github.svg", url: "https://github.com/" },
  { name: "Vercel", category: "Infrastructure and tools", logo: "/logos/vercel.svg", url: "https://vercel.com/" },
  { name: "Render", category: "Infrastructure and tools", logo: "/logos/render.svg", url: "https://render.com/" },
  { name: "MongoDB Atlas", category: "Infrastructure and tools", logo: "/logos/mongodb.svg", url: "https://www.mongodb.com/atlas" },
  { name: "Razorpay", category: "Infrastructure and tools", logo: "/logos/razorpay.svg", url: "https://razorpay.com/" },
  { name: "PDFKit", category: "Infrastructure and tools" },
  { name: "Excel/XLSX", category: "Infrastructure and tools" },
  { name: "QR Code tooling", category: "Infrastructure and tools" },
  { name: "ONNX Runtime (CPU)", category: "Infrastructure and tools" },
  { name: "Chrome MV3 / CDP", category: "Infrastructure and tools" },
  { name: "Vitest", category: "Infrastructure and tools" },
  { name: "Zod", category: "Engineering" },
  { name: "GitHub Actions CI", category: "Infrastructure and tools" },
];

export interface CategoryGroup {
  category: TechCategory;
  title: string;
  items: Technology[];
}

export const technologyGroups: CategoryGroup[] = [
  {
    category: "Languages",
    title: "Languages",
    items: canonicalTechnologies.filter((t) => t.category === "Languages"),
  },
  {
    category: "Frontend",
    title: "Frontend",
    items: canonicalTechnologies.filter(
      (t) =>
        t.category === "Frontend" &&
        !["Vite", "Chart.js"].includes(t.name)
    ),
  },
  {
    category: "Backend",
    title: "Backend",
    items: canonicalTechnologies.filter((t) => t.category === "Backend"),
  },
  {
    category: "Data",
    title: "Data",
    items: canonicalTechnologies.filter((t) => t.category === "Data"),
  },
  {
    category: "Engineering",
    title: "Engineering",
    items: canonicalTechnologies.filter((t) => t.category === "Engineering"),
  },
  {
    category: "Infrastructure and tools",
    title: "Infrastructure and tools",
    items: canonicalTechnologies.filter(
      (t) => t.category === "Infrastructure and tools"
    ),
  },
];
