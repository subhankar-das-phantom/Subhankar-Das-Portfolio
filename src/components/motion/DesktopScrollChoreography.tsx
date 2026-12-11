"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const DESKTOP_MOTION_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function registerHeroScrollDepth() {
  const hero = document.getElementById("hero");
  if (!hero) return;

  const h1 = hero.querySelector("h1");
  if (h1) {
    gsap.to(h1, {
      y: -40,
      opacity: 0.55,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.65,
      },
    });
  }

  const plate = hero.querySelector("aside");
  if (plate) {
    gsap.to(plate, {
      y: -60,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.75,
      },
    });
  }
}

function registerSectionHeadingsAndShelves() {
  const headings = gsap.utils.toArray<HTMLElement>(
    [
      "#archive h2",
      "#more-work h2",
      "#bharat-case-study header h2",
      "#vca-case-study header h2",
      "#capabilities h2",
      "#academics h2",
      "#contact h2",
    ].join(", ")
  );

  for (const heading of headings) {
    gsap.fromTo(
      heading,
      {
        y: 30,
        clipPath: "inset(0 0 22% 0)",
      },
      {
        y: 0,
        clipPath: "inset(0 0 0% 0)",
        duration: 0.78,
        ease: "power3.out",
        clearProps: "clipPath,transform",
        scrollTrigger: {
          trigger: heading,
          start: "top 88%",
          once: true,
        },
      }
    );
  }

  const shelfLedges = gsap.utils.toArray<HTMLElement>("#archive .shelf-ledge");
  if (shelfLedges.length > 0) {
    gsap.fromTo(
      shelfLedges,
      { y: 34 },
      {
        y: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#archive",
          start: "top 78%",
          once: true,
        },
      }
    );
  }
}

function registerCaseStudyAndNarrativeDepth() {
  const specColumns = gsap.utils.toArray<HTMLElement>(
    "#bharat-case-study header > div:last-child, #vca-case-study header > div:last-child"
  );

  for (const column of specColumns) {
    const header = column.closest("header") ?? column;
    gsap.fromTo(
      column,
      { y: 26 },
      {
        y: -22,
        ease: "none",
        scrollTrigger: {
          trigger: header,
          start: "top 92%",
          end: "bottom 15%",
          scrub: 0.8,
        },
      }
    );
  }

  const waveformBars = gsap.utils.toArray<SVGElement>("#vca-case-study .waveform-bar");
  if (waveformBars.length > 0) {
    gsap.fromTo(
      waveformBars,
      { scaleY: 0.25, transformOrigin: "center bottom" },
      {
        scaleY: 1,
        duration: 0.55,
        stagger: 0.045,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#vca-case-study",
          start: "top 80%",
          once: true,
        },
      }
    );
  }

  const portraitFrame = document.querySelector<HTMLElement>("#academics .image-window");
  const portraitImg = portraitFrame?.querySelector<HTMLImageElement>("img");
  if (portraitFrame && portraitImg) {
    gsap.fromTo(
      portraitImg,
      { scale: 1.09, yPercent: -4 },
      {
        scale: 1,
        yPercent: 4,
        ease: "none",
        scrollTrigger: {
          trigger: portraitFrame,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.85,
        },
      }
    );
  }

  const githubPlate = document.querySelector<HTMLElement>("#github-activity .shadow-plate");
  if (githubPlate) {
    gsap.fromTo(
      githubPlate,
      { y: 28 },
      {
        y: 0,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: githubPlate,
          start: "top 88%",
          once: true,
        },
      }
    );
  }
}

function registerClosingColophonDepth() {
  const contact = document.getElementById("contact");
  if (!contact) return;

  const rim = contact.querySelector<HTMLElement>(".closing-key-rim");
  if (rim) {
    gsap.fromTo(
      rim,
      { x: -64, y: 24, scale: 0.9 },
      {
        x: 40,
        y: -26,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: contact,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.85,
        },
      }
    );
  }
}

/**
 * Desktop-only GSAP + ScrollTrigger scroll choreography.
 * Uses gsap.matchMedia() so touch / <1024px viewports and reduced-motion users
 * never run GSAP ScrollTrigger listeners or scroll-scrubbed transforms.
 */
export function DesktopScrollChoreography() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let cancelled = false;
    let refreshTimer: number | undefined;
    let resizeObserver: ResizeObserver | undefined;

    const mm = gsap.matchMedia();

    mm.add(DESKTOP_MOTION_QUERY, () => {
      registerHeroScrollDepth();
      registerSectionHeadingsAndShelves();
      registerCaseStudyAndNarrativeDepth();
      registerClosingColophonDepth();

      const main = document.getElementById("main-content");
      let lastHeight = main?.scrollHeight ?? 0;

      if (main && typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => {
          const nextHeight = main.scrollHeight;
          if (Math.abs(nextHeight - lastHeight) < 8) return;
          lastHeight = nextHeight;

          if (refreshTimer !== undefined) {
            window.clearTimeout(refreshTimer);
          }
          refreshTimer = window.setTimeout(() => {
            if (!cancelled) {
              ScrollTrigger.refresh();
            }
          }, 180);
        });
        resizeObserver.observe(main);
      }

      const initRaf = window.requestAnimationFrame(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) {
            ScrollTrigger.refresh();
          }
        });
      }

      return () => {
        window.cancelAnimationFrame(initRaf);
        if (refreshTimer !== undefined) {
          window.clearTimeout(refreshTimer);
        }
        resizeObserver?.disconnect();
      };
    });

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, [pathname]);

  return null;
}
