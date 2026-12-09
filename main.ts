// Late Again: The One-Line Excuse-Off — u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef
// Writes excuse for arriving late to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Revised pass: the gate below runs before any write, so an over-long line fails loud here instead of shipping a bad entry.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My alarm went off, I snoozed it, and my bed filed a formal complaint, so we spent the morning in negotiations.";

// Gate: the entry must be UTF-8 text of 1 to 140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; gate requires 1 to 140 characters.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
