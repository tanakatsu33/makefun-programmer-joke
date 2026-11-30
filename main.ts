import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spec (program/v1, judged text): 1-140 characters, single line, not whitespace-only.
const MIN_CHARS = 1;
const MAX_CHARS = 140;
// Any character a renderer could treat as a line break.
const LINE_BREAK = /[\n\r\v\f\u0085\u2028\u2029]/;

// Setup: the familiar scene — a senior dev "fixes" the bug.
const SETUP =
  "The senior dev fixed my bug by deleting my function and rewriting it word for word.";
// Turn: the absurd result — identical code, yet now it works.
const TURN = "It works now.";
// Kicker: the shared, unspoken face-saving agreement.
const KICKER = "We both pretend the diff is empty.";

const ENTRY = [SETUP, TURN, KICKER].join(" ");

function validate(text: string): void {
  // Count Unicode code points, not UTF-16 units.
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

// Validate before touching the filesystem.
validate(ENTRY);

// Exactly one trailing newline after the single line.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
