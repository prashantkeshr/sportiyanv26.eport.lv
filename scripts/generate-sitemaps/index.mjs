#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root    = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../../');
const DATA    = path.join(root, 'public', 'data');
const SITE    = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const BASE    = SITE.siteUrl.replace(/\/$/, '');

function load(rel) {
  const p = path.join(DATA, rel);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : [];
}

const sports      = load('sports/all.json');
const countries   = load('countries/all.json');
const athletes    = load('athletes/all.json');
const teams       = load('teams/all.json');
const competitions= load('competitions/all.json');

const urls = [
  { loc: '/', priority: 1.0, changefreq: 'daily' },
  { loc: '/sports', priority: 0.9, changefreq: 'weekly' },
  { loc: '/athletes', priority: 0.8, changefreq: 'weekly' },
  { loc: '/teams', priority: 0.8, changefreq: 'weekly' },
  { loc: '/competitions', priority: 0.8, changefreq: 'weekly' },
  { loc: '/countries', priority: 0.7, changefreq: 'monthly' },
  { loc: '/rankings', priority: 0.8, changefreq: 'weekly' },
  { loc: '/records', priority: 0.7, changefreq: 'monthly' },
  { loc: '/calendar', priority: 0.8, changefreq: 'daily' },
  { loc: '/search', priority: 0.6, changefreq: 'monthly' },
  ...sports.map(s       => ({ loc: `/sports/${s.id}`,       priority: 0.8, changefreq: 'weekly'  })),
  ...countries.map(c    => ({ loc: `/countries/${c.id}`,    priority: 0.7, changefreq: 'monthly' })),
  ...athletes.map(a     => ({ loc: `/athletes/${a.id}`,     priority: 0.7, changefreq: 'monthly' })),
  ...teams.map(t        => ({ loc: `/teams/${t.id}`,         priority: 0.7, changefreq: 'monthly' })),
  ...competitions.map(c => ({ loc: `/competitions/${c.id}`, priority: 0.7, changefreq: 'monthly' })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${BASE}${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority.toFixed(1)}</priority>
  </url>`).join('\n')}
</urlset>`;

fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemap);
console.log(`Wrote sitemap.xml  (${urls.length} URLs)`);
