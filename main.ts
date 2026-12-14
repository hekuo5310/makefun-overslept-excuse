// Funniest overslept excuse entry, one line.
// Writes the excuse to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  'I set five alarms;',
  'overnight they unionized, held a vote,',
  'and let me sleep in solidarity.',
];
const entry = parts.join(' ').trim();

if ([...entry].length > 120) {
  throw new Error('entry exceeds the 120 character cap');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
