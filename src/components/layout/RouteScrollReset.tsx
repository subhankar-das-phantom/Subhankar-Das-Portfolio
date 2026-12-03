"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Resets window scroll to the top on clean cross-route transitions when no hash
 * target is present, while preserving browser Back/Forward scroll restoration.
 */
export function RouteScrollReset() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isPopStateRef.current = true;
      window.setTimeout(() => {
        isPopStateRef.current = false;
      }, 150);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const changed = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!changed) return;

    const wasPopState = isPopStateRef.current;
    isPopStateRef.current = false;

    if (wasPopState || window.location.hash) {
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    const rafId = window.requestAnimationFrame(() => {
      if (!window.location.hash && window.scrollY > 0) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
}
