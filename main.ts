import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: the printer's own first-person excuse, five minutes before the deadline.
// Revision note: v1 was a plain out-of-paper complaint. The final line gives the
// printer a motive (a strike) and a lonely punchline, so the joke lands on first read.
const line =
  "I didn't jam — I went on strike five minutes before your deadline, because it's the only time anyone ever looks at me.";

if (line.length < 1 || line.length > 200 || line.includes("\n") || line.includes("\r")) {
  throw new Error("Invalid entry line: must be 1-200 chars, single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${line.length} chars: ${line}`);
