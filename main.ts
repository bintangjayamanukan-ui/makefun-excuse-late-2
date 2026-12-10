// Entry for the make.fun bounty "Funniest One-Line Excuse for Being Late"
// (u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab).
//
// Writes exactly one line — the funniest excuse for being late — to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node 22+, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "A street magician made my bus vanish on the way here this morning, so I stayed to see if he could bring it back.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Runtime guard: the gate accepts UTF-8 text of 1-200 characters, not only
// whitespace, on exactly one line. Refuse to write anything invalid.
const line = EXCUSE.trim();
if (
  line.length < 1 ||
  line.length > 200 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error(
    `Invalid entry: expected one line of 1-200 characters, got ${line.length} characters`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${outputPath}`);
