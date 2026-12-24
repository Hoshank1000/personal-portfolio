/**
 * Renders the editable SVG art studies in /artwork into optimised WebP plates
 * for the "Beyond the screen" section.
 *
 * Usage:
 *   npm run artwork
 *
 * Requires sharp (already present as part of the Next.js toolchain). If it is
 * ever missing, install it with: npm install --save-dev sharp
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const artworkDir = path.join(root, "artwork");
const outputDir = path.join(root, "public", "images");

/** Keep these dimensions in sync with src/data/beyond.ts. */
const plates = [
  {
    input: "beyond-structure.svg",
    output: "beyond-structure.webp",
    width: 1200,
    height: 1500,
  },
  {
    input: "beyond-ascent.svg",
    output: "beyond-ascent.webp",
    width: 1600,
    height: 1000,
  },
  {
    input: "beyond-interlude.svg",
    output: "beyond-interlude.webp",
    width: 1400,
    height: 1050,
  },
];

await mkdir(outputDir, { recursive: true });

for (const plate of plates) {
  const source = path.join(artworkDir, plate.input);
  const target = path.join(outputDir, plate.output);

  const info = await sharp(source, { density: 144 })
    .resize(plate.width, plate.height, { fit: "cover" })
    .webp({ quality: 86, effort: 6 })
    .toFile(target);

  console.log(
    `${plate.output} — ${info.width}x${info.height}, ${(info.size / 1024).toFixed(1)} kB`,
  );
}
