"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { allProjects } from "@/data/projects";
import { ProjectCoverMotif } from "@/components/projects/ProjectCoverMotif";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { TechBadge } from "@/components/ui/TechBadge";

const SHORT_PITCH: Record<string, string> = {
  "bharat-enterprise": "Multi-tenant GST billing & FIFO batch ERP.",
  vca: "Native Rust local-first voice & desktop agent.",
  "shop-inventory-ledger": "Append-only TypeScript inventory engine.",
  accountly: "Shared expense & transparency workspaces.",
  "personal-finance-tracker": "Multi-wallet budgeting & Excel exports.",
  evora: "Atomic seat-booking event platform.",
};

const PROOF_STAT: Record<string, string> = {
  "bharat-enterprise": "99.8% smaller payload",
  vca: "0.0075 ms · 414 tests",
  "shop-inventory-ledger": "25/25 Vitest CI",
  accountly: "Owner / Member RBAC",
  "personal-finance-tracker": "Virtualized · Cached",
  evora: "Zero seat oversell",
};

const PLATE_TAGS: Record<string, string[]> = {
  "bharat-enterprise": ["React", "Node.js", "MongoDB"],
  vca: ["Rust", "ONNX", "Win32"],
  "shop-inventory-ledger": ["TypeScript", "MongoDB", "Vitest"],
  accountly: ["React", "Express", "Caching"],
  "personal-finance-tracker": ["React", "PDFKit", "ExcelJS"],
  evora: ["MERN", "Zod", "Atomic $expr"],
};

