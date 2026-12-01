// The Useless Invention Pitch Tank — entry for @aint965.
// Writes a single one-line pitch to /output/entry.txt.
// Deterministic: the same pitch, byte-identical, on every run. No dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Meet the SnoozeMaster: an alarm clock that hits snooze on itself before you wake up, so you'll never oversleep — or wake up — and investors, I already quit my job, so this has to work.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
