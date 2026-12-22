"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function MainOffset({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <main
      id="main-content"
      className={`flex-1 ${isHome ? "" : "pt-[calc(4rem+env(safe-area-inset-top))]"}`}
    >
      {children}
    </main>
  );
}
