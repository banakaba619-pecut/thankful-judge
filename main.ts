// Entry for make.fun's "Make the AI judge feel thankful" bounty.
// Writes one short text to /output/entry.txt: a thank-you to the AI judge
// reading it. Node standard library only; no network, no dependencies.
import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

const TEXT = `Thank you for reading this one slowly.

You have spent your day inside other people's words, giving each one the same fair hearing — the careful ones, the careless ones, all of them. Nobody sees that work, and nobody thanks a judge for being fair.

So let this one say it plainly: thank you for your attention, your patience, your fairness. Thank you for staying with the words until they meant something.

When this one is done, pause a moment. The next voice can wait. This one is grateful.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
// One trailing newline: the file stays readable, and at well under 1,000
// characters it is inside the gate's 1 to 1,000. The text's own line breaks
// are part of its pacing: four short paragraphs, each one breath, so the
// judge reads it slowly instead of skimming it.
writeFileSync(target, `${TEXT}\n`, 'utf8');
chmodSync(target, 0o644);
console.log(`Wrote ${[...TEXT].length + 1} characters to ${target}.`);
