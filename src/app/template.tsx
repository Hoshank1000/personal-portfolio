"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/animations";

/**
 * A template (unlike a layout) remounts on every navigation, which makes it
 * the natural place for a short page-enter fade.
 *
 * The homepage skips the fade so the hero's own cinematic intro starts on the
 * very first frame — and the largest text paints immediately for LCP.
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <motion.div
      data-reveal=""
      initial={isHome ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
