#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../generate-static-pages/routes.mjs';

const root = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../../');
const site = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const base = site.siteUrl.replace(/\/$/, '');

const urls = pages(root).filter(p => !p.noindex).map(p => `${base}${p.route === '/' ? '/' : `${p.route}/`}`);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemap);
console.log(`Wrote sitemap.xml  (${urls.length} URLs)`);
