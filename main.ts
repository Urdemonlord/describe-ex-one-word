import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Describe Your Ex in One Word: "Typo"
// One word, four letters: the whole relationship was a mistake
// that spellcheck should have caught.
const WORD = "Typo";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

// Read back and refuse to pass silently if the file is not exactly
// the one word: no trailing newline, no extra whitespace, 1-111 chars.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== WORD) {
  throw new Error(`entry.txt must be exactly ${JSON.stringify(WORD)}`);
}
console.log(`wrote ${JSON.stringify(written)} (${written.length} chars)`);
