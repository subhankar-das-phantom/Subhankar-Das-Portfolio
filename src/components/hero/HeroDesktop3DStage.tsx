"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const LazyHeroMonograph3D = dynamic(
  () => import("@/components/hero/HeroMonograph3D").then((m) => m.HeroMonograph3D),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="w-full h-[450px] xl:h-[clamp(460px,59svh,590px)] flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle"
      >
        Preparing 3D monograph...
      </div>
    ),
  }
);

function subscribeDesktop(callback: () => void) {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.innerWidth >= 1024;
}

function getServerFalse() {
  return false;
}

/**
 * Gates Three.js bundle loading and WebGL context strictly to desktop (>=1024px).
 */
export function HeroDesktop3DStage() {
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerFalse
  );

  if (!isDesktop) {
    return <div className="w-full h-[450px] xl:h-[clamp(460px,59svh,590px)]" aria-hidden="true" />;
  }

  return <LazyHeroMonograph3D />;
}
