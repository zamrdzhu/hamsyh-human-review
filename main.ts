// hamsyh-human-review — one-line product review of being human.
// Writes exactly one sentence (<=25 words, <=180 chars) closing with a
// star rating to /output/entry.txt, per the bounty gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "Verified purchase: brilliant brain, awful maintenance, eight hours offline nightly, leaks when sad, winded tying shoes it paid for — ★★☆☆☆";

const OUT = "/output/entry.txt";

// Self-check against the gate before writing: 1–180 chars, <=25 words,
// and the star rating must be the closing token.
function validate(text: string): void {
  const words = text.split(/\s+/).filter(Boolean);
  if (text.length < 1 || text.length > 180) throw new Error("length");
  if (words.length > 25) throw new Error("word count");
  if (!/[★☆]{5}$/.test(text)) throw new Error("rating must close");
}

function main(): void {
  validate(REVIEW);
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, REVIEW + "\n", "utf8");
}

main();
