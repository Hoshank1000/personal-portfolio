import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSection } from "@/data/sections";
import {
  skillCategories,
  skillStageLabels,
  type SkillCategory,
} from "@/data/skills";
import { formatIndex } from "@/lib/utils";

const section = getSection("skills");

/**
 * Returns only categories that contain at least one skill. Keeping this as a
 * plain helper makes the empty state obvious: no skills means no section, no
 * spacing and no navigation entry.
 */
export function getPopulatedSkillCategories(
  categories: readonly SkillCategory[],
): SkillCategory[] {
  return categories.filter((category) => category.skills.length > 0);
}

/**
 * SKILLS (optional, unnumbered)
 * -----------------------------
 * Sits between Explore and Selected Work, and renders nothing at all while
 * `skillCategories` is empty. Stages are shown as plain words — never scores,
 * bars, percentages or star ratings.
 */
export function Skills() {
  const categories = getPopulatedSkillCategories(skillCategories);

  if (categories.length === 0) {
    return null;
  }

  return (
    <section
      id={section.id}
      aria-label={section.ariaLabel}
      className="skills-section section-space relative overflow-hidden bg-obsidian"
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
                <span className="block">WHAT I&apos;M LEARNING</span>
                <span className="block text-smoke/65">AND USING.</span>
              </>
            }
          />

          <Reveal delay={0.14} className="lg:col-span-4 lg:pb-1">
            <p className="body-copy">
              A plain-language snapshot of where each skill sits today. Stages
              describe honest experience — not scores, bars or rankings.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, categoryIndex) => (
            <Reveal
              key={category.id}
              delay={categoryIndex * 0.06}
              className="h-full"
            >
              <article className="flex h-full flex-col border border-line bg-carbon/75 p-6 sm:p-7">
                <p className="meta text-[0.625rem] text-crimson-ink">
                  / {formatIndex(categoryIndex)}
                </p>
                <h3 className="mt-4 font-display text-[1.6rem] font-semibold leading-none tracking-[-0.04em] text-ivory">
                  {category.title}
                </h3>
                {category.description ? (
                  <p className="mt-4 text-[0.925rem] leading-[1.75] text-smoke">
                    {category.description}
                  </p>
                ) : null}

                <ul className="mt-7 space-y-4 border-t border-line pt-5">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                        <span className="text-[0.98rem] leading-snug text-ivory">
                          {skill.name}
                        </span>
                        <span className="meta text-[0.625rem] text-crimson-ink">
                          {skillStageLabels[skill.stage]}
                        </span>
                      </div>
                      {skill.note ? (
                        <p className="mt-2 text-sm leading-relaxed text-smoke">
                          {skill.note}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 flex items-center gap-3 md:mt-12">
          <span className="h-px w-8 bg-crimson-hot" aria-hidden="true" />
          <p className="meta text-[0.625rem] tracking-[0.16em] text-ash-ink">
            Stages are honest labels — not percentages, stars or scores.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
