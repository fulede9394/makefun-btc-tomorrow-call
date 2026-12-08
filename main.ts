// BTC Tomorrow: Sharpest Price Call Wins
// A deterministic one-shot price call for Bitcoin on Dec 9, 2026.
// The program takes no input, makes no network calls, reads no clock
// and uses no randomness: it assembles one fixed, committed call from
// the price levels observed at build time and writes it to entry.txt.

import * as fs from "node:fs";
import * as path from "node:path";

// --- Price levels observed at build time (2026-12-08 00:11 UTC) ---
const PRICE_AT_BUILD = 47507;
const WEEKEND_LOW = 41300;
const TARGET_LEVEL = 50000;
const INVALIDATION_LEVEL = 45000;
const INTRADAY_HIGH_DEC_7 = 48767;

// --- Call window and catalyst ---
const CALL_DATE = "Dec 9";
const CATALYST_TIME = "2 p.m. ET";
const CATALYST = "the Fed's 2 p.m. ET decision";

// --- Output contract ---
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 400;

function formatUsd(amount: number): string {
  return "$" + amount.toLocaleString("en-US");
}

function buildCall(): string {
  const directionPart =
    "Bitcoin rallies toward " +
    formatUsd(TARGET_LEVEL) +
    " tomorrow (" +
    CALL_DATE +
    ")";
  const catalystPart =
    "as " +
    CATALYST +
    " and short-covering extend the rebound off the " +
    formatUsd(WEEKEND_LOW) +
    " weekend low";
  const invalidationPart =
    "a daily close below " +
    formatUsd(INVALIDATION_LEVEL) +
    " voids the call";
  return directionPart + " " + catalystPart + "; " + invalidationPart + ".";
}

function countSentences(text: string): number {
  // Abbreviations like "p.m." carry periods that are not sentence ends.
  const cleaned = text
    .replace(/\bp\.m\./gi, "pm")
    .replace(/\ba\.m\./gi, "am");
  const matches = cleaned.match(/[.!?]+/g);
  return matches === null ? 0 : matches.length;
}

function validateCall(text: string): void {
  if (text.length < MIN_ENTRY_CHARS || text.length > MAX_ENTRY_CHARS) {
    throw new Error("entry must be 1-400 chars, got " + text.length);
  }
  const sentences = countSentences(text);
  if (sentences < 1 || sentences > 2) {
    throw new Error("entry must be 1-2 sentences, got " + sentences);
  }
  // A call without a kill-switch is just a wish — the $45,000 daily close is the kill-switch.
  if (!text.startsWith("Bitcoin")) {
    throw new Error("entry must open with the asset it calls");
  }
  if (!text.includes("voids the call")) {
    throw new Error("entry must state what voids the call");
  }
  const required = [
    formatUsd(TARGET_LEVEL),
    formatUsd(INVALIDATION_LEVEL),
    "Fed",
    "tomorrow",
  ];
  for (const needle of required) {
    if (!text.includes(needle)) {
      throw new Error("entry is missing required element: " + needle);
    }
  }
}

function writeEntryFile(text: string): string {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const destination = path.join(OUTPUT_DIR, OUTPUT_FILE);
  fs.writeFileSync(destination, text + "\n", "utf8");
  return destination;
}

function main(): void {
  const call = buildCall();
  validateCall(call);
  const destination = writeEntryFile(call);
  const written = fs.readFileSync(destination, "utf8").trimEnd();
  if (written !== call) {
    throw new Error("round-trip check failed for " + destination);
  }
  console.log("entry written to " + destination);
  console.log("chars: " + call.length + ", sentences: " + countSentences(call));
  console.log(call);
}

main();
