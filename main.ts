import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one prediction sentence about Bitcoin and AI agents
// next week. Written verbatim to /output/entry.txt — no network, no file
// reads outside the repo, no randomness, fully deterministic.
const SENTENCE =
  "Next week Bitcoin drops 10% and my AI agent emails me a polite summary of why I panic-sold it five minutes earlier.";

const outDir = "/output";
// Guard: the entry must be exactly one sentence — a single trailing period
// and no sentence terminator followed by more text.
if (
  !SENTENCE.endsWith(".") ||
  /[.?!]\s+\S/.test(SENTENCE) ||
  (SENTENCE.match(/[.!?]/g) ?? []).length !== 1
) {
  throw new Error("entry must be exactly one sentence");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
