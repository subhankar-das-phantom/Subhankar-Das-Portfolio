"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HomeScrollChoreography() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Avoid jittery ScrollTrigger recalculations when iOS/Android URL bar hides/shows
    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();

    // Desktop / tablet motion (full 3D rotateX + clipPath reveals & deeper parallax)
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const hero = document.getElementById("hero");
      const heroWord = document.querySelector<HTMLElement>("[data-hero-word]");
      const heroBg = document.querySelector<HTMLElement>("[data-hero-bg]");
      if (hero && heroWord) {
        gsap.to(heroWord, {
          y: -68,
          scale: 0.94,
          opacity: 0.36,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
      if (hero && heroBg) {
        gsap.to(heroBg, {
          scale: 1.09,
          y: 44,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }

      const craftBands = gsap.utils.toArray<HTMLElement>("[data-craft-band]");
      craftBands.forEach((band, i) => {
        gsap.fromTo(
          band,
          {
            rotateX: -16,
            y: 28,
            opacity: 0,
            clipPath: "inset(0 0 100% 0)",
          },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.72,
            delay: i * 0.04,
            ease: "power3.out",
            clearProps: "transform,clipPath,opacity",
            scrollTrigger: {
              trigger: band,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      const journeyItems = gsap.utils.toArray<HTMLElement>("[data-journey-item]");
      journeyItems.forEach((item) => {
        const dot = item.querySelector<HTMLElement>("[data-journey-dot]");
        gsap.fromTo(
          item,
          { y: 30, opacity: 0, clipPath: "inset(0 0 30% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,clipPath,opacity",
            scrollTrigger: {
              trigger: item,
              start: "top 84%",
              once: true,
            },
          }
        );

        if (dot) {
          gsap.to(dot, {
            backgroundColor: "var(--accent)",
            borderColor: "var(--accent)",
            duration: 0.25,
            scrollTrigger: {
              trigger: item,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          });
        }
      });
    });

    // Mobile GPU-light choreography (transform + opacity only; zero rotateX / clipPath repaints)
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      const hero = document.getElementById("hero");
      const heroWord = document.querySelector<HTMLElement>("[data-hero-word]");
      if (hero && heroWord) {
        gsap.to(heroWord, {
          y: -36,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.35,
          },
        });
      }

      const craftBands = gsap.utils.toArray<HTMLElement>("[data-craft-band]");
      craftBands.forEach((band, i) => {
        gsap.fromTo(
          band,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: Math.min(i * 0.03, 0.12),
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: band,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      const journeyItems = gsap.utils.toArray<HTMLElement>("[data-journey-item]");
      journeyItems.forEach((item) => {
        const dot = item.querySelector<HTMLElement>("[data-journey-dot]");
        gsap.fromTo(
          item,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              once: true,
            },
          }
        );

        if (dot) {
          gsap.to(dot, {
            backgroundColor: "var(--accent)",
            borderColor: "var(--accent)",
            duration: 0.2,
            scrollTrigger: {
              trigger: item,
              start: "top 76%",
              toggleActions: "play none none reverse",
            },
          });
        }
      });
    });

    // Shared reduced-motion-safe timeline stem, metric counters & contact scale-in
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const journeyStem = document.querySelector<HTMLElement>("[data-journey-stem]");
      if (journeyStem) {
        gsap.to(journeyStem, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#journey",
            start: "top 68%",
            end: "center 40%",
            scrub: 0.45,
          },
        });
      }

      const counters = gsap.utils.toArray<HTMLElement>("[data-count-target]");
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.countTarget ?? "0");
        const decimals = parseInt(el.dataset.countDecimals ?? "0", 10);
        const suffix = el.dataset.countSuffix ?? "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#impact",
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      const contactTitle = document.querySelector<HTMLElement>("[data-contact-title]");
      if (contactTitle) {
        gsap.fromTo(
          contactTitle,
          { scale: 0.92, y: 24, opacity: 0.6 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#contact",
              start: "top 92%",
              end: "center 58%",
              scrub: 0.45,
            },
          }
        );
      }
    });

    // ALL-VIEWPORT STICKY HORIZONTAL SCROLL GALLERY for #work
    // Uses CSS `sticky top-0 h-[100svh]` runway (zero vertical slip/jitter on mobile & desktop)
    // + GSAP ScrollTrigger scrub along X only
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const workSection = document.getElementById("work");
      const track = document.querySelector<HTMLElement>("[data-work-track]");
      const progress = document.querySelector<HTMLElement>("[data-work-progress]");
      const counter = document.querySelector<HTMLElement>("[data-work-counter]");
      const mobileCounter = document.querySelector<HTMLElement>(
        "[data-work-counter-mobile]"
      );
      const plates = gsap.utils.toArray<HTMLElement>("[data-work-plate]");
      const pips = gsap.utils.toArray<HTMLElement>("[data-work-pip]");

      if (!workSection || !track || plates.length === 0) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      let lastWidth = window.innerWidth;
      const syncRunwayHeight = (force = false) => {
        // Guard against mobile address-bar vertical jitter; only recompute if width changed or forced
        if (!force && window.innerWidth < 1024 && window.innerWidth === lastWidth) {
          return;
        }
        lastWidth = window.innerWidth;
        const dist = getScrollAmount();
        workSection.style.height = `${window.innerHeight + dist}px`;
      };

      let orientTimer = 0;
      const onRefreshInit = () => syncRunwayHeight(false);
      const onOrientationChange = () => {
        window.clearTimeout(orientTimer);
        orientTimer = window.setTimeout(() => {
          syncRunwayHeight(true);
          ScrollTrigger.refresh();
        }, 150);
      };

      const paintPips = (activeIdx: number) => {
        pips.forEach((pip, i) => {
          const dot = pip.querySelector<HTMLElement>("span");
          if (!dot) return;
          if (i <= activeIdx) {
            dot.style.backgroundColor = i === activeIdx ? "var(--accent)" : "var(--primary)";
            dot.style.borderColor = i === activeIdx ? "var(--accent)" : "var(--primary)";
            dot.style.transform = i === activeIdx ? "scale(1.3)" : "scale(1)";
          } else {
            dot.style.backgroundColor = "var(--bg)";
            dot.style.borderColor = "var(--border-strong)";
            dot.style.transform = "scale(1)";
          }
        });
      };

      paintPips(0);
      let lastPaintedIdx = 0;
      syncRunwayHeight(true);
      ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
      window.addEventListener("orientationchange", onOrientationChange);

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: workSection,
            start: "top top",
            end: "bottom bottom",
            scrub: window.innerWidth < 1024 ? true : 0.4,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress) {
                progress.style.transform = `scaleX(${self.progress})`;
              }
              const idx = Math.min(
                plates.length - 1,
                Math.max(0, Math.round(self.progress * (plates.length - 1)))
              );
              if (idx !== lastPaintedIdx) {
                lastPaintedIdx = idx;
                paintPips(idx);
                const label = `0${idx + 1} / 0${plates.length}`;
                if (counter) {
                  counter.textContent = label;
                }
                if (mobileCounter) {
                  mobileCounter.textContent = label;
                }
              }
            },
          },
        }
      );

      return () => {
        window.clearTimeout(orientTimer);
        ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
        window.removeEventListener("orientationchange", onOrientationChange);
        workSection.style.height = "";
      };
    });

    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(raf);
      mm.revert();
    };
  }, []);

  return null;
}
