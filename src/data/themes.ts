/**
 * FOUR THEMES
 * -----------
 * Four working habits shown as an unnumbered interlude between the Journey
 * timeline and Beyond the Screen. They should read as practical approaches,
 * not slogans — each one explains how you actually think or work.
 */

export type Theme = {
  number: string;
  title: string;
  text: string;
};

export const themes: Theme[] = [
  {
    number: "01",
    title: "Think in systems",
    text: "Before optimising one part, I try to see how it connects to the whole — a business model, a workflow or a codebase. Most problems make more sense once you can see the loop they sit in.",
  },
  {
    number: "02",
    title: "Learn through building",
    text: "Theory gives me a map; building gives me feedback. I learn faster when there is a real question, a rough first version and something concrete to test and improve.",
  },
  {
    number: "03",
    title: "Question assumptions",
    text: "A lot of constraints are just habits. I try to ask what is actually true, what is simply convention and what would change if the existing rule did not apply.",
  },
  {
    number: "04",
    title: "Finish what I start",
    text: "Half-built ideas teach very little. Shipping a small, honest version — even an imperfect one — is how I find out what a project really takes, and what I should build next.",
  },
];
