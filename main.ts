// The One-Line Laugh-Off — make.fun entry
// Competition: u-kangdanker-the-one-line-laugh-off-2ad8b2c9
// Writes the entry line to /output/entry.txt and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my GPS for the meaning of life; it said 'recalculating' and sent me back to my ex's house.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
