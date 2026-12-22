import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <div className="relative bg-canvas min-h-screen overflow-hidden">
      {/* Ambient theme glow */}
      <div
        className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 0%, var(--hero-glow-a), transparent 72%)",
          opacity: 0.6,
        }}
        aria-hidden="true"
      />

      {/* Masthead */}
      <section className="relative z-10 border-b border-rule pt-10 sm:pt-20 pb-9 sm:pb-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5 sm:space-y-6">
          <div>
            <p className="font-serif italic text-[18px] text-accent">
              Journal · {articles.length} technical notes
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
            <h1 className="font-display font-extrabold text-[clamp(3rem,9vw,7.5rem)] tracking-[0.02em] leading-[0.84] text-ink">
              ENGINEERING JOURNAL
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-ink-muted max-w-md leading-relaxed">
              Architecture notes, schema migrations, bug postmortems, and benchmark logs written straight from repository history.
            </p>
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section className="relative z-10 py-12 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Suspense
            fallback={
              <div className="py-12 font-mono text-xs text-ink-subtle">
                Loading journal...
              </div>
            }
          >
            <BlogIndexExplorer articles={articles} categories={categories} />
          </Suspense>
        </div>
      </section>

      <ProjectTimeline />

      {/* Closing Strip */}
      <section className="relative border-t border-rule bg-surface/40 py-12 sm:py-14">
        <div className="timeline-branch-rule absolute top-0 inset-x-0 h-px pointer-events-none" aria-hidden="true" />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-serif italic text-2xl sm:text-3xl text-ink">
              Grounded in commits &amp; measured numbers.
            </p>
            <p className="text-[13.5px] text-ink-subtle">
              Feedback or questions:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-accent hover:text-brand transition-colors break-all sm:break-normal"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[13.5px]">
            <Link href="/work" className="min-h-[40px] sm:min-h-0 inline-flex items-center text-ink-muted hover:text-ink transition-colors">
              Work
            </Link>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="btn-tactile inline-flex items-center px-5 py-2.5 min-h-[44px] bg-brand hover:bg-brand-hover text-[#080B09] font-medium transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
