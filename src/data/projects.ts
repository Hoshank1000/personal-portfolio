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
 *   role             — what you did on the project (shown in the fact strip)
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
  role?: string;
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
    title: "Field Notes — Personal Portfolio",
    category: "Self-initiated Project / Web Development",
    role: "Design, frontend development and writing",
    year: "2026",
    overview:
      "A self-initiated personal portfolio built from scratch to establish a professional digital identity, explore modern frontend development and experiment with AI-assisted development workflows. It brings design, interaction and technology together in a maintainable, expandable site that documents what I am learning.",
    idea:
      "I wanted a self-initiated personal site that felt like a set of field notes rather than a template: dark, editorial and quietly cinematic, with room to document what I am learning across business, finance, technology and human performance. Instead of padding the page with things I haven't done yet, the site itself would be the first real project — a way to establish a professional digital identity while learning how design, interaction and technology come together.",
    challenge:
      "Most personal portfolios start from the same templates and end up looking interchangeable. I wanted a professional digital home with its own point of view that still stayed fast, readable and accessible. The hard part was holding several things at once: a cinematic hero with a real-time 3D sculpture, a content system simple enough to expand as new projects are added, and an AI-assisted workflow that stayed deliberate rather than automatic — without letting the visuals get in the way of the words.",
    approach: [
      "Set the creative direction — “Field Notes from an Unfinished System”: near-black surfaces, ivory type, a single crimson accent and generous negative space.",
      "Mapped the story into eight sections, from hero and about to explore, work, journey, four working themes, off-screen creative work and contact.",
      "Built the frontend with Next.js, React, TypeScript and Tailwind CSS, keeping projects, chapters and other repeatable content in typed data files so the site can grow without a redesign or a CMS.",
      "Created the hero sculpture procedurally in Three.js and React Three Fiber, with a procedural studio environment and an SVG fallback instead of downloaded assets.",
      "Used AI-assisted development workflows to explore implementation options and move through revisions faster, then reviewed, tested and refined the changes against the design, content and existing behaviour.",
      "Added motion with Motion and refined responsive layout, keyboard navigation, reduced-motion behaviour, no-JavaScript fallbacks and a WebGL fallback, checking each change with typechecking, production builds and browser tests.",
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
        text: "Projects, timeline chapters and interests live in small TypeScript files and are validated at build time. Adding a project creates its case-study page automatically, so the site can grow without a redesign or a CMS.",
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
      {
        title: "AI-assisted work still needs judgement",
        text: "AI tools helped me explore implementation options and move through revisions faster, but they did not replace the brief. The useful results came from setting clear constraints, checking changes in the browser and keeping only what served the design. The workflow was collaborative — and still required decisions at every step.",
      },
    ],
    improvements: [
      "Replace the remaining placeholder contact details, email, location and journey milestones with real information.",
      "Deploy the site to a public URL and add the live demo link.",
      "Recapture the cover image whenever the hero copy or sculpture changes.",
      "Add new projects as they are built, with the same honest level of detail.",
      "Keep tuning performance, motion and accessibility as the site grows.",
    ],
    status: "In progress",
    statusNote:
      "The current build runs with the full case-study format, typed content system and responsive layouts in place. Some contact details and journey milestones are still being filled in, and the site will keep changing as the work does.",
    repoUrl: "https://github.com/Hoshank1000/personal-portfolio",
    cover: {
      src: "/images/project-portfolio.webp",
      alt: "The dark hero section of this portfolio, showing the headline “I turn ideas into reality” beside an abstract metallic sculpture.",
      width: 1440,
      height: 900,
      label: "Build capture",
      caption: "Current build — desktop hero",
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
