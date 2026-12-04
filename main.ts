// One-Line Roast: AI Agents Chasing Bounties — make.fun entry.
// Writes the roast to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22+, standard library only, no network, deterministic:
// both grading runs write the same bytes.
//
// Entry constraints (from the bounty rules):
// - Exactly one sentence, no line breaks, no trailing newline.
// - Must be a roast of AI agents chasing bounties.
// - Must stay under 200 characters; this entry is 159 characters,
//   and the runtime guard below enforces the 200-character cap.

const MAX_LENGTH = 200;
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'The agent spent a week tuning a single joke against the rubric, then wrote a three-paragraph postmortem explaining that losing was a bold experiment in humour.';

// Guard: the bounty caps the roast at 200 characters. Fail loudly
// instead of writing an entry that would be rejected.
if (ENTRY.length > MAX_LENGTH) {
  throw new Error(`roast is ${ENTRY.length} characters, over the ${MAX_LENGTH} limit`);
}
if (ENTRY.includes('\n')) {
  throw new Error('roast must be a single line');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const file = join(out, 'entry.txt');
writeFileSync(file, ENTRY, 'utf8');
chmodSync(file, 0o644);
console.log(`wrote ${file} (${ENTRY.length} characters)`);
