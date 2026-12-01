import { mkdirSync, writeFileSync } from 'node:fs';

const excuse = "I'm skipping the gym today because I spent the morning wrestling a fitted sheet, and my wife had to throw in the pillowcase.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', excuse, 'utf8');
