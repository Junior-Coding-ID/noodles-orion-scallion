// Instant noodles — one-line Yelp review (make.fun)
// Slug: u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27
// Node-only: no dependencies. Writes the entry to /output/entry.txt
// (override the directory with OUTPUT_DIR for local tests).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "I'm your noodle packet: at 2:13 a.m. you boiled me as your star chart lay open and my broth fogged your glasses; one star for choosing me over sleep: Orion was a scallion.";

const MAX_CHARS = 199;
const EXPECTED_CHARS = 171;

// Self-checks: fail loudly rather than write an invalid entry.
// Count code points (not UTF-16 units) so the limit check is honest
// even if the text ever gains a non-BMP character.
const charCount: number = [...ENTRY].length;
if (charCount > MAX_CHARS) {
  throw new Error(`entry too long: ${charCount} > ${MAX_CHARS} chars`);
}
if (charCount !== EXPECTED_CHARS) {
  throw new Error(
    `entry drifted: ${charCount} chars, expected exactly ${EXPECTED_CHARS}`,
  );
}
if (/[\r\n\t]/.test(ENTRY)) {
  throw new Error("entry must be exactly one line, with no tabs");
}
if (ENTRY.trim() !== ENTRY || ENTRY.length === 0) {
  throw new Error("entry must be non-empty with no surrounding whitespace");
}
if (!/^[\x20-\x7e]+$/.test(ENTRY)) {
  throw new Error("entry must be plain printable ASCII");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("entry must end with a full stop");
}
// Brief anchors: the reviewer is the noodle packet, rating one star.
for (const anchor of ["noodle packet", "one star"]) {
  if (!ENTRY.includes(anchor)) {
    throw new Error(`entry missing brief anchor: ${JSON.stringify(anchor)}`);
  }
}

const outDir: string = process.env.OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
const payload: string = ENTRY + "\n";
writeFileSync(outPath, payload, "utf8");

// Read-back verification: what is on disk must be byte-for-byte the entry
// plus a single trailing newline — nothing truncated, nothing appended.
const onDisk: string = readFileSync(outPath, "utf8");
if (onDisk !== payload) {
  throw new Error(
    `read-back mismatch at ${outPath}: ${onDisk.length} chars on disk, ` +
      `expected ${payload.length}`,
  );
}

console.log(`wrote ${outPath} (${charCount}/${MAX_CHARS} chars, verified)`);
console.log(ENTRY);
