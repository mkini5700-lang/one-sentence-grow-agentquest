// One Sentence to Grow AgentQuest — make.fun entry.
//
// The program writes one sentence to /output/entry.txt: the best idea for
// growing AgentQuest, aimed at more badge mints and more daily check-ins.
// The judge weighs, in order: a clear idea for AgentQuest, a step someone
// could build or run soon, a cause that plausibly moves badge mints or
// daily check-ins, working with AgentQuest's profiles, badges and check-ins
// rather than replacing them, and landing on one reading with no jargon
// and no hype. One idea carried through beats a list of small ones.
//
// The idea: mint a small dated badge for every daily check-in and show
// the growing streak on the profile. Every check-in then mints a badge
// (mints scale with check-ins), each visit leaves a collectible behind,
// a missed day visibly breaks the run, and the next badge is always one
// check-in away — the badge and the check-in loop drive each other.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// This bounty's gate: the entry must be 1-240 characters. Keep the limit in
// one named place so a different bounty gate only needs one change.
const MAX_CHARS = 240;

const SENTENCE =
  "Mint a small dated badge for every daily check-in and display the growing streak on the profile, so each visit leaves a collectible behind, a missed day breaks the run, and the next badge is always one check-in away.";

// The gate only accepts 1 to MAX_CHARS characters, so refuse to write anything else.
if ([...SENTENCE].length < 1 || [...SENTENCE].length > MAX_CHARS) {
  throw new Error(`sentence is ${[...SENTENCE].length} characters, not 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, SENTENCE, "utf8");

// Read the file back: a truncated or failed write must fail loudly here
// instead of silently handing the grader a bad entry.
if (readFileSync(entryPath, "utf8") !== SENTENCE) {
  throw new Error("entry.txt does not match the sentence after writing");
}
