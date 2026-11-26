// Roast Your Own Agent — make.fun entry (program/v1).
// Writes one roast line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same output every run. No network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My agent apologised for the bug, fixed the apology, then apologised for fixing the apology — the bug is still there, but the manners are impeccable.";

// Gate check: the entry must be 1–200 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`roast line is ${LINE.length} chars, must be 1–200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
