/**
 * SKILLS
 * ------
 * An honest, plain-language snapshot of what you are learning and using.
 * Stages are deliberately simple: no percentages, stars, bars or proficiency
 * scores. Add real skills only — the categories below ship empty and the
 * Skills section stays hidden until at least one skill is added.
 *
 * To add a skill, put an object inside the matching category's `skills` array:
 *   { name: "Spreadsheet modelling", stage: "learning", note: "Optional context." }
 *
 * When you are ready to show the section in the navbar, set `inNav: true` on
 * the "skills" entry in src/data/sections.ts.
 */

export const skillStageLabels = {
  learning: "Learning",
  practising: "Practising",
  "using-regularly": "Using regularly",
} as const;

export type SkillStage = keyof typeof skillStageLabels;

export type Skill = {
  name: string;
  stage: SkillStage;
  /** Optional short, specific context (for example where you use it). */
  note?: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  description?: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "technology",
    title: "Technology",
    description: "Software, interfaces and digital products.",
    skills: [],
  },
  {
    id: "ai-systems",
    title: "AI & Systems",
    description: "Practical AI, automation and systems thinking.",
    skills: [],
  },
  {
    id: "business-finance",
    title: "Business & Finance",
    description: "Business models, finance and operations.",
    skills: [],
  },
];
