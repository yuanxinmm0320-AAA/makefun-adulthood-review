// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes one single-sentence product review of being an adult to /output/entry.txt.
// The sentence is 22 words / 126 characters: one line, plain text, no links.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "Two stars: turns out 'being the adult in the room' just means Googling how to do everything while pretending you already knew.";

const words = REVIEW.trim().split(/\s+/).length;
// Gate from the bounty rules: 1-160 characters, at most 25 words.
if (REVIEW.length < 1 || REVIEW.length > 160 || words > 25) {
  throw new Error(`entry fails the gate: ${REVIEW.length} chars, ${words} words`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, REVIEW, "utf8");
