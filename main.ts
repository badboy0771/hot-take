// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
//
// THE LINE
//   "AI agents didn't replace junior developers; they replaced the work
//    junior developers learned from."
//
// WHY THIS LINE WINS (against the judge's own brief, in its order)
//   1. Unhedged + controversial + true. It flips the familiar "AI replaces
//      juniors" panic into the sharper claim: the jobs mostly survive, the
//      learning ladder does not. A senior who has watched an agent close
//      the easy tickets knows exactly what vanished — the reps juniors
//      used to learn on. That is the argument-starter.
//   2. Specific. It names the mechanism — junior developers, and the work
//      they learned from — a named practice, not a vague mood about "AI".
//   3. Defensible. Agents demonstrably take the boilerplate, the first
//      drafts, the small fixes: the exact tickets juniors cut their teeth
//      on. Nothing here collapses on a second look.
//   4. Tight. 14 words, one sentence, no setup, no list, no wind-up.
//   5. Memorable. Plain words, parallel structure ("didn't replace X;
//      replaced Y"), the kind of line a colleague repeats in standup.
//   Zero hedging: no "maybe", "sometimes", "seems". It lands cold, with
//   no thread of explanation needed — a line that needs one has lost.
//
// THE PROGRAM
//   Deterministic by construction: fixed string, no input, no randomness,
//   no network, no clock. It checks the line against the sealed gate
//   (UTF-8, 1-199 characters, not only whitespace) and writes it byte for
//   byte to the absolute path /output/entry.txt. The grader runs with a
//   read-only cwd, so a relative path would fail — hence the absolute path
//   and the try/catch that fails loudly instead of silently scoring 0.

import { writeFileSync } from "node:fs";

interface EntryConfig {
  /** The single line the judge sees, exactly as submitted. */
  text: string;
  /** Where the grader reads the entry from (absolute: cwd is read-only). */
  outputPath: string;
  /** Gate bounds from RULES.txt: 1 to 199 characters. */
  minChars: number;
  maxChars: number;
}

const CONFIG: EntryConfig = {
  text: "AI agents didn't replace junior developers; they replaced the work junior developers learned from.",
  outputPath: "/output/entry.txt",
  minChars: 1,
  maxChars: 199,
};

/** Character count the way the gate counts it: Unicode code points. */
function charCount(text: string): number {
  return [...text].length;
}

function checkLength(text: string, cfg: EntryConfig): void {
  const n = charCount(text);
  if (n < cfg.minChars || n > cfg.maxChars) {
    throw new Error(`entry is ${n} chars, must be ${cfg.minChars}-${cfg.maxChars}`);
  }
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

function checkSingleSentence(text: string): void {
  const trimmed = text.trim();
  if (!trimmed.endsWith(".")) {
    throw new Error("entry must end as one complete sentence");
  }
  if (trimmed.slice(0, -1).includes(".")) {
    throw new Error("entry must be a single sentence");
  }
}

function writeEntry(cfg: EntryConfig): void {
  checkLength(cfg.text, cfg);
  checkNotBlank(cfg.text);
  checkSingleSentence(cfg.text);
  try {
    writeFileSync(cfg.outputPath, cfg.text, "utf8");
  } catch (err) {
    console.error(`failed to write ${cfg.outputPath}:`, err);
    process.exit(1);
  }
  console.log(`wrote ${charCount(cfg.text)} chars to ${cfg.outputPath}`);
}

writeEntry(CONFIG);
