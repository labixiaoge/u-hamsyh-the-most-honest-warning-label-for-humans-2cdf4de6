// The Most Honest Warning Label for Humans — make.fun entry.
//
// Writes one warning label for the box of a human being to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// The label is a fixed, hand-written sentence: no randomness, no network,
// no input files, so every run produces byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label. One sentence, 17 words, 105 characters, warning-label voice:
// a product defect ("this unit"), a truth almost everyone recognises in
// themselves (putting everything off until the last minute), and a double
// twist — it does the thing brilliantly, and learns nothing from it.
const LABEL: string =
  "WARNING: This unit puts everything off until the last minute, then does it brilliantly and learns nothing.";

const MAX_WORDS: number = 25;
const MAX_CHARS: number = 180;

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  if (!text || text !== text.trim()) {
    throw new Error("label must be non-empty with no leading/trailing space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("label must be a single line");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`label is ${text.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (wordCount(text) > MAX_WORDS) {
    throw new Error(`label is ${wordCount(text)} words, over ${MAX_WORDS}`);
  }
  if (text.includes("http://") || text.includes("https://") || text.includes("www.")) {
    throw new Error("label must contain no links");
  }
  // One sentence: no sentence break inside the text.
  for (const sep of [". ", "! ", "? "]) {
    if (text.includes(sep)) {
      throw new Error(`label must be one sentence (found ${JSON.stringify(sep)} inside)`);
    }
  }
}

function main(): void {
  validate(LABEL);
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path: string = join(outDir, "entry.txt");
  writeFileSync(path, LABEL + "\n", { encoding: "utf-8" });
  // The grader reads /output as another user: the file must be world-readable.
  chmodSync(path, 0o644);
  // The program's only output: the label itself.
  console.log(LABEL);
}

main();
