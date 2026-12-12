// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Writes one excuse line to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// The router speaks for itself: it did not quit, it fainted — outnumbered
// by devices, shouted over by a microwave, blinking SOS the whole time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't drop you, I fainted: 23 devices demanded 4K, the neighbour's microwave shouted over me, and my blinking light had been spelling SOS for an hour.";

// Gate guard: one line, 1-200 chars (this line: 153), 18-32 words
// (this line: 27), not only whitespace, no links, no doubled spaces.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside gate 1-200`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (/https?:\/\//.test(line)) {
  throw new Error("entry must not contain a link");
}
if (/  /.test(line)) {
  throw new Error("entry must not contain doubled spaces");
}

const words = line.split(" ").filter(Boolean);
if (words.length < 18 || words.length > 32) {
  throw new Error(`entry word count ${words.length} outside 18-32`);
}
// The excuse has to stay router-specific: the faint, the device pile-up,
// the microwave interference, and the SOS light must all survive.
for (const detail of [
  "I fainted",
  "23 devices demanded 4K",
  "neighbour's microwave",
  "blinking light",
  "spelling SOS",
]) {
  if (!line.includes(detail)) {
    throw new Error(`entry lost its specific detail: ${detail}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
