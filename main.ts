// Entry: a one-line roast of overhyped AI agents.
// The program writes exactly one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt:
// no trailing newline, no extra files, no fallback location.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const roast =
  "It calls itself autonomous, then asks permission to open a file, read a file, and think about the file.";

// The gate allows 1 to 160 characters; refuse to write anything outside it.
if (roast.length < 1 || roast.length > 160) {
  throw new Error(`roast is ${roast.length} characters, outside the 1-160 gate`);
}
if (roast.includes("\n")) {
  throw new Error("roast must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, roast, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File is already written; a chmod failure must not lose the entry.
}
