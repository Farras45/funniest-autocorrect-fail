// Funniest Autocorrect Fail — Batch 49, wave H
// Writes the winning one-line autocorrect fail to /output/entry.txt.
// Gate: UTF-8 text, 1-199 characters, not only whitespace.
// The line is built from its three beats so the structure is visible:
//   1. the slip itself (funeral -> funfair, a real one-word autocorrect)
//   2. the escalation (14 relatives RSVP'd)
//   3. the punch, a quote that adds new information (Uncle Ray: 'Bring the clown?')
import { mkdirSync, writeFileSync } from "node:fs";

const BEATS = [
  "I meant to text 'grandma's funeral at noon' but autocorrect sent 'grandma's funfair at noon'.",
  "14 relatives RSVP'd.",
  "Uncle Ray asked: 'Bring the clown?'",
];

const ENTRY = BEATS.join(" ");

// Self-check against the gate before writing: 1-199 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
