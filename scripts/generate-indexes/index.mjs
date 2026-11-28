#!/usr/bin/env node
// Regenerates per-entity index files from the individual JSON files.
// The seed/index.mjs already writes these; this script is a standalone refresh.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../../');
const DATA = path.join(root, 'public', 'data');

function load(rel) {
  const p = path.join(DATA, rel);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null;
}

function write(rel, data) {
  const dest = path.join(DATA, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, JSON.stringify(data, null, 2));
  console.log(`  refreshed ${path.relative(root, dest)}`);
}

const entities = ['sports', 'countries', 'athletes', 'teams', 'competitions'];
for (const e of entities) {
  const all = load(`${e}/all.json`);
  if (!all) { console.warn(`  skip ${e} (all.json not found)`); continue; }
  const index = Object.fromEntries(all.map(item => [item.id, item]));
  write(`${e}/index.json`, index);
}

console.log('Indexes refreshed.');
