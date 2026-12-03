// One Sentence, One Unpopular Truth — make.fun entry.
//
// Writes a single brutally honest, slightly unpopular truth about work to
// /output/entry.txt. The gate requires UTF-8 text of 1-200 characters, not
// only whitespace, exactly one sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Your boss will forget a year of overtime but never forget the one afternoon you left early.";

const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Exactly one sentence: one terminal period, no other sentence-ending
  // punctuation, no newline.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error(
      `entry must be exactly one sentence, found ${terminators} terminator(s)`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  validateEntry(SENTENCE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");

  // Read back and verify what actually landed on disk, byte for byte.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== SENTENCE) {
    throw new Error(
      `read-back mismatch: disk holds ${JSON.stringify(written)}, expected ${JSON.stringify(SENTENCE)}`,
    );
  }
  validateEntry(written);
  console.log(
    `Wrote ${OUTPUT_PATH}: ${[...written].length} characters, 1 sentence.`,
  );
  console.log(written);
}

main();