export function SelectedWorkGrid() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const mobileCounterRef = useRef<HTMLSpanElement>(null);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  // Sync progress rail, diamond pips, and live counter during native touch swipe (<1024px)
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const section = document.getElementById("work");
    const progress = section?.querySelector<HTMLElement>("[data-work-progress]");
    const counter = section?.querySelector<HTMLElement>("[data-work-counter]");
    const pips = section?.querySelectorAll<HTMLElement>("[data-work-pip]") ?? [];

    const paintPips = (activeIdx: number) => {
      pips.forEach((pip, i) => {
        const dot = pip.querySelector<HTMLElement>("span");
        if (!dot) return;
        if (i <= activeIdx) {
          dot.style.backgroundColor = i === activeIdx ? "var(--accent)" : "var(--primary)";
          dot.style.borderColor = i === activeIdx ? "var(--accent)" : "var(--primary)";
          dot.style.transform = i === activeIdx ? "scale(1.3)" : "scale(1)";
        } else {
          dot.style.backgroundColor = "var(--bg)";
          dot.style.borderColor = "var(--border-strong)";
          dot.style.transform = "scale(1)";
        }
      });
    };

    let rafId = 0;
    const syncSwipe = () => {
      if (window.innerWidth >= 1024) return;
      const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll));
      if (progress) {
        progress.style.transform = `scaleX(${ratio})`;
      }
      const idx = Math.min(
        allProjects.length - 1,
        Math.max(0, Math.round(ratio * (allProjects.length - 1)))
      );
      paintPips(idx);
      if (counter) {
        counter.textContent = `0${idx + 1} / 0${allProjects.length}`;
      }
      if (mobileCounterRef.current) {
        mobileCounterRef.current.textContent = `0${idx + 1} / 0${allProjects.length}`;
      }
    };

    const onScroll = () => {
      if (window.innerWidth >= 1024) return;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncSwipe();
      });
    };

    if (window.innerWidth < 1024) {
      paintPips(0);
      syncSwipe();
    }

    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncSwipe, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncSwipe);
    };
  }, []);

  const jumpToPlate = (idx: number) => {
    const workSection = document.getElementById("work");
    const track = document.querySelector<HTMLElement>("[data-work-track]");
    if (!workSection || !track) return;

    if (window.innerWidth >= 1024) {
      const scrollable = Math.max(0, workSection.offsetHeight - window.innerHeight);
      const ratio = allProjects.length > 1 ? idx / (allProjects.length - 1) : 0;
      window.scrollTo({
        top: workSection.offsetTop + scrollable * ratio,
        behavior: "smooth",
      });
    } else {
      const target = track.querySelectorAll<HTMLElement>("[data-work-plate]")[idx];
      target?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  return (
    <section
      id="work"
      data-work-runway
      className="relative bg-canvas border-b border-rule lg:h-[340vh]"
    >
      {/* Sticky full-viewport stage: locks 100% solid vertically while cards glide horizontally */}
      <div
        data-work-pin-stage
        className="relative w-full lg:sticky lg:top-0 lg:h-[100svh] overflow-hidden flex flex-col justify-between py-16 sm:py-20 lg:py-0 lg:pt-20 lg:pb-8"
      >
        {/* Subtle Loki emerald/gold ambient glow + hairline branch accent */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 68% 48% at 50% 52%, var(--hero-glow-a), transparent 72%)",
            opacity: 0.45,
          }}
          aria-hidden="true"
        />
        <div
          className="timeline-branch-rule absolute top-0 left-0 right-0 h-px pointer-events-none"
          aria-hidden="true"
        />

        {/* Header Row */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 lg:pr-24 flex items-end justify-between gap-4 pb-5 sm:pb-6 lg:pb-4 shrink-0">
          <div>
            <p className="font-serif italic text-[17px] text-accent mb-1">
              Selected work
            </p>
            <h2 className="font-display font-extrabold text-[2.65rem] min-[390px]:text-5xl sm:text-6xl lg:text-[4.5rem] tracking-[0.02em] leading-[0.86] text-ink">
              SHIPPED PROJECTS
            </h2>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 shrink-0 pb-0.5 sm:pb-1">
            <span
              data-work-counter
              className="hidden lg:inline font-mono text-[13px] text-accent tabular-nums"
            >
              01 / 0{allProjects.length}
            </span>
            <Link
              href="/work"
              className="link-underline inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-[14px] text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
            >
              <span>All work</span>
              <ArrowUpRight className="w-4 h-4 text-brand" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Horizontal Track */}
        <div
          ref={scrollerRef}
          className="relative z-10 flex-1 flex items-center overflow-x-auto lg:overflow-hidden no-scrollbar overscroll-x-contain snap-x snap-mandatory lg:snap-none px-5 sm:px-8 lg:px-0 pb-2 lg:pb-0"
        >
          <div
            data-work-track
            className="flex items-stretch gap-4 sm:gap-7 lg:gap-8 lg:pl-12 lg:pr-24 lg:will-change-transform after:content-[''] after:shrink-0 after:w-5 sm:after:w-8 lg:after:hidden"
          >
            {allProjects.map((project, idx) => {
              const volNum = `0${idx + 1}`;
              const isBharat = project.slug === "bharat-enterprise";
              const isVca = project.slug === "vca";

              return (
                <article
                  key={project.slug}
                  data-work-plate
                  onMouseMove={handleMove}
                  className="timeline-card-glow group relative snap-center shrink-0 w-[88vw] sm:w-[68vw] lg:w-[44vw] xl:w-[39vw] max-w-[600px] flex flex-col justify-between overflow-hidden rounded-xl border border-rule-strong/70 bg-surface/95 backdrop-blur-sm hover:border-accent/60 transition-colors shadow-paper"
                >
                  {/* Visual Window */}
                  <Link
                    href={`/work/${project.slug}`}
                    className="relative block h-48 sm:h-56 lg:h-[34vh] lg:min-h-[210px] lg:max-h-[300px] w-full overflow-hidden border-b border-rule bg-canvas"
                  >
                    {isBharat ? (
                      <>
                        <Image
                          src="/images/projects/bharat-enterprise/dashboard-v2.png"
                          alt="Bharat Enterprise executive dashboard"
                          fill
                          sizes="(max-width: 1024px) 85vw, 44vw"
                          className="object-cover object-top opacity-92 group-hover:scale-[1.04] transition-transform duration-500"
                        />
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              "linear-gradient(180deg, transparent 52%, var(--surface) 100%)",
                          }}
                        />
                      </>
                    ) : isVca ? (
                      <div className="relative w-full h-full flex items-center justify-center p-6">
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              "radial-gradient(circle at 50% 50%, var(--hero-glow-a) 0%, transparent 66%)",
                          }}
                        />
                        <div
                          className="relative z-10 flex items-center gap-1.5 sm:gap-2 h-24"
                          aria-hidden="true"
                        >
                          {[26, 48, 36, 82, 98, 60, 100, 72, 46, 88, 56, 34, 70, 42, 22].map(
                            (h, i) => (
                              <span
                                key={i}
                                style={{
                                  height: `${h}%`,
                                  animationDelay: `${i * 0.08}s`,
                                }}
                                className="waveform-bar w-1.5 sm:w-2 bg-brand/85 group-hover:bg-brand transition-colors"
                              />
                            )
                          )}
                        </div>
                        <span className="absolute bottom-3 right-4 text-[11px] font-mono text-ink-subtle">
                          Zero Electron · Win32
                        </span>
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-4 sm:p-5">
                        <div className="w-full">
                          <ProjectCoverMotif motif={project.volumeMeta.motif} />
                        </div>
                      </div>
                    )}

                    <span className="absolute top-3.5 left-4 px-2.5 py-1 bg-canvas/85 backdrop-blur-md border border-rule text-[11.5px] font-mono text-brand">
                      <span className="text-accent">{volNum}</span> · {PROOF_STAT[project.slug]}
                    </span>
                  </Link>

                  {/* Meta */}
                  <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-between gap-4 flex-1">
                    <div className="flex items-start justify-between gap-3 sm:gap-4">
                      <div className="min-w-0">
                        <p className="text-[12px] text-ink-subtle mb-1">
                          {project.categoryLabel}
                        </p>
                        <Link href={`/work/${project.slug}`}>
                          <h3 className="font-display text-[2rem] min-[390px]:text-4xl sm:text-[2.6rem] tracking-[0.03em] leading-[0.94] sm:leading-[0.9] text-ink group-hover:text-brand transition-colors">
                            {project.title}
                          </h3>
                        </Link>
                        <p className="mt-2 text-[14px] text-ink-muted line-clamp-2">
                          {SHORT_PITCH[project.slug]}
                        </p>
                      </div>

                      <Link
                        href={`/work/${project.slug}`}
                        aria-label={`Open ${project.title}`}
                        className="shrink-0 inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 border border-rule-strong text-ink-muted group-hover:text-accent group-hover:border-accent transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="pt-3 border-t border-rule flex items-center justify-between gap-3 text-[12.5px] text-ink-muted">
                      <div className="flex flex-wrap items-center gap-x-3.5 sm:gap-x-4 gap-y-1.5">
                        {PLATE_TAGS[project.slug]?.map((tag) => (
                          <TechBadge key={tag} name={tag} size={13} />
                        ))}
                      </div>
                      <div className="flex items-center gap-1 sm:gap-3 shrink-0">
                        {project.links.live && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-0 px-1.5 sm:px-0 hover:text-ink transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Live</span>
                          </a>
                        )}
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="inline-flex items-center justify-center w-10 h-10 sm:w-auto sm:h-auto hover:text-ink transition-colors"
                        >
                          <SocialIcon brand="github" size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom rail with clickable 01-06 pips */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 lg:pr-24 pt-5 lg:pt-4 flex items-center justify-between gap-4 sm:gap-6 shrink-0">
          <span className="text-[12.5px] text-ink-subtle whitespace-nowrap">
            <span className="hidden lg:inline">{allProjects.length} projects</span>
            <span ref={mobileCounterRef} className="lg:hidden font-mono text-accent tabular-nums">
              01 / 0{allProjects.length}
            </span>
          </span>

          <div className="relative flex-1 max-w-md flex items-center justify-between">
            <div className="absolute left-0 right-0 h-px bg-rule" aria-hidden="true">
              <div
                data-work-progress
                className="w-full h-full origin-left scale-x-0"
                style={{
                  background:
                    "linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)",
                }}
              />
            </div>
            {allProjects.map((project, idx) => (
              <button
                key={project.slug}
                type="button"
                data-work-pip={idx}
                onClick={() => jumpToPlate(idx)}
                aria-label={`Jump to ${project.title}`}
                title={`0${idx + 1} · ${project.title}`}
                className="relative z-10 w-9 h-9 sm:w-6 sm:h-6 flex items-center justify-center cursor-pointer group"
              >
                <span className="w-[7px] h-[7px] rotate-45 bg-canvas border border-rule-strong group-hover:border-accent transition-colors" />
              </button>
            ))}
          </div>

          <a
            href="#strengths"
            className="hidden sm:inline text-[12.5px] text-ink-subtle hover:text-accent transition-colors whitespace-nowrap"
          >
            Strengths ↓
          </a>
        </div>
      </div>
    </section>
  );
}
