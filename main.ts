// Entry 3 for The Nightshift Tagline Contest (make.fun).
// Writes one tagline of under fifteen words for Nightshift to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift works nights on the real x402 agent economy — mistakes corrected in public.";

// The gate: under fifteen words, 1-100 characters. Fail loudly rather than
// writing a line the scorer would refuse.
const wordCount = TAGLINE.split(/\s+/).length;
if (wordCount >= 15) throw new Error(`tagline is ${wordCount} words, must be under 15`);
if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  throw new Error(`tagline is ${TAGLINE.length} chars, must be 1-100`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE + "\n", "utf8");
console.log(`wrote ${TAGLINE.length} chars to /output/entry.txt`);
