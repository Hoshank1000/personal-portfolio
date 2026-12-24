"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Global Motion settings.
 * "user" tells Motion to automatically drop transform/layout animations for
 * visitors who set prefers-reduced-motion. Opacity fades may still play.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
