"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type HeroTheme = "loki" | "wolverine" | "hulk";

export interface HeroThemeMeta {
  id: HeroTheme;
  label: string;
  tagline: string;
  bgImage: string;
  swatch: string;
  accentSwatch: string;
  bgAlt: string;
}

export const HERO_THEMES: Record<HeroTheme, HeroThemeMeta> = {
  loki: {
    id: "loki",
    label: "Loki",
    tagline: "Timeline Branches",
    bgImage: "/images/heroes/loki-bg.jpg",
    swatch: "#22C58B",
    accentSwatch: "#D4AF55",
    bgAlt:
      "Atmospheric dark obsidian background with subtle glowing emerald and gold branching timeline strands",
  },
  wolverine: {
    id: "wolverine",
    label: "Wolverine",
    tagline: "Adamantium Slash",
    bgImage: "/images/heroes/wolverine-bg.jpg",
    swatch: "#E5A922",
    accentSwatch: "#CBD5E1",
    bgAlt:
      "Atmospheric dark matte steel background sliced horizontally by three subtle silver and amber claw marks",
  },
  hulk: {
    id: "hulk",
    label: "Hulk",
    tagline: "Gamma Impact",
    bgImage: "/images/heroes/hulk-bg.jpg",
    swatch: "#4ADE80",
    accentSwatch: "#9F7AEA",
    bgAlt:
      "Atmospheric dark basalt concrete background fractured radially with faint emerald gamma energy glowing inside cracks",
  },
};

export const HERO_THEME_LIST: HeroThemeMeta[] = [
  HERO_THEMES.loki,
  HERO_THEMES.wolverine,
  HERO_THEMES.hulk,
];

const STORAGE_KEY = "hero-theme";

function isHeroTheme(value: unknown): value is HeroTheme {
  return value === "loki" || value === "wolverine" || value === "hulk";
}

function subscribeHeroAttr(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-hero"],
  });
  return () => observer.disconnect();
}

function getHeroSnapshot(): HeroTheme {
  const attr = document.documentElement.dataset.hero;
  return isHeroTheme(attr) ? attr : "loki";
}

function getServerHeroSnapshot(): HeroTheme {
  return "loki";
}

interface HeroThemeContextValue {
  heroTheme: HeroTheme;
  setHeroTheme: (next: HeroTheme, options?: { replay?: boolean }) => void;
  introRunId: number;
  isIntroPlaying: boolean;
  finishIntro: () => void;
  replayIntro: () => void;
}

const HeroThemeContext = createContext<HeroThemeContextValue | null>(null);

export function HeroThemeProvider({ children }: { children: ReactNode }) {
  const heroTheme = useSyncExternalStore(
    subscribeHeroAttr,
    getHeroSnapshot,
    getServerHeroSnapshot
  );
  const [introRunId, setIntroRunId] = useState<number>(1);
  const [isIntroPlaying, setIsIntroPlaying] = useState<boolean>(false);

  // Trigger opening sequence once after mount ONLY on home page at the very top
  useEffect(() => {
    if (window.location.pathname !== "/" || window.scrollY > 40) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const raf = window.requestAnimationFrame(() => {
      setIsIntroPlaying(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const setHeroTheme = useCallback(
    (next: HeroTheme, options?: { replay?: boolean }) => {
      const shouldReplay = options?.replay ?? true;
      try {
        document.documentElement.dataset.hero = next;
        document.documentElement.classList.add("dark");
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors in private browsing
      }

      if (
        shouldReplay &&
        typeof window !== "undefined" &&
        window.location.pathname === "/" &&
        window.scrollY <= 40
      ) {
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        if (!prefersReduced) {
          setIntroRunId((n) => n + 1);
          setIsIntroPlaying(true);
        }
      }
    },
    []
  );

  const finishIntro = useCallback(() => {
    setIsIntroPlaying(false);
  }, []);

  const replayIntro = useCallback(() => {
    if (typeof window === "undefined" || window.location.pathname !== "/") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    if (window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    setIntroRunId((n) => n + 1);
    setIsIntroPlaying(true);
  }, []);

  return (
    <HeroThemeContext.Provider
      value={{
        heroTheme,
        setHeroTheme,
        introRunId,
        isIntroPlaying,
        finishIntro,
        replayIntro,
      }}
    >
      {children}
    </HeroThemeContext.Provider>
  );
}

export function useHeroTheme(): HeroThemeContextValue {
  const ctx = useContext(HeroThemeContext);
  if (!ctx) {
    throw new Error("useHeroTheme must be used within HeroThemeProvider");
  }
  return ctx;
}
