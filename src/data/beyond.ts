/**
 * BEYOND THE SCREEN
 * -----------------
 * The creative, experimental side beyond formal work and study.
 *
 * The three plates are original abstract monochrome studies drawn as SVG for
 * this site (sources live in /artwork) — not stock photos and not pretend
 * personal snapshots. Swap the files in /public/images, or edit the SVGs and
 * run `npm run artwork`, then update the captions and alt text in your voice.
 *
 * No hobbies or personal interests are invented here. When you want to add
 * your own off-screen activities, add a small data array and a list to
 * BeyondScreen.tsx — the layout is ready for it.
 */

export type BeyondPlate = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type BeyondNote = {
  /** Short mono label, e.g. "Medium". */
  label: string;
  title: string;
  text: string;
};

export const beyondPlates: BeyondPlate[] = [
  {
    src: "/images/beyond-structure.webp",
    alt: "Abstract black-and-white architectural study of a concrete monolith cut by a shaft of light.",
    caption: "Structure — weight, line and light.",
    width: 1200,
    height: 1500,
  },
  {
    src: "/images/beyond-ascent.webp",
    alt: "Abstract black-and-white study of receding architectural steps and planes.",
    caption: "Ascent — progress, one plane at a time.",
    width: 1600,
    height: 1000,
  },
  {
    src: "/images/beyond-interlude.webp",
    alt: "Abstract black-and-white study of a curved arch opening onto a bright horizon.",
    caption: "Interlude — an opening toward the next idea.",
    width: 1400,
    height: 1050,
  },
];

/**
 * Three facts about how the plates were made. These describe the actual
 * artwork on this site — replace them if you swap in your own work.
 */
export const beyondNotes: BeyondNote[] = [
  {
    label: "Medium",
    title: "Drawn in code, not downloaded",
    text: "Every plate is an original vector composition built for this site — no stock photography and no generated imagery. The editable sources live in the project.",
  },
  {
    label: "Palette",
    title: "One colour, many greys",
    text: "The studies stay monochrome on purpose. With no colour to lean on, weight, light and negative space have to carry the image.",
  },
  {
    label: "Status",
    title: "A series, not a statement",
    text: "These are experiments with form rather than a finished body of work. New plates will be added whenever an idea about structure or light needs testing.",
  },
];
