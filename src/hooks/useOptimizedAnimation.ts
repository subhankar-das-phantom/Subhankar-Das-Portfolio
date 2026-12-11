"use client";

import {
  useSyncExternalStore,
  useCallback,
  useMemo,
  useEffect,
  useState,
  type RefObject,
} from "react";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerFalse(): boolean {
  return false;
}

/**
 * Subscribe cleanly to OS prefers-reduced-motion using useSyncExternalStore.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerFalse
  );
}

/**
 * Subscribe cleanly to viewport breakpoint changes.
 */
export function useIsMobile(breakpoint = 768): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      const mediaQuery = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
      mediaQuery.addEventListener("change", callback);
      return () => mediaQuery.removeEventListener("change", callback);
    },
    [breakpoint]
  );

  const getSnapshot = useCallback(() => {
    return window.innerWidth < breakpoint;
  }, [breakpoint]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerFalse);
}

// Shared passive rAF-throttled scroll fallback across all pending useInViewOnce targets
// so scrolling never triggers 30+ redundant getBoundingClientRect/scrollHeight reads per frame.
type ScrollCheckFn = () => boolean;
const pendingScrollChecks = new Set<ScrollCheckFn>();
let sharedScrollAttached = false;
let sharedScrollRaf = 0;

function runPendingScrollChecks() {
  sharedScrollRaf = 0;
  for (const fn of Array.from(pendingScrollChecks)) {
    if (fn()) {
      pendingScrollChecks.delete(fn);
    }
  }
  if (pendingScrollChecks.size === 0 && sharedScrollAttached) {
    window.removeEventListener("scroll", scheduleSharedScrollCheck);
    sharedScrollAttached = false;
  }
}

function scheduleSharedScrollCheck() {
  if (sharedScrollRaf !== 0) return;
  sharedScrollRaf = window.requestAnimationFrame(runPendingScrollChecks);
}

function registerScrollCheck(fn: ScrollCheckFn): () => void {
  pendingScrollChecks.add(fn);
  if (!sharedScrollAttached) {
    window.addEventListener("scroll", scheduleSharedScrollCheck, { passive: true });
    sharedScrollAttached = true;
  }
  return () => {
    pendingScrollChecks.delete(fn);
    if (pendingScrollChecks.size === 0 && sharedScrollAttached) {
      window.removeEventListener("scroll", scheduleSharedScrollCheck);
      sharedScrollAttached = false;
      if (sharedScrollRaf !== 0) {
        window.cancelAnimationFrame(sharedScrollRaf);
        sharedScrollRaf = 0;
      }
    }
  };
}

/**
 * Visibility-triggered observer hook tuned to reveal elements cleanly as they enter
 * the viewport (never trapping lower-viewport headings in low opacity) using a single
 * shared rAF-throttled fallback listener.
 */
export function useInViewOnce(
  ref: RefObject<Element | null>,
  threshold = 0
): boolean {
  const isReduced = useReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (isReduced || hasEntered) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setHasEntered(true));
      return () => cancelAnimationFrame(frame);
    }

    const isNarrow = window.innerWidth < 768;
    const triggerLineRatio = isNarrow ? 1.04 : 0.98;
    const bottomInset = isNarrow ? "48px" : "24px";

    let observer: IntersectionObserver | null = null;
    let unregisterScroll: (() => void) | null = null;

    const checkPositionFallback = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top <= vh * triggerLineRatio) {
        setHasEntered(true);
        observer?.disconnect();
        return true;
      }
      return false;
    };

    if (checkPositionFallback()) return;

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer?.disconnect();
          unregisterScroll?.();
        }
      },
      { threshold, rootMargin: `0px 0px ${bottomInset} 0px` }
    );

    observer.observe(node);
    unregisterScroll = registerScrollCheck(checkPositionFallback);

    return () => {
      observer?.disconnect();
      unregisterScroll?.();
    };
  }, [ref, threshold, isReduced, hasEntered]);

  return isReduced || hasEntered;
}

export const transitions = {
  instant: { duration: 0.1, ease: [0.22, 1, 0.36, 1] as const },
  fast: { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const },
  standard: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const },
  emphasis: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
  slow: { duration: 0.48, ease: [0.16, 1, 0.3, 1] as const },
  narrative: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  rubberDesktop: { type: "spring" as const, stiffness: 380, damping: 26, mass: 0.7 },
  mobileCrisp: { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const },
};

export function useOptimizedAnimation() {
  const isReduced = useReducedMotion();
  const isMobile = useIsMobile();

  const getResponsiveOffset = useCallback(
    (desktop = 12, mobile = 6) => (isMobile ? mobile : desktop),
    [isMobile]
  );

  const microInteractions = useMemo(() => {
    if (isReduced) {
      return { tapSubtle: {}, hoverLift: {} };
    }
    return {
      tapSubtle: {
        scale: 0.975,
        transition: transitions.fast,
      },
      hoverLift: isMobile ? {} : { y: -2, transition: transitions.fast },
    };
  }, [isReduced, isMobile]);

  return {
    isReduced,
    isMobile,
    shouldAnimate: !isReduced,
    transitions,
    getResponsiveOffset,
    microInteractions,
    adaptiveSpring: isMobile ? transitions.mobileCrisp : transitions.rubberDesktop,
  };
}
