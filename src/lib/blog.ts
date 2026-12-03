import fs from "fs";
import path from "path";
import type { ComponentType } from "react";
import type {
  ArticleMetadata,
  ArticleSummary,
  ArticleTocHeading,
  BlogCategory,
} from "@/lib/blog-types";

export type {
  ArticleMetadata,
  ArticleSummary,
  ArticleTocHeading,
  ArticleStatus,
  BlogCategory,
} from "@/lib/blog-types";

interface RegisteredMdxModule {
  default: ComponentType;
  metadata: ArticleMetadata;
}

const BLOG_CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog");

const PUBLISHED_SLUGS = [
  "bharat-enterprise-evolution",
  "personal-finance-to-accountly",
  "vca-local-first-rust-agent",
  "bharat-dual-mode-batch-fifo",
  "bharat-security-cookie-hardening",
  "shop-inventory-ledger-invariants",
] as const;

export type PublishedSlug = (typeof PUBLISHED_SLUGS)[number];

const MODULE_LOADERS: Record<PublishedSlug, () => Promise<RegisteredMdxModule>> = {
  "bharat-enterprise-evolution": () =>
    import("@/content/blog/bharat-enterprise-evolution.mdx") as Promise<RegisteredMdxModule>,
  "personal-finance-to-accountly": () =>
    import("@/content/blog/personal-finance-to-accountly.mdx") as Promise<RegisteredMdxModule>,
  "vca-local-first-rust-agent": () =>
    import("@/content/blog/vca-local-first-rust-agent.mdx") as Promise<RegisteredMdxModule>,
  "bharat-dual-mode-batch-fifo": () =>
    import("@/content/blog/bharat-dual-mode-batch-fifo.mdx") as Promise<RegisteredMdxModule>,
  "bharat-security-cookie-hardening": () =>
    import("@/content/blog/bharat-security-cookie-hardening.mdx") as Promise<RegisteredMdxModule>,
  "shop-inventory-ledger-invariants": () =>
    import("@/content/blog/shop-inventory-ledger-invariants.mdx") as Promise<RegisteredMdxModule>,
};

function isPublishedSlug(slug: string): slug is PublishedSlug {
  return (PUBLISHED_SLUGS as readonly string[]).includes(slug);
}

/**
 * Matches rehype-slug (github-slugger) ASCII + Unicode punctuation stripping
 * so anchor IDs in ArticleToc match heading IDs rendered by @next/mdx.
 */
function createHeadingSlugger() {
  const counts: Record<string, number> = Object.create(null);
  return (headingText: string): string => {
    const base = headingText
      .trim()
      .toLowerCase()
      .replace(/[`*~]/g, "")
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .replace(/ /g, "-");

    let candidate = base || "section";
    while (Object.prototype.hasOwnProperty.call(counts, candidate)) {
      counts[base] = (counts[base] ?? 0) + 1;
      candidate = `${base}-${counts[base]}`;
    }
    counts[candidate] = 0;
    return candidate;
  };
}

function analyzeRawMdx(slug: string): {
  wordCount: number;
  readingTimeMinutes: number;
  headings: ArticleTocHeading[];
} {
  const filePath = path.join(BLOG_CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return { wordCount: 0, readingTimeMinutes: 1, headings: [] };
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw.split(/\r?\n/);

  const slugify = createHeadingSlugger();
  const headings: ArticleTocHeading[] = [];
  const proseChunks: string[] = [];

  let inCodeFence = false;
  let inExportBlock = false;
  let exportBraceDepth = 0;

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    if (inExportBlock) {
      for (const ch of line) {
        if (ch === "{") exportBraceDepth++;
        else if (ch === "}") exportBraceDepth--;
      }
      if (exportBraceDepth <= 0) {
        inExportBlock = false;
      }
      continue;
    }

    if (trimmed.startsWith("export const metadata")) {
      for (const ch of line) {
        if (ch === "{") exportBraceDepth++;
        else if (ch === "}") exportBraceDepth--;
      }
      if (exportBraceDepth > 0) {
        inExportBlock = true;
      }
      continue;
    }

    if (trimmed.startsWith("import ")) continue;

    const h2Match = /^##\s+(.+)$/.exec(trimmed);
    if (h2Match) {
      const cleanText = h2Match[1].replace(/`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
      headings.push({ id: slugify(cleanText), text: cleanText, level: 2 });
      proseChunks.push(cleanText);
      continue;
    }

    const h3Match = /^###\s+(.+)$/.exec(trimmed);
    if (h3Match) {
      const cleanText = h3Match[1].replace(/`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
      headings.push({ id: slugify(cleanText), text: cleanText, level: 3 });
      proseChunks.push(cleanText);
      continue;
    }

    // Strip simple MDX JSX component tags before word counting prose
    const stripped = line
      .replace(/<[^>]+>/g, " ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_#>-]/g, " ");
    proseChunks.push(stripped);
  }

  const words = proseChunks
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
  const wordCount = words.length;
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 220));

  return { wordCount, readingTimeMinutes, headings };
}

export async function getPublishedArticles(): Promise<ArticleSummary[]> {
  const items = await Promise.all(
    PUBLISHED_SLUGS.map(async (slug) => {
      const mod = await MODULE_LOADERS[slug]();
      if (mod.metadata.status !== "published") {
        return null;
      }
      const stats = analyzeRawMdx(slug);
      return {
        ...mod.metadata,
        ...stats,
      } satisfies ArticleSummary;
    })
  );

  return items
    .filter((item): item is ArticleSummary => item !== null)
    .sort((a, b) => Number(a.order) - Number(b.order));
}

export async function getPublishedCategories(): Promise<
  { category: BlogCategory; count: number }[]
> {
  const articles = await getPublishedArticles();
  const counts = new Map<BlogCategory, number>();
  for (const article of articles) {
    counts.set(article.category, (counts.get(article.category) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([category, count]) => ({
    category,
    count,
  }));
}

export async function getPublishedArticleBySlug(slug: string): Promise<{
  summary: ArticleSummary;
  Content: ComponentType;
} | null> {
  if (!isPublishedSlug(slug)) return null;
  const mod = await MODULE_LOADERS[slug]();
  if (mod.metadata.status !== "published") return null;
  const stats = analyzeRawMdx(slug);

  return {
    summary: {
      ...mod.metadata,
      ...stats,
    },
    Content: mod.default,
  };
}

export function getPublishedSlugs(): PublishedSlug[] {
  return [...PUBLISHED_SLUGS];
}
