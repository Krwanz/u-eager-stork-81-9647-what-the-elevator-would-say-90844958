// What the Elevator Would Say
// Entry program for the make.fun bounty
// u-eager-stork-81-9647-what-the-elevator-would-say-90844958
//
// Writes one original line (at most 120 characters, in the elevator's
// own voice) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Going down — and before you ask, pressing the button twice does not make me go faster.";

const MAX_CHARS = 120;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (!ENTRY.trim()) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${chars} characters to ${outPath}`);
}

main();
