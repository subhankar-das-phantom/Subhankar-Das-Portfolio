"use client";

import type React from "react";
import { useState, useEffect, useMemo, useRef } from "react";
import initialData from "@/data/githubContributions.json";
import { siteConfig } from "@/data/site";
import { ExternalLink } from "lucide-react";
import { MotionCounter, MotionReveal } from "@/components/motion/MotionReveal";
import { useInViewOnce } from "@/hooks/useOptimizedAnimation";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionsPayload {
  total: {
    lastYear: number;
  };
  contributions: ContributionDay[];
}

export function GitHubContributionGraph() {
  const [data, setData] = useState<ContributionsPayload>(
    initialData as ContributionsPayload
  );
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const matrixEntered = useInViewOnce(containerRef, 0.12);

  useEffect(() => {
    if (scrollRef.current && window.innerWidth < 768) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function fetchLatest() {
      try {
        const res = await fetch(
          "https://github-contributions-api.jogruber.de/v4/subhankar-das-phantom?y=last"
        );
        if (!res.ok) return;
        const json = await res.json();
        if (isMounted && json?.contributions?.length > 0) {
          setData(json);
        }
      } catch {
        // Silently keep cached repository JSON
      }
    }
    fetchLatest();
    return () => {
      isMounted = false;
    };
  }, []);

  const { weeks, monthLabels, stats } = useMemo(() => {
    const raw = data.contributions;
    if (!raw || raw.length === 0) {
      return {
        weeks: [],
        monthLabels: [],
        stats: { total: 0, activeDays: 0 },
      };
    }

    const weeksArray: ContributionDay[][] = [];
    let currentWeek: ContributionDay[] = [];

    const firstDate = new Date(raw[0].date);
    const firstDayOfWeek = firstDate.getDay();

    for (let i = 0; i < firstDayOfWeek; i++) {
      currentWeek.push({ date: "", count: -1, level: -1 });
    }

    let activeDays = 0;

    raw.forEach((item) => {
      if (item.count > 0) activeDays++;
      currentWeek.push(item);
      if (currentWeek.length === 7) {
        weeksArray.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push({ date: "", count: -1, level: -1 });
      }
      weeksArray.push(currentWeek);
    }

    const months: { label: string; weekIndex: number }[] = [];
    const MONTH_NAMES = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    let lastMonth = -1;

    weeksArray.forEach((week, wIdx) => {
      const validDay = week.find((d) => d.date);
      if (validDay) {
        const d = new Date(validDay.date);
        const m = d.getMonth();
        if (m !== lastMonth) {
          months.push({ label: MONTH_NAMES[m], weekIndex: wIdx });
          lastMonth = m;
        }
      }
    });

    return {
      weeks: weeksArray,
      monthLabels: months,
      stats: {
        total: data.total?.lastYear || 0,
        activeDays,
      },
    };
  }, [data]);

  const handleCellActivate = (
    day: ContributionDay,
    e: React.SyntheticEvent<HTMLButtonElement>
  ) => {
    if (day.count < 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (containerRect) {
      setTooltipPos({
        x: rect.left - containerRect.left + rect.width / 2,
        y: rect.top - containerRect.top - 8,
      });
    }
    setHoveredDay(day);
  };

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    const d = new Date(Number(year), Number(month) - 1, Number(day));
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <section
      id="github-activity"
      className="py-16 sm:py-20 border-b border-rule material-reading-paper"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        {/* Header */}
        <MotionReveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
            <div className="space-y-1">
              <div className="font-mono text-xs text-ink-subtle font-medium">
                GitHub Activity — Trailing 12 Months
              </div>
              <p className="text-base sm:text-lg font-medium text-ink">
                <span className="font-mono font-semibold text-brand">
                  <MotionCounter value={stats.total} locale />
                </span>{" "}
                contributions across{" "}
                <span className="font-mono font-semibold text-ink">
                  <MotionCounter value={stats.activeDays} />
                </span>{" "}
                active days in the last year
              </p>
            </div>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-1.5 text-xs font-mono text-brand py-1"
            >
              <span>github.com/subhankar-das-phantom</span>
              <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </MotionReveal>

        {/* Heatmap Strip */}
        <div className="border border-rule-strong rounded-[6px] bg-surface shadow-plate p-5 sm:p-6 space-y-4">
          <div ref={containerRef} className="relative">
            {hoveredDay && (
              <div
                style={{
                  left: `${tooltipPos.x}px`,
                  top: `${tooltipPos.y}px`,
                  transform: "translate(-50%, -100%)",
                }}
                className="pointer-events-none absolute z-30 px-2.5 py-1.5 rounded-[4px] bg-inverse text-inverse-fg text-[0.70rem] font-mono shadow-md whitespace-nowrap border border-rule-strong"
              >
                <div className="font-semibold">
                  {hoveredDay.count === 0
                    ? "No contributions"
                    : `${hoveredDay.count} contribution${
                        hoveredDay.count === 1 ? "" : "s"
                      }`}
                </div>
                <div className="text-[0.65rem] opacity-75">
                  {formatDisplayDate(hoveredDay.date)}
                </div>
              </div>
            )}

            <div
              ref={scrollRef}
              className="overflow-x-auto overflow-y-hidden pb-2 overscroll-x-contain"
            >
              <div className="min-w-[760px] select-none">
                <div className="flex pl-8 mb-2 font-mono text-[0.68rem] text-ink-subtle">
                  {monthLabels.map((m, idx) => (
                    <div
                      key={`${m.label}-${idx}`}
                      style={{
                        position: "relative",
                        left: `${m.weekIndex * 14.5}px`,
                        marginRight: "-100%",
                      }}
                      className="shrink-0"
                    >
                      {m.label}
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-2">
                  <div className="sticky left-0 z-10 bg-surface flex flex-col justify-between h-[96px] text-[0.65rem] font-mono text-ink-subtle pr-1.5 py-0.5">
                    <span className="opacity-0">Sun</span>
                    <span>Mon</span>
                    <span className="opacity-0">Tue</span>
                    <span>Wed</span>
                    <span className="opacity-0">Thu</span>
                    <span>Fri</span>
                    <span className="opacity-0">Sat</span>
                  </div>

                  <div
                    data-gh-entered={matrixEntered ? "true" : "false"}
                    className="flex gap-[3.5px]"
                  >
                    {weeks.map((week, wIdx) => (
                      <div
                        key={wIdx}
                        style={{ "--col-i": wIdx } as React.CSSProperties}
                        className="gh-week-col flex flex-col gap-[3.5px]"
                      >
                        {week.map((day, dIdx) => {
                          if (day.count < 0) {
                            return (
                              <div
                                key={dIdx}
                                className="w-[11px] h-[11px] rounded-[2px] opacity-0 pointer-events-none"
                              />
                            );
                          }

                          /* High-contrast Three-Color Copper Heatmap Scale for Warm Paper & Dark Graphite */
                          let levelClass = "";
                          if (day.level === 0) {
                            levelClass =
                              "bg-[#E6E2D7] dark:bg-[#2F343A] border border-[#D4CFC3] dark:border-[#424850]";
                          } else if (day.level === 1) {
                            levelClass = "bg-[#E8C5B2] dark:bg-[#5E3624]";
                          } else if (day.level === 2) {
                            levelClass = "bg-[#D59371] dark:bg-[#8E4C2F]";
                          } else if (day.level === 3) {
                            levelClass = "bg-[#BE683F] dark:bg-[#BC663E]";
                          } else {
                            levelClass = "bg-[#A84E24] dark:bg-[#DE8A5E]";
                          }

                          const isSelectedDay = selectedDay?.date === day.date;

                          return (
                            <button
                              key={dIdx}
                              type="button"
                              aria-label={`${formatDisplayDate(day.date)}: ${day.count} contributions`}
                              onMouseEnter={(e) => handleCellActivate(day, e)}
                              onMouseLeave={() => setHoveredDay(null)}
                              onFocus={(e) => handleCellActivate(day, e)}
                              onBlur={() => setHoveredDay(null)}
                              onClick={(e) => {
                                setSelectedDay(day);
                                handleCellActivate(day, e);
                              }}
                              className={`w-[11px] h-[11px] rounded-[2px] cursor-pointer transition-transform duration-100 focus-visible:outline-1 focus-visible:outline-brand ${
                                isSelectedDay ? "ring-1 ring-ink scale-125" : ""
                              } ${levelClass}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-rule flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-ink-subtle">
            <span aria-live="polite">
              {hoveredDay || selectedDay
                ? (() => {
                    const active = hoveredDay ?? selectedDay!;
                    return `${formatDisplayDate(active.date)} — ${
                      active.count === 0
                        ? "No contributions"
                        : `${active.count} contribution${active.count === 1 ? "" : "s"}`
                    }`;
                  })()
                : "Commit & PR activity over the trailing 12 months (tap or focus any cell to inspect)"}
            </span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#E6E2D7] dark:bg-[#2F343A] border border-[#D4CFC3] dark:border-[#424850]" />
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#E8C5B2] dark:bg-[#5E3624]" />
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#D59371] dark:bg-[#8E4C2F]" />
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#BE683F] dark:bg-[#BC663E]" />
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#A84E24] dark:bg-[#DE8A5E]" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
