"use client";

import { useEffect, useState } from "react";

/**
 * Watches homepage sections and returns the id of the one currently crossing
 * the middle of the viewport. The navbar uses this for its active link state.
 *
 * The IntersectionObserver rootMargin creates a narrow horizontal "reading
 * band" around the vertical centre of the screen. Whichever section enters
 * that band becomes active.
 */
export function useActiveSection(sectionIds: string[], enabled = true): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    if (!enabled) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [enabled, sectionIds]);

  return activeId;
}
