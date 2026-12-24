/**
 * JOURNEY TIMELINE
 * ----------------
 * Six chapters that show progression rather than only ideas: education and
 * early interests, business and finance, professional exposure, technology
 * and AI, practical experiments, and what comes next.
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
 * IMPORTANT — PLACEHOLDERS:
 * Chapters marked `placeholder: true` contain no invented dates, schools,
 * employers or achievements. Their dates and descriptions are editable slots.
 * Before publishing, replace them with real information from your own life,
 * delete the "Placeholder —" wording, and remove the `placeholder` flag.
 * Validation rejects placeholder entries that also carry confirmed-only
 * details (organisation, role, start/end dates, ongoing flag or links).
 * Chapters 01–04 currently use honest placeholder wording on the site.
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
  /** Free-form period override, e.g. "Now", "Ahead", "Add years". */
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
    id: "education-and-early-interests",
    kind: "education",
    dateLabel: "Add years",
    stage: "Education",
    title: "Education and early interests",
    summary: "The subjects and questions that first held my attention.",
    description:
      "Placeholder — replace with your real details: what and where you studied (or your self-taught route), the subjects that caught your interest early on, and roughly when this period took place. No dates or qualifications have been assumed.",
    placeholder: true,
  },
  {
    id: "exploring-business-and-finance",
    kind: "milestone",
    dateLabel: "Add years",
    stage: "Business & finance",
    title: "Exploring business and finance",
    summary: "Looking at how money, value and decisions shape an organisation.",
    description:
      "Placeholder — add what actually sparked this interest and how you have pursued it so far: a course, a book, a market you follow, a small venture or a problem you noticed. Replace this text with the real story.",
    placeholder: true,
  },
  {
    id: "how-work-really-runs",
    kind: "work",
    dateLabel: "Add dates",
    stage: "Professional exposure",
    title: "How work really runs",
    summary: "Teams, processes and decisions outside the classroom.",
    description:
      "Placeholder — add real professional exposure here: an internship, part-time role, shadowing, volunteering or a workplace you observed. If this chapter has not happened yet, rewrite it as a goal or remove it.",
    placeholder: true,
  },
  {
    id: "discovering-technology-and-ai",
    kind: "milestone",
    dateLabel: "Add dates",
    stage: "Technology & AI",
    title: "Discovering technology and AI",
    summary: "Moving from using digital tools to wondering how they are built.",
    description:
      "Placeholder — describe how technology and AI entered the picture: what you started learning, which tools or ideas pulled you in and what made you want to go deeper.",
    placeholder: true,
  },
  {
    id: "learning-through-practical-experiments",
    kind: "project",
    dateLabel: "Now",
    stage: "Practical experiments",
    title: "Learning through practical experiments",
    summary: "Turning questions into small builds, tests and working drafts.",
    description:
      "This portfolio is the first public experiment: a real project used to practise design, frontend development, motion and writing about the process. Every build starts as a question worth testing, and the next experiments will be added here as they take shape.",
  },
  {
    id: "building-at-the-intersection",
    kind: "milestone",
    dateLabel: "Ahead",
    stage: "What's next",
    title: "Building at the intersection",
    summary:
      "Connecting business, finance, technology and AI in projects with a reason to exist.",
    description:
      "The direction is to keep building at that intersection: practical projects that test what I am learning and show what I can do. The destination is still open. The next step is more building, better questions and honest notes on what works.",
  },
];

/** Formats the period shown in the sticky preview, accordion and no-JS list. */
export function getJourneyPeriod(entry: JourneyEntry): string {
  if (entry.dateLabel) return entry.dateLabel;
  if (!entry.startDate) return "";

  const end = entry.ongoing ? "Present" : entry.endDate;
  return end ? `${entry.startDate} — ${end}` : entry.startDate;
}
