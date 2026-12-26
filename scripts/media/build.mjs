#!/usr/bin/env node
/**
 * Writes public/media/{athletes,sports}.json from the hand-verified Commons files
 * in picks.json. Only CC0, public domain, CC BY, CC BY-SA,
 * GODL-India and OGL files are kept. `url` is about 800-960px wide, `thumb` about 250px;
 * both come from the API (originals smaller than the width are returned as-is).
 * Run: node scripts/media/build.mjs
 */
import fs from 'node:fs';
import { files } from './commons.mjs';

const picks = JSON.parse(fs.readFileSync(new URL('./picks.json', import.meta.url), 'utf8'));

for (const [kind, map] of Object.entries(picks)) {
  const info = await files(Object.values(map));
  const small = await files(Object.values(map), 250);
  const medium = await files(Object.values(map), 500);
  const out = {};
  for (const [id, title] of Object.entries(map)) {
    const f = info.get(title);
    const thumb = small.get(title)?.item.url;
    const mid = medium.get(title)?.item.url;
    if (f?.free && f.item.url && thumb) {
      const { url, ...credit } = f.item;
      out[id] = { url, mid, thumb, ...credit };
    }
    else console.warn(`  skipped ${kind}/${id}: ${f ? 'not a free licence' : 'file not found'} (${title})`);
  }
  fs.writeFileSync(new URL(`../../public/media/${kind}.json`, import.meta.url), JSON.stringify(out, null, 2) + '\n');
  console.log(`${kind}: ${Object.keys(out).length}/${Object.keys(map).length}`);
}
