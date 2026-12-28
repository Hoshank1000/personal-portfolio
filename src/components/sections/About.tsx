"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSection } from "@/data/sections";
import { siteConfig } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, formatCopy } from "@/lib/utils";

const { about } = siteConfig;
const section = getSection("about");

/**
 * SECTION 02 — ABOUT
 * ------------------
 * An editorial two-column introduction:
 * - Left: a sticky, oversized statement (stays in view while the right column
 *   scrolls) with selected words highlighted in crimson.
 * - Right: honest introduction and current focus.
 *
 * The giant outlined word "BUILD" behind the section drifts slowly with
 * scroll (useScroll + useTransform) to add depth without moving the content.
 */
export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const ghostY = useTransform(scrollYProgress, [0, 1], ["10%", "-12%"]);

  return (
    <section
      id={section.id}
      ref={sectionRef}
      aria-label={section.ariaLabel}
      className="about-section section-space relative overflow-hidden"
    >
      {/* Background word — decorative depth only */}
      <motion.span
        className="about-ghost-word pointer-events-none absolute -bottom-[3vw] right-[-2vw] hidden text-[26vw] lg:block"
        data-reveal=""
        style={{ y: prefersReducedMotion ? 0 : ghostY }}
        aria-hidden="true"
      >
        BUILD
      </motion.span>

      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Sticky statement */}
          <div className="lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
            <SectionHeading
              index={section.number}
              label={section.label}
              size="compact"
              title={
                <>
                  <span className="block">I&apos;M</span>
                  <span className="block text-smoke/65">{siteConfig.name}.</span>
                </>
              }
            />

            <Reveal delay={0.2} className="mt-10 hidden lg:block">
              <div className="flex items-center gap-4">
                <span className="meta text-[0.625rem] text-ash-ink">
                  Field note 001
                </span>
                <span className="h-px w-8 bg-line" aria-hidden="true" />
              </div>
              <p className="mt-4 max-w-md font-display text-xl font-medium leading-snug tracking-[-0.02em] text-smoke">
                “{about.sideNote}”
              </p>
            </Reveal>
          </div>

          {/* Introduction */}
          <div className="lg:col-span-5 lg:pt-2 xl:pl-6">
            {about.portrait ? (
              <Reveal className="mb-10">
                <figure>
                  <div className="overflow-hidden border border-line bg-carbon">
                    <Image
                      src={about.portrait.src}
                      alt={about.portrait.alt}
                      width={about.portrait.width}
                      height={about.portrait.height}
                      sizes="(min-width: 1024px) 38vw, 100vw"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  {about.portrait.caption ? (
                    <figcaption className="meta mt-4 text-[0.625rem] text-ash-ink">
                      {about.portrait.caption}
                    </figcaption>
                  ) : null}
                </figure>
              </Reveal>
            ) : null}

            <div className="space-y-6">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
                  <p
                    className={cn(
                      "body-copy",
                      index === 0 &&
                        "text-[1.08rem] leading-[1.8] text-ivory/90 md:text-[1.15rem]",
                    )}
                  >
                    {formatCopy(paragraph, { name: siteConfig.name })}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.14} className="mt-12">
              <div className="border border-line bg-carbon/75 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="meta text-[0.625rem] text-ivory">
                    Currently exploring
                  </p>
                  <span className="status-dot" aria-hidden="true" />
                </div>
                <ul className="mt-5 space-y-3.5">
                  {about.currentFocus.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-smoke"
                    >
                      <span
                        className="mt-[0.625rem] h-px w-4 shrink-0 bg-crimson-hot"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
