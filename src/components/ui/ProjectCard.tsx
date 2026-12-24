"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT } from "@/lib/animations";
import { cn, formatIndex } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  index: number;
};

/**
 * ProjectCard
 * -----------
 * One reusable editorial project showcase, used for every entry in
 * src/data/projects.ts. Even-indexed projects put the image on the left;
 * odd-indexed projects alternate the layout automatically.
 *
 * Projects without a cover get a typographic placeholder in the same 16:10
 * frame — no stock or generated imagery is added. Optional tags and tools
 * render only when present.
 *
 * Motion layers:
 * 1. The media frame reveals with a clip-path wipe when it enters view.
 * 2. useScroll + useTransform moves the image inside the frame at a slightly
 *    different speed than the page (parallax). Extra inset prevents gaps.
 * 3. CSS scales the image gently on hover.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const reversed = index % 2 === 1;
  const cover = project.cover;
  const coverLabel = cover
    ? (cover.label ?? "Project image")
    : "Typographic cover";

  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ["0%", "0%"] : ["-4.5%", "4.5%"],
  );

  return (
    <article className="project-row grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
      {/* Media */}
      <div
        ref={mediaRef}
        className={cn("lg:col-span-7", reversed && "lg:order-2")}
      >
        <Reveal y={30}>
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="meta text-[0.625rem] text-ash-ink">
              Plate {formatIndex(index)} / {coverLabel}
            </span>
            <span className="meta text-[0.625rem] text-ash-ink">
              {project.year}
            </span>
          </div>

          <motion.div
            data-reveal=""
            initial={
              prefersReducedMotion
                ? false
                : { clipPath: "inset(6% 6% 6% 6%)", opacity: 0 }
            }
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: EASE_OUT }}
          >
            <Link
              href={`/work/${project.slug}`}
              className="project-media group aspect-[16/10] border border-line"
              aria-label={`Read the case study: ${project.title}`}
            >
              {cover ? (
                <motion.div
                  className="absolute inset-[-5%]"
                  data-reveal=""
                  style={{ y: imageY }}
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    quality={88}
                    className="project-image"
                  />
                </motion.div>
              ) : (
                <div
                  className="absolute inset-0 flex flex-col justify-between bg-[radial-gradient(ellipse_at_20%_0%,rgba(58,17,26,0.55),transparent_60%)] p-6 sm:p-8"
                  aria-hidden="true"
                >
                  <span className="meta text-[0.625rem] text-crimson-ink">
                    Case study / {formatIndex(index)}
                  </span>
                  <div>
                    <p className="meta text-[0.625rem] text-ash-ink">
                      {project.category}
                    </p>
                    <p className="mt-3 max-w-[18ch] font-display text-[clamp(1.75rem,3.2vw,3rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-ivory">
                      {project.title}
                    </p>
                  </div>
                  <span className="meta text-[0.625rem] text-ash-ink">
                    {project.year}
                  </span>
                </div>
              )}

              <span className="project-open" aria-hidden="true">
                Open case study
                <ArrowUpRight size={13} strokeWidth={1.75} />
              </span>
            </Link>
          </motion.div>
        </Reveal>
      </div>

      {/* Copy */}
      <div className={cn("lg:col-span-5", reversed && "lg:order-1")}>
        <Reveal delay={0.1}>
          <div className="flex items-start justify-between gap-4">
            <span className="project-index" aria-hidden="true">
              {formatIndex(index)}
            </span>
            <span className="inline-flex items-center gap-2 border border-line px-3 py-1.5">
              <span className="status-dot" aria-hidden="true" />
              <span className="meta text-[0.625rem] tracking-[0.14em] text-ivory">
                {project.status}
              </span>
            </span>
          </div>

          <p className="meta mt-7 text-[0.625rem] text-crimson-ink">
            {project.category}
          </p>

          <h3 className="mt-4 font-display text-[clamp(2rem,3.4vw,3.35rem)] font-bold leading-[0.98] tracking-[-0.045em] text-ivory">
            {project.title}
          </h3>

          <p className="body-copy mt-5 text-[0.97rem]">{project.overview}</p>

          {project.tags?.length ? (
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-line px-2.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ash-ink"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}

          {project.tools?.length ? (
            <div className="mt-7">
              <p className="meta text-[0.625rem] text-ash-ink">Built with</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <li
                    key={tool}
                    className="border border-line bg-charcoal/60 px-2.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-smoke"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink
              href={`/work/${project.slug}`}
              variant="primary"
              icon="up-right"
            >
              Read the build notes
            </ButtonLink>
            {project.demoUrl ? (
              <ButtonLink
                href={project.demoUrl}
                variant="secondary"
                icon="up-right"
                newTab
              >
                Open live site
              </ButtonLink>
            ) : null}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
