// The Useless Invention Pitch Tank — entry for @aint965.
// Writes a single one-line pitch to /output/entry.txt.
// Deterministic: the same pitch, byte-identical, on every run. No dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Pitch wording (revision round 3, second pass): "hits snooze on
// itself" was clunky — three words doing one verb's job. "Snoozes
// itself" is tighter and funnier: the clock performs the human's
// action on itself. Same setup, same twist, same close, 172 chars
// vs 179, no meaning lost.
const PITCH =
  "Meet the SnoozeMaster: an alarm clock that snoozes itself before you wake up, so you'll never oversleep — or wake up. Investors, I already quit my job, so this has to work.";

// Self-check (defect fixed this round: the program previously wrote
// blindly — a bad pitch, a stray newline or an over-long line would
// have shipped silently and failed the gate with Valid 0). Validate
// exactly what the gate checks, before writing anything, and fail
// loudly instead of producing a bad file.
if (
  PITCH.length < 1 ||
  PITCH.length > 200 ||
  PITCH.trim().length === 0 ||
  PITCH.includes("\n") ||
  PITCH.includes("\r")
) {
  throw new Error(
    `Invalid pitch: must be exactly one line of 1-200 non-blank characters, got ${PITCH.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");

// Read-back verification (defect fixed this round: the first
// self-check only validated the in-memory string — a truncated or
// corrupted write would have shipped unnoticed). The file on disk
// must be byte-identical to the validated pitch, with no trailing
// newline; otherwise fail loudly instead of leaving a bad file.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== PITCH || written.endsWith("\n")) {
  throw new Error(
    `Written entry does not match validated pitch (${written.length} vs ${PITCH.length} characters)`,
  );
}
