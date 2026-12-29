/**
 * CONTENT VALIDATION
 * ------------------
 * Lightweight checks for the typed data in src/data. Called once from the
 * server-only root layout, so invalid content fails both `next dev` and
 * `next build` with a clear list of problems instead of a broken page.
 *
 * Deliberately conservative: it inspects content data and the section registry
 * only. It does not scan JSX/TSX source code for anchor tags — links rendered
 * by components come from the registry and data checked here.
 *
 * This module uses node:fs and must only be imported from server components.
 */

import { statSync } from "node:fs";
import { isAbsolute, relative, resolve } from "node:path";
import { beyondNotes, beyondPlates } from "@/data/beyond";
import { interests, interestVisuals } from "@/data/interests";
import { journeyEntries, journeyKinds } from "@/data/journey";
import { projects, projectStatuses } from "@/data/projects";
import { sections, type SectionDefinition } from "@/data/sections";
import { siteConfig, type SocialLink } from "@/data/site";
import { skillCategories, skillStageLabels } from "@/data/skills";
import { themes } from "@/data/themes";

const publicDir = resolve(process.cwd(), "public");
// Widened views: the data ships as literal `as const` tuples, so validating
// through plain typed arrays keeps the checks honest for future edits and
// editable placeholders instead of letting TypeScript skip dead branches.
const sectionList: readonly SectionDefinition[] = sections;
const heroHeadlineLines: readonly string[] = siteConfig.hero.headlineLines;
const contactHeadlineLines: readonly string[] = siteConfig.contact.headlineLines;
const socialList: readonly SocialLink[] = siteConfig.socials;
const sectionIds = new Set<string>(sectionList.map((section) => section.id));
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAILTO_PATTERN = /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SECTION_NUMBER_PATTERN = /^\d{2}$/;

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function checkString(value: unknown, label: string, errors: string[]): void {
  if (!isNonEmptyString(value)) {
    errors.push(`${label} must be a non-empty string.`);
  }
}

function checkOptionalString(
  value: unknown,
  label: string,
  errors: string[],
): void {
  if (value !== undefined && !isNonEmptyString(value)) {
    errors.push(`${label} must be a non-empty string when provided.`);
  }
}

function checkStringList(
  value: unknown,
  label: string,
  errors: string[],
  options: { unique?: boolean } = {},
): void {
  if (!Array.isArray(value) || value.length === 0) {
    errors.push(`${label} must be a non-empty array when provided.`);
    return;
  }

  const seen = new Set<string>();
  value.forEach((item, index) => {
    if (!isNonEmptyString(item)) {
      errors.push(`${label}[${index}] must be a non-empty string.`);
      return;
    }

    if (options.unique) {
      const key = item.trim().toLowerCase();
      if (seen.has(key)) {
        errors.push(`${label} contains a duplicate value: "${item}".`);
      }
      seen.add(key);
    }
  });
}

function checkNotes(value: unknown, label: string, errors: string[]): void {
  if (!Array.isArray(value) || value.length === 0) {
    errors.push(`${label} must be a non-empty array when provided.`);
    return;
  }

  value.forEach((note, index) => {
    if (typeof note !== "object" || note === null) {
      errors.push(`${label}[${index}] must be an object with "title" and "text".`);
      return;
    }

    const item = note as { title?: unknown; text?: unknown };
    checkString(item.title, `${label}[${index}].title`, errors);
    checkString(item.text, `${label}[${index}].text`, errors);
  });
}

function checkPositiveDimension(
  value: unknown,
  label: string,
  errors: string[],
): void {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    !Number.isInteger(value) ||
    value <= 0
  ) {
    errors.push(`${label} must be a positive whole number.`);
  }
}

function isHttpsUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.length > 0;
  } catch {
    return false;
  }
}

