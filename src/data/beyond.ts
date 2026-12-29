/**
 * BEYOND THE SCREEN
 * -----------------
 * Hoshank's personality outside formal education, work and professional
 * interests: movement, spontaneous curiosity, relationships and solitude.
 *
 * The three plates are original abstract monochrome studies drawn as SVG for
 * this site (sources live in /artwork). They are the site's visual language,
 * not photographs of personal experiences — their captions describe the
 * compositions rather than implying they document real life.
 */

export type BeyondPlate = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type BeyondNote = {
  /** Central theme, e.g. "The Discipline of Movement". */
  label: string;
  title: string;
  text: string;
};

export const beyondPlates: BeyondPlate[] = [
  {
    src: "/images/beyond-structure.webp",
    alt: "Abstract black-and-white architectural study of a concrete monolith cut by a shaft of light.",
    caption: "Structure and light.",
    width: 1200,
    height: 1500,
  },
  {
    src: "/images/beyond-ascent.webp",
    alt: "Abstract black-and-white study of receding architectural steps and planes.",
    caption: "Steps and repetition.",
    width: 1600,
    height: 1000,
  },
  {
    src: "/images/beyond-interlude.webp",
    alt: "Abstract black-and-white study of a curved arch opening onto a bright horizon.",
    caption: "Arch and horizon.",
    width: 1400,
    height: 1050,
  },
];

/**
 * Three personal themes shown beneath the plates. The first two use one
 * paragraph; the third separates its two thoughts with a blank line.
 */
export const beyondNotes: BeyondNote[] = [
  {
    label: "The Discipline of Movement",
    title: "Learning to Face What Intimidates Me",
    text: "I'm drawn to MMA for more than the physical challenge. There's something about training that brings my attention into the present and gives my mind a sense of focus. I want to become more capable, face the things that once made me hesitant, and build the confidence to protect myself and the people I love. For me, it's as much an internal challenge as a physical one.",
  },
  {
    label: "Curiosity Without a Schedule",
    title: "Following the Things That Interest Me",
    text: "I've always enjoyed discovering new things, but what interests me most is understanding them. I like exploring how things work, connecting ideas and going down unexpected rabbit holes. Sometimes that curiosity takes me towards a new subject, sometimes a spontaneous run or an unplanned trip. Music is another part of it. I love how deeply it can influence the way someone feels, and learning to play the guitar is something I'd like to explore further.",
  },
  {
    label: "The People, the Quiet, and Everything Between",
    title: "Being Completely Myself",
    text: "Some of my favourite moments are spent with people I trust, people around whom I never have to pretend to be someone else. I value the honesty, the conversations and the simple joy of being present with them.\n\nI value solitude just as much. I used to journal by writing down the problems I was facing, examining where I stood mentally, physically and emotionally, and thinking about the person I wanted to become. Stepping back and looking at my own life from a third-person perspective helped me understand situations beyond the emotions of the moment. For me, solitude is a way of finding clarity, not escaping the world.",
  },
];
