import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one standalone funny line.
const ENTRY =
  "I told my calendar I needed focus time; it scheduled me to meet myself and marked my attention span 'optional.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
