/**
 * AREAS OF INTEREST ("Explore" section)
 * -------------------------------------
 * Three lenses on the same multidisciplinary identity — not claims of mastery.
 * Every card uses the same structure: `description` says what draws you in,
 * `areas` lists specific topics, and `visual` selects the original illustration
 * drawn in Interests.tsx. Card numbers ("01", "02"…) are derived from array
 * order in the component, so adding, removing or reordering entries needs no
 * manual renumbering.
 */

export const interestVisuals = ["stack", "network", "ledger"] as const;

export type Interest = {
  title: string;
  kicker: string;
  description: string;
  areas: string[];
  visual: (typeof interestVisuals)[number];
};

export const interests: Interest[] = [
  {
    title: "Technology",
    kicker: "Build to understand",
    description:
      "I'm learning how software, websites and digital products are actually made — not to claim specialist status, but so I can test ideas in a browser instead of only on paper.",
    areas: [
      "Web development",
      "Product & interface design",
      "Prototyping tools",
      "Emerging technology",
    ],
    visual: "stack",
  },
  {
    title: "AI & Systems",
    kicker: "Look for leverage",
    description:
      "I'm curious about where AI is genuinely useful, how workflows fit together and how small improvements to a process can compound over time.",
    areas: [
      "Applied AI tools",
      "Automation & workflows",
      "Systems thinking",
      "Data & decision-making",
    ],
    visual: "network",
  },
  {
    title: "Business",
    kicker: "Follow the value",
    description:
      "I want to understand how businesses create value, how money moves through them and what separates an idea that sounds good from one that works.",
    areas: [
      "Business models & strategy",
      "Finance & capital",
      "Operations & processes",
      "Entrepreneurship",
    ],
    visual: "ledger",
  },
];
