"use client";

import { useEffect, useState } from "react";

/**
 * Returns how far the page has been scrolled, from 0 (top) to 1 (bottom).
 * Scroll events are throttled with requestAnimationFrame so the browser is
 * never asked to recalculate layout more than once per painted frame.
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId = 0;

    const update = () => {
      frameId = 0;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) {
        setProgress(0);
        return;
      }

      const next = window.scrollY / scrollableHeight;
      setProgress(Math.min(1, Math.max(0, next)));
    };

    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return progress;
}
