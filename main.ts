// Writes the one line a person gives their boss for missing a deadline.
const LINE = "I'm sorry, I spent Friday polishing the summary of a project I hadn't started yet, so only the summary is done.";

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

await mkdir(dirname(outPath), { recursive: true });
await writeFile(outPath, LINE, "utf8");
console.log(outPath);

// Final: one fixed line, no randomness, no network, no arguments.