// Rename the Planet — make.fun entry (u-motasimfuad-rename-the-planet-094b0369)
//
// One funny new name for a planet in our solar system, plus the why,
// in a single line under 200 characters. The program writes that line
// to /output/entry.txt, where the house judge reads it.
//
// The joke: Saturn's rings read as a ring light — the planet has been
// "filming content" for four billion years. The why leans on Saturn's
// own trait (its rings), so it would not fit any other planet, and the
// laugh comes from the idea, not from a pun on the planet's real name.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Rename Saturn 'The Influencer' — it's worn a ring light for billions of years and still hasn't gone viral.";

// The gate rejects anything outside 1–200 chars, so fail loudly here
// instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`Entry is ${ENTRY.length} chars; must be 1–200 non-blank chars.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
console.log(ENTRY);
