#!/usr/bin/env node
// Re-generates the search index from individual entity files.
// (Also run as part of `npm run data` via seed/index.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../../');
const DATA = path.join(root, 'public', 'data');

function load(rel) {
  const p = path.join(DATA, rel);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : [];
}

const sports      = load('sports/all.json');
const countries   = load('countries/all.json');
const athletes    = load('athletes/all.json');
const teams       = load('teams/all.json');
const competitions= load('competitions/all.json');
const venues      = load('venues/all.json');
const matches     = load('matches/all.json');
const records     = load('records/all.json');
const rankings    = load('rankings/all.json');
const compById    = new Map(competitions.map(c => [c.id, c]));
const day = iso => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const index = [
  ...sports.map(s       => ({ id: s.id, type: 'sport',       label: s.name, tags: s.aliases || [],            route: `/sports/${s.id}` })),
  ...countries.map(c    => ({ id: c.id, type: 'country',     label: c.name, tags: [c.code],                   route: `/countries/${c.id}` })),
  ...athletes.map(a     => ({ id: a.id, type: 'athlete',     label: a.name, tags: [a.sportId, a.countryId],   route: `/athletes/${a.id}` })),
  ...teams.map(t        => ({ id: t.id, type: 'team',        label: t.name, tags: [t.shortName, t.sportId, t.countryId], route: `/teams/${t.id}` })),
  ...competitions.map(c => ({ id: c.id, type: 'competition', label: c.name, tags: [c.shortName, c.sportId],  route: `/competitions/${c.id}` })),
  ...venues.map(v       => ({ id: v.id, type: 'venue',       label: v.name, tags: [v.city, v.countryId],     route: `/venues/${v.id}` })),
  ...matches.map(m => {
    const c = compById.get(m.competitionId);
    return {
      id: m.id, type: 'match', label: `${m.teams.map(t => t.label).join(' v ')}, ${m.matchType}`,
      tags: [c?.name, c?.shortName, m.sportId, m.date.slice(0, 4)].filter(Boolean),
      meta: day(m.date), route: `/matches/${m.id}`,
    };
  }),
  ...records.map(r => ({ id: r.id, type: 'record', label: r.title, tags: [r.holder.name, r.sportId], meta: r.holder.name, route: '/records' })),
  ...rankings.map(r => ({ id: r.id, type: 'ranking', label: `${r.governingBody} ${r.rankingType} rankings`, tags: [r.sportId], meta: day(r.asOf), route: '/rankings' })),
];

fs.mkdirSync(path.join(DATA, 'search'), { recursive: true });
fs.writeFileSync(path.join(DATA, 'search', 'index.json'), JSON.stringify(index, null, 2));
console.log(`Wrote search/index.json  (${index.length} entries)`);
