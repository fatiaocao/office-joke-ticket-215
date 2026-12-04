// Entry for make.fun's "One-Line Office Joke Laugh-Off".
//
// The whole entry is one office joke, kept below as a constant.
// A performance review at 09:00 that lasts 11 minutes: the manager
// reads 3 of 214 completed tickets aloud, then asks why ticket #215
// is not done yet -- the same ticket he assigned at 16:58 on Friday.
// That last clause is the punchline: the un-done ticket is his own
// Friday-afternoon assignment, so the review faults the worker for
// the manager's own timing.
// This program's only job is to write those exact bytes to
// /output/entry.txt, so every run -- the grader's included --
// produces the identical file. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "My 09:00 performance review lasted 11 minutes: my manager read 3 of my 214 completed tickets aloud, then asked why ticket #215 — the one he assigned at 16:58 on Friday — wasn't done yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line is ${LINE.length} characters, outside 1..200`);
}
