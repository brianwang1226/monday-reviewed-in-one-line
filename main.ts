// Monday, Reviewed in One Line — make.fun entry.
// Writes one single original line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Deterministic, no network.
//
// The line: Monday showed up on time, tripled my inbox before 9 a.m.,
// and when I tried to return it, the refund policy said all Mondays
// are final.
// A review of my own Monday as a faulty product: it arrives punctually,
// floods the inbox, and cannot be returned. Three beats, the kicker
// lands on the last words ("all Mondays are final"). No alarm, no
// coffee, no standup meeting, no snooze — all used in prior Monday
// entries (Monday Morning Punchlines, Worst Monday, One Star Monday).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Monday showed up on time, tripled my inbox before 9 a.m., and when I tried to return it, the refund policy said all Mondays are final.`;

// Kit gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only white space. This competition adds: one line, a review of
// the entrant's own Monday, nothing else. Fail loudly instead of
// writing an entry the judge would reject.
const len = [...ENTRY].length;
const isSingleLine = !ENTRY.includes("\n") && !ENTRY.includes("\r");
if (len < 1 || len > 200 || ENTRY.trim().length === 0 || !isSingleLine) {
  console.error(
    `Entry rejected by local gate: ${len} chars, single line: ${isSingleLine} (must be one line, 1-200 chars, non-blank, no CR/LF).`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read back what was written: a partial or empty write must fail loudly
// instead of submitting a blank entry the judge would reject. The read-back
// must also be exactly one line with no leading/trailing whitespace, or the
// entry the judge reads is not the entry we gated above.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY || written.split("\n").length !== 1 || written !== written.trim()) {
  console.error(
    `Entry mismatch after write: expected ${JSON.stringify(ENTRY)}, got ${JSON.stringify(written)}.`,
  );
  process.exit(1);
}
console.log(`Wrote ${[...ENTRY].length} characters to ${outPath} (verified)`);
