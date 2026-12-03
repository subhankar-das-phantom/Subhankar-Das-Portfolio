"use client";

import { useEffect, useState } from "react";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

export function ReadingProgressBar({ targetId = "article-prose" }: { targetId?: string }) {
  const [progress, setProgress] = useState(0);
  const { isReduced } = useOptimizedAnimation();

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const target = document.getElementById(targetId);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const total = Math.max(1, target.offsetHeight - window.innerHeight * 0.65);
      const passed = Math.max(0, window.innerHeight * 0.25 - rect.top);
      const ratio = Math.max(0, Math.min(1, passed / total));
      setProgress(ratio);
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [targetId]);

  if (isReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-brand origin-left will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
