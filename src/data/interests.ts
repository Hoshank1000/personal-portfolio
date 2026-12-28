/**
 * AREAS OF INTEREST ("Explore" section)
 * -------------------------------------
 * Four lenses on the same multidisciplinary identity — not claims of mastery.
 * Every card uses the same structure: `description` says what draws you in,
 * `areas` lists specific topics, and `visual` selects the original illustration
 * drawn in Interests.tsx. Card numbers ("01", "02"…) are derived from array
 * order in the component, so adding, removing or reordering entries needs no
 * manual renumbering.
 */

export const interestVisuals = ["stack", "network", "ledger", "pulse"] as const;

export type Interest = {
  title: string;
  kicker: string;
  description: string;
  areas: string[];
  visual: (typeof interestVisuals)[number];
};

export const interests: Interest[] = [
  {
    title: "Business & Strategy",
    kicker: "Follow how decisions work",
    description:
      "I'm interested in how organisations make decisions, coordinate people and turn a direction into action. I want to understand the systems behind everyday operations, why some strategies hold up and how an idea becomes something that runs.",
    areas: [
      "Business operations",
      "Management & organisations",
      "Strategy & decision-making",
      "Entrepreneurship",
    ],
    visual: "network",
  },
  {
    title: "Finance & Wealth",
    kicker: "Learn how money works",
    description:
      "I want to understand money from the fundamentals: how markets work, how assets are valued and how wealth is built over time. I'm less interested in shortcuts than in how financial decisions shape what people and businesses can do.",
    areas: [
      "Financial literacy",
      "Investing & markets",
      "Assets & wealth creation",
      "Money & risk",
    ],
    visual: "ledger",
  },
  {
    title: "Technology & Innovation",
    kicker: "Build to understand",
    description:
      "I'm learning how software and digital products are made, and how AI and emerging tools change what one person can build. I'm most interested in testing ideas by making something real — a website, a prototype or an automated workflow — and seeing what that process teaches.",
    areas: [
      "Software development",
      "AI & emerging tools",
      "Automation & workflows",
      "Digital products",
    ],
    visual: "stack",
  },
  {
    title: "Human Performance",
    kicker: "Study how people improve",
    description:
      "I'm interested in the habits and systems behind personal progress: fitness, discipline, focus and the psychology of learning. I want to understand how people build routines that last, keep going when motivation fades and improve a little at a time.",
    areas: [
      "Fitness & discipline",
      "Learning & psychology",
      "Personal development",
      "Habits & consistency",
    ],
    visual: "pulse",
  },
];
