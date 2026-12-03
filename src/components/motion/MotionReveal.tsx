"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import {
  useOptimizedAnimation,
  useReducedMotion,
  useIsMobile,
  useInViewOnce,
} from "@/hooks/useOptimizedAnimation";

/**
 * Hero entrance choreography — animates immediately on mount (never trapped by IntersectionObserver)
 */
export function MotionHeroItem({
  children,
  delay = 0.08,
  className = "",
  yOffset = 12,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
  as?: "div" | "span";
}) {
  const isReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const StaticTag = as;
  const MotionTag = as === "span" ? motion.span : motion.div;

  if (isReduced) {
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <MotionTag
      initial={{ opacity: 0.001, y: isMobile ? Math.min(8, yOffset) : yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: isMobile ? 0.28 : 0.48,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Mid-viewport GPU scroll reveal — triggers once the element reaches ~72–78% down the screen
 * (just below center focus) with non-blocking visibility and fast mobile timing.
 */
export function MotionReveal({
  children,
  delay = 0,
  className = "",
  yOffset = 22,
  amount = 0.01,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
  threshold?: number;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useInViewOnce(ref, amount);
  const isReduced = useReducedMotion();
  const isMobile = useIsMobile();

  if (isReduced) {
    return <div className={className}>{children}</div>;
  }

  const dy = isMobile ? Math.min(14, yOffset) : yOffset;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0.14, y: dy, scale: 0.986 }}
      animate={
        entered
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0.14, y: dy, scale: 0.986 }
      }
      transition={{
        duration: isMobile ? 0.34 : 0.48,
        delay: isMobile ? Math.min(0.05, delay) : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Architectural left-to-right rule draw triggered in the middle-lower viewport zone (zero CLS).
 */
export function MotionHairline({
  className = "",
  delay = 0.05,
}: {
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useInViewOnce(ref, 0.01);
  const isReduced = useReducedMotion();

  if (isReduced) {
    return <div className={`h-px w-full bg-rule ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ scaleX: 0 }}
      animate={entered ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full bg-rule ${className}`}
      aria-hidden="true"
    />
  );
}

export function MotionStaggerGroup({
  children,
  className = "",
  staggerDelay = 0.06,
  delayChildren = 0.02,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useInViewOnce(ref, 0.01);
  const isReduced = useReducedMotion();
  const isMobile = useIsMobile();

  if (isReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={entered ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: isMobile ? Math.min(0.04, staggerDelay) : staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MotionStaggerItem({
  children,
  className = "",
  yOffset = 16,
}: {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}) {
  const isReduced = useReducedMotion();
  const isMobile = useIsMobile();

  if (isReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0.14,
          y: isMobile ? Math.min(12, yOffset) : yOffset,
          scale: 0.988,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: isMobile ? 0.3 : 0.42,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function MotionCard({
  children,
  className = "",
  ...props
}: MotionCardProps) {
  const { isReduced, isMobile } = useOptimizedAnimation();

  if (isReduced || isMobile) {
    return (
      <div className={className} {...(props as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{
        y: -2,
        transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MotionTap({
  children,
  className = "",
  scale = 0.985,
}: {
  children: React.ReactNode;
  className?: string;
  scale?: number;
}) {
  const isReduced = useReducedMotion();

  if (isReduced) {
    return <span className={`inline-block ${className}`}>{children}</span>;
  }

  return (
    <motion.span
      whileTap={{ scale }}
      transition={{ duration: 0.1 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  );
}

function formatCounterValue(value: number, decimals: number, locale: boolean): string {
  if (decimals > 0) return value.toFixed(decimals);
  const rounded = Math.round(value);
  return locale ? rounded.toLocaleString() : String(rounded);
}

/**
 * Lightweight 60fps requestAnimationFrame numeric reveal (renders exact target value immediately under reduced motion).
 */
export function MotionCounter({
  value,
  decimals = 0,
  locale = false,
  className = "",
}: {
  value: number;
  decimals?: number;
  locale?: boolean;
  className?: string;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const entered = useInViewOnce(spanRef, 0.15);
  const isReduced = useReducedMotion();
  const isMobile = useIsMobile();

  const [display, setDisplay] = useState<string>(() =>
    formatCounterValue(value, decimals, locale)
  );
  const animatedOnceRef = useRef(false);

  useEffect(() => {
    if (isReduced || !entered || animatedOnceRef.current) return;
    animatedOnceRef.current = true;
    const startVal = value * 0.86;
    const duration = isMobile ? 260 : 320;
    const startTs = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTs) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (value - startVal) * eased;
      setDisplay(
        formatCounterValue(progress >= 1 ? value : current, decimals, locale)
      );
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [entered, isReduced, isMobile, value, decimals, locale]);

  return (
    <span ref={spanRef} className={className}>
      {isReduced ? formatCounterValue(value, decimals, locale) : display}
    </span>
  );
}
