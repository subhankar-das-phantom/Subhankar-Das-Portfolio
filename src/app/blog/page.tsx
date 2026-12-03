import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Rss } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { getPublishedArticles, getPublishedCategories } from "@/lib/blog";
import { BlogIndexExplorer } from "@/components/blog/BlogIndexExplorer";
import { ProjectTimeline } from "@/components/blog/ProjectTimeline";

export const metadata: Metadata = {
  title: "Engineering Journal",
  description:
    "Technical notes and build journals reconstructed from Git commit histories, releases, and benchmarks across Bharat Enterprise, VCA, Accountly, Personal Finance Tracker, and Shop Inventory Ledger.",
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": "/blog/rss.xml",
    },
  },
  openGraph: {
    title: "Engineering Journal | Subhankar Das",
    description:
      "Notes from building products, systems, and software — grounded in commit logs, real production bugs, and verified benchmarks.",
    url: "/blog",
    type: "website",
  },
};

export default async function BlogIndexPage() {
  const [articles, categories] = await Promise.all([
    getPublishedArticles(),
    getPublishedCategories(),
  ]);

  return (
    <div className="bg-canvas min-h-screen">
      {/* Editorial Masthead */}
      <section className="material-archival-hero border-b border-rule pt-10 sm:pt-14 pb-10 sm:pb-14">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand transition-colors min-h-[36px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Overview</span>
            </Link>

            <a
              href="/blog/rss.xml"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand transition-colors min-h-[36px]"
            >
              <Rss className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
              <span>RSS Feed</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-xs text-brand font-medium">
                Product &amp; Systems Publication · {articles.length} Notes
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[0.98] text-ink">
                Engineering Journal
              </h1>
              <p className="text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
                Notes from building products, systems, and software — reconstructed from real commit histories, schema migrations, bug postmortems, and benchmark logs.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right font-mono text-xs text-ink-subtle space-y-1">
              <div>Anchored strictly to primary repositories</div>
              <div>
                Direct feedback:{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-brand hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Reading Index & Interactive Filter */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14">
          <Suspense
            fallback={
              <div className="py-12 font-mono text-xs text-ink-subtle">
                Loading journal index...
              </div>
            }
          >
            <BlogIndexExplorer articles={articles} categories={categories} />
          </Suspense>
        </div>
      </section>

      {/* Chronological Master Build Timeline */}
      <ProjectTimeline />

      {/* Quiet Editorial Closing Strip */}
      <section className="border-t border-rule bg-surface py-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-serif italic text-xl sm:text-2xl text-ink">
              More experiments. More systems. More to learn.
            </p>
            <p className="text-xs sm:text-sm font-mono text-ink-muted">
              Additional engineering notes are drafted privately before full code &amp; measurement review.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <Link href="/work" className="text-ink-muted hover:text-brand transition-colors">
              Selected Work
            </Link>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink-muted hover:text-brand transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[38px]"
            >
              <span>Contact</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
