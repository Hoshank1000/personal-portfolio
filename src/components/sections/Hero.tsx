"use client";

import { motion } from "motion/react";
import { HeroVisual } from "@/components/three/HeroVisual";
import { ButtonLink } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  getSection,
  numberedSections,
  sectionHref,
} from "@/data/sections";
import { siteConfig } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_IN_OUT, EASE_OUT, heroTiming } from "@/lib/animations";

const { hero, status } = siteConfig;
const section = getSection("home");
const totalNumberedSections = String(numberedSections.length).padStart(2, "0");

/**
 * SECTION 01 — HERO
 * -----------------
 * The opening shot: oversized editorial typography on the left, the live
 * "Threshold" sculpture on the right, and a short cinematic intro.
 *
 * Entrance order (desktop, reduced-motion off):
 * near-black cover → crimson glow + line → headline lines → sculpture → body
 * → buttons → scroll cue. All delays live in src/lib/animations.ts.
 *
 * Layout:
 * - On lg+ the sculpture is absolutely positioned behind the copy column.
 * - On smaller screens it becomes a 310–400px block in the normal flow.
 */
export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const introDuration = (delay: number) => (prefersReducedMotion ? 0 : delay);

  const headlineLines = [...hero.headlineLines];
  const lastLine = headlineLines[headlineLines.length - 1];
  const lastLineWord = lastLine.endsWith(".")
    ? lastLine.slice(0, -1)
    : lastLine;
  const lastLineHasPeriod = lastLine.endsWith(".");

  return (
    <section
      id={section.id}
      aria-label={section.ariaLabel}
      className="hero-section relative isolate min-h-[100svh] overflow-hidden"
    >
      {/* Atmospheric background layers */}
      <div className="hero-grid-layer" aria-hidden="true" />
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />

      {/* Cinematic opening cover (skipped for reduced motion) */}
      {!prefersReducedMotion ? (
        <motion.div
          className="hero-intro-cover"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{
            delay: heroTiming.coverFadeDelay,
            duration: heroTiming.coverFadeDuration,
            ease: EASE_IN_OUT,
          }}
        >
          <motion.div
            className="hero-intro-glow"
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: [0, 1, 0.7], scale: 1.08 }}
            transition={{ duration: 1.15, ease: EASE_OUT }}
          />
          <motion.span
            className="hero-intro-line"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [0, 1, 0] }}
            transition={{
              delay: heroTiming.lineDelay,
              duration: heroTiming.lineDuration,
              ease: EASE_IN_OUT,
              times: [0, 0.5, 1],
            }}
          />
        </motion.div>
      ) : null}

      <div className="shell relative flex min-h-[100svh] flex-col justify-center pb-24 pt-[calc(var(--nav-height)+2.75rem)] sm:pb-28 lg:pb-28 lg:pt-[calc(var(--nav-height)+1.25rem)]">
        {/* Eyebrow / availability */}
        <motion.div
          className="relative z-20 flex flex-wrap items-center gap-x-4 gap-y-3"
          data-reveal=""
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: introDuration(0.42),
            duration: 0.6,
            ease: EASE_OUT,
          }}
        >
          <span className="inline-flex items-center gap-2.5 border border-line bg-carbon/80 px-3 py-1.5">
            <span className="status-dot" aria-hidden="true" />
            <span className="meta text-[0.625rem] tracking-[0.16em] text-ivory">
              {status.label}
            </span>
          </span>
          <span className="meta text-[0.625rem] text-ash-ink">{hero.eyebrow}</span>
        </motion.div>

        {/* Headline */}
        <div className="relative z-20 lg:max-w-[71%] xl:max-w-[68%]">
          <h1
            className="hero-title mt-7 text-ivory"
            aria-label={`${hero.headlineLines.join(" ")} ${hero.secondaryLine}`}
          >
            <span aria-hidden="true">
              {headlineLines.map((line, index) => {
                const isLast = index === headlineLines.length - 1;

                return (
                  <span key={line} className="hero-line-mask">
                    <motion.span
                      className="hero-line"
                      data-reveal=""
                      initial={
                        prefersReducedMotion ? false : { y: "112%" }
                      }
                      animate={{ y: "0%" }}
                      transition={{
                        delay: introDuration(
                          heroTiming.headlineStart +
                            index * heroTiming.headlineStagger,
                        ),
                        duration: heroTiming.headlineDuration,
                        ease: EASE_OUT,
                      }}
                    >
                      {isLast ? (
                        <>
                          {lastLineWord}
                          {lastLineHasPeriod ? (
                            <span className="text-crimson-hot">.</span>
                          ) : null}
                        </>
                      ) : (
                        line
                      )}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          </h1>

          <motion.p
            className="mt-7 flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.25em] text-ivory/85 sm:text-xs"
            data-reveal=""
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: introDuration(
                heroTiming.headlineStart +
                  headlineLines.length * heroTiming.headlineStagger +
                  0.06,
              ),
              duration: 0.6,
              ease: EASE_OUT,
            }}
          >
            <span className="h-px w-7 bg-crimson-hot" aria-hidden="true" />
            {hero.secondaryLine}
          </motion.p>
        </div>

        {/* The sculpture — absolute on desktop, in-flow on smaller screens */}
        <motion.div
          className="hero-visual relative z-10 mt-6 h-[310px] w-full sm:h-[400px] lg:absolute lg:right-[-5%] lg:top-0 lg:mt-0 lg:h-full lg:w-[57%] xl:right-[-3%] xl:w-[55%]"
          data-reveal=""
          initial={
            prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: introDuration(heroTiming.visualDelay),
            duration: 1.5,
            ease: EASE_OUT,
          }}
        >
          <HeroVisual />
        </motion.div>

        {/* Supporting copy + calls to action */}
        <div className="relative z-20 lg:max-w-[38rem]">
          <motion.p
            className="body-copy mt-7 max-w-[48ch] text-[0.95rem] leading-[1.75] md:text-base"
            data-reveal=""
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: introDuration(heroTiming.bodyDelay),
              duration: 0.75,
              ease: EASE_OUT,
            }}
          >
            {hero.body}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            data-reveal=""
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: introDuration(heroTiming.ctaDelay),
              duration: 0.7,
              ease: EASE_OUT,
            }}
          >
            <MagneticButton>
              <ButtonLink href={hero.primaryCta.href} variant="primary" icon="down">
                {hero.primaryCta.label}
              </ButtonLink>
            </MagneticButton>
            <MagneticButton strength={0.12}>
              <ButtonLink
                href={hero.secondaryCta.href}
                variant="secondary"
                icon="right"
              >
                {hero.secondaryCta.label}
              </ButtonLink>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.a
          href={sectionHref("about")}
          className="group absolute bottom-6 left-5 z-20 flex items-center gap-3 text-smoke transition-colors duration-300 hover:text-ivory md:left-8 lg:left-[clamp(1.25rem,4vw,3.5rem)]"
          data-reveal=""
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: introDuration(heroTiming.scrollDelay),
            duration: 0.7,
          }}
        >
          <span className="hero-scroll-track" aria-hidden="true" />
          <span className="meta text-[0.625rem] tracking-[0.2em]">
            Scroll to explore
          </span>
          <span className="meta text-[0.625rem] text-ash-ink" aria-hidden="true">
            {section.number} / {totalNumberedSections}
          </span>
        </motion.a>

        {/* Museum-style caption for the sculpture. Anchored to the shell (not
            the visual) so it always lines up with the page's right margin. */}
        <motion.div
          className="pointer-events-none absolute bottom-24 right-[clamp(1.25rem,4vw,3.5rem)] z-20 hidden text-right lg:block"
          data-reveal=""
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: introDuration(heroTiming.visualDelay + 0.35),
            duration: 0.9,
          }}
        >
          <p className="meta text-[0.625rem] text-ivory/80">
            {hero.visual.figure} — {hero.visual.title}
          </p>
          <p className="meta mt-1.5 text-[0.625rem] tracking-[0.14em] text-ash-ink">
            {hero.visual.meta}
          </p>
          <p className="meta mt-3 text-[0.625rem] tracking-[0.16em] text-ash-ink/90">
            Procedural study · Generated in code
          </p>
        </motion.div>
      </div>
    </section>
  );
}
