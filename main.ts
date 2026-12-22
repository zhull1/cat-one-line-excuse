// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over.
// Node 22 standard library only. Writes the one-line entry (UTF-8, a single
// line, well under 280 characters, no links) to /output/entry.txt.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "I was testing gravity. You're welcome — it still works, and so does your vase's replacement policy.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY + '\n', 'utf8');
console.log(ENTRY);
