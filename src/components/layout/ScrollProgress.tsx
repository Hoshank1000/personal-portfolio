"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

/**
 * Two-pixel crimson line at the very top of the page.
 * It is decorative (aria-hidden) because it only repeats scroll position.
 */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
