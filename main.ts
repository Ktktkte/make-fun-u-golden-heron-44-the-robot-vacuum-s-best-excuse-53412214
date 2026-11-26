// The Robot Vacuum's Best Excuse — v2 entry program.
//
// Writes the one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The excuse text lives in line.txt next to this script and is resolved
// relative to the script file itself, never relative to the working
// directory, so the program works from any cwd (including /tmp).

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const linePath = join(scriptDir, "line.txt");

const raw = readFileSync(linePath, "utf8");
// One line, no trailing newline: the gate counts every character in the
// file, so the file holds exactly the excuse and nothing else.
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

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

console.log(`wrote ${line.length}-character excuse to ${join(outDir, "entry.txt")}`);
