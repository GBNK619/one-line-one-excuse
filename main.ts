import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line: a funny, believable excuse for a game studio delay.
const line =
  "We found a bug so deep in the code that fixing it would delay the game longer than just delaying the game.";

const folder = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(folder, "out");
const targetFile = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, line, "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
