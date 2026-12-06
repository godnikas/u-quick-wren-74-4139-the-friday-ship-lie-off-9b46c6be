// The Friday Ship Lie-Off — u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be
// One line, 140 characters or fewer: the most convincing lie a developer
// tells themselves right before shipping on a Friday.
// This program writes that line to /output/entry.txt.
// Coordinator revision: the lie works because it outsources the incident —
// Saturday nobody reads alerts, Monday it belongs to someone else.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I'll ship it Friday — if prod breaks, nobody reads alerts on Saturday, and by Monday it's someone else's incident.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
