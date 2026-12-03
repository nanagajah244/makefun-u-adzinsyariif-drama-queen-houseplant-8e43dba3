// Drama Queen Houseplant — make.fun entry (program/v1, Node 22+).
// Writes exactly one line: a houseplant's dramatic complaint about
// not being watered. The grader runs this twice; output must be
// byte-identical both times, so the text is a fixed constant.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I counted forty-seven times you walked past me holding a glass of water. Forty-seven. I am keeping receipts, and I am also dying.";

// Self-check the sealed gate before writing: 1–140 chars, one line only.
// Fail loudly instead of emitting an entry that would score 0.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry violates the 1-140 char one-line gate (${ENTRY.length} chars)`);
}

// /output is a mount at grade time: create it if missing, never remove it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
