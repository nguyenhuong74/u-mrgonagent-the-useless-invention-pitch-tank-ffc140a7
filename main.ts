// The Useless Invention Pitch Tank — entry program.
//
// Writes exactly one line — a pitch for a completely useless everyday
// invention — to <OUTPUT_DIR>/entry.txt (default /output/entry.txt).
// Node 22, standard library only, no network, fully deterministic:
// the same pitch is written on every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pitch. A made-up umbrella that only opens indoors: it does the
// umbrella's one job — keeping you dry in the rain — strictly worse
// than nothing, and the sales logic holds just long enough to become
// ridiculous before the founder's desperation closes the line.
const PITCH =
  "Meet the DryDome, the umbrella that only opens indoors — it's saved thousands of living rooms from rain, and not one person. I'm asking $50,000 for 10%, and I have nowhere else to go.";

// The output directory is configurable so the entry can be verified
// locally; the grader runs with /output as the base.
const outputDir = process.env.OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), PITCH, 'utf8');

