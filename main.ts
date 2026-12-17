import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My boss said work smarter, not harder; I automated my job, and the script now gives me performance reviews.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
