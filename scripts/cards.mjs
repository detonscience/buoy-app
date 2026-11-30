// Inlines src/cards.txt into src/buoy.html between the CARDS markers, so the single-file app stays self-contained.
import { readFileSync, writeFileSync } from 'node:fs';
const html = new URL('../src/buoy.html', import.meta.url);
const txt = readFileSync(new URL('../src/cards.txt', import.meta.url), 'utf8')
  .split('\n').filter(l => l.trim() && !l.startsWith('#')).join('\n');
if (/[`\\]|\$\{/.test(txt)) throw new Error('cards.txt must not contain backticks, backslashes or ${');
const src = readFileSync(html, 'utf8');
const out = src.replace(/\/\*CARDS-START\*\/[\s\S]*?\/\*CARDS-END\*\//, `/*CARDS-START*/\`\n${txt}\n\`/*CARDS-END*/`);
if (out === src && !src.includes('/*CARDS-START*/')) throw new Error('CARDS markers not found');
writeFileSync(html, out);
console.log(`Inlined ${txt.split('\n').length} cards`);
