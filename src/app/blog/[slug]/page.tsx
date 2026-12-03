import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, GitBranch } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import {
  getPublishedArticleBySlug,
  getPublishedArticles,
  getPublishedSlugs,
} from "@/lib/blog";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { ArticleToc } from "@/components/blog/ArticleToc";
import { ShareArticleActions } from "@/components/blog/ShareArticleActions";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPublishedArticleBySlug(slug);
  if (!result) return {};

  const { summary } = result;
  return {
    title: summary.title,
    description: summary.excerpt,
    authors: [{ name: siteConfig.displayName, url: siteConfig.links.github }],
    alternates: {
      canonical: `/blog/${summary.slug}`,
    },
    openGraph: {
      title: summary.title,
      description: summary.excerpt,
      type: "article",
      publishedTime: summary.publishedAt,
      authors: [siteConfig.displayName],
      tags: summary.tags,
      url: `/blog/${summary.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: summary.title,
      description: summary.excerpt,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [loaded, allArticles] = await Promise.all([
    getPublishedArticleBySlug(slug),
    getPublishedArticles(),
  ]);

  if (!loaded) {
    notFound();
  }

  const { summary, Content } = loaded;
  const currentIndex = allArticles.findIndex((a) => a.slug === summary.slug);
  const prevArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < allArticles.length - 1
      ? allArticles[currentIndex + 1]
      : null;

  const relatedArticles = allArticles
    .filter(
      (a) =>
        a.slug !== summary.slug &&
        (a.category === summary.category || a.project === summary.project)
    )
    .slice(0, 2);

  const canonicalUrl = `https://subhankar-das.vercel.app/blog/${summary.slug}`;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: summary.title,
    description: summary.excerpt,
    datePublished: summary.publishedAt,
    dateModified: summary.updatedAt ?? summary.publishedAt,
    wordCount: summary.wordCount,
    url: canonicalUrl,
    author: {
      "@type": "Person",
      name: siteConfig.displayName,
      email: siteConfig.email,
      url: "https://subhankar-das.vercel.app",
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.displayName,
      email: siteConfig.email,
    },
    keywords: summary.tags.join(", "),
  };

  return (
    <div className="bg-canvas min-h-screen">
      <ReadingProgressBar targetId="article-prose" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Editorial Article Header */}
      <header className="material-archival-hero border-b border-rule pt-10 sm:pt-14 pb-10 sm:pb-12">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand transition-colors min-h-[36px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Engineering Notes</span>
            </Link>

            <ShareArticleActions title={summary.title} url={canonicalUrl} />
          </div>

          <div className="max-w-[780px] space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
              <span className="text-brand font-semibold">{summary.order}</span>
              <span className="text-rule-strong" aria-hidden="true">
                /
              </span>
              <span className="text-ink font-medium">{summary.category}</span>
              <span className="text-rule-strong" aria-hidden="true">
                /
              </span>
              <time dateTime={summary.publishedAt} className="text-ink-subtle">
                {summary.publishedAt}
              </time>
              <span className="text-rule-strong" aria-hidden="true">
                /
              </span>
              <span className="inline-flex items-center gap-1 text-ink-subtle">
                <Clock className="w-3 h-3" aria-hidden="true" />
                <span>
                  {summary.readingTimeMinutes} min read ({summary.wordCount} words)
                </span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.032em] leading-[1.08] text-ink">
              {summary.title}
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              {summary.excerpt}
            </p>

            {/* Primary Provenance & Cross-Links */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {summary.evidenceAnchors.map((anchor) => (
                <span
                  key={anchor}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-[3px] border border-rule bg-surface text-ink-muted"
                >
                  <GitBranch className="w-3 h-3 text-accent shrink-0" aria-hidden="true" />
                  <span>{anchor}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
              {summary.repoUrl && (
                <a
                  href={summary.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand font-medium hover:underline"
                >
                  <span>Source Repository</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
              {summary.projectSlug && (
                <Link
                  href={`/work/${summary.projectSlug}`}
                  className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors"
                >
                  <span>Case Study: {summary.project}</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Centered Article + Sticky Desktop ToC */}
      <div className="py-10 sm:py-14">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,740px)_240px] xl:gap-14 xl:justify-between items-start">
            <article id="article-prose" className="min-w-0 max-w-[740px]">
              {/* Mobile Accordion ToC placed cleanly inside column top */}
              <div className="xl:hidden">
                <ArticleToc headings={summary.headings} />
              </div>

              <div className="mdx-content">
                <Content />
              </div>

              {/* Canonical Author Sign-Off */}
              <footer className="mt-14 pt-8 border-t border-rule space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border border-rule rounded-[4px] bg-surface px-5 py-4">
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-ink">
                      {siteConfig.displayName}
                    </div>
                    <div className="text-xs font-mono text-ink-muted">
                      {siteConfig.location}, {siteConfig.country} ·{" "}
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-brand hover:underline"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {summary.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2 py-0.5 rounded-[3px] border border-rule bg-canvas text-ink-subtle"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Prev / Next Navigation */}
                {(prevArticle || nextArticle) && (
                  <nav
                    aria-label="Article sequence navigation"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
                  >
                    {prevArticle ? (
                      <Link
                        href={`/blog/${prevArticle.slug}`}
                        className="border border-rule hover:border-brand rounded-[4px] bg-surface p-4 space-y-1.5 transition-colors group"
                      >
                        <div className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-subtle group-hover:text-brand">
                          <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                          <span>Previous ({prevArticle.order})</span>
                        </div>
                        <div className="text-sm font-semibold text-ink line-clamp-2">
                          {prevArticle.title}
                        </div>
                      </Link>
                    ) : (
                      <div />
                    )}

                    {nextArticle && (
                      <Link
                        href={`/blog/${nextArticle.slug}`}
                        className="border border-rule hover:border-brand rounded-[4px] bg-surface p-4 space-y-1.5 text-left sm:text-right transition-colors group"
                      >
                        <div className="inline-flex items-center gap-1 sm:flex-row-reverse font-mono text-[11px] text-ink-subtle group-hover:text-brand">
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          <span>Next ({nextArticle.order})</span>
                        </div>
                        <div className="text-sm font-semibold text-ink line-clamp-2">
                          {nextArticle.title}
                        </div>
                      </Link>
                    )}
                  </nav>
                )}

                {/* Related Notes */}
                {relatedArticles.length > 0 && (
                  <div className="pt-4 space-y-3">
                    <div className="font-mono text-xs text-ink-subtle uppercase tracking-wider">
                      Related Notes
                    </div>
                    <div className="divide-y divide-rule border-y border-rule">
                      {relatedArticles.map((rel) => (
                        <Link
                          key={rel.slug}
                          href={`/blog/${rel.slug}`}
                          className="py-3 flex items-baseline justify-between gap-4 hover:text-brand transition-colors group"
                        >
                          <span className="text-sm font-medium text-ink group-hover:text-brand">
                            <span className="font-mono text-xs text-accent mr-2">
                              {rel.order}
                            </span>
                            {rel.title}
                          </span>
                          <span className="font-mono text-xs text-ink-subtle shrink-0">
                            {rel.readingTimeMinutes} min
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </footer>
            </article>

            {/* Desktop Sticky Table of Contents Rail */}
            <ArticleToc headings={summary.headings} />
          </div>
        </div>
      </div>
    </div>
  );
}
