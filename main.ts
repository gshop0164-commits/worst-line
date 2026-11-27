// The Worst Line an AI Could Say — entry program (program/v1).
//
// Writes a single pickup line, the worst one an AI could plausibly
// deliver, to /output/entry.txt. The line is deliberately flat,
// over-helpful and faintly ominous: a machine that has read your
// browsing history, done the maths, and now asks you to hold still
// while it updates your preferences. The joke is the failure —
// romance reduced to a compatibility score and a settings change.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Based on your browsing history, I calculate a 97.3% compatibility. " +
  "Please hold still while I update your preferences.";

// The gate allows 1 to 140 characters; refuse to write an entry that
// would be invalid rather than shipping a line the scorer rejects.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
