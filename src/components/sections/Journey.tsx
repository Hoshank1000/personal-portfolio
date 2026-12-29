"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { HashLink } from "@/components/ui/HashLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getJourneyPeriod, journeyEntries } from "@/data/journey";
import { getSection } from "@/data/sections";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT } from "@/lib/animations";
import { formatIndex, isExternalUrl } from "@/lib/utils";

const section = getSection("journey");
const total = journeyEntries.length;

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/**
 * Without JavaScript the accordion stays on chapter 01, so a plain-HTML list
 * of the remaining chapters is rendered inside <noscript>. Browsers with
 * JavaScript enabled never display it.
 */
const noScriptChapters = journeyEntries
  .slice(1)
  .map((entry, offsetIndex) => {
    const number = formatIndex(offsetIndex + 1);
    const period = getJourneyPeriod(entry);
    const body = [entry.summary, entry.description].filter(Boolean).join(" ");
    const roleLine = [entry.role, entry.organisation].filter(Boolean).join(" · ");
    const highlights = entry.highlights?.length
      ? `<ul class="mt-3 list-disc space-y-1 pl-5 text-sm text-smoke">${entry.highlights
          .map((highlight) => `<li>${escapeHtml(highlight)}</li>`)
          .join("")}</ul>`
      : "";
    const links = entry.links?.length
      ? `<p class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-crimson-ink">${entry.links
          .map((link) => {
            const external = isExternalUrl(link.href);
            return `<a class="underline underline-offset-4" href="${escapeHtml(link.href)}"${
              external ? ' target="_blank" rel="noopener noreferrer"' : ""
            }>${escapeHtml(link.label)}</a>`;
          })
          .join("")}</p>`
      : "";

    return `
      <li class="border-t border-ivory/10 py-6">
        <p class="meta text-[0.625rem] text-ash-ink">${escapeHtml(number)} / ${escapeHtml(period)} — ${escapeHtml(entry.stage)}</p>
        <h3 class="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-ivory">${escapeHtml(entry.title)}</h3>${
          roleLine
            ? `\n        <p class="meta mt-2 text-[0.625rem] text-ash-ink">${escapeHtml(roleLine)}</p>`
            : ""
        }
        <p class="mt-3 max-w-[58ch] text-[0.95rem] leading-[1.8] text-smoke">${escapeHtml(body)}</p>${highlights}${links}
      </li>`;
  })
  .join("");

const noScriptHtml = `<div class="mt-10 border-t border-line pt-10"><p class="meta text-[0.625rem] text-ash-ink">All chapters</p><ol class="mt-4">${noScriptChapters}</ol></div>`;

/**
 * SECTION 05 — JOURNEY
 * --------------------
 * An interactive editorial timeline of education, work, projects and other
 * milestones. Display numbers come from array order; optional details
 * (organisation, role, highlights, links) render only when present.
 *
 * Desktop: the left column stays sticky and shows the selected chapter as a
 * huge number, with a thin progress line. The right column is an accordion
 * list connected by a vertical rail with crimson nodes.
 *
 * Mobile: the same list stacks under the heading; tapping a row expands its
 * detail in place, so nothing ever moves out of view.
 *
 * State is just `activeIndex`. Both columns read from it, and the buttons
 * expose aria-expanded / aria-controls for assistive technology.
 */
