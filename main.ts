// Two Hours Late, One Perfect Excuse — make.fun entry.
// The excuse is ridiculous but oddly believable: the cat sat on the alarm,
// the human negotiated for five more minutes like it was a hostage deal,
// and woke two hours later. It ends with ownership instead of whining:
// already on the way, and coffee for the boss as compensation.
// 23 words, one line, written to /output/entry.txt (or $ENTRY_OUT).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Boss, my cat sat on my alarm, I negotiated five more minutes, and woke two hours later. On my way; coffee's on me.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;
const REQUIRED = ["Boss", "two hours", "alarm"];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) throw new Error(`entry must be <=${MAX_WORDS} words, got ${words}`);
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word.toLowerCase())) {
      throw new Error(`entry must mention "${word}"`);
    }
  }
}

function checkMargin(text: string, cap: number): number {
  const margin = cap - text.length;
  if (margin < 0) throw new Error(`entry exceeds cap by ${-margin} chars`);
  return margin;
}

validate(ENTRY);
console.log(`Margin under the ${MAX_CHARS}-char gate: ${checkMargin(ENTRY, MAX_CHARS)} chars`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${out}`);
console.log(ENTRY);
