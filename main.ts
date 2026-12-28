// Balanced brackets checker: one true/false verdict per input line.
//
// The scan works on raw bytes, so no decoding can invent or hide a
// bracket: only the six ASCII bracket bytes count, every other byte
// (quotes, backslashes, angle brackets, look-alike Unicode, NUL, a
// byte-order mark) is ignored, and a line ends only at an LF byte --
// never at a vertical tab, form feed, U+0085, U+2028 or U+2029.
// An empty line, and any line with no bracket, is balanced.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LF = 10;
const L_PAREN = 40; // (
const R_PAREN = 41; // )
const L_SQUARE = 91; // [
const R_SQUARE = 93; // ]
const L_CURLY = 123; // {
const R_CURLY = 125; // }

// The closer each opener waits for, indexed by the opener byte.
const WAITS_FOR = new Uint8Array(128);
WAITS_FOR[L_PAREN] = R_PAREN;
WAITS_FOR[L_SQUARE] = R_SQUARE;
WAITS_FOR[L_CURLY] = R_CURLY;

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
if (names.length !== 1) throw new Error("expected exactly one .in file");
const id = names[0].slice(0, -".in".length);
const data = readFileSync(join(inputDir, names[0]));

// One stack reused for every line: it holds the closers still owed,
// innermost last, so depth is just its length and a nest of any depth
// costs no call stack. Resetting it per line is O(1).
const owed: number[] = [];
const verdicts: string[] = [];
let balanced = true;
let lineHasBytes = false;

function endLine(): void {
  verdicts.push(balanced && owed.length === 0 ? "true\n" : "false\n");
  owed.length = 0;
  balanced = true;
  lineHasBytes = false;
}

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === LF) {
    endLine();
    continue;
  }
  lineHasBytes = true;
  if (!balanced) continue; // verdict already false; just find the LF
  if (byte === L_PAREN || byte === L_SQUARE || byte === L_CURLY) {
    owed.push(WAITS_FOR[byte]);
  } else if (byte === R_PAREN || byte === R_SQUARE || byte === R_CURLY) {
    // A closer must match the innermost opener; crossing kinds such
    // as ([)] and a closer with nothing open both fail here.
    if (owed.pop() !== byte) balanced = false;
  }
}
// The brief ends the file with an LF, which already closed the last
// line above (an empty last line ends with a second LF). Only a
// trailing partial line, if one ever appears, still needs a verdict.
if (lineHasBytes) endLine();

writeFileSync(join(outputDir, id + ".out"), verdicts.join(""));
