import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I killed your 4K stream the second your 900-watt microwave hit 0:03, blinking amber in pure panic; magnetrons operate on my exact frequency and I do not negotiate with Hot Pockets.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside gate 1-200`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
