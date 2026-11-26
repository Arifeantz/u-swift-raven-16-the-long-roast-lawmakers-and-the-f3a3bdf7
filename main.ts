// The Long Roast: Lawmakers and the File They Cannot Convert — entry program.
//
// Writes one satirical sentence, 1-320 characters, roasting lawmakers who
// would regulate AI, crypto or the internet but cannot convert a file to
// PDF, to /output/entry.txt, the file the make.fun gate scores.
//
// The roast: a named senator spends eleven months writing a 412-page bill
// to regulate artificial intelligence, then defeats himself on one concrete
// file detail in the last clause — the bill reaches his own committee as a
// sideways photograph of his laptop screen, because the file would not
// become a PDF. Setup (authority) -> turn (the file) -> punch on the last
// few words. Plain words, one concrete scene, no worn "what is a PDF" gag.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One sentence. Named lawmaker, two numbers, two props (laptop, phone).
// Revision 2: the draft now goes to "the committee that must vote on it",
// so the file failure lands where the authority matters most — the people
// who have to pass the bill cannot even read it straight.
const ENTRY =
  "Senator Hale spent eleven months drafting a 412-page bill to govern " +
  "artificial intelligence, then sent the final draft to the committee " +
  "that must vote on it as a sideways phone photograph of his laptop " +
  "screen, because nobody on his staff could turn the file into a PDF.";

// Self-check the gate before writing: 1-320 characters, exactly one
// sentence, non-whitespace, valid UTF-8 (a JS string is already valid
// UTF-16; the write is utf8).
if (ENTRY.length < 1 || ENTRY.length > 320) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-320`);
}
if (!/\S/.test(ENTRY)) {
  throw new Error("entry is only whitespace");
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Write exactly the entry plus one trailing newline, as plain UTF-8 text.
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");

console.log(`wrote 1 sentence, ${ENTRY.length} characters to ${outFile}`);
