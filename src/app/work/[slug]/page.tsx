import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getNextProject, getProjectBySlug, projects } from "@/data/projects";
import { sectionHref } from "@/data/sections";
import { siteConfig } from "@/data/site";
import { cn, formatIndex } from "@/lib/utils";

type CaseSectionKey =
  | "idea"
  | "challenge"
  | "approach"
  | "design"
  | "learned"
  | "status";

const caseSectionOrder: CaseSectionKey[] = [
  "idea",
  "challenge",
  "approach",
  "design",
  "learned",
  "status",
];

const firstSectionClass = "grid gap-8 lg:grid-cols-12 lg:gap-8";
const borderedSectionClass =
  "mt-20 grid gap-8 border-t border-line pt-16 md:mt-28 md:pt-20 lg:grid-cols-12 lg:gap-8";
const challengeSectionClass =
  "mt-20 grid gap-8 border-t border-line pt-16 lg:grid-cols-12 lg:gap-8";

type ProjectPageProps = {
  // Next 16 passes route params as a Promise; await it before reading.
  params: Promise<{ slug: string }>;
};

/** Only slugs that exist in src/data/projects.ts are generated. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const path = `/work/${project.slug}`;
  const shareTitle = `${project.title} — Case study`;
  const cover = project.cover;

  return {
    title: project.title,
    description: project.overview,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: shareTitle,
      description: project.overview,
      ...(cover
        ? {
            images: [
              {
                url: cover.src,
                width: cover.width,
                height: cover.height,
                alt: cover.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: cover ? "summary_large_image" : "summary",
      title: shareTitle,
      description: project.overview,
      ...(cover ? { images: [cover.src] } : {}),
    },
  };
}

/**
 * CASE STUDY — /work/[slug]
 * -------------------------
 * Generated statically from src/data/projects.ts. The page answers four
 * questions in order: what is it, why did it exist, what did I actually do,
 * and what is still unfinished. Every project gets this page automatically.
 */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = getNextProject(project.slug);
  const cover = project.cover;
  const tools = project.tools ?? [];
  const tags = project.tags ?? [];

  const hasIdea = Boolean(project.idea);
  const hasChallenge = Boolean(project.challenge);
  const hasApproach = Boolean(project.approach?.length);
  const hasTools = tools.length > 0;
  const hasDesign = Boolean(project.designDecisions?.length);
  const hasLearned = Boolean(project.learned?.length);
  const hasImprovements = Boolean(project.improvements?.length);

  // Each case-study block is optional. Numbers are assigned only to blocks
  // that render, and "challenge" stays "01b" when it follows "idea" — so the
  // full portfolio case study keeps 01 / 01b / 02 / 03 / 04 / 05 unchanged.
  const sectionPresent: Record<CaseSectionKey, boolean> = {
    idea: hasIdea,
    challenge: hasChallenge,
    approach: hasApproach || hasTools,
    design: hasDesign,
    learned: hasLearned,
    status: true,
  };
  const marks: Partial<Record<CaseSectionKey, string>> = {};
  let major = 0;
  let previousKey: CaseSectionKey | null = null;
  for (const key of caseSectionOrder) {
    if (!sectionPresent[key]) continue;
    if (key === "challenge" && previousKey === "idea") {
      marks[key] = `${formatIndex(major - 1)}b`;
    } else {
      major += 1;
      marks[key] = formatIndex(major - 1);
    }
    previousKey = key;
  }
  const firstCaseSection = caseSectionOrder.find((key) => sectionPresent[key]);

  const facts = [
    { label: "Year", value: project.year },
    { label: "Status", value: project.status },
    project.role
      ? { label: "Role", value: project.role }
      : { label: "Discipline", value: project.category },
    ...(hasTools
      ? [
          {
            label: "Core stack",
            value: tools.slice(0, 3).join(" · "),
          },
        ]
      : []),
  ];

  const keywords = [...tags, ...tools];

  // Structured data mirrors the visible case study for search engines.
  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.overview,
    url: `${siteConfig.siteUrl}/work/${project.slug}`,
    ...(cover ? { image: `${siteConfig.siteUrl}${cover.src}` } : {}),
    genre: project.category,
    ...(keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
    creativeWorkStatus: project.status,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
  };

  return (
    <article className="bg-obsidian">
      <script
        type="application/ld+json"
        // JSON.stringify output is escaped for safe inline embedding.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudySchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Opening statement ------------------------------------------------- */}
      <header className="relative isolate overflow-hidden pb-12 pt-[calc(var(--nav-height)+3rem)] md:pb-16 md:pt-[calc(var(--nav-height)+4.5rem)]">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_75%_at_88%_0%,rgba(58,17,26,0.68),transparent_66%)]"
          aria-hidden="true"
        />

        <div className="shell relative">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-ash-ink">
              <li>
                <Link
                  href={sectionHref("home")}
                  className="transition-colors duration-300 hover:text-ivory"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={sectionHref("work")}
                  className="transition-colors duration-300 hover:text-ivory"
                >
                  Work
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-smoke">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 md:mt-14">
            <span className="meta text-crimson-ink">
              Case study / {formatIndex(projectIndex)}
            </span>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            <span className="meta text-smoke">{project.category}</span>
          </div>

          <h1 className="mt-6 max-w-[17ch] font-display text-[clamp(2.5rem,6.2vw,6.25rem)] font-bold uppercase leading-[0.88] tracking-[-0.055em] text-ivory">
            {project.title}
          </h1>

          <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[56ch] text-[1.06rem] leading-[1.8] text-ivory/85 lg:col-span-7 md:text-[1.15rem]">
              {project.overview}
            </p>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              {project.demoUrl ? (
                <ButtonLink
                  href={project.demoUrl}
                  variant="primary"
                  icon="up-right"
                  newTab
                >
                  Open live site
                </ButtonLink>
              ) : null}

              {project.repoUrl ? (
                <ButtonLink
                  href={project.repoUrl}
                  variant="secondary"
                  icon="up-right"
                  newTab
                >
                  View repository
                </ButtonLink>
              ) : project.repoNote ? (
                <span className="inline-flex items-center gap-2.5 border border-line bg-carbon/60 px-4 py-3 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ash-ink">
                  <span className="status-dot" aria-hidden="true" />
                  {project.repoNote}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      {/* Cover capture ----------------------------------------------------- */}
      <div className="shell">
        <Reveal y={26}>
          <figure>
            {cover ? (
              <>
                <div className="art-frame aspect-[16/10]">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    // Next 16 deprecates `priority`; eager + high fetch priority
                    // keeps this above-the-fold LCP image off the lazy path.
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1600px) 1472px, (min-width: 768px) 92vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
                  {cover.caption ? (
                    <span className="meta text-[0.625rem] text-ash-ink">
                      {cover.caption}
                    </span>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  <span className="meta text-[0.625rem] text-ash-ink">
                    {project.year} / {project.status}
                  </span>
                </figcaption>
              </>
            ) : (
              <>
                <div className="art-frame flex aspect-[16/10] flex-col justify-between bg-[radial-gradient(ellipse_at_20%_0%,rgba(58,17,26,0.55),transparent_60%)] p-6 sm:p-10">
                  <span className="meta text-[0.625rem] text-crimson-ink">
                    Case study / {formatIndex(projectIndex)}
                  </span>
                  <div>
                    <p className="meta text-[0.625rem] text-ash-ink">
                      {project.category}
                    </p>
                    <p className="mt-4 max-w-[20ch] font-display text-[clamp(2rem,5vw,4.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.05em] text-ivory">
                      {project.title}
                    </p>
                  </div>
                  <span className="meta text-[0.625rem] text-ash-ink">
                    {project.year}
                  </span>
                </div>
                <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
                  <span className="meta text-[0.625rem] text-ash-ink">
                    Typographic cover
                  </span>
                  <span className="meta text-[0.625rem] text-ash-ink">
                    {project.year} / {project.status}
                  </span>
                </figcaption>
              </>
            )}
          </figure>
        </Reveal>
      </div>

      {/* Fact strip -------------------------------------------------------- */}
      <div className="shell mt-12 md:mt-16">
        <Reveal>
          <dl
            className={cn(
              "grid grid-cols-2 border-l border-t border-line",
              facts.length >= 4
                ? "md:grid-cols-4"
                : facts.length === 3
                  ? "md:grid-cols-3"
                  : "md:grid-cols-2",
            )}
          >
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-r border-line p-5 sm:p-6"
              >
                <dt className="meta text-[0.625rem] text-ash-ink">
                  {fact.label}
                </dt>
                <dd className="mt-3 font-display text-[1.05rem] font-medium leading-snug tracking-[-0.02em] text-ivory sm:text-xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Body -------------------------------------------------------------- */}
      <div className="shell pb-[clamp(5rem,9vw,9rem)] pt-[clamp(4.5rem,8vw,8rem)]">
        {/* 01 — The idea */}
        {hasIdea ? (
        <section
          aria-labelledby="idea-heading"
          className={firstSectionClass}
        >
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="meta text-[0.625rem] text-crimson-ink">
                {marks.idea} / The idea
              </p>
              <h2
                id="idea-heading"
                className="mt-5 font-display text-[clamp(2.05rem,3.4vw,3.15rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-ivory"
              >
                Where it started.
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="font-display text-[clamp(1.3rem,2.1vw,1.85rem)] font-medium leading-[1.42] tracking-[-0.02em] text-ivory/90">
                {project.idea}
              </p>
            </Reveal>
          </div>
        </section>
        ) : null}

        {/* 01b — The challenge */}
        {hasChallenge ? (
        <section
          aria-labelledby="challenge-heading"
          className={
            firstCaseSection === "challenge"
              ? firstSectionClass
              : challengeSectionClass
          }
        >
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="meta text-[0.625rem] text-crimson-ink">
                {marks.challenge} / The challenge
              </p>
              <h2
                id="challenge-heading"
                className="mt-5 font-display text-[clamp(2.05rem,3.4vw,3.15rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-ivory"
              >
                What stood in{" "}
                <br />
                the way.
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="font-display text-[clamp(1.3rem,2.1vw,1.85rem)] font-medium leading-[1.42] tracking-[-0.02em] text-ivory/90">
                {project.challenge}
              </p>
            </Reveal>
          </div>
        </section>
        ) : null}

        {/* 02 — Approach */}
        {hasApproach || hasTools ? (
        <section
          aria-labelledby="approach-heading"
          className={
            firstCaseSection === "approach"
              ? firstSectionClass
              : borderedSectionClass
          }
        >
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="meta text-[0.625rem] text-crimson-ink">
                {marks.approach} / Approach
              </p>
              <h2
                id="approach-heading"
                className="mt-5 font-display text-[clamp(2.05rem,3.4vw,3.15rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-ivory"
              >
                How it was{" "}
                <br />
                built.
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {project.approach?.length ? (
              <ol className="border-t border-line">
                {project.approach.map((item, index) => (
                  <Reveal key={item} delay={index * 0.04}>
                    <li className="flex gap-5 border-b border-line py-5 sm:gap-7 sm:py-6">
                      <span className="meta mt-1.5 w-6 shrink-0 text-[0.625rem] text-crimson-ink">
                        {formatIndex(index)}
                      </span>
                      <p className="text-[0.98rem] leading-[1.75] text-smoke sm:text-[1.03rem]">
                        {item}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            ) : null}

            {hasTools ? (
              <Reveal className={project.approach?.length ? "mt-10" : undefined}>
                <p className="meta text-[0.625rem] text-ash-ink">
                  Tools &amp; technologies
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="border border-line bg-charcoal/60 px-3 py-2 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-smoke"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </div>
        </section>
        ) : null}

        {/* 03 — Design decisions */}
        {hasDesign ? (
        <section
          aria-labelledby="design-heading"
          className={
            firstCaseSection === "design"
              ? firstSectionClass
              : borderedSectionClass
          }
        >
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="meta text-[0.625rem] text-crimson-ink">
                {marks.design} / Design decisions
              </p>
              <h2
                id="design-heading"
                className="mt-5 font-display text-[clamp(2.05rem,3.4vw,3.15rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-ivory"
              >
                Choices and{" "}
                <br />
                why.
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {project.designDecisions?.map((decision, index) => (
              <Reveal key={decision.title} delay={index * 0.04}>
                <div className="border-t border-line pt-8 first:border-t-0 first:pt-0">
                  <p className="mb-2 font-display text-[1.15rem] font-medium leading-snug tracking-[-0.02em] text-ivory">
                    {decision.title}
                  </p>
                  <p className="text-[0.98rem] leading-[1.75] text-smoke">
                    {decision.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        ) : null}

        {/* 04 — What I learned */}
        {hasLearned ? (
        <section
          aria-labelledby="learned-heading"
          className={
            firstCaseSection === "learned"
              ? firstSectionClass
              : borderedSectionClass
          }
        >
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="meta text-[0.625rem] text-crimson-ink">
                {marks.learned} / Lessons learned
              </p>
              <h2
                id="learned-heading"
                className="mt-5 font-display text-[clamp(2.05rem,3.4vw,3.15rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-ivory"
              >
                Honest{" "}
                <br />
                takeaways.
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            {project.learned?.map((lesson, index) => (
              <Reveal key={lesson.title} delay={index * 0.04}>
                <div className="border-t border-line pt-8 first:border-t-0 first:pt-0">
                  <p className="mb-2 font-display text-[1.15rem] font-medium leading-snug tracking-[-0.02em] text-ivory">
                    {lesson.title}
                  </p>
                  <p className="text-[0.98rem] leading-[1.75] text-smoke">
                    {lesson.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        ) : null}

        {/* 05 — Status & improvements */}
        <section
          aria-labelledby="status-heading"
          className={firstCaseSection === "status" ? undefined : "mt-20 md:mt-28"}
        >
          <Reveal>
            <div className="relative overflow-hidden border border-wine bg-[linear-gradient(135deg,rgba(58,17,26,0.72),rgba(21,21,21,0.88)_52%,rgba(9,9,9,0.96))] p-6 sm:p-10 lg:p-14">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-5">
                  <p className="meta text-[0.625rem] text-crimson-ink">
                    {marks.status} / Status
                  </p>
                  <h2
                    id="status-heading"
                    className="mt-5 font-display text-[clamp(2.05rem,3.4vw,3.15rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-ivory"
                  >
                    Still becoming.
                  </h2>
                  {project.statusNote ? (
                    <p className="body-copy mt-5 max-w-[42ch]">
                      {project.statusNote}
                    </p>
                  ) : null}
                  <div className="mt-6 inline-flex items-center gap-2.5 border border-line bg-obsidian/60 px-3 py-1.5">
                    <span className="status-dot" aria-hidden="true" />
                    <span className="meta text-[0.625rem] tracking-[0.14em] text-ivory">
                      {project.status}
                    </span>
                  </div>
                </div>

                {hasImprovements ? (
                  <div className="lg:col-span-6 lg:col-start-7">
                    <p className="meta text-[0.625rem] text-ash-ink">
                      What I&apos;d improve next
                    </p>
                    <ul className="mt-5 border-t border-ivory/10">
                      {project.improvements?.map((step, index) => (
                        <li
                          key={step}
                          className="flex gap-4 border-b border-ivory/10 py-4"
                        >
                          <span className="meta mt-1 w-5 shrink-0 text-[0.625rem] text-ash-ink">
                            {formatIndex(index)}
                          </span>
                          <span className="text-[0.95rem] leading-relaxed text-smoke">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Closing navigation ---------------------------------------------- */}
        <section aria-label="Project navigation" className="mt-16 md:mt-24">
          {nextProject ? (
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col gap-3 border-t border-line py-8 transition-colors duration-300 hover:border-ivory/25 sm:flex-row sm:items-end sm:justify-between"
            >
              <span>
                <span className="meta block text-[0.625rem] text-ash-ink">
                  Next case study
                </span>
                <span className="mt-3 block font-display text-[clamp(1.7rem,3vw,2.7rem)] font-bold uppercase leading-none tracking-[-0.04em] text-ivory">
                  {nextProject.title}
                </span>
              </span>
              <span className="meta shrink-0 text-[0.625rem] text-crimson-ink transition-transform duration-500 group-hover:translate-x-1">
                Continue →
              </span>
            </Link>
          ) : (
            <div className="flex flex-col gap-4 border-t border-line py-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="meta text-[0.625rem] text-ash-ink">
                  End of case study
                </p>
                <p className="mt-3 max-w-md font-display text-[1.6rem] font-medium leading-tight tracking-[-0.03em] text-ivory sm:text-[2rem]">
                  More work is being built.
                </p>
              </div>
              <ButtonLink href={sectionHref("work")} variant="ghost" icon="left">
                Back to selected work
              </ButtonLink>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-8">
            <ButtonLink href={sectionHref("work")} variant="ghost" icon="left">
              All selected work
            </ButtonLink>
            <ButtonLink href={sectionHref("contact")} variant="secondary" icon="up-right">
              Start a conversation
            </ButtonLink>
          </div>
        </section>
      </div>
    </article>
  );
}
