import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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

// Read back and confirm the file holds exactly the intended line.
const stored = readFileSync(targetFile, "utf8");
if (stored !== line) {
  console.error("entry.txt does not match the intended line");
  process.exit(1);
}
console.log(`wrote entry.txt (${line.length} chars)`);
