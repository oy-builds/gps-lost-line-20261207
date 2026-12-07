// gps-lost-line-20261207 — one joke line in the voice of a GPS unit
// speaking to a driver who is completely lost.
// Writes exactly one line to /output/entry.txt (UTF-8, single line).

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 200 metres, turn left into the cow field — the road ends here, but I've added a scenic shortcut through the herd.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
