/**
 * PROJECTS
 * --------
 * Add a new object to the `projects` array and it will automatically appear
 * on the homepage and get its own case-study page at /work/[slug]. Projects
 * do not have to be coding projects: only slug, title, category, year,
 * overview and status are required, and every case-study section is optional.
 *
 * Required:
 *   slug, title, category, year, overview, status
 *
 * Optional case-study sections (each renders only when provided):
 *   idea             — the original idea or starting question
 *   challenge        — the problem or creative challenge it set out to solve
 *   approach         — what you actually did, one line per step
 *   designDecisions  — important choices and why they were made
 *   tools            — tools, methods, materials or software used
 *   learned          — honest takeaways
 *   improvements     — what you would improve, fix or add next
 *   statusNote       — what works today and what is still missing
 *   cover            — image with alt text, dimensions and optional label/caption
 *   tags             — short descriptive chips
 *   demoUrl, repoUrl — https:// URLs or internal paths (omit when unavailable)
 *   repoNote         — an honest status badge shown when there is no repoUrl,
 *                      e.g. "Repository — not public yet" (omit for projects
 *                      that do not have a repository concept)
 */

export const projectStatuses = [
  "In progress",
  "Live",
  "Experiment",
  "Concept",
] as const;

export type ProjectStatus = (typeof projectStatuses)[number];

export type ProjectCover = {
  /** Local path under /public, e.g. "/images/project.webp". */
  src: string;
  /** Describe the image for screen readers. Required when a cover is set. */
  alt: string;
  width: number;
  height: number;
  /** Short meta label beside the plate number on the homepage card. */
  label?: string;
  /** Caption shown beneath the cover on the case-study page. */
  caption?: string;
};

/** A short titled note, reused for design decisions and lessons learned. */
export type ProjectNote = {
  title: string;
  text: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  overview: string;
  status: ProjectStatus;
  idea?: string;
  challenge?: string;
  approach?: string[];
  designDecisions?: ProjectNote[];
  /** Tools, methods, materials or software used — omit if not relevant. */
  tools?: string[];
  learned?: ProjectNote[];
  improvements?: string[];
  statusNote?: string;
  cover?: ProjectCover;
  tags?: string[];
  /** Internal paths such as "/" or absolute https:// URLs. */
  demoUrl?: string;
  repoUrl?: string;
  /** Shown instead of a repository button when no repoUrl exists. */
  repoNote?: string;
};

export const projects: Project[] = [
  {
    slug: "this-portfolio",
    title: "Field Notes — This Portfolio",
    category: "Digital Experience / Web Development",
    year: "2026",
    overview:
      "A cinematic personal portfolio built from scratch to explore interface design, motion and 3D on the web. It is a place to document the journey — and the first real proof of the work it describes.",
    idea:
      "I wanted a personal site that felt like a set of field notes rather than a template: dark, editorial and quietly cinematic, with space to think in public while I learn across business, finance, technology and AI. Instead of padding the page with things I haven't done yet, the site itself would be the first real project — evidence of how I approach an idea from concept to build.",
    challenge:
      "Most personal portfolios start from the same templates and end up looking interchangeable. I wanted a digital home with its own point of view that still stayed fast, readable and accessible. The hard part was holding two things at once: a cinematic hero with a real-time 3D sculpture, and a content system simple enough to update as new projects and chapters are added — without the visuals getting in the way of the words.",
    approach: [
      "Set the creative direction — “Field Notes from an Unfinished System”: near-black surfaces, ivory type, a single crimson accent and generous negative space.",
      "Mapped the story into eight sections, from hero and about to explore, work, journey, four working themes, off-screen creative work and contact.",
      "Built the frontend with Next.js, React, TypeScript and Tailwind CSS, keeping projects, chapters and other repeatable content in typed data files.",
      "Created the hero sculpture procedurally in Three.js and React Three Fiber, with a procedural studio environment instead of downloaded assets.",
      "Added motion with Motion, then refined the responsive layout, keyboard navigation, reduced-motion and no-JavaScript behaviour, and a WebGL fallback for the sculpture.",
    ],
    designDecisions: [
      {
        title: "One accent, used sparingly",
        text: "Near-black, ivory and a single crimson keep the page calm and cinematic. Colour is reserved for what matters — calls to action, the active section and small markers — so hierarchy comes from type and space instead of decoration.",
      },
      {
        title: "A fallback-first 3D hero",
        text: "The sculpture is the only 3D on the site. A hand-drawn SVG version renders immediately and stays if WebGL is missing, while the live scene loads lazily, simplifies on mobile and pauses when it scrolls out of view — so the headline never waits on Three.js.",
      },
      {
        title: "Motion with an off switch",
        text: "The hero intro is the one truly cinematic sequence; the rest of the page uses restrained reveals. Every transform has a reduced-motion path, and animated content is forced visible when JavaScript is unavailable.",
      },
      {
        title: "Copy as typed data",
        text: "Projects, timeline chapters and interests live in small TypeScript files. Adding a project creates its case-study page automatically, so the site can grow without a redesign or a CMS.",
      },
    ],
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Three.js",
      "React Three Fiber",
      "sharp",
    ],
    learned: [
      {
        title: "Constraints sharpen the result",
        text: "Choosing one accent colour, three typefaces with fixed jobs and a strict twelve-column grid made decisions faster and the site more coherent. Most of the quality came from cutting things back rather than adding them.",
      },
      {
        title: "3D is a loading and accessibility problem first",
        text: "Building the geometry was the simpler part. Keeping a convincing SVG fallback, lazy-loading the scene, pausing it off-screen and simplifying it on mobile mattered more for how the site feels than the polygon count.",
      },
      {
        title: "Details are the design",
        text: "Small things changed real choices: a 10px floor for metadata with contrast-safe colours, a focus trap in the mobile menu, links that still scroll when the URL hash has not changed, and a readable no-JavaScript version.",
      },
      {
        title: "Writing is part of building",
        text: "Rewriting the copy mattered as much as the code. Drafting this case study also made the gaps obvious — where a sentence was vague, where a placeholder was hiding and where a specific fact was missing.",
      },
    ],
    improvements: [
      "Replace the remaining placeholder identity, contact details and journey milestones with real information.",
      "Publish the source repository and deploy the site to a stable public URL.",
      "Recapture the cover image whenever the hero copy or sculpture changes.",
      "Add new projects as they are built, with the same honest level of detail.",
      "Keep tuning performance, motion and accessibility as the site grows.",
    ],
    status: "In progress",
    statusNote:
      "The current build runs with the full case-study format and content system in place. It is not deployed to a public URL yet, and it will keep changing as the work does.",
    repoNote: "Repository — not public yet",
    cover: {
      src: "/images/project-portfolio.webp",
      alt: "The dark hero section of this portfolio, showing the headline “I turn ideas into reality” beside an abstract metallic sculpture.",
      width: 1440,
      height: 900,
      label: "Live capture",
      caption: "Live capture — desktop hero",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  if (projects.length < 2) return undefined;
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  if (currentIndex === -1) return projects[0];
  return projects[(currentIndex + 1) % projects.length];
}
