import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant's one-line review of its caretaker, in the plant's own
// voice. 166 characters, written with no trailing newline.
const LINE =
  "Performance review: you water me like an apology — late, dramatic, far too much at once. I survive out of pure spite. The fern next door is thriving, and it knows it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

try {
  chmodSync(outDir, 0o755);
} catch {
  // Directory permissions are best-effort; the file itself is what matters.
}

chmodSync(outPath, 0o644);
