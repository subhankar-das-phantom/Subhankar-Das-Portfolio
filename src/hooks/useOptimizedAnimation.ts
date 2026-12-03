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

/**
 * Visibility-triggered observer hook tuned to fire comfortably just below viewport center
 * (~22-28% above the bottom edge) with automatic fallback when already scrolled past or at page bottom.
 */
export function useInViewOnce(
  ref: RefObject<Element | null>,
  threshold = 0.01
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
    const triggerLineRatio = isNarrow ? 0.78 : 0.72;
    const bottomInset = isNarrow ? "-22%" : "-28%";

    const checkPositionFallback = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const atDocBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 28;
      if (rect.top <= vh * triggerLineRatio || (atDocBottom && rect.top < vh)) {
        requestAnimationFrame(() => setHasEntered(true));
        return true;
      }
      return false;
    };

    if (checkPositionFallback()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: `0px 0px ${bottomInset} 0px` }
    );

    const onScroll = () => {
      if (checkPositionFallback()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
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
