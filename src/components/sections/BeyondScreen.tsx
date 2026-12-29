import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { beyondPlates, beyondNotes } from "@/data/beyond";
import { getSection } from "@/data/sections";
import { formatIndex } from "@/lib/utils";

const section = getSection("beyond");

/**
 * Each plate gets its own place in a 12-column editorial mosaic on desktop.
 * The classes are kept here (instead of in the data file) so the content stays
 * portable and the layout stays easy to tune.
 */
const plateLayouts = [
  "lg:col-span-5",
  "lg:col-span-7 lg:col-start-7 lg:mt-28",
  "lg:col-span-7 lg:col-start-4 lg:mt-2",
] as const;

const plateSizes = [
  "(min-width: 1024px) 40vw, 100vw",
  "(min-width: 1024px) 56vw, 100vw",
  "(min-width: 1024px) 56vw, 100vw",
] as const;

/**
 * SECTION 06 — BEYOND THE SCREEN
 * ------------------------------
 * Intentionally has no navbar link: it is a quieter chapter between the
 * timeline and the contact invitation.
 *
 * - Three original abstract black-and-white art plates in an asymmetric
 *   gallery — the site's visual language rather than personal snapshots.
 * - Three personal themes about movement, curiosity, people and solitude.
 */
export function BeyondScreen() {
  return (
    <section
      id={section.id}
      aria-label={section.ariaLabel}
      className="beyond-section section-space relative overflow-hidden"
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
                <span className="block">BEYOND THE</span>{" "}
                <span className="block text-smoke/65">SCREEN.</span>
              </>
            }
          />

          <Reveal delay={0.14} className="lg:col-span-4 lg:pb-1">
            <p className="body-copy">
              There&apos;s more to life than what I study, work on or build.
              I&apos;m drawn to experiences that challenge me, things that make
              me curious, and moments that let me be completely myself.
            </p>
          </Reveal>
        </div>

        {/* Gallery — three original abstract studies */}
        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-20 md:gap-14 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-16">
          {beyondPlates.map((plate, index) => (
            <Reveal
              key={plate.src}
              className={plateLayouts[index] ?? "lg:col-span-6"}
              delay={(index % 2) * 0.08}
              y={34}
            >
              <figure className="art-plate group">
                <div className="art-frame">
                  <Image
                    src={plate.src}
                    alt={plate.alt}
                    width={plate.width}
                    height={plate.height}
                    sizes={plateSizes[index] ?? "100vw"}
                    className="art-image h-auto w-full"
                  />
                  <span
                    className="meta pointer-events-none absolute left-4 top-4 border border-ivory/15 bg-obsidian/55 px-2.5 py-1.5 text-[0.625rem] tracking-[0.16em] text-ivory/80 backdrop-blur-sm sm:left-5 sm:top-5"
                    aria-hidden="true"
                  >
                    Plate {formatIndex(index)}
                  </span>
                </div>

                <figcaption className="mt-4 flex items-start justify-between gap-6 border-t border-line pt-4">
                  <span className="art-caption-index meta shrink-0 text-[0.625rem] text-ash-ink">
                    Study {formatIndex(index)}
                  </span>
                  <span className="text-right font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.12em] text-smoke">
                    {plate.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Personal themes */}
        <div className="mt-20 md:mt-28">
          <Reveal className="flex items-center gap-3">
            <span className="meta text-[0.625rem] text-crimson-ink">
              / OUTSIDE THE ROUTINE
            </span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>

          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {beyondNotes.map((note, index) => (
              <li key={note.label}>
                <Reveal delay={index * 0.07} className="h-full">
                  <article className="beyond-theme group flex h-full flex-col">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="beyond-theme-number font-display text-[2rem] font-semibold leading-none tracking-[-0.05em] text-ivory/50">
                        {formatIndex(index)}
                      </span>
                      <span className="meta text-right text-[0.625rem] text-ash-ink">
                        {note.label}
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-[1.45rem] font-medium leading-[1.12] tracking-[-0.03em] text-ivory">
                      {note.title}
                    </h3>

                    <div className="mt-3.5 space-y-3.5 text-[0.925rem] leading-[1.75] text-smoke">
                      {note.text.split("\n\n").map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
