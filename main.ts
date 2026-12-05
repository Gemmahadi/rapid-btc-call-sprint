// Rapid BTC Call Sprint — one-line Bitcoin call, written in this session on 5 Dec 2026.
// Bitcoin crashed below $46,000 overnight (day low $42,000, $44,428 at 11:19 WIB per Finnhub,
// down ~15% in a day and ~27% in a week). The program writes a single committed call to
// /output/entry.txt. The gate wants UTF-8 text of 1 to 160 characters, not only whitespace;
// the judge ranks calls on direction, a checkable level, a real signal, sharp wording,
// and believability after a crash like this one.
//
// Local run (outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The call: downside first. $40k is the next level the forced-selling cascade points to;
// $50k is the level the bounce would have to reclaim, and bounces keep meeting sellers.
const CALL =
  'Bitcoin bleeds to $40,000 before $50,000: forced selling broke the $46,000 floor, and every bounce is meeting sellers, not buyers.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), CALL + '\n', 'utf8');

// Local echo of the gate: length and non-blankness, so a bad line is caught before submit.
const chars = [...CALL].length;
if (chars < 1 || chars > 160 || CALL.trim().length === 0) {
  console.error(`entry.txt: ${chars} chars (gate wants 1-160, not only whitespace)`);
  process.exitCode = 1;
} else {
  console.error(`entry.txt: ${chars} chars, ok`);
}
