"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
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
      "Atmospheric dark obsidian background with living braided emerald-green and mint-jade Yggdrasil timeline branches",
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

type IntroPhase = "auto" | "playing" | "idle";

let introPhase: IntroPhase = "auto";
let introRunId = 1;
const introListeners = new Set<() => void>();

function emitIntroChange() {
  introListeners.forEach((listener) => listener());
}

function subscribeIntro(callback: () => void) {
  introListeners.add(callback);
  return () => {
    introListeners.delete(callback);
  };
}

function getIntroPlayingSnapshot(): boolean {
  if (introPhase === "playing") return true;
  if (introPhase === "idle") return false;
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  return (
    document.documentElement.dataset.introCurtain === "true" &&
    window.location.pathname === "/" &&
    window.scrollY <= 40
  );
}

function getIntroPlayingServerSnapshot(): boolean {
  return false;
}

function getIntroRunIdSnapshot(): number {
  return introRunId;
}

function getIntroRunIdServerSnapshot(): number {
  return 1;
}

interface HeroThemeContextValue {
  heroTheme: HeroTheme;
  setHeroTheme: (next: HeroTheme, options?: { replay?: boolean }) => void;
  introRunId: number;
  isIntroPlaying: boolean;
  lockIntroAndLiftCurtain: () => void;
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
  const isIntroPlaying = useSyncExternalStore(
    subscribeIntro,
    getIntroPlayingSnapshot,
    getIntroPlayingServerSnapshot
  );
  const activeRunId = useSyncExternalStore(
    subscribeIntro,
    getIntroRunIdSnapshot,
    getIntroRunIdServerSnapshot
  );

  // Clear the frame-0 curtain immediately if the page loaded scrolled, non-home, or reduced-motion
  useEffect(() => {
    if (document.documentElement.dataset.introCurtain !== "true") return;
    const isHome = window.location.pathname === "/";
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isHome || window.scrollY > 40 || prefersReduced) {
      introPhase = "idle";
      delete document.documentElement.dataset.introCurtain;
      emitIntroChange();
    }
  }, []);

  const lockIntroAndLiftCurtain = useCallback(() => {
    if (introPhase === "auto" && getIntroPlayingSnapshot()) {
      introPhase = "playing";
    }
    if (typeof document !== "undefined") {
      delete document.documentElement.dataset.introCurtain;
    }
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
          introPhase = "playing";
          introRunId += 1;
          emitIntroChange();
        }
      }
    },
    []
  );

  const finishIntro = useCallback(() => {
    introPhase = "idle";
    if (typeof document !== "undefined") {
      delete document.documentElement.dataset.introCurtain;
    }
    emitIntroChange();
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
    introPhase = "playing";
    introRunId += 1;
    emitIntroChange();
  }, []);

  return (
    <HeroThemeContext.Provider
      value={{
        heroTheme,
        setHeroTheme,
        introRunId: activeRunId,
        isIntroPlaying,
        lockIntroAndLiftCurtain,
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
