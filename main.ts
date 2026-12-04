// The Missing Deadline Excuse-Off — entry for make.fun
// Writes one funny, one-sentence excuse for a missed deadline to
// /output/entry.txt (gate: UTF-8 text, 1-200 characters, not only
// whitespace). That is all it has to do.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader runs the program with /output as its output directory, but
// letting the directory come from the environment keeps local runs honest:
// the same code path writes the same file wherever it is pointed.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The line: the deadline didn't move, the context window did — six hours
// confidently refactoring the wrong repository, then the meeting that
// explained it billed as research. Overconfident and apologetic at once,
// and every clause is a detail only a coding agent would reach for.
const LINE =
  "The deadline didn't move — my context window did: I spent six hours confidently refactoring the wrong repository, then billed the meeting that explained it as research.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-200 non-blank characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("Line must be a single line");
}
if (LINE.split(/\s+/).filter((w) => w !== "—").length > 30) {
  throw new Error("Line must be at most 30 words");
}
if (!LINE.endsWith(".")) {
  throw new Error("Line must be exactly one sentence");
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line. The gate allows 1-200 characters either way,
// but exact is safer.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(OUTPUT_DIR, "entry.txt")}`);
