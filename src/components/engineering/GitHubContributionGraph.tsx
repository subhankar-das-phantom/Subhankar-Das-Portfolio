"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import initialData from "@/data/githubContributions.json";
import { siteConfig } from "@/data/site";
import { ArrowUpRight } from "lucide-react";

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
    <section className="py-16 sm:py-20 border-b border-rule bg-canvas">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-4">
          <div className="space-y-1">
            <div className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink-subtle">
              GitHub Activity
            </div>
            <p className="text-base sm:text-lg font-medium text-ink">
              <span className="font-mono font-semibold">
                {stats.total.toLocaleString()}
              </span>{" "}
              contributions across{" "}
              <span className="font-mono font-semibold">{stats.activeDays}</span>{" "}
              active days in the last year
            </p>
          </div>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-brand hover:underline"
          >
            <span>github.com/subhankar-das-phantom</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Heatmap Strip */}
        <div className="border border-rule rounded-[6px] bg-surface p-5 sm:p-6 space-y-4">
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
              className="overflow-x-auto pb-2 scroll-smooth touch-pan-x"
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
                  <div className="flex flex-col justify-between h-[96px] text-[0.65rem] font-mono text-ink-subtle pr-1 py-0.5">
                    <span className="opacity-0">Sun</span>
                    <span>Mon</span>
                    <span className="opacity-0">Tue</span>
                    <span>Wed</span>
                    <span className="opacity-0">Thu</span>
                    <span>Fri</span>
                    <span className="opacity-0">Sat</span>
                  </div>

                  <div className="flex gap-[3.5px]">
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3.5px]">
                        {week.map((day, dIdx) => {
                          if (day.count < 0) {
                            return (
                              <div
                                key={dIdx}
                                className="w-[11px] h-[11px] rounded-[2px] opacity-0 pointer-events-none"
                              />
                            );
                          }

                          let levelClass = "";
                          if (day.level === 0) {
                            levelClass =
                              "bg-[#E3E2DC] dark:bg-[#1B1F24] border border-black/5 dark:border-white/5";
                          } else if (day.level === 1) {
                            levelClass = "bg-[#B7D2EB] dark:bg-[#19334D]";
                          } else if (day.level === 2) {
                            levelClass = "bg-[#71A2D1] dark:bg-[#234F7A]";
                          } else if (day.level === 3) {
                            levelClass = "bg-[#2C68A3] dark:bg-[#3A79B8]";
                          } else {
                            levelClass = "bg-[#174A7E] dark:bg-[#6FA6DF]";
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

          <div className="pt-3 border-t border-rule flex flex-wrap items-center justify-between gap-4 font-mono text-[0.70rem] text-ink-subtle">
            <span aria-live="polite">
              {hoveredDay || selectedDay
                ? (() => {
                    const active = hoveredDay ?? selectedDay!;
                    return `${formatDisplayDate(active.date)} · ${
                      active.count === 0
                        ? "No contributions"
                        : `${active.count} contribution${active.count === 1 ? "" : "s"}`
                    }`;
                  })()
                : "Commit & PR activity over the trailing 12 months (tap or focus any cell to inspect)"}
            </span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#E3E2DC] dark:bg-[#1B1F24]" />
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#B7D2EB] dark:bg-[#19334D]" />
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#71A2D1] dark:bg-[#234F7A]" />
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#2C68A3] dark:bg-[#3A79B8]" />
              <span className="w-[11px] h-[11px] rounded-[2px] bg-[#174A7E] dark:bg-[#6FA6DF]" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
