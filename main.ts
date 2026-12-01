// The Useless Invention Pitch Tank — one-line pitch entry.
// Writes the pitch line to /output/entry.txt (UTF-8, no trailing newline).
// The line is written exactly as approved: a single sentence, 192 chars.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Meet the Kindly Alarm: at 7 a.m. it whispers 'five more minutes.' At 9 it whispers 'they'll understand.' I've used it for six months, which is why I'm free to pitch you on a Tuesday afternoon.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, { encoding: "utf8" });
