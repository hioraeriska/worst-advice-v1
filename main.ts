import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "My boss said work smarter, not harder; I automated my job, and the script now gives me performance reviews.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const OUTPUT_FILE = "entry.txt";
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY_TEXT + "\n", "utf8");
