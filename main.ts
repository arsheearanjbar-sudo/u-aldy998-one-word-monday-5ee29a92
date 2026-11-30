// One Word Monday — "Re-entry": the single word that sums up a Monday.
// The weekend ends and the working week resumes: Monday is re-entry
// into real life, the way a capsule re-enters the atmosphere —
// the jolt of coming back down after two free days.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Re-entry";

// Gate self-check (mirrors the sealed scorer): 1–16 characters, a single
// word with no spaces, not only white space. Fail loudly, never ship bad.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 16) {
  throw new Error(`gate violated: entry is ${chars.length} chars, must be 1–16`);
}
if (/\s/.test(WORD) || WORD.trim() === "") {
  throw new Error("gate violated: entry must be one non-whitespace word");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${chars.length} chars to ${join(outDir, "entry.txt")}`);
