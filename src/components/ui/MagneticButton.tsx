"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  /** How strongly the child follows the pointer. 0.15–0.3 feels premium. */
  strength?: number;
};

/**
 * Pulls its child gently toward the pointer on mouse/pen devices.
 *
 * The wrapper never blocks clicks: it only moves the content. Touch devices
 * and visitors who prefer reduced motion get a perfectly still button.
 */
export function MagneticButton({
  children,
  className,
  strength = 0.18,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  // MotionValues update without triggering React re-renders on every frame.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 170, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 170, damping: 18, mass: 0.35 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const resetPosition = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={cn("inline-flex", className)}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onPointerCancel={resetPosition}
    >
      {children}
    </motion.div>
  );
}
