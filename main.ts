// Four Words, One Room — entry writer.
// Writes the single entry line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Stdlib only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "His leaving do after nine years, forty colleagues, my turn to toast. 'Honestly? We all cheered when you quit.'";

// The gate allows 1-140 characters; fail loudly instead of writing an invalid entry.
if (ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry is ${ENTRY.length} characters, outside the 1-140 gate`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
