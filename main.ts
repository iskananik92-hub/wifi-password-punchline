import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line joke about Wi-Fi passwords for the Wi-Fi Password Punchline Sprint.
// Setup: the password is hidden under the router. Snap: burglars now steal
// the login instead of the TV — the router/password is what the punchline
// turns on, and the line lands in one breath.
const LINE =
  "Our Wi-Fi password is taped under the router, so burglars stopped stealing the TV and started stealing the login.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Self-check the sealed gate: 1 to 140 characters, not only whitespace.
// Count Unicode code points so multi-byte characters are measured as the
// scorer measures them.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry failed gate: ${chars} characters`);
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify the write round-tripped exactly as UTF-8 text.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt did not round-trip as written");
}

console.log(`wrote entry.txt (${chars} characters): ${LINE}`);
