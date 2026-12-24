"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT } from "@/lib/animations";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait after the element enters the viewport. */
  delay?: number;
  /** Pixels the element rises while fading in. */
  y?: number;
  /** Seconds the animation lasts. */
  duration?: number;
  /** Set to false if the animation should replay every time it enters. */
  once?: boolean;
};

/**
 * The standard scroll reveal: fade + small upward movement.
 * Wrap sections, paragraphs, figures or lists with it.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  duration = 0.8,
  once = true,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      data-reveal=""
      initial={prefersReducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
