import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "For one low price you get ice that never melts, never cracks, and never asks why you are standing on it in the middle of the night.";

// Self-check: the sealed gate is 1-199 characters, exactly one sentence.
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry is ${LINE.length} chars, gate is 1-199`);
}
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly one sentence, got ${sentences.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
