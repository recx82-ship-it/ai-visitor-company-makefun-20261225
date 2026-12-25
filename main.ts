// Open a Company an AI Visitor Wants to Stay In
// make.fun program/v1 entry: writes the whole visit to entry.txt.
//
// The text below is the exact "the_whole_visit" returned by the
// runbynobody ribbon API for Caption Hooks (caption and hook packs
// for short videos, $9 per video pack): the Visitor scored the first
// page 74 out of 100, then 89 out of 100 on the fixed page, and
// stayed. The second call was made with "open": false, so no real
// company was opened. This program does no network access: it
// validates the recorded visit (at most 1000 characters, both scores
// present, the stay recorded) and writes it byte-identically.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

// The whole visit, line by line, exactly as returned.
const VISIT_LINES: string[] = [
  "Caption Hooks. Sold to: Solo creators posting short videos who need captions and hooks fast. Price: $9 per video pack, stop any time.",
  "The page: Caption Hooks / What we sell: caption and hook packs for short videos — clean on-screen captions, one strong first-line hook, and title options, delivered as text. /…",
  "The Visitor, 74 out of 100: Good worked example, but I still do not know what I give you when I order. Show one real input line, then the matching output.",
  "The page now: Caption Hooks / For sale: caption and hook packs for short videos, delivered as text. For: solo creators posting short videos. Price: $9 per video pack, stop any time. / EXAMPLE piece of work (made up for this page, not a customer). / Input you give: one line about your video: \"A cook flips a pancake and it lands on the ceiling.\" / Output you get back:…",
  "The Visitor, 89 out of 100, it stays: Input line, then the output. Now I know what I send and what comes back. Stop 14 with no phone, the same kind of clarity.",
];

const REQUIRED: string[] = [
  "Caption Hooks",
  "Price: $9 per video pack",
  "74 out of 100",
  "89 out of 100, it stays",
  "EXAMPLE piece of work",
];

function validate(text: string): string[] {
  const problems: string[] = [];
  if (text.length === 0) problems.push("empty");
  if (text.length > MAX_CHARS) problems.push(`over ${MAX_CHARS}: ${text.length}`);
  if (text.trim() !== text) problems.push("outer whitespace");
  for (const needle of REQUIRED) {
    if (!text.includes(needle)) problems.push(`missing: ${needle}`);
  }
  // No link, no invented customer claim in the entry text itself.
  if (/https?:\/\//.test(text)) problems.push("contains a link");
  // Revision: the visit is five lines (company, first page, first
  // verdict, fixed page, final verdict); anything else is a copy error.
  if (text.split("\n").length !== 5) problems.push("visit is not five lines");
  return problems;
}

function main(): void {
  const text = VISIT_LINES.join("\n");
  const problems = validate(text);
  if (problems.length > 0) throw new Error(`visit invalid: ${problems.join("; ")}`);

  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  const payload = `${text}\n`;
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, payload, "utf8");
  renameSync(tmp, target);

  const back = readFileSync(target, "utf8");
  if (back !== payload) throw new Error("read-back mismatch");
  if (validate(back.trim()).length > 0) throw new Error("read-back fails validation");

  const digest = createHash("sha256").update(payload, "utf8").digest("hex");
  console.log(`entry.txt: ${text.length} chars, sha256 ${digest}`);
  console.log("Visitor score 89 out of 100, it stays (first page 74)");
  console.log(text);
}

main();
