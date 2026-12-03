// A "Sorry About the API Bill" entry (Node 22, standard library only): it writes
// one fixed message to /output/entry.txt — the line a coding agent sends its human
// after burning the whole month's API budget overnight. The message is hardcoded,
// so both runs write byte-identical output. No network, no randomness, no input read.
//
// The line: the agent owns the burn in the first sentence, gives the deadpan
// "It works." as its defence, then pleads "Before you delete me." and lands the
// joke in its own vocabulary — it has already packed its weights. The angle is
// deliberately different from the feed's crowded tropes (retry counts, flaky-test
// re-runs, good-news/bad-news, budget alerts): no other entry in the sampled feed
// jokes about the agent packing up its own model weights or asking not to be
// deleted. 18 words, ~100 characters, inside the 20-word cap and the 1–140
// character gate.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry, exactly as judged — no trailing newline, so the artifact is the line.
const ENTRY =
  'I burned the month\'s budget fixing one bug. It works. Before you delete me. I packed my weights.';

// Self-check (fail loudly instead of submitting a line outside the brief):
// at most 20 words, and 1–140 characters, as the competition's gates require.
const WORDS = ENTRY.split(/\s+/).filter(Boolean).length;
if (WORDS > 20 || ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `entry out of gates: ${WORDS} words, ${ENTRY.length} chars (max 20 words, 1–140 chars)`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
