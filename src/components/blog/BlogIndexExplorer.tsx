"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import type { ArticleSummary } from "@/lib/blog-types";
import { ArchitectureDiagram } from "@/components/blog/ArchitectureDiagram";

interface CategoryCount {
  category: string;
  count: number;
}

export function BlogIndexExplorer({
  articles,
  categories,
}: {
  articles: ArticleSummary[];
  categories: CategoryCount[];
}) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "All";
  const initialQuery = searchParams.get("q") ?? "";

  const validCategory =
    initialCategory === "All" || categories.some((c) => c.category === initialCategory)
      ? initialCategory
      : "All";

  const [selectedCategory, setSelectedCategory] = useState<string>(validCategory);
  const [query, setQuery] = useState<string>(initialQuery);

  // Sync URL search parameters softly without triggering full scroll resets
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory !== "All") {
      params.set("category", selectedCategory);
    }
    const trimmed = query.trim();
    if (trimmed) {
      params.set("q", trimmed);
    }
    const qs = params.toString();
    const nextUrl = qs ? `/blog?${qs}` : "/blog";
    window.history.replaceState(null, "", nextUrl);
  }, [selectedCategory, query]);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedCategory !== "All" && a.category !== selectedCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        a.title,
        a.excerpt,
        a.category,
        a.project,
        ...a.tags,
        ...a.evidenceAnchors,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [articles, selectedCategory, query]);

  const showFeaturedBanner =
    selectedCategory === "All" && query.trim() === "" && filteredArticles.length > 0;
  const featuredArticle = showFeaturedBanner
    ? filteredArticles.find((a) => a.featured) ?? filteredArticles[0]
    : null;
  const listArticles = featuredArticle
    ? filteredArticles.filter((a) => a.slug !== featuredArticle.slug)
    : filteredArticles;

  const resetFilters = () => {
    setSelectedCategory("All");
    setQuery("");
  };

  return (
    <div className="space-y-12">
      {/* Compact Search + Populated Category Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-rule pb-5">
        <div
          role="tablist"
          aria-label="Filter journal notes by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`px-3 py-1.5 rounded-[3px] font-mono text-xs border transition-colors cursor-pointer min-h-[36px] ${
              selectedCategory === "All"
                ? "bg-brand text-inverse-fg border-brand font-semibold"
                : "bg-surface hover:bg-surface-muted text-ink-muted border-rule"
            }`}
          >
            All ({articles.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat.category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-3 py-1.5 rounded-[3px] font-mono text-xs border transition-colors cursor-pointer min-h-[36px] ${
                selectedCategory === cat.category
                  ? "bg-brand text-inverse-fg border-brand font-semibold"
                  : "bg-surface hover:bg-surface-muted text-ink-muted border-rule"
              }`}
            >
              {cat.category} ({cat.count})
            </button>
          ))}
        </div>

        {/* Minimal Search Input */}
        <div className="relative w-full md:w-72">
          <Search
            className="w-3.5 h-3.5 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, stacks, or tags..."
            aria-label="Search engineering journal notes"
            className="w-full pl-8 pr-8 py-2 text-xs font-mono bg-surface border border-rule-strong rounded-[4px] text-ink placeholder:text-ink-subtle focus:outline-none focus:border-brand min-h-[38px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-ink-subtle hover:text-ink cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Featured Asymmetric Spread when viewing unfiltered journal */}
      {featuredArticle && (
        <article className="border border-rule-strong rounded-[6px] bg-surface p-5 sm:p-8 lg:p-10 shadow-paper space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                <span className="text-brand font-semibold uppercase tracking-wider">
                  Featured · {featuredArticle.order}
                </span>
                <span className="text-rule-strong" aria-hidden="true">
                  /
                </span>
                <span className="text-ink-subtle">{featuredArticle.category}</span>
                <span className="text-rule-strong" aria-hidden="true">
                  /
                </span>
                <span className="inline-flex items-center gap-1 text-ink-subtle">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  <span>{featuredArticle.readingTimeMinutes} min read</span>
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink leading-tight">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="hover:text-brand transition-colors"
                >
                  {featuredArticle.title}
                </Link>
              </h2>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {featuredArticle.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {featuredArticle.evidenceAnchors.slice(0, 3).map((anchor) => (
                  <span
                    key={anchor}
                    className="font-mono text-[11px] px-2 py-0.5 rounded-[3px] border border-rule bg-canvas text-ink-subtle"
                  >
                    {anchor}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-medium bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] min-h-[42px]"
                >
                  <span>Read Build Journal</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                {featuredArticle.projectSlug && (
                  <Link
                    href={`/work/${featuredArticle.projectSlug}`}
                    className="font-mono text-xs text-ink-muted hover:text-brand transition-colors"
                  >
                    Case study: {featuredArticle.project}
                  </Link>
                )}
              </div>
            </div>

            {featuredArticle.diagramId && (
              <div className="lg:col-span-6">
                <ArchitectureDiagram id={featuredArticle.diagramId} compact />
              </div>
            )}
          </div>
        </article>
      )}

      {/* Article Index List */}
      {filteredArticles.length === 0 ? (
        <div className="border border-rule rounded-[4px] bg-surface p-8 sm:p-10 text-center space-y-4">
          <p className="font-serif text-xl text-ink">
            No matching engineering notes found.
          </p>
          <p className="text-sm text-ink-muted">
            No published article matched &ldquo;{query.trim() || selectedCategory}&rdquo;.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-tactile inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium bg-brand text-inverse-fg rounded-[4px] cursor-pointer min-h-[40px]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-rule border-y border-rule">
          {listArticles.map((article) => (
            <article
              key={article.slug}
              className="group py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              {/* Index & Category */}
              <div className="lg:col-span-2 flex flex-wrap lg:flex-col items-baseline gap-2.5 lg:gap-1 font-mono text-xs">
                <span className="text-lg font-semibold text-accent">
                  {article.order}
                </span>
                <span className="text-ink-subtle">{article.category}</span>
                <span className="text-ink-subtle text-[11px]">
                  {article.publishedAt}
                </span>
              </div>

              {/* Title, Excerpt, Evidence */}
              <div className="lg:col-span-7 space-y-2.5">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink group-hover:text-brand transition-colors">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="text-sm text-ink-muted leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-mono text-[11px] text-brand font-medium">
                    {article.project}
                  </span>
                  {article.evidenceAnchors.slice(0, 2).map((refItem) => (
                    <span
                      key={refItem}
                      className="font-mono text-[11px] px-2 py-0.5 rounded-[3px] border border-rule bg-surface text-ink-subtle"
                    >
                      {refItem}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reading Time + Action */}
              <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end justify-between gap-3 pt-1 lg:pt-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{article.readingTimeMinutes} min read</span>
                </span>

                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-brand hover:underline min-h-[36px]"
                >
                  <span>Read note</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
