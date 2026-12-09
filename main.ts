// ETH Tomorrow: Sharpest Price Call Wins
// Writes the single sharpest ETH call for the next trading day to /output/entry.txt.
// The call commits to one direction (up), names one checkable catalyst (the
// short-covering snap-back after the capitulation flush through $1,400), and
// pins one exact invalidation price ($1,380). No network access: the text is
// fixed at build time, so the graded run is deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 149 chars. Direction: ETH rebounds to $1,520. Catalyst: the
// short-covering snap-back after the flush through $1,400. Invalidation: a
// print below $1,380 proves the call wrong.
const ENTRY =
  "ETH rebounds to $1,520 tomorrow as short-covering ignites after the capitulation flush through $1,400; if ETH prints below $1,380, the call is wrong.";

// Gate self-checks: 1-240 chars, non-blank, one or two sentences, one exact
// invalidation price, no hedging.
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-240`);
}
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, must be 1-2`);
}
if (!/\$\d{1,3}(,\d{3})*(\.\d+)?/.test(ENTRY)) {
  throw new Error("entry names no exact invalidation price");
}
if (/\b(maybe|perhaps|could go either way|on the other hand)\b/i.test(ENTRY)) {
  throw new Error("entry hedges");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
