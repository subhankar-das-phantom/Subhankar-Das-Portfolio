"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Clock, Search, X } from "lucide-react";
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
    <div className="space-y-8 sm:space-y-12">
      {/* Hairline Category Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-5 border-b border-rule pb-4 sm:pb-5">
        <div
          role="tablist"
          aria-label="Filter journal notes by category"
          className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 items-center gap-x-5 sm:gap-x-6 gap-y-2 pb-0.5 sm:pb-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`relative shrink-0 whitespace-nowrap min-h-[42px] sm:min-h-0 inline-flex items-center py-1.5 text-[14px] transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "text-ink font-medium"
                : "text-ink-subtle hover:text-ink-muted"
            }`}
          >
            All <span className="font-mono text-[11px] text-accent ml-1">{articles.length}</span>
            {selectedCategory === "All" && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-brand" aria-hidden="true" />
            )}
          </button>

          {categories.map((cat) => {
            const active = selectedCategory === cat.category;
            return (
              <button
                key={cat.category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.category)}
                className={`relative shrink-0 whitespace-nowrap min-h-[42px] sm:min-h-0 inline-flex items-center py-1.5 text-[14px] transition-colors cursor-pointer ${
                  active ? "text-ink font-medium" : "text-ink-subtle hover:text-ink-muted"
                }`}
              >
                {cat.category}{" "}
                <span className="font-mono text-[11px] text-accent ml-1">{cat.count}</span>
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-brand" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-3.5 h-3.5 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
            aria-label="Search engineering journal notes"
            className="w-full pl-9 pr-11 sm:pr-8 py-2 text-[16px] sm:text-[13px] bg-surface/80 border border-rule-strong text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent min-h-[44px] sm:min-h-[38px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute right-0.5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-auto sm:h-auto sm:right-2 sm:p-1 inline-flex items-center justify-center text-ink-subtle hover:text-ink cursor-pointer"
            >
              <X className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Featured Spread — calm & compact on mobile, full diagram spread on lg+ */}
      {featuredArticle && (
        <article className="timeline-card-glow rounded-xl border border-rule-strong/80 bg-surface p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-3.5 sm:space-y-5">
              <div className="flex items-center gap-2.5 text-[12.5px] sm:text-[13px]">
                <span className="font-serif italic text-accent text-[15px] sm:text-[16px]">
                  Featured
                </span>
                <span className="text-rule-strong" aria-hidden="true">
                  ·
                </span>
                <span className="text-ink-subtle">{featuredArticle.project}</span>
                <span className="text-rule-strong" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-ink-subtle">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{featuredArticle.readingTimeMinutes} min</span>
                </span>
              </div>

              <h2 className="font-display font-extrabold text-[2rem] sm:text-5xl tracking-[0.02em] leading-[0.94] sm:leading-[0.92] text-ink">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="hover:text-brand transition-colors"
                >
                  {featuredArticle.title}
                </Link>
              </h2>

              <p className="text-[14px] sm:text-[15.5px] text-ink-muted leading-relaxed line-clamp-3 sm:line-clamp-none">
                {featuredArticle.excerpt}
              </p>

              {/* Keep dense commit/evidence tags desktop-only so mobile cards stay uncluttered */}
              <div className="hidden sm:flex flex-wrap items-center gap-2">
                {featuredArticle.evidenceAnchors.slice(0, 3).map((anchor) => (
                  <span
                    key={anchor}
                    className="font-mono text-[11px] px-2.5 py-1 border border-rule bg-canvas text-ink-subtle"
                  >
                    {anchor}
                  </span>
                ))}
              </div>

              <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-5 sm:gap-6 text-[13.5px]">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-hover text-[#080B09] font-medium min-h-[44px]"
                >
                  <span>Read note</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {featuredArticle.projectSlug && (
                  <Link
                    href={`/work/${featuredArticle.projectSlug}`}
                    className="hidden sm:inline-flex link-underline items-center text-ink-muted hover:text-ink transition-colors"
                  >
                    {featuredArticle.project} case study
                  </Link>
                )}
              </div>
            </div>

            {featuredArticle.diagramId && (
              <div className="hidden lg:block lg:col-span-6">
                <ArchitectureDiagram id={featuredArticle.diagramId} compact />
              </div>
            )}
          </div>
        </article>
      )}

      {/* Article Rows — crisp, scannable, low-noise on mobile */}
      {filteredArticles.length === 0 ? (
        <div className="rounded-xl border border-rule bg-surface p-8 sm:p-10 text-center space-y-4">
          <p className="font-serif italic text-2xl text-ink">
            No matching notes found.
          </p>
          <p className="text-[14px] text-ink-muted">
            Nothing matched &ldquo;{query.trim() || selectedCategory}&rdquo;.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-tactile inline-flex items-center px-5 py-2.5 bg-brand text-[#080B09] text-[13.5px] font-medium cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-rule border-y border-rule">
          {listArticles.map((article) => (
            <article
              key={article.slug}
              className="group py-5 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4 lg:gap-8 items-start hover:bg-surface/35 sm:px-3 sm:-mx-3 transition-colors"
            >
              {/* Meta column */}
              <div className="lg:col-span-2 flex items-center lg:flex-col lg:items-start gap-2.5 lg:gap-1">
                <span className="font-serif italic text-xl sm:text-2xl text-accent leading-none">
                  {article.order}
                </span>
                <span className="text-[12.5px] text-ink-subtle">
                  {article.category}
                </span>
                <span className="hidden sm:inline font-mono text-[11px] text-ink-subtle">
                  {article.publishedAt}
                </span>
                <span className="ml-auto sm:hidden inline-flex items-center gap-1 text-[12px] text-ink-subtle">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  <span>{article.readingTimeMinutes} min</span>
                </span>
              </div>

              {/* Title + concise 2-line preview */}
              <div className="lg:col-span-7 space-y-1.5 sm:space-y-2.5">
                <h2 className="text-[1.15rem] sm:text-2xl font-medium tracking-[-0.02em] leading-snug text-ink group-hover:text-brand transition-colors">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="text-[13.5px] sm:text-[14.5px] text-ink-muted leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {article.excerpt}
                </p>
                <div className="hidden sm:flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[12.5px] font-medium text-brand mr-1">
                    {article.project}
                  </span>
                  {article.evidenceAnchors.slice(0, 2).map((refItem) => (
                    <span
                      key={refItem}
                      className="font-mono text-[11px] px-2 py-0.5 border border-rule bg-surface text-ink-subtle"
                    >
                      {refItem}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer / action */}
              <div className="lg:col-span-3 flex items-center lg:flex-col lg:items-end justify-between gap-2 pt-1 lg:pt-0">
                <span className="sm:hidden text-[12.5px] font-medium text-brand">
                  {article.project}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[12.5px] text-ink-subtle">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{article.readingTimeMinutes} min</span>
                </span>

                <Link
                  href={`/blog/${article.slug}`}
                  className="link-underline inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-0 text-[13.5px] font-medium text-ink group-hover:text-brand transition-colors"
                >
                  <span>Read</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
