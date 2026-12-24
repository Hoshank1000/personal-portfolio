import type { Metadata } from "next";
import type { ComponentType } from "react";
import { About } from "@/components/sections/About";
import { BeyondScreen } from "@/components/sections/BeyondScreen";
import { Contact } from "@/components/sections/Contact";
import { FourThemes } from "@/components/sections/FourThemes";
import { Hero } from "@/components/sections/Hero";
import { Interests } from "@/components/sections/Interests";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { sections, type SectionId } from "@/data/sections";
import { siteConfig } from "@/data/site";

const pageTitle = `${siteConfig.name} — I turn ideas into reality`;
const shareImage = {
  url: "/images/project-portfolio.webp",
  width: 1440,
  height: 900,
  alt: `The dark hero section of ${siteConfig.name}'s portfolio, showing an abstract metallic sculpture.`,
};

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${siteConfig.name} — Portfolio`,
    title: pageTitle,
    description: siteConfig.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: siteConfig.description,
    images: [shareImage.url],
  },
};

/** Structured data helps search engines understand whose site this is. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  email: `mailto:${siteConfig.email}`,
  description: siteConfig.description,
  knowsAbout: [
    "Technology",
    "Artificial Intelligence",
    "Automation",
    "Systems Thinking",
    "Business",
  ],
};

/**
 * Every section id in the registry maps to exactly one component. TypeScript's
 * Record<SectionId, …> makes a missing or unknown section a compile-time error.
 */
const sectionComponents: Record<SectionId, ComponentType> = {
  home: Hero,
  about: About,
  explore: Interests,
  skills: Skills,
  work: Projects,
  journey: Journey,
  themes: FourThemes,
  beyond: BeyondScreen,
  contact: Contact,
};

/**
 * HOMEPAGE
 * --------
 * Rendered in the order defined by src/data/sections.ts. Each section owns its
 * own layout; shared spacing and colour tokens keep them part of the same
 * film. Skills renders nothing while its categories are empty, so it creates
 * no section, spacing or navigation entry until real skills are added.
 */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify output is escaped for safe inline embedding.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />

      {sections.map((section) => {
        const SectionComponent = sectionComponents[section.id];
        return <SectionComponent key={section.id} />;
      })}
    </>
  );
}
