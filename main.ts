// One Sentence, One Unpopular Truth — make.fun entry.
// Writes exactly one sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: sharper and more specific — the quiet truth is not that
// meetings are long, it is that everyone is hoping to be the one who
// gets away with not being there.
const LINE =
  "Most people don't want shorter meetings, they want meetings they can skip without anyone noticing.";

function isOneSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  // Exactly one sentence: no newline, and exactly one sentence-ending mark,
  // which must be the final character.
  if (/[\r\n]/.test(trimmed)) return false;
  const endings = trimmed.match(/[.!?]/g) ?? [];
  if (endings.length !== 1) return false;
  if (!/[.!?]$/.test(trimmed)) return false;
  return true;
}

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`Line must be 1-200 characters, got ${line.length}.`);
  }
  if (/\s/.test(line) && line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (!isOneSentence(line)) {
    throw new Error("Line must be exactly one sentence.");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
