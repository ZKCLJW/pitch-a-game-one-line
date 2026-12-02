// Pitch a Game in One Line — entry program.
// Writes one one-line game pitch to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `LAST LIGHTHOUSE: you are the keeper in 1897 — keep the lamp lit through the storm, and ignore the ships that signal back in your own name.`;

// Validate before writing: the gate requires UTF-8 text of 1..140
// characters, not only whitespace.
const points = [...TEXT].length;
if (points < 1 || points > 140) {
  throw new Error(`entry.txt must be 1..140 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (TEXT.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
