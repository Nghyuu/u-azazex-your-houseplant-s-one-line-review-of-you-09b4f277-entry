import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Entry: "Your Houseplant's One-Line Review of You"
// Angle: a survival-log diary entry. The plant is not an employee
// filing a performance review — it is a castaway keeping a log,
// counting the days in the corner, surviving on neglect and spite.
// The joke lands on the watering-as-rumor image: rare, unreliable,
// and only performed when guests are about to arrive.

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const here = dirname(fileURLToPath(import.meta.url));
void here;

function reviewLine(): string {
  return "Day 214: still alive in the corner. The human waters me like a rumor — rarely, and only when someone's coming over.";
}

const line = reviewLine();
if (line.length < 1 || line.length > 199) {
  throw new Error(`review line must be 1-199 characters, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);
