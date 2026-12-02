"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import {
  useOptimizedAnimation,
  useReducedMotion,
  useIsMobile,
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
 * Safe layout block that keeps content visible at opacity 1 at all times.
 */
export function MotionReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
  threshold?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function MotionStaggerGroup({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function MotionStaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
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
