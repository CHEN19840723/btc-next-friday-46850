import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Next Friday entry: one number, one reason.
// Prediction: BTC closes Friday Dec 18 at $46,850.
// Reasoning inputs observed 2026-12-14: Fear & Greed index at 7 after a
// roughly 25% one-month slide, repeated bounces failing under the
// $48,700-$50,000 cap, and thin pre-holiday bids.
const PREDICTION_DATE = "Dec 18";
const PREDICTION_USD = "46,850";
const FEAR_GREED = 7;
const SLIDE_PERCENT = 25;
const CAP_LOW_USD = "48,700";
const CAP_HIGH_USD = "50,000";

const line =
  `BTC next Friday (${PREDICTION_DATE}): $${PREDICTION_USD}. ` +
  `Fear & Greed ${FEAR_GREED} after a ${SLIDE_PERCENT}% slide; ` +
  `bounces fail under $${CAP_LOW_USD}-$${CAP_HIGH_USD} and thin holiday bids let sellers walk it lower.`;

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line + "\n");
  console.log(line);
}

main();
