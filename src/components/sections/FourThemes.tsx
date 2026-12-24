"use client";

import { Reveal } from "@/components/ui/Reveal";
import { getSection } from "@/data/sections";
import { themes } from "@/data/themes";

const section = getSection("themes");

/**
 * SECTION 05b — FOUR THEMES
 * -------------------------
 * An unnumbered typographic band between the Journey timeline and Beyond the
 * Screen. Four working habits presented as practical approaches, not slogans.
 * Each one explains how the work actually gets done.
 *
 * This band has no SectionHeading — it sits between two numbered sections
 * and keeps its own quiet visual character.
 */
export function FourThemes() {
  return (
    <section
      id={section.id}
      aria-label={section.ariaLabel}
      className="relative overflow-hidden bg-carbon py-[clamp(5rem,9vw,9rem)]"
    >
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-4 lg:pb-1">
            <p className="meta text-[0.625rem] text-crimson-ink tracking-[0.16em] uppercase">
              {section.label}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.45rem,5.5vw,5.75rem)] font-bold uppercase leading-[0.9] tracking-[-0.05em] text-ivory md:mt-6">
              Working habits that shape everything
            </h2>
          </Reveal>
        </div>

        <ul className="mt-16 md:mt-24 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {themes.map((theme, index) => (
            <li key={theme.number}>
              <Reveal delay={index * 0.06} className="h-full">
                <article className="theme-card flex h-full flex-col">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="theme-number font-display text-[2rem] font-semibold leading-none tracking-[-0.05em] text-ivory/50">
                      {theme.number}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-[1.45rem] font-medium leading-[1.12] tracking-[-0.03em] text-ivory">
                    {theme.title}
                  </h3>

                  <p className="mt-5 text-[0.925rem] leading-[1.75] text-smoke">
                    {theme.text}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
