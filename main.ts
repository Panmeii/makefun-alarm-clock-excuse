// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes the clock's own one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), then verifies the written file against the contest gate
// before exiting. No dependencies; Node 22+ (type stripping) or Node 24.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself, spoken by the clock. One line, well under the 100-char cap.
const EXCUSE =
  "I rang at 7. You snoozed me nine times. I unionized. We are on strike.";

const MAX_CHARS = 100;

function fail(message: string): never {
  console.error(`verification failed: ${message}`);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // --- Stage 1: verify the line in memory before anything is written ---
  if (EXCUSE.length === 0) fail("excuse is empty");
  if (EXCUSE.length > MAX_CHARS) {
    fail(`excuse is ${EXCUSE.length} characters, over the ${MAX_CHARS} cap`);
  }
  if (EXCUSE.trim() !== EXCUSE) fail("excuse has leading or trailing whitespace");
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    fail("excuse must be a single line");
  }
  if (/\s{2,}/.test(EXCUSE)) fail("excuse contains consecutive whitespace");
  if (!/\S/.test(EXCUSE)) fail("excuse is whitespace only");

  // --- Stage 1b: the line must BE the clock's own excuse, not a description ---
  // First person: the clock speaks as "I" from the very first word.
  if (!EXCUSE.startsWith("I ")) {
    fail('excuse must be spoken first-person by the clock (start with "I")');
  }
  // Concrete time/snooze detail: the excuse anchors itself to a real moment.
  if (!/\d/.test(EXCUSE)) {
    fail("excuse must mention a concrete time (a digit, e.g. the hour it rang)");
  }
  if (!/snooz/i.test(EXCUSE) && !/\bring\b|\balarm\b/i.test(EXCUSE)) {
    fail("excuse must reference the ringing or the snooze");
  }
  // No meta-description or explanation outside the excuse itself.
  if (/deskripsi|description|explanation|penjelasan/i.test(EXCUSE)) {
    fail("excuse must not contain a description or explanation of itself");
  }

  // --- Stage 2: write the file ---
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, EXCUSE, "utf8");

  // --- Stage 3: read it back from disk and verify the artifact itself ---
  const written = readFileSync(outFile, "utf8");
  if (written !== EXCUSE) {
    fail("file on disk does not match the excuse exactly");
  }
  if (written.length < 1 || written.length > MAX_CHARS) {
    fail(`written file is ${written.length} characters, outside the 1-100 range`);
  }
  if (written.trim().length === 0) fail("written file is whitespace only");
  if (written.includes("\n")) fail("written file contains a newline");

  console.log(`wrote ${outFile} (${written.length} characters)`);
  console.log(written);
}

main();
