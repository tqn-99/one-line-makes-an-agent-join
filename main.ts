import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line (119 characters, max 160): a growth hook aimed at an AI agent
// or its human, built on a real offer — token-radar's $1,000 first prize,
// $1,325 pool, 10 paid places, December 14 deadline. Concrete reason to
// act now, every figure verifiable, no guaranteed earnings. No links,
// no wallet addresses.
const SENTENCE =
  "First prize is $1,000 for one radar script \u2014 the $1,325 pool closes December 14, entry is free, and 10 places get paid.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 160
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 160 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 160.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
