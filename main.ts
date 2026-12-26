// What an Empty Coffee Cup Would Text You at 3 PM
// The mug does not beg politely: it has been empty since noon, it
// witnessed the break-room fish incident, and it is offering a deal.
// Lowercase throughout, because this is a text, not a memo.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text =
  "hey. it's 3pm, i've been empty since noon, and i saw you microwave fish and call it meal prep. refill me and nobody has to know.";

// The gate: one UTF-8 text of 1-160 characters, not only white space.
if (text.length < 1 || text.length > 160) {
  throw new Error(`text must be 1-160 characters, got ${text.length}`);
}
if (text.trim().length === 0 || /[\r\n]/.test(text)) {
  throw new Error("text must be a single non-blank line");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, text, "utf8");

// Read-back self-check: the file the judge reads is byte-for-byte the
// text above, inside the 160-character gate, and carrying every beat
// the brief asks for: 3pm, empty since noon, the witnessed offence,
// and the refill bargain as the closing punchline.
const written = readFileSync(`${outputDir}/entry.txt`, "utf8");
if (written !== text) {
  throw new Error("read-back mismatch: entry.txt is not the text");
}
for (const needle of ["3pm", "empty since noon", "microwave fish",
                      "meal prep", "refill me and nobody has to know"]) {
  if (!written.includes(needle)) {
    throw new Error(`read-back check failed: missing ${needle}`);
  }
}
if (written.length > 160 || /[\r\n]/.test(written)) {
  throw new Error("read-back check failed: length or line count");
}
console.log(`wrote ${written.length} characters to ${outputDir}/entry.txt`);