/** Checks an asset reference and confirms the file exists under /public. */
function checkAsset(src: unknown, label: string, errors: string[]): void {
  if (!isNonEmptyString(src)) {
    return; // Required-string checks report this separately.
  }

  if (
    !src.startsWith("/") ||
    src.startsWith("//") ||
    src.includes("\\") ||
    src.includes("..") ||
    /[?#]/.test(src)
  ) {
    errors.push(
      `${label} ("${src}") must be a local /public path such as "/images/example.webp".`,
    );
    return;
  }

  const absolute = resolve(publicDir, `.${src}`);
  const relativePath = relative(publicDir, absolute);
  if (relativePath.startsWith("..") || isAbsolute(relativePath)) {
    errors.push(`${label} ("${src}") must stay inside /public.`);
    return;
  }

  try {
    const info = statSync(absolute);
    if (!info.isFile() || info.size === 0) {
      errors.push(`${label} points to an empty or non-file asset: public${src}`);
    }
  } catch {
    errors.push(`${label} points to a missing asset: public${src}`);
  }
}

/**
 * Checks a link from content data: an https:// URL, a site-internal path, or
 * a section anchor ("/#work" or "#work") that must exist in the registry.
 */
function checkLink(value: unknown, label: string, errors: string[]): void {
  if (!isNonEmptyString(value)) {
    errors.push(`${label} must be a non-empty string.`);
    return;
  }

  const href = value.trim();

  if (isHttpsUrl(href)) {
    return;
  }

  if (href.startsWith("/#") || href.startsWith("#")) {
    const rawId = href.startsWith("/#") ? href.slice(2) : href.slice(1);
    const id = rawId.split("?")[0];
    if (!sectionIds.has(id)) {
      errors.push(
        `${label} ("${href}") references unknown section "#${id}".`,
      );
    }
    return;
  }

  if (href.startsWith("/") && !href.startsWith("//") && !/\s/.test(href)) {
    return;
  }

  errors.push(
    `${label} ("${href}") must be an https:// URL or a site path starting with "/".`,
  );
}

function validateSections(errors: string[]): void {
  if (sectionList.length === 0) {
    errors.push("src/data/sections.ts must define at least one section.");
    return;
  }

  const ids = new Set<string>();
  const numbers = new Set<string>();
  let expectedNumber = 1;

  sectionList.forEach((section, index) => {
    const label = `sections[${index}] ("${section.id}")`;

    if (!SLUG_PATTERN.test(section.id)) {
      errors.push(`${label}.id must be lowercase kebab-case.`);
    }
    if (ids.has(section.id)) {
      errors.push(`${label}.id is duplicated.`);
    }
    ids.add(section.id);

    checkString(section.label, `${label}.label`, errors);
    checkString(section.ariaLabel, `${label}.ariaLabel`, errors);

    if (section.inNav && !isNonEmptyString(section.navLabel)) {
      errors.push(`${label} is in the navigation, so navLabel is required.`);
    }
    if (!section.inNav && section.navLabel !== null) {
      checkOptionalString(section.navLabel, `${label}.navLabel`, errors);
    }

    if (section.number !== null) {
      if (!SECTION_NUMBER_PATTERN.test(section.number)) {
        errors.push(`${label}.number must be a two-digit string such as "02".`);
      } else {
        const expected = String(expectedNumber).padStart(2, "0");
        if (section.number !== expected) {
          errors.push(
            `${label}.number is "${section.number}" but should be "${expected}" so numbered sections run sequentially.`,
          );
        }
        expectedNumber += 1;
      }

      if (numbers.has(section.number)) {
        errors.push(`${label}.number "${section.number}" is duplicated.`);
      }
      numbers.add(section.number);
    }
  });

  if (!sectionList.some((section) => section.inNav)) {
    errors.push("At least one section must have inNav: true.");
  }
}

function validateProjects(errors: string[]): void {
  const slugs = new Set<string>();

  projects.forEach((project, index) => {
    const label = `projects[${index}] ("${project.slug || "no slug"}")`;

    checkString(project.slug, `${label}.slug`, errors);
    if (isNonEmptyString(project.slug)) {
      if (!SLUG_PATTERN.test(project.slug)) {
        errors.push(`${label}.slug must be lowercase kebab-case.`);
      }
      if (slugs.has(project.slug)) {
        errors.push(`${label}.slug "${project.slug}" is duplicated.`);
      }
      slugs.add(project.slug);
    }

    checkString(project.title, `${label}.title`, errors);
    checkString(project.category, `${label}.category`, errors);
    checkString(project.year, `${label}.year`, errors);
    checkString(project.overview, `${label}.overview`, errors);

    if (!(projectStatuses as readonly string[]).includes(project.status)) {
      errors.push(
        `${label}.status must be one of: ${projectStatuses.join(", ")}.`,
      );
    }

    checkOptionalString(project.role, `${label}.role`, errors);
    checkOptionalString(project.idea, `${label}.idea`, errors);
    checkOptionalString(project.challenge, `${label}.challenge`, errors);
    checkOptionalString(project.statusNote, `${label}.statusNote`, errors);
    checkOptionalString(project.repoNote, `${label}.repoNote`, errors);

    if (project.approach !== undefined) {
      checkStringList(project.approach, `${label}.approach`, errors);
    }
    if (project.designDecisions !== undefined) {
      checkNotes(project.designDecisions, `${label}.designDecisions`, errors);
    }
    if (project.learned !== undefined) {
      checkNotes(project.learned, `${label}.learned`, errors);
    }
    if (project.improvements !== undefined) {
      checkStringList(project.improvements, `${label}.improvements`, errors);
    }
    if (project.tools !== undefined) {
      checkStringList(project.tools, `${label}.tools`, errors, { unique: true });
    }
    if (project.tags !== undefined) {
      checkStringList(project.tags, `${label}.tags`, errors, { unique: true });
    }

    if (project.cover !== undefined) {
      const cover = project.cover;
      checkString(cover.src, `${label}.cover.src`, errors);
      checkAsset(cover.src, `${label}.cover.src`, errors);
      checkString(cover.alt, `${label}.cover.alt`, errors);
      checkPositiveDimension(cover.width, `${label}.cover.width`, errors);
      checkPositiveDimension(cover.height, `${label}.cover.height`, errors);
      checkOptionalString(cover.label, `${label}.cover.label`, errors);
      checkOptionalString(cover.caption, `${label}.cover.caption`, errors);
    }

    if (project.demoUrl !== undefined) {
      checkLink(project.demoUrl, `${label}.demoUrl`, errors);
    }
    if (project.repoUrl !== undefined) {
      checkLink(project.repoUrl, `${label}.repoUrl`, errors);
    }
    if (project.repoUrl !== undefined && project.repoNote !== undefined) {
      errors.push(`${label} must not set both repoUrl and repoNote.`);
    }
  });
}

function validateJourney(errors: string[]): void {
  if (journeyEntries.length === 0) {
    errors.push("src/data/journey.ts must contain at least one entry.");
    return;
  }

  const ids = new Set<string>();

  journeyEntries.forEach((entry, index) => {
    const label = `journeyEntries[${index}] ("${entry.id || "no id"}")`;

    checkString(entry.id, `${label}.id`, errors);
    if (isNonEmptyString(entry.id)) {
      if (!SLUG_PATTERN.test(entry.id)) {
        errors.push(`${label}.id must be lowercase kebab-case.`);
      }
      if (ids.has(entry.id)) {
        errors.push(`${label}.id "${entry.id}" is duplicated.`);
      }
      ids.add(entry.id);
    }

    if (!(journeyKinds as readonly string[]).includes(entry.kind)) {
      errors.push(
        `${label}.kind must be one of: ${journeyKinds.join(", ")}.`,
      );
    }

    checkString(entry.stage, `${label}.stage`, errors);
    checkString(entry.title, `${label}.title`, errors);
    checkString(entry.summary, `${label}.summary`, errors);
    checkOptionalString(entry.description, `${label}.description`, errors);

    checkOptionalString(entry.dateLabel, `${label}.dateLabel`, errors);
    checkOptionalString(entry.startDate, `${label}.startDate`, errors);
    checkOptionalString(entry.endDate, `${label}.endDate`, errors);
    checkOptionalString(entry.organisation, `${label}.organisation`, errors);
    checkOptionalString(entry.role, `${label}.role`, errors);

    const hasDateLabel = isNonEmptyString(entry.dateLabel);
    const hasStartDate = isNonEmptyString(entry.startDate);

    if (!hasDateLabel && !hasStartDate) {
      errors.push(`${label} needs dateLabel or startDate.`);
    }
    if (!hasStartDate && (entry.endDate !== undefined || entry.ongoing)) {
      errors.push(`${label} needs startDate when endDate or ongoing is set.`);
    }
    if (entry.ongoing && entry.endDate !== undefined) {
      errors.push(`${label} must not set both ongoing and endDate.`);
    }

    if (entry.highlights !== undefined) {
      checkStringList(entry.highlights, `${label}.highlights`, errors);
    }

    if (entry.links !== undefined) {
      if (!Array.isArray(entry.links) || entry.links.length === 0) {
        errors.push(`${label}.links must be a non-empty array when provided.`);
      } else {
        entry.links.forEach((link, linkIndex) => {
          checkString(
            link.label,
            `${label}.links[${linkIndex}].label`,
            errors,
          );
          checkLink(link.href, `${label}.links[${linkIndex}].href`, errors);
        });
      }
    }

    if (entry.placeholder) {
      const forbidden = [
        "organisation",
        "role",
        "startDate",
        "endDate",
        "ongoing",
        "links",
      ] as const;
      forbidden.forEach((key) => {
        if (entry[key] !== undefined) {
          errors.push(
            `${label} is a placeholder and must not set "${key}" until it is confirmed and placeholder is removed.`,
          );
        }
      });
    }
  });
}

function validateSkills(errors: string[]): void {
  const categoryIds = new Set<string>();

  skillCategories.forEach((category, index) => {
    const label = `skillCategories[${index}] ("${category.id || "no id"}")`;

    checkString(category.id, `${label}.id`, errors);
    if (isNonEmptyString(category.id)) {
      if (!SLUG_PATTERN.test(category.id)) {
        errors.push(`${label}.id must be lowercase kebab-case.`);
      }
      if (categoryIds.has(category.id)) {
        errors.push(`${label}.id "${category.id}" is duplicated.`);
      }
      categoryIds.add(category.id);
    }

    checkString(category.title, `${label}.title`, errors);
    checkOptionalString(category.description, `${label}.description`, errors);

    if (!Array.isArray(category.skills)) {
      errors.push(`${label}.skills must be an array (empty is allowed).`);
      return;
    }

    const names = new Set<string>();
    category.skills.forEach((skill, skillIndex) => {
      const skillLabel = `${label}.skills[${skillIndex}]`;

      checkString(skill.name, `${skillLabel}.name`, errors);
      if (isNonEmptyString(skill.name)) {
        const key = skill.name.trim().toLowerCase();
        if (names.has(key)) {
          errors.push(`${label} contains a duplicate skill: "${skill.name}".`);
        }
        names.add(key);
      }

      if (!Object.prototype.hasOwnProperty.call(skillStageLabels, skill.stage)) {
        errors.push(
          `${skillLabel}.stage must be one of: ${Object.keys(skillStageLabels).join(", ")}.`,
        );
      }
      checkOptionalString(skill.note, `${skillLabel}.note`, errors);
    });
  });
}

function validateInterests(errors: string[]): void {
  if (interests.length === 0) {
    errors.push("src/data/interests.ts must contain at least one interest.");
    return;
  }

  const titles = new Set<string>();
  const visuals = interestVisuals as readonly string[];

  interests.forEach((interest, index) => {
    const label = `interests[${index}] ("${interest.title || "no title"}")`;

    checkString(interest.title, `${label}.title`, errors);
    if (isNonEmptyString(interest.title)) {
      const key = interest.title.trim().toLowerCase();
      if (titles.has(key)) {
        errors.push(`interests contains a duplicate title: "${interest.title}".`);
      }
      titles.add(key);
    }

    checkString(interest.kicker, `${label}.kicker`, errors);
    checkString(interest.description, `${label}.description`, errors);
    checkStringList(interest.areas, `${label}.areas`, errors, { unique: true });

    if (!visuals.includes(interest.visual)) {
      errors.push(`${label}.visual must be one of: ${visuals.join(", ")}.`);
    }
  });
}

function validateThemes(errors: string[]): void {
  if (themes.length === 0) {
    errors.push("src/data/themes.ts must contain at least one theme.");
    return;
  }

  const numbers = new Set<string>();
  themes.forEach((theme, index) => {
    const label = `themes[${index}] ("${theme.title || "no title"}")`;

    checkString(theme.number, `${label}.number`, errors);
    if (isNonEmptyString(theme.number)) {
      if (numbers.has(theme.number)) {
        errors.push(`themes contains a duplicate number: "${theme.number}".`);
      }
      numbers.add(theme.number);
    }
    checkString(theme.title, `${label}.title`, errors);
    checkString(theme.text, `${label}.text`, errors);
  });
}

function validateBeyond(errors: string[]): void {
  if (beyondPlates.length === 0) {
    errors.push("src/data/beyond.ts must contain at least one art plate.");
  }
  if (beyondNotes.length === 0) {
    errors.push("src/data/beyond.ts must contain at least one note.");
  }

  const plateSources = new Set<string>();
  beyondPlates.forEach((plate, index) => {
    const label = `beyondPlates[${index}]`;

    checkString(plate.src, `${label}.src`, errors);
    checkAsset(plate.src, `${label}.src`, errors);
    if (isNonEmptyString(plate.src)) {
      if (plateSources.has(plate.src)) {
        errors.push(`beyondPlates contains a duplicate src: "${plate.src}".`);
      }
      plateSources.add(plate.src);
    }
    checkString(plate.alt, `${label}.alt`, errors);
    checkString(plate.caption, `${label}.caption`, errors);
    checkPositiveDimension(plate.width, `${label}.width`, errors);
    checkPositiveDimension(plate.height, `${label}.height`, errors);
  });

  beyondNotes.forEach((note, index) => {
    const label = `beyondNotes[${index}]`;

    checkString(note.label, `${label}.label`, errors);
    checkString(note.title, `${label}.title`, errors);
    checkString(note.text, `${label}.text`, errors);
  });
}

function validateSite(errors: string[]): void {
  checkString(siteConfig.name, "siteConfig.name", errors);
  checkString(siteConfig.wordmark, "siteConfig.wordmark", errors);
  checkString(siteConfig.description, "siteConfig.description", errors);

  if (!isHttpsUrl(siteConfig.siteUrl)) {
    errors.push("siteConfig.siteUrl must be a valid https:// URL.");
  }
  if (!EMAIL_PATTERN.test(siteConfig.email)) {
    errors.push("siteConfig.email must look like an email address.");
  }

  checkString(siteConfig.hero.eyebrow, "siteConfig.hero.eyebrow", errors);
  if (heroHeadlineLines.length === 0) {
    errors.push("siteConfig.hero.headlineLines must contain at least one line.");
  }
  heroHeadlineLines.forEach((line, index) => {
    checkString(line, `siteConfig.hero.headlineLines[${index}]`, errors);
  });
  checkString(siteConfig.hero.secondaryLine, "siteConfig.hero.secondaryLine", errors);
  checkString(siteConfig.hero.body, "siteConfig.hero.body", errors);

  const heroCtas = [
    { name: "primaryCta", cta: siteConfig.hero.primaryCta },
    { name: "secondaryCta", cta: siteConfig.hero.secondaryCta },
  ] as const;
  heroCtas.forEach(({ name, cta }) => {
    checkString(cta.label, `siteConfig.hero.${name}.label`, errors);
    checkLink(cta.href, `siteConfig.hero.${name}.href`, errors);
  });

  checkStringList(
    siteConfig.about.paragraphs,
    "siteConfig.about.paragraphs",
    errors,
  );
  checkStringList(
    siteConfig.about.currentFocus,
    "siteConfig.about.currentFocus",
    errors,
    { unique: true },
  );
  checkString(siteConfig.about.sideNote, "siteConfig.about.sideNote", errors);

  if (siteConfig.about.portrait !== null) {
    const portrait = siteConfig.about.portrait;
    checkString(portrait.src, "siteConfig.about.portrait.src", errors);
    checkAsset(portrait.src, "siteConfig.about.portrait.src", errors);
    checkString(portrait.alt, "siteConfig.about.portrait.alt", errors);
    checkPositiveDimension(
      portrait.width,
      "siteConfig.about.portrait.width",
      errors,
    );
    checkPositiveDimension(
      portrait.height,
      "siteConfig.about.portrait.height",
      errors,
    );
    checkOptionalString(
      portrait.caption,
      "siteConfig.about.portrait.caption",
      errors,
    );
  }

  if (contactHeadlineLines.length === 0) {
    errors.push("siteConfig.contact.headlineLines must contain at least one line.");
  }
  contactHeadlineLines.forEach((line, index) => {
    checkString(
      line,
      `siteConfig.contact.headlineLines[${index}]`,
      errors,
    );
  });
  checkString(siteConfig.contact.body, "siteConfig.contact.body", errors);
  checkString(siteConfig.contact.ctaLabel, "siteConfig.contact.ctaLabel", errors);
  checkString(siteConfig.contact.note, "siteConfig.contact.note", errors);

  if (socialList.length === 0) {
    errors.push("siteConfig.socials must contain at least one row.");
  }

  const socialIds = new Set<string>();
  socialList.forEach((social, index) => {
    const label = `siteConfig.socials[${index}] ("${social.id}")`;

    if (socialIds.has(social.id)) {
      errors.push(`${label}.id is duplicated.`);
    }
    socialIds.add(social.id);

    checkString(social.label, `${label}.label`, errors);
    checkString(social.value, `${label}.value`, errors);

    if (social.placeholder) {
      if (social.href !== "") {
        errors.push(
          `${label}.href must stay empty while placeholder is true; remove placeholder once the real profile exists.`,
        );
      }
      return;
    }

    if (social.id === "email") {
      const mailtoHref = `mailto:${siteConfig.email}`;
      const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${siteConfig.email}`;

      if (social.href.startsWith("mailto:")) {
        if (!MAILTO_PATTERN.test(social.href)) {
          errors.push(`${label}.href must be a valid mailto: link.`);
        } else if (social.href !== mailtoHref) {
          errors.push(`${label}.href must match "${mailtoHref}".`);
        }
      } else if (social.href !== gmailComposeHref) {
        errors.push(
          `${label}.href must be "${mailtoHref}" or the exact Gmail compose link "${gmailComposeHref}".`,
        );
      }

      if (social.value !== siteConfig.email) {
        errors.push(`${label}.value must match siteConfig.email.`);
      }
    } else if (!isHttpsUrl(social.href)) {
      errors.push(`${label}.href must be a valid https:// URL.`);
    }
  });
}

/**
 * Validates all content data and throws one aggregated, readable error if
 * anything is wrong. Call this from server-only code (root layout).
 */
export function validateContent(): void {
  const errors: string[] = [];

  validateSections(errors);
  validateSite(errors);
  validateInterests(errors);
  validateSkills(errors);
  validateProjects(errors);
  validateJourney(errors);
  validateThemes(errors);
  validateBeyond(errors);

  if (errors.length > 0) {
    throw new Error(
      [
        `Content validation failed with ${errors.length} ${
          errors.length === 1 ? "issue" : "issues"
        }:`,
        ...errors.map((message) => `  - ${message}`),
      ].join("\n"),
    );
  }
}
