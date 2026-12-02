"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { bharatEnterprise } from "@/data/projects";
import { useOptimizedAnimation } from "@/hooks/useOptimizedAnimation";

const HERO_PLATES = [
  {
    id: "dashboard",
    label: "Executive Dashboard",
    src: "/images/projects/bharat-enterprise/dashboard-v2.png",
    alt: bharatEnterprise.screenshots?.[0].alt ?? "Bharat Enterprise executive dashboard",
  },
  {
    id: "invoice",
    label: "GST Tax Invoice",
    src: "/images/projects/bharat-enterprise/invoice.png",
    alt: bharatEnterprise.screenshots?.[1].alt ?? "Bharat Enterprise GST tax invoice view",
  },
];

export function HeroLayeredShowcase() {
  const [frontIndex, setFrontIndex] = useState(0);
  const { isReduced, isMobile } = useOptimizedAnimation();

  const frontPlate = HERO_PLATES[frontIndex];
  const backPlate = HERO_PLATES[frontIndex === 0 ? 1 : 0];
  const nextIndex = frontIndex === 0 ? 1 : 0;

  return (
    <div className="max-w-[1120px] mx-auto">
      {/* Grounded Product Stage with Top-Left Key Light & Subtle Metallic Sheen */}
      <div className="relative sm:pb-10 sm:pr-8">
        {/* Background Layer Peek (desktop only for calm mobile framing) */}
        <button
          type="button"
          onClick={() => setFrontIndex(nextIndex)}
          aria-label={`Bring ${backPlate.label} screenshot to front`}
          className={`hidden sm:block absolute bottom-0 right-0 w-[52%] rounded-[6px] overflow-hidden border border-rule-strong bg-surface shadow-paper cursor-pointer group focus-visible:outline-2 ${
            isReduced ? "" : "hover-lift-desktop transition-[transform,border-color] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          }`}
        >
          <Image
            src={backPlate.src}
            alt=""
            width={2880}
            height={1800}
            loading="eager"
            className="w-full h-auto object-cover object-bottom opacity-85 group-hover:opacity-100 transition-opacity duration-200"
            sizes="(max-width: 1024px) 50vw, 560px"
          />
          <span className="sr-only">{`Switch hero preview to ${backPlate.label}`}</span>
        </button>

        {/* Primary Focal Product Plate */}
        <Link
          href="/work/bharat-enterprise"
          className={`group block relative z-10 rounded-[6px] border border-rule-strong bg-surface shadow-plate image-window focus-visible:outline-2 ${
            !isReduced && !isMobile ? "plate-sheen" : "overflow-hidden"
          }`}
          aria-label="Inspect Bharat Enterprise live product case study"
        >
          <Image
            key={frontPlate.src}
            src={frontPlate.src}
            alt={frontPlate.alt}
            width={2880}
            height={1800}
            priority
            className={`w-full h-auto object-cover ${
              isReduced ? "" : "transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            }`}
            sizes="(max-width: 768px) 100vw, 1120px"
          />
        </Link>
      </div>

      {/* Pinned Corner Specs Below Plate */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-ink-subtle">
        <div className="flex flex-wrap items-center gap-4">
          <span>
            <span className="text-ink font-medium">Bharat Enterprise</span>
            {" — "}
            {frontPlate.label}
          </span>

          <button
            type="button"
            onClick={() => setFrontIndex(nextIndex)}
            aria-label={`Switch front screenshot to ${backPlate.label}`}
            className="btn-tactile px-2.5 py-1.5 rounded-[4px] border border-rule bg-surface hover:border-rule-strong text-ink-muted hover:text-ink cursor-pointer min-h-[34px]"
          >
            {`Switch to ${backPlate.label}`}
          </button>
        </div>

        <a
          href={bharatEnterprise.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand link-underline py-1"
        >
          billing-software-sigma.vercel.app
        </a>
      </div>
    </div>
  );
}
