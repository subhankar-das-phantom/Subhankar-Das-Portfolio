"use client";

import React from "react";
import { motion } from "motion/react";
import { useReducedMotion, useIsMobile } from "@/hooks/useOptimizedAnimation";

interface MaskedTextRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  staggerDelay?: number;
}

export function MaskedTextReveal({
  lines,
  className = "",
  lineClassName = "",
  delay = 0.04,
  staggerDelay = 0.08,
}: MaskedTextRevealProps) {
  const isReduced = useReducedMotion();
  const isMobile = useIsMobile();

  if (isReduced) {
    return (
      <span className={className}>
        {lines.map((line, idx) => (
          <span key={idx} className={`block ${lineClassName}`}>
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            initial={{ y: isMobile ? 10 : 18, opacity: 0.001 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: isMobile ? 0.32 : 0.48,
              delay: delay + idx * staggerDelay,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`block ${lineClassName}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
