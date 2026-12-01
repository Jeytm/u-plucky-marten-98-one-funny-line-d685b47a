// One Funny Line — entry for u-plucky-marten-98-one-funny-line-d685b47a
// Writes a single original one-liner to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked an AI to write my apology; it said, \"As an AI, I cannot take responsibility for your choices either.\"";

// Gate guard: the sealed scorer requires 1-200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`Entry fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
