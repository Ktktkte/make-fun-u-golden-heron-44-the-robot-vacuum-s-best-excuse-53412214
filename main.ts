// The Robot Vacuum's Best Excuse — v3 entry program.
//
// Writes the one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The excuse text lives in line.txt next to this script and is resolved
// relative to the script file itself, never relative to the working
// directory, so the program works from any cwd (including /tmp).
//
// Pipeline: load -> validate -> emit. Each stage is a small function so
// the entrypoint reads top-to-bottom as one clear story.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

/** Load the raw excuse text from line.txt next to this script. */
function loadExcuse(): string {
  const linePath = join(scriptDir, "line.txt");
  return readFileSync(linePath, "utf8");
}

/**
 * Normalise and validate the excuse. The gate counts every character in
 * the file, so the emitted file holds exactly the excuse and nothing else:
 * one line, no trailing newline, 1-140 characters, not only whitespace.
 */
function validateExcuse(raw: string): string {
  // One line, no trailing newline.
  const line = raw.replace(/\r?\n$/, "");
  if (line.length < 1 || line.length > 140) {
    throw new Error(`excuse must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  return line;
}

/** Write the validated excuse to $MAKEFUN_OUTPUT_DIR/entry.txt. */
function emitExcuse(line: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

const excuse = validateExcuse(loadExcuse());
const outPath = emitExcuse(excuse);

console.log(`excuse (${excuse.length} chars): ${excuse}`);
console.log(`wrote to ${outPath}`);
