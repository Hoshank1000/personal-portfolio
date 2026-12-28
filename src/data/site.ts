/**
 * GLOBAL SITE CONTENT
 * -------------------
 * This is the first file to edit when making the site yours.
 * Replace the placeholder name, email, location, profile links and copy below.
 * Layout and styling live in components — words live here.
 */

import { sectionHref } from "@/data/sections";

/** Optional portrait for the About section. Defaults to null (no image). */
export type AboutPortrait = {
  /** Local path under /public, e.g. "/images/portrait.webp". */
  src: string;
  /** Describe the person and context in the image. Required when set. */
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type SocialLink = {
  id: "email" | "linkedin" | "github";
  label: string;
  value: string;
  href: string;
  /** Open in a new tab. Email links stay in the current tab. */
  external: boolean;
  /**
   * True while this is an honest placeholder (no real profile URL yet).
   * Contact renders placeholder rows without a link, clearly labelled, so
   * nothing pretends to be a working profile. Set `href` to your real URL and
   * remove `placeholder` when the profile exists.
   */
  placeholder?: boolean;
};

export const siteConfig = {
  /** Shown in metadata, the footer and the introduction. */
  name: "Hoshank",
  /** Wordmark shown in the navigation and footer. */
  wordmark: "Hoshank",
  /** Replace with your real domain before deploying. */
  siteUrl: "https://yourdomain.com",
  email: "hello@yourdomain.com",
  location: "Your City, Country",
  description:
    "The personal portfolio of Hoshank — a multidisciplinary learner exploring the intersection of business, finance, technology, AI, creativity and entrepreneurship through practical projects.",

  hero: {
    eyebrow: "Portfolio / Vol. 01",
    /** Each item becomes one masked line in the hero headline. */
    headlineLines: ["I TURN", "IDEAS INTO", "REALITY."],
    secondaryLine: "ONE SYSTEM AT A TIME.",
    body: "I'm a multidisciplinary learner exploring the overlap of business, finance, technology, creativity and AI — studying how systems work, how value is created and how ideas become practical projects.",
    primaryCta: { label: "Explore my world", href: sectionHref("about") },
    secondaryCta: { label: "View my work", href: sectionHref("work") },
    visual: {
      figure: "Fig. 01",
      title: "The Threshold",
      meta: "Study in metal / 2026",
      fallbackNote: "Abstract form · procedural study",
    },
  },

  status: {
    label: "Open to conversations",
    shortLabel: "Learning in public",
    note: "Learning across business, finance, technology and AI — and documenting what I build.",
  },

  about: {
    /**
     * Optional portrait, shown above the About paragraphs on the right column.
     * Leave as null until you have a real image; no stock or generated image
     * is supplied. When set, add the file under /public and fill in `alt`,
     * `width` and `height` (see README).
     */
    portrait: null as AboutPortrait | null,
    /*
     * Six short paragraphs: curiosity and how things work, the intersection of
     * interests, exploring beyond one discipline, approach, and documenting the
     * process. "{name}" is replaced with siteConfig.name.
     */
    paragraphs: [
      "I'm interested in how things work, why they work, and how they can be made better.",
      "My interests sit at the intersection of business, finance, technology and creative thinking. Different fields, but connected by one curiosity: understanding how ideas turn into systems, how decisions shape outcomes, and how something can be built from an initial thought.",
      "I like exploring beyond a single discipline. I study business and finance, experiment with technology, explore new ways of thinking, and look for opportunities to turn what I learn into something practical.",
      "My approach is simple: stay curious, question assumptions, understand the fundamentals, experiment, and keep improving.",
      "I'm not here to present a finished version of myself. I'm here to document the process of becoming more capable, one idea, one experiment and one system at a time.",
      "This is a space for what I'm learning, what I'm exploring, and what I'm building along the way.",
    ],
    currentFocus: [
      "Business models & finance fundamentals",
      "Practical AI & automation",
      "Web development & digital products",
      "Small experiments that test an idea",
    ],
    sideNote: "Curiosity that turns into capability.",
  },

  contact: {
    headlineLines: ["LET'S MAKE", "SOMETHING", "MATTER."],
    body: "Open to interesting conversations, collaborations and opportunities.",
    ctaLabel: "Say hello",
    note: "No pitch needed. Tell me what you're working on, what you're curious about, or just say hello — a few honest lines are enough.",
  },

  /**
   * Contact rows. The email is a mailto link; the LinkedIn and GitHub rows are
   * marked `placeholder` with no real URL yet, so they render as clearly
   * labelled, non-clickable rows instead of fake profiles. To activate one,
   * replace `value` and `href` with your real profile and delete `placeholder`.
   */
  socials: [
    {
      id: "email",
      label: "Email",
      value: "hello@yourdomain.com",
      href: "mailto:hello@yourdomain.com",
      external: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "Add your profile URL",
      href: "",
      external: true,
      placeholder: true,
    },
    {
      id: "github",
      label: "GitHub",
      value: "Add your profile URL",
      href: "",
      external: true,
      placeholder: true,
    },
  ] satisfies SocialLink[],
} as const;
