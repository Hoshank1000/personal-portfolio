/**
 * JOURNEY TIMELINE
 * ----------------
 * A chronological record of Hoshank's education, exploration, early
 * professional exposure and independent building — plus where he is heading.
 *
 * Each entry has a stable `id` (used for keys and accordion ARIA ids) and a
 * `kind` ("education" | "work" | "project" | "milestone"). Display numbers
 * ("01", "02"…) come from array order, so adding or reordering entries never
 * needs manual renumbering.
 *
 * Optional fields — only render when you have real details:
 *   organisation, role, highlights, links
 *   dateLabel ("Now", "Ahead", "2024 — 2025", …) OR startDate/endDate/ongoing
 *   description (longer story shown in the expanded panel)
 *
 * Dates: use exact structured dates where they are confirmed, or a broad
 * dateLabel where they are not — never guess a date.
 *
 * IMPORTANT — PLACEHOLDERS:
 * Entries marked `placeholder: true` contain no invented dates, schools,
 * employers or achievements. Their dates and descriptions are editable slots.
 * Before publishing one, replace it with real information, delete the
 * "Placeholder —" wording, and remove the `placeholder` flag. Validation
 * rejects placeholder entries that also carry confirmed-only details
 * (organisation, role, start/end dates, ongoing flag or links).
 */

export const journeyKinds = [
  "education",
  "work",
  "project",
  "milestone",
] as const;

export type JourneyKind = (typeof journeyKinds)[number];

export type JourneyLink = {
  label: string;
  /** An https:// URL or an internal path such as "/#work" or "/work/this-portfolio". */
  href: string;
};

export type JourneyEntry = {
  /** Stable kebab-case id, unique across entries. */
  id: string;
  kind: JourneyKind;
  /** Short eyebrow label, e.g. "Education" or "Work experience". */
  stage: string;
  title: string;
  summary: string;
  /** Longer story revealed in the expanded accordion panel. */
  description?: string;
  /** Free-form period override, e.g. "Now", "Ahead", "September — November 2026". */
  dateLabel?: string;
  /** Structured dates, used when `dateLabel` is omitted. */
  startDate?: string;
  endDate?: string;
  /** Displays "Present" as the end of a startDate-only range. */
  ongoing?: boolean;
  organisation?: string;
  role?: string;
  highlights?: string[];
  links?: JourneyLink[];
  /** Marks a chapter that still uses placeholder wording until it is filled in. */
  placeholder?: boolean;
};

export const journeyEntries: JourneyEntry[] = [
  {
    id: "business-and-finance-education",
    kind: "education",
    dateLabel: "Undergraduate",
    stage: "Education",
    title: "Business & Finance Education",
    summary:
      "Building a foundation in how businesses and financial decisions work.",
    description:
      "My formal grounding in business and finance is a BBA in Financial Investment Analysis through Delhi University School of Open Learning (DU SOL). The coursework gave me a structured way to think about how organisations operate and how financial decisions are reasoned through — and it continues to shape the questions I bring to everything else.",
    organisation: "Delhi University School of Open Learning (DU SOL)",
    role: "BBA (Financial Investment Analysis)",
  },
  {
    id: "exploring-data-and-analytical-thinking",
    kind: "milestone",
    dateLabel: "Self-directed",
    stage: "Exploration",
    title: "Exploring Data & Analytical Thinking",
    summary:
      "Getting curious about how data turns into useful business decisions.",
    description:
      "Alongside my studies, I began exploring data analytics and business-oriented tools. I worked with Excel and Power Query, had exposure to Power BI, and explored SQL and Python as part of the learning process. It was an exploratory phase rather than a finished professional skill set — a way of learning how raw information can become useful for decisions.",
    highlights: [
      "Worked with Excel and Power Query",
      "Exposure to Power BI",
      "Explored SQL and Python as part of the learning process",
    ],
  },
  {
    id: "first-professional-experience",
    kind: "work",
    dateLabel: "September — November 2026",
    stage: "Operations",
    title: "First Professional Experience",
    summary: "A first look at how work moves through a real business.",
    description:
      "My first professional employment was in operations, from September to November 2026. It gave me exposure to real-world business operations — how work is coordinated, how organisational processes function in practice and how decisions move through a business. It was an early experience rather than a finished career chapter, and it gave me a clearer sense of the practical realities behind the theory.",
  },
  {
    id: "building-independently",
    kind: "project",
    dateLabel: "Ongoing",
    stage: "Personal project",
    title: "Building Independently",
    summary:
      "Turning what I am learning into a real, public project of my own.",
    description:
      "I am building this portfolio as a self-initiated project: a professional digital presence and a place to explore frontend development, modern web technologies and AI-assisted development workflows. It is teaching me how design, technology and implementation come together, and it is still an ongoing build — not a commercial product or client engagement.",
    links: [{ label: "Read the case study", href: "/work/this-portfolio" }],
  },
  {
    id: "what-comes-next",
    kind: "milestone",
    dateLabel: "Ahead",
    stage: "What's next",
    title: "Building at the intersection",
    summary:
      "Staying curious, building in public and getting better one project at a time.",
    description:
      "There is no fixed destination yet. The aim is to keep learning in public, let each project sharpen the next question and bring business, finance, technology and AI closer together in work that has a reason to exist.",
  },
];

/** Formats the period shown in the sticky preview, accordion and no-JS list. */
export function getJourneyPeriod(entry: JourneyEntry): string {
  if (entry.dateLabel) return entry.dateLabel;
  if (!entry.startDate) return "";

  const end = entry.ongoing ? "Present" : entry.endDate;
  return end ? `${entry.startDate} — ${end}` : entry.startDate;
}
