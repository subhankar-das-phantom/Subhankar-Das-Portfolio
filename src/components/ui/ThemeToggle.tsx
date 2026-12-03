"use client";

import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): "light" | "dark" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): "light" | "dark" {
  return "light";
}

export function ThemeToggle({
  className = "inline-flex",
}: {
  className?: string;
}) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { isReduced, adaptiveSpring } = useOptimizedAnimation();
  const isDark = theme === "dark";

  const toggleTheme = (newTheme: "light" | "dark") => {
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={`items-center border border-rule rounded-[4px] bg-surface-muted p-0.5 text-[0.70rem] font-mono tracking-wider ${className}`}
    >
      <button
        type="button"
        role="radio"
        aria-checked={!isDark}
        aria-label="Light theme"
        onClick={() => toggleTheme("light")}
        className={`relative flex items-center gap-1 px-2.5 py-1.5 rounded-[3px] transition-colors cursor-pointer min-h-[34px] ${
          !isDark ? "text-ink font-semibold" : "text-ink-subtle hover:text-ink"
        }`}
      >
        {!isDark && (
          <motion.span
            layoutId="theme-pill"
            className="absolute inset-0 rounded-[3px] bg-surface shadow-xs"
            transition={isReduced ? { duration: 0.01 } : adaptiveSpring}
          />
        )}
        <span className="relative z-10 flex items-center gap-1">
          <Sun
            className={`w-3 h-3 text-accent transition-[opacity,filter,transform] duration-[160ms] ${
              !isDark ? "opacity-100 blur-0 scale-100" : "opacity-70 blur-[0.3px] scale-95"
            }`}
          />
          <span>LGT</span>
        </span>
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={isDark}
        aria-label="Dark theme"
        onClick={() => toggleTheme("dark")}
        className={`relative flex items-center gap-1 px-2.5 py-1.5 rounded-[3px] transition-colors cursor-pointer min-h-[34px] ${
          isDark ? "text-ink font-semibold" : "text-ink-subtle hover:text-ink"
        }`}
      >
        {isDark && (
          <motion.span
            layoutId="theme-pill"
            className="absolute inset-0 rounded-[3px] bg-surface ring-1 ring-rule-strong shadow-xs"
            transition={isReduced ? { duration: 0.01 } : adaptiveSpring}
          />
        )}
        <span className="relative z-10 flex items-center gap-1">
          <Moon
            className={`w-3 h-3 text-brand transition-[opacity,filter,transform] duration-[160ms] ${
              isDark ? "opacity-100 blur-0 scale-100" : "opacity-70 blur-[0.3px] scale-95"
            }`}
          />
          <span>DRK</span>
        </span>
      </button>
    </div>
  );
}
