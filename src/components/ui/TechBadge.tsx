import {
  AppWindow,
  Cpu,
  DatabaseZap,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  Layers,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { TechIcon } from "@/components/ui/TechIcon";

const LOGO_MAP: Record<string, string> = {
  react: "/logos/react.svg",
  "next.js": "/logos/nextjs.svg",
  nextjs: "/logos/nextjs.svg",
  typescript: "/logos/typescript.svg",
  javascript: "/logos/javascript.svg",
  "node.js": "/logos/nodejs.svg",
  nodejs: "/logos/nodejs.svg",
  express: "/logos/express.svg",
  "express.js": "/logos/express.svg",
  mongodb: "/logos/mongodb.svg",
  mysql: "/logos/mysql.svg",
  rust: "/logos/rust.svg",
  "tailwind css": "/logos/tailwind.svg",
  tailwind: "/logos/tailwind.svg",
  docker: "/logos/docker.svg",
  git: "/logos/git.svg",
  github: "/logos/github.svg",
  jwt: "/logos/jwt.svg",
  python: "/logos/python.svg",
  java: "/logos/java.svg",
  c: "/logos/c.svg",
  "c++": "/logos/cpp.svg",
  vite: "/logos/vite.svg",
  vercel: "/logos/vercel.svg",
  render: "/logos/render.svg",
  razorpay: "/logos/razorpay.svg",
  "material ui": "/logos/materialui.svg",
};

interface TechBadgeProps {
  name: string;
  size?: number;
  className?: string;
}

function FallbackIcon({ name, size }: { name: string; size: number }) {
  const key = name.toLowerCase();
  const props = { size, className: "shrink-0 text-brand", "aria-hidden": true as const };

  if (key.includes("onnx")) return <Cpu {...props} />;
  if (key.includes("win32")) return <AppWindow {...props} />;
  if (key.includes("vitest")) return <FlaskConical {...props} />;
  if (key.includes("zod")) return <ShieldCheck {...props} />;
  if (key.includes("cache") || key.includes("caching")) return <DatabaseZap {...props} />;
  if (key.includes("pdf")) return <FileText {...props} />;
  if (key.includes("excel")) return <FileSpreadsheet {...props} />;
  if (key.includes("atomic") || key.includes("$expr")) return <Lock {...props} />;
  return <Layers {...props} />;
}

export function TechBadge({ name, size = 14, className = "" }: TechBadgeProps) {
  const logo = LOGO_MAP[name.toLowerCase()];

  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${className}`}>
      {logo ? (
        <TechIcon name={name} logo={logo} size={size} />
      ) : (
        <FallbackIcon name={name} size={size} />
      )}
      <span>{name}</span>
    </span>
  );
}
