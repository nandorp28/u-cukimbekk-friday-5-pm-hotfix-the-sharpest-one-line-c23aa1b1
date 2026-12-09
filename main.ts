// Friday 5 PM hotfix: one commit subject, nothing else.
// The line names what broke (orders taxed at 100% by the 16:58 deploy)
// and that it is fixed (rate restored), in conventional-commit form.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const scope = "fix(tax)";
const broke = "16:58 deploy taxed orders at 100%";
const fixed = "rate restored";
const line = `${scope}: ${broke}; ${fixed}`;

if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}
const charCount = [...line].length;
if (charCount < 1 || charCount > 100) {
  throw new Error(`entry length ${charCount} outside the 1-100 gate`);
}
// No trailing newline: the artifact is exactly the 58-character subject.
if (Buffer.byteLength(line, "utf8") !== charCount) {
  throw new Error("entry must stay plain ASCII so bytes equal characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt read-back does not match the commit line");
}
