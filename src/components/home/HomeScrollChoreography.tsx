"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HomeScrollChoreography() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // Global reduced-motion-safe scroll choreography
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Hero subtle scroll parallax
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

      // 2. Unfolding horizontal bands in CraftSection (individual rows unfold to reveal each other)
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

      // 3. Journey timeline — growing stem + unfolding milestone cards + dot ignition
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

      // 4. Proof metric count-up
      const counters = gsap.utils.toArray<HTMLElement>("[data-count-target]");
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.countTarget ?? "0");
        const decimals = parseInt(el.dataset.countDecimals ?? "0", 10);
        const suffix = el.dataset.countSuffix ?? "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#impact",
            start: "top 84%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      // 5. Contact monumental title scale-in
      const contactTitle = document.querySelector<HTMLElement>("[data-contact-title]");
      if (contactTitle) {
        gsap.fromTo(
          contactTitle,
          { scale: 0.9, y: 32, opacity: 0.55 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#contact",
              start: "top 90%",
              end: "center 55%",
              scrub: 0.5,
            },
          }
        );
      }
    });

    // Desktop-only STICKY HORIZONTAL SCROLL GALLERY for #work
    // Uses CSS `sticky top-0` runway (zero vertical slip/jitter) + GSAP ScrollTrigger scrub along X only
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const workSection = document.getElementById("work");
      const track = document.querySelector<HTMLElement>("[data-work-track]");
      const progress = document.querySelector<HTMLElement>("[data-work-progress]");
      const counter = document.querySelector<HTMLElement>("[data-work-counter]");
      const plates = gsap.utils.toArray<HTMLElement>("[data-work-plate]");
      const pips = gsap.utils.toArray<HTMLElement>("[data-work-pip]");

      if (!workSection || !track || plates.length === 0) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const syncRunwayHeight = () => {
        const dist = getScrollAmount();
        workSection.style.height = `${window.innerHeight + dist}px`;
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
      syncRunwayHeight();
      ScrollTrigger.addEventListener("refreshInit", syncRunwayHeight);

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
            scrub: 0.45,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress) {
                progress.style.transform = `scaleX(${self.progress})`;
              }
              const idx = Math.min(
                plates.length - 1,
                Math.max(0, Math.round(self.progress * (plates.length - 1)))
              );
              paintPips(idx);
              if (counter) {
                counter.textContent = `0${idx + 1} / 0${plates.length}`;
              }
            },
          },
        }
      );

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", syncRunwayHeight);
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
