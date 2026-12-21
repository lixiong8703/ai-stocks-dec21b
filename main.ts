import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { ENTRY, checkEntry } from "./entry.ts";

// Self-check against the gate: UTF-8 text, 1-180 characters,
// not only white space, single line, both assets named.
checkEntry(ENTRY);

function writeEntryFile(): void {
  const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
  try {
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, ENTRY, "utf8");
  } catch {
    // Outside the grading sandbox /output may not be writable;
    // the printed line below is still the entry.
  }
}

writeEntryFile();

console.log(ENTRY);
console.error(`characters: ${ENTRY.length} (limit 180)`);
