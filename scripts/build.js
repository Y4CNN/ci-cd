import { copyFileSync, mkdirSync } from 'node:fs';

const outputDirectory = new URL('../dist/', import.meta.url);
mkdirSync(outputDirectory, { recursive: true });
copyFileSync(new URL('../src/calculator.js', import.meta.url), new URL('../dist/calculator.js', import.meta.url));

console.log('Build generated in dist/.');
