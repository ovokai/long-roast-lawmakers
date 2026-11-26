// The Long Roast: Lawmakers and the File They Cannot Convert
// Writes one satirical sentence about lawmakers who regulate AI but
// cannot convert a file to PDF, to /output/entry.txt.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

// The sentence is built as setup + punchline so the turn reads clearly:
// the lawmakers' authority first, the file they cannot convert last.
const SETUP =
  "The Senate wrote 900 pages of law to govern artificial intelligence, " +
  "then postponed the vote for three days because nobody could convert it to PDF";
const PUNCHLINE = " — the button was under File the whole time.";

const LINE = SETUP + PUNCHLINE;

// The gate allows 1 to 320 characters; fail loudly rather than write junk.
if (LINE.length < 1 || LINE.length > 320) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-320 gate`);
}

function main(): void {
  const outPath = "/output/entry.txt";
  try {
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, LINE, "utf8");
  } catch {
    // Fallback for local runs where /output is not writable.
    writeFileSync(join(process.cwd(), "entry.txt"), LINE, "utf8");
  }
}

main();
