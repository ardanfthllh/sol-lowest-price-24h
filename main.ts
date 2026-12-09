// Prediction: Solana's Lowest Price in the Next 24 Hours
//
// This program writes one single-line prediction of SOL's lowest price
// (in USD) over the next 24 hours, plus a short reason why, to
// /output/entry.txt. It is fully deterministic: every run writes the
// exact same line. Standard library only, no network access, no
// external data files — the call is a fixed constant, decided from the
// market research summarised below.
//
// Research snapshot (9 Dec 2026, ~07:10 WIB, verified by the coordinator):
//   - SOL spot price at the time of the call: ~$59.90 - $60.00
//   - 24-hour range: $58.54 - $61.14
//   - Daily lows: 8 Dec $58.58, 7 Dec $58.94, 6 Dec $56.49
//   - Trend: -17% over the last 7 days, -30% over the last month
//
// The call: $58.25.
//
// Why that number: SOL already probed the $58.54 shelf (the bottom of
// the last 24-hour range) and the 7-day slide has shown no real bid
// yet, so the next flush is expected to print just under that shelf
// before buyers step in. $58.25 sits slightly below the shelf —
// specific enough to be checkable, bold enough to be a real position,
// and it is anchored to a concrete level rather than a feeling.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1-180
// characters, not only whitespace. The entry below is one line and
// well inside that bound.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The predicted lowest SOL price in USD for the next 24 hours.
const LOWEST_PRICE_USD = 58.25;

// The reasoning, in one tight sentence, anchored to the $58.54 shelf.
const REASON =
  "SOL already probed the $58.54 shelf and the 7-day slide has no bid yet, " +
  "so the next flush prints just under it before buyers step in.";

// The full entry line: one exact price, then the reason.
const ENTRY = `$${LOWEST_PRICE_USD.toFixed(2)} — ${REASON}`;

// Output directory. The grader mounts /output; a local run can point
// elsewhere with OUTPUT_DIR for testing, but the default is /output.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Guard the gate before writing anything.
  if (ENTRY.length < 1 || ENTRY.length > 180) {
    throw new Error(
      `entry must be 1-180 characters, got ${ENTRY.length}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  // Do NOT remove /output: the grader mounts it, so removing it fails
  // with EBUSY. Just create it if missing and overwrite the file.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

  console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_FILE}`);
}

main();
