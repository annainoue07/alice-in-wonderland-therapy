#!/usr/bin/env node
/**
 * Lists every unverified placeholder still left in the site content.
 * Run with: npm run check:todo
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SEARCH_DIRS = ['src/config', 'src/i18n', 'src/components', 'src/pages', 'src/layouts'];
const PATTERN = /\[TODO[：:][^\]]*\]/g;

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else if (/\.(ts|astro|mjs|js)$/.test(entry)) files.push(full);
  }
  return files;
}

let total = 0;
const byFile = new Map();

for (const dir of SEARCH_DIRS) {
  const full = join(ROOT, dir);
  let files = [];
  try {
    files = walk(full);
  } catch {
    continue;
  }

  for (const file of files) {
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      // Skip comment lines — the convention documents itself using the
      // same marker, and those are not outstanding work.
      const trimmed = line.trim();
      if (trimmed.startsWith('*') || trimmed.startsWith('//') || trimmed.startsWith('/*')) return;
      if (/PATTERN|TODO_MARKER|includes\('\[TODO/.test(line)) return;
      const matches = line.match(PATTERN);
      if (!matches) return;
      const key = relative(ROOT, file);
      if (!byFile.has(key)) byFile.set(key, []);
      for (const match of matches) {
        byFile.get(key).push({ line: i + 1, text: match });
        total += 1;
      }
    });
  }
}

if (total === 0) {
  console.log('\n  No placeholders left — every field has real content.\n');
  process.exit(0);
}

console.log(`\n  ${total} placeholder${total === 1 ? '' : 's'} still need real information:\n`);
for (const [file, hits] of byFile) {
  console.log(`  ${file}`);
  for (const hit of hits) {
    console.log(`    ${String(hit.line).padStart(4)}  ${hit.text}`);
  }
  console.log('');
}