export function Journey() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeEntry = journeyEntries[activeIndex];
  const activeNumber = formatIndex(activeIndex);
  const activePeriod = getJourneyPeriod(activeEntry);
  const activeRoleLine = [activeEntry.role, activeEntry.organisation]
    .filter(Boolean)
    .join(" · ");
  const progress = total > 1 ? (activeIndex / (total - 1)) * 100 : 0;

  return (
    <section
      id={section.id}
      aria-label={section.ariaLabel}
      className="journey-section section-space relative overflow-hidden"
    >
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SectionHeading
            className="lg:col-span-8"
            index={section.number}
            label={section.label}
            size="compact"
            title={
              <>
                <span className="block">CHAPTERS SO FAR</span>
                <span className="block text-smoke/65">AND WHERE I&apos;M HEADING.</span>
              </>
            }
          />

          <Reveal delay={0.14} className="lg:col-span-4 lg:pb-1">
            <p className="body-copy">
              A living timeline of how I got here and where I&apos;m pointing
              next. It is an honest record of the chapters so far — education,
              exploration, early professional exposure and the work I&apos;m
              building now — with room to grow as the story does.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Sticky chapter display */}
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="flex items-center gap-3">
              <span className="meta text-[0.625rem] text-crimson-ink">
                Selected chapter
              </span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>

            <div className="mt-5 flex items-end gap-3 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeEntry.id}
                  className="journey-big-number block text-ivory"
                  initial={
                    prefersReducedMotion ? false : { y: "35%", opacity: 0 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { y: "-35%", opacity: 0 }
                  }
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                >
                  {activeNumber}
                </motion.span>
              </AnimatePresence>
              <span className="pb-2 font-mono text-xs tracking-[0.16em] text-ash-ink">
                / {String(total).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-6 h-px w-full bg-line" aria-hidden="true">
              <motion.div
                className="h-px bg-crimson-hot"
                animate={{ width: `${((activeIndex + 1) / total) * 100}%` }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.6,
                  ease: EASE_OUT,
                }}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <span className="meta text-[0.625rem] text-ivory">
                {activeEntry.stage}
              </span>
              <span className="meta text-[0.625rem] text-ash-ink">
                {activePeriod}
              </span>
            </div>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-smoke">
              {activeEntry.summary}
            </p>

            {activeRoleLine ? (
              <p className="meta mt-4 max-w-xs text-[0.625rem] text-ash-ink">
                {activeRoleLine}
              </p>
            ) : null}
          </div>

          {/* Timeline accordion */}
          <div className="lg:col-span-8">
            <div className="journey-rail">
              <span className="journey-rail-track" aria-hidden="true" />
              <span
                className="journey-rail-fill"
                style={{ height: `${progress}%` }}
                aria-hidden="true"
              />

              <ol>
                {journeyEntries.map((entry, index) => {
                  const isActive = index === activeIndex;
                  const displayNumber = formatIndex(index);
                  const period = getJourneyPeriod(entry);
                  const triggerId = `journey-trigger-${entry.id}`;
                  const panelId = `journey-panel-${entry.id}`;
                  const roleLine = [entry.role, entry.organisation]
                    .filter(Boolean)
                    .join(" · ");

                  return (
                    <li
                      key={entry.id}
                      data-kind={entry.kind}
                      className="journey-item relative border-b border-ivory/[0.07] pl-8 last:border-b-0 sm:pl-10"
                      data-active={isActive ? "true" : "false"}
                    >
                      <span className="journey-node" aria-hidden="true" />

                      <button
                        type="button"
                        id={triggerId}
                        className="journey-trigger group"
                        aria-expanded={isActive}
                        aria-controls={panelId}
                        onClick={() => setActiveIndex(index)}
                      >
                        <span className="flex items-start gap-4 sm:gap-6">
                          <span className="journey-index meta mt-1.5 w-6 shrink-0 text-[0.625rem]">
                            {displayNumber}
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                              <span className="journey-period meta text-[0.625rem]">
                                {period}
                              </span>
                              <span className="meta text-[0.625rem] text-ash-ink">
                                {entry.stage}
                              </span>
                            </span>
                            <span className="journey-title mt-3 block font-display text-[clamp(1.6rem,3vw,2.7rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
                              {entry.title}
                            </span>
                          </span>

                          <span
                            className={`journey-plus mt-1 grid h-8 w-8 shrink-0 place-items-center border ${
                              isActive
                                ? "rotate-45 border-crimson bg-crimson text-ivory"
                                : "border-line text-smoke group-hover:border-smoke"
                            }`}
                            aria-hidden="true"
                          >
                            <Plus size={14} strokeWidth={1.75} />
                          </span>
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isActive ? (
                          <motion.div
                            key="panel"
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            className="overflow-hidden"
                            initial={
                              prefersReducedMotion
                                ? false
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              height: {
                                duration: prefersReducedMotion ? 0 : 0.5,
                                ease: EASE_OUT,
                              },
                              opacity: { duration: 0.3 },
                            }}
                          >
                            <div className="max-w-[58ch] pb-8 pl-10 pr-2 sm:pl-12">
                              {/* On smaller screens the sticky summary may be
                                  off-screen, so repeat the one-line summary here. */}
                              <p className="mb-3 font-display text-base font-medium leading-snug tracking-[-0.015em] text-ivory lg:hidden">
                                {entry.summary}
                              </p>

                              {entry.description ? (
                                <p className="text-[0.95rem] leading-[1.8] text-smoke">
                                  {entry.description}
                                </p>
                              ) : null}

                              {roleLine ? (
                                <p className="meta mt-5 text-[0.625rem] text-ash-ink">
                                  {roleLine}
                                </p>
                              ) : null}

                              {entry.highlights?.length ? (
                                <ul className="mt-5 space-y-2.5 border-t border-ivory/10 pt-5">
                                  {entry.highlights.map((highlight) => (
                                    <li
                                      key={highlight}
                                      className="flex gap-3 text-[0.95rem] leading-[1.75] text-smoke"
                                    >
                                      <span
                                        className="mt-[0.65rem] h-px w-4 shrink-0 bg-crimson-hot"
                                        aria-hidden="true"
                                      />
                                      {highlight}
                                    </li>
                                  ))}
                                </ul>
                              ) : null}

                              {entry.links?.length ? (
                                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                                  {entry.links.map((link) => (
                                    <li key={`${link.href}-${link.label}`}>
                                      {isExternalUrl(link.href) ? (
                                        <a
                                          href={link.href}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="meta inline-flex items-center gap-1.5 text-[0.625rem] text-crimson-ink underline-offset-4 transition-colors duration-300 hover:text-ivory hover:underline"
                                        >
                                          {link.label}
                                          <ArrowUpRight
                                            size={12}
                                            strokeWidth={1.75}
                                            aria-hidden="true"
                                          />
                                          <span className="sr-only">
                                            {" "}
                                            (opens in a new tab)
                                          </span>
                                        </a>
                                      ) : (
                                        <HashLink
                                          href={link.href}
                                          className="meta inline-flex items-center gap-1.5 text-[0.625rem] text-crimson-ink underline-offset-4 transition-colors duration-300 hover:text-ivory hover:underline"
                                        >
                                          {link.label}
                                          <ArrowUpRight
                                            size={12}
                                            strokeWidth={1.75}
                                            aria-hidden="true"
                                          />
                                        </HashLink>
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ol>
            </div>

            <noscript dangerouslySetInnerHTML={{ __html: noScriptHtml }} />
          </div>
        </div>
      </div>
    </section>
  );
}
