import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { getSection } from "@/data/sections";

const section = getSection("work");

/**
 * SECTION 04 — SELECTED WORK
 * --------------------------
 * Reads from src/data/projects.ts and renders one ProjectCard per entry.
 * Adding a project to that file is all it takes to grow this gallery.
 */
export function Projects() {
  const projectCount = projects.length;

  return (
    <section
      id={section.id}
      aria-label={section.ariaLabel}
      className="projects-section section-space relative overflow-hidden"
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
                <span className="block">
                  THINGS I&apos;VE <span className="text-crimson-hot">BUILT.</span>
                </span>
                <span className="block">IDEAS I&apos;VE MADE REAL.</span>
              </>
            }
          />

          <Reveal delay={0.14} className="lg:col-span-4 lg:pb-1">
            <p className="body-copy">
              A growing record of things I&apos;ve made, what they taught me and
              why they exist. Every entry is a real build — documented honestly,
              including what is still unfinished.
            </p>
            <p className="meta mt-5 text-[0.625rem] text-ash-ink">
              {projectCount === 1
                ? "01 project so far — more on the way."
                : `${String(projectCount).padStart(2, "0")} projects so far.`}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 md:mt-20">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <Reveal className="mt-16 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta text-[0.625rem] text-ash-ink">
            More projects are being built.
          </p>
          <p className="meta text-[0.625rem] text-ash-ink">
            Next entry — in progress
          </p>
        </Reveal>
      </div>
    </section>
  );
}
