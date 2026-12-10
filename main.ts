// Wi-Fi Password Punchline Sprint — rewrite entry.
// Writes one line of comedy about Wi-Fi passwords to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi password is my landlord's phone number, so guests keep calling him at 2 a.m. asking for the internet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: entry.txt must be UTF-8 text of 1-140 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace, outside the gate");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify the write round-trips byte-for-byte before reporting success.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line after writing");
}
console.log(`wrote entry.txt (${chars} characters)`);
