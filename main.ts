// Late Again: The One-Line Excuse-Off — submit-session rewrite.
// The alarm went off, the bed filed a complaint, negotiations followed.
import * as fs from "node:fs";
import * as path from "node:path";

const verdict =
  "My alarm went off, I snoozed it, and my bed filed a formal complaint, so we spent the morning in negotiations.";

// The gate: 1 to 140 characters, not only whitespace, one line.
const size = verdict.length;
if (size < 1 || size > 140 || verdict.trim().length === 0) {
  throw new Error("Entry line is " + size + " characters; gate requires 1 to 140 characters.");
}
if (verdict.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = path.join(dir, "entry.txt");
fs.writeFileSync(target, verdict, "utf8");
fs.chmodSync(target, 0o644);
console.log("Morning negotiation filed: " + verdict.length + " characters to " + target);
