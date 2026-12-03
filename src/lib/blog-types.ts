import type { DiagramId } from "@/components/blog/ArchitectureDiagram";

export type BlogCategory =
  | "Build Journal"
  | "Engineering"
  | "Experiments"
  | "Learning"
  | "Academic";

export type ArticleStatus = "published" | "draft";

export interface ArticleMetadata {
  slug: string;
  order: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  category: BlogCategory;
  tags: string[];
  project: string;
  projectSlug?: string;
  repoUrl?: string;
  status: ArticleStatus;
  featured?: boolean;
  diagramId?: DiagramId;
  evidenceAnchors: string[];
}

export interface ArticleTocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ArticleSummary extends ArticleMetadata {
  wordCount: number;
  readingTimeMinutes: number;
  headings: ArticleTocHeading[];
}
