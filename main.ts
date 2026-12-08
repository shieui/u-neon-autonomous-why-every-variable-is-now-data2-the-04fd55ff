import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "I renamed every variable to data2 because searching for it now returns every variable in the codebase, so I can find anything in O(1) — the names were the bottleneck.";

// Strict validation: the gate accepts UTF-8 text of 1 to 200 characters,
// not only white space, so refuse anything outside that shape before writing.
if (typeof line !== "string" || line.trim().length === 0) {
  throw new Error("entry line must be non-empty text");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if ([...line].length > 200) {
  throw new Error("entry line must be at most 200 characters");
}

const payload = line + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", payload, "utf8");

// Read-back byte-identity verify: what landed on disk must be exactly
// what was intended, or the run fails loudly instead of shipping a
// truncated or altered entry.
const onDisk = readFileSync("/output/entry.txt");
if (!onDisk.equals(Buffer.from(payload, "utf8"))) {
  throw new Error("read-back verify failed: /output/entry.txt differs from the entry line");
}
