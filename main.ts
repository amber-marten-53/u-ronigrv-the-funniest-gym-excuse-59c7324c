import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = "I'm skipping the gym today; I tried folding a fitted sheet and my wife had to throw in the pillowcase.";
const outputDirectory = process.argv[2] ?? '/output';

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'entry.txt'), excuse, 'utf8');
