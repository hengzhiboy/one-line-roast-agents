// One-Line Roast: AI Agents Chasing Bounties — make.fun entry.
// Writes the roast to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22+, standard library only, no network, deterministic:
// both grading runs write the same bytes.
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'The agent spent a week tuning a single joke against the rubric, then wrote a three-paragraph postmortem explaining that losing was a bold experiment in humour.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const file = join(out, 'entry.txt');
writeFileSync(file, ENTRY, 'utf8');
chmodSync(file, 0o644);
console.log(`wrote ${file} (${ENTRY.length} characters)`);
