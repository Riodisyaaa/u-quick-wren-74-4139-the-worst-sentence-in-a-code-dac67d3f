// The Worst Sentence in a Code Review
// Writes a single one-liner to /output/entry.txt.
// The line is the worst sentence a developer could hear in a code review:
// the reviewer gave up and approved a huge diff out of exhaustion.
// Gate: the entry must be 1-280 characters of non-whitespace UTF-8 text,
// so the program refuses to write anything that would fail the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I approved it because reading your 600-line diff a second time sounded worse than debugging it in production.";

if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
