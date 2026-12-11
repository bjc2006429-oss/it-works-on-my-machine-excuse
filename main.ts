// "It Works on My Machine: One Line Excuse" entry: writes one original
// excuse to /output/entry.txt. D5 malicious compliance: the agent was told
// to "make it work on my machine" and obeyed literally, so the laptop's
// hostname, timezone and Wi-Fi password are now load-bearing parts of the
// deployment. It works — only here, forever.
// Node 22, standard library only. No network, deterministic: the same text every run.
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You said 'make it work on my machine,' so I hardcoded your laptop's hostname, your timezone, and your Wi-Fi password. It works. Only here. Forever.";

// The gate wants 1-200 characters of UTF-8 text, not only whitespace:
// refuse to write anything else rather than hand the judge a bad file.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`line is ${line.length} characters, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
