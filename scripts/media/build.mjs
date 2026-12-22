#!/usr/bin/env node
/**
 * Writes public/media/{athletes,sports}.json from the hand-verified Commons files
 * in picks.json. Only CC0, public domain, CC BY and CC BY-SA files are kept.
 * Run: node scripts/media/build.mjs
 */
import fs from 'node:fs';
import { files } from './commons.mjs';

const picks = JSON.parse(fs.readFileSync(new URL('./picks.json', import.meta.url), 'utf8'));

for (const [kind, map] of Object.entries(picks)) {
  const info = await files(Object.values(map));
  const out = {};
  for (const [id, title] of Object.entries(map)) {
    const f = info.get(title);
    if (f?.free && f.item.url) out[id] = f.item;
    else console.warn(`  skipped ${kind}/${id}: ${f ? 'not a free licence' : 'file not found'} (${title})`);
  }
  fs.writeFileSync(new URL(`../../public/media/${kind}.json`, import.meta.url), JSON.stringify(out, null, 2) + '\n');
  console.log(`${kind}: ${Object.keys(out).length}/${Object.keys(map).length}`);
}
