/**
 * SECTION REGISTRY
 * ----------------
 * Single source of truth for every homepage section: its DOM id, section
 * number, editorial label, navbar entry and landmark name. The homepage order
 * is the order of this array.
 *
 * - `number`: two-digit number for numbered chapters, or `null` for unnumbered
 *   bands (Skills, Four themes). Numbered chapters must run 01, 02, 03… in
 *   order; the validator enforces this.
 * - `label`: eyebrow label passed to <SectionHeading> (or the band label).
 * - `navLabel`: text shown in the header navigation. Required when `inNav` is
 *   true; can be left `null` for sections that never appear in the nav.
 * - `inNav`: whether the section is listed in the desktop/mobile navigation
 *   and watched for the active-link indicator.
 * - `ariaLabel`: accessible name for the <section> landmark.
 *
 * To add a section: add an entry here in the desired order, add its component
 * to the map in src/app/page.tsx, and use `getSection("id")` inside the
 * component. `sectionHref("id")` builds the "/#id" link used everywhere else.
 */

export type SectionDefinition = {
  readonly id: string;
  readonly number: string | null;
  readonly label: string;
  readonly navLabel: string | null;
  readonly inNav: boolean;
  readonly ariaLabel: string;
};

export const sections = [
  {
    id: "home",
    number: "01",
    label: "Home",
    navLabel: "Home",
    inNav: true,
    ariaLabel: "Introduction",
  },
  {
    id: "about",
    number: "02",
    label: "About",
    navLabel: "About",
    inNav: true,
    ariaLabel: "About",
  },
  {
    id: "explore",
    number: "03",
    label: "Explore",
    navLabel: "Explore",
    inNav: true,
    ariaLabel: "Areas of interest",
  },
  {
    id: "skills",
    number: null,
    label: "Skills",
    navLabel: "Skills",
    inNav: false,
    ariaLabel: "Skills and tools",
  },
  {
    id: "work",
    number: "04",
    label: "Selected work",
    navLabel: "Work",
    inNav: true,
    ariaLabel: "Selected work",
  },
  {
    id: "journey",
    number: "05",
    label: "My journey",
    navLabel: "Journey",
    inNav: true,
    ariaLabel: "My journey",
  },
  {
    id: "themes",
    number: null,
    label: "Four themes",
    navLabel: null,
    inNav: false,
    ariaLabel: "Four working themes",
  },
  {
    id: "beyond",
    number: "06",
    label: "Beyond the screen",
    navLabel: null,
    inNav: false,
    ariaLabel: "Beyond the screen",
  },
  {
    id: "contact",
    number: "07",
    label: "Get in touch",
    navLabel: "Contact",
    inNav: true,
    ariaLabel: "Contact",
  },
] as const satisfies readonly SectionDefinition[];

export type SectionId = (typeof sections)[number]["id"];

export type NavSection = {
  id: SectionId;
  label: string;
};

// Widened view used for runtime filtering; the literal tuple above keeps
// SectionId exact, but `.filter` on it narrows entries too aggressively.
const sectionList: readonly SectionDefinition[] = sections;

/** Sections shown in the navigation, in registry order. */
export const navSections: NavSection[] = sectionList
  .filter((section) => section.inNav)
  .map((section) => ({
    id: section.id as SectionId,
    label: section.navLabel ?? section.label,
  }));

/** Section ids watched by the navbar to decide which link is active. */
export const navSectionIds: string[] = navSections.map((section) => section.id);

/** Numbered chapters in registry order; used for the hero "01 / 07" count. */
export const numberedSections = sections.filter(
  (section): section is Extract<(typeof sections)[number], { number: string }> =>
    section.number !== null,
);

/** Returns the registry entry for a section id, or throws during development. */
export function getSection(id: SectionId) {
  const section = sections.find((item) => item.id === id);
  if (!section) {
    throw new Error(`Unknown section id "${id}". Add it to src/data/sections.ts.`);
  }
  return section;
}

/** Builds the homepage link for a section, e.g. sectionHref("work") → "/#work". */
export function sectionHref(id: SectionId): string {
  return `/#${id}`;
}
