#!/usr/bin/env node
/**
 * Sportiya seed runner — generates all JSON data files in public/data/
 * Run: node scratchpad/seed/index.mjs  (from project root)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { sports }       from './sports.mjs';
import { countries }    from './countries.mjs';
import { athletes }     from './athletes.mjs';
import { teams }        from './teams.mjs';
import { venues }       from './venues.mjs';
import { competitions } from './competitions.mjs';
import { matches }      from './matches.mjs';
import { rankings }     from './rankings.mjs';
import { records }      from './records.mjs';

const __dir = fileURLToPath(new URL('.', import.meta.url));
const root  = path.resolve(__dir, '../../');
const DATA  = path.join(root, 'public', 'data');

function write(rel, data) {
  const dest = path.join(DATA, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, JSON.stringify(data, null, 2));
  console.log(`  wrote  ${path.relative(root, dest)}  (${JSON.stringify(data).length} bytes)`);
}

function writeIndex(rel, items, keyFn = (x) => x.id) {
  const index = Object.fromEntries(items.map((x) => [keyFn(x), x]));
  write(rel, index);
}

// ── Helpers ──────────────────────────────────────────────────────────────────

/** Group items into buckets by a key-producing function. Returns {key: item[]} */
function groupBy(items, keyFn) {
  const map = {};
  for (const item of items) {
    const k = keyFn(item);
    if (!k) continue;
    (map[k] ??= []).push(item);
  }
  return map;
}

console.log('\nSportiya seed runner\n');

// ── Sports ───────────────────────────────────────────────────────────────────
write('sports/all.json', sports);
writeIndex('sports/index.json', sports);

for (const sport of sports) {
  write(`sports/${sport.id}.json`, sport);
}

// ── Countries ────────────────────────────────────────────────────────────────
write('countries/all.json', countries);
writeIndex('countries/index.json', countries);

for (const country of countries) {
  write(`countries/${country.id}.json`, country);
}

// ── Athletes ─────────────────────────────────────────────────────────────────
// Strip timeline/awards from list view to keep file small
const athleteSummaries = athletes.map(({ id, name, sportId, countryId, status, role, bio, achievements, statistics }) => ({
  id, name, sportId, countryId, status, role,
  bio: bio?.slice(0, 200),
  achievementCount: achievements?.length ?? 0,
  statCount: statistics?.length ?? 0,
}));

write('athletes/all.json', athleteSummaries);
writeIndex('athletes/index.json', athleteSummaries);

for (const athlete of athletes) {
  write(`athletes/${athlete.id}.json`, athlete);
}

// By-sport indexes
const athletesBySport = groupBy(athletes, (a) => a.sportId);
for (const [sportId, list] of Object.entries(athletesBySport)) {
  write(`sports/${sportId}/athletes.json`, list.map((a) => a.id));
}

// By-country indexes
const athletesByCountry = groupBy(athletes, (a) => a.countryId);
for (const [countryId, list] of Object.entries(athletesByCountry)) {
  write(`countries/${countryId}/athletes.json`, list.map((a) => a.id));
}

const teamsByCountry = groupBy(teams, (t) => t.countryId);
for (const [countryId, list] of Object.entries(teamsByCountry)) {
  write(`countries/${countryId}/teams.json`, list.map((t) => t.id));
}

// ── Teams ────────────────────────────────────────────────────────────────────
const teamSummaries = teams.map(({ id, name, shortName, sportId, countryId, kind, city, founded, description }) => ({
  id, name, shortName, sportId, countryId, kind, city, founded,
  bio: description?.slice(0, 200),
}));

write('teams/all.json', teamSummaries);
writeIndex('teams/index.json', teamSummaries);

for (const team of teams) {
  write(`teams/${team.id}.json`, team);
}

const teamsBySport = groupBy(teams, (t) => t.sportId);
for (const [sportId, list] of Object.entries(teamsBySport)) {
  write(`sports/${sportId}/teams.json`, list.map((t) => t.id));
}

// ── Venues ───────────────────────────────────────────────────────────────────
write('venues/all.json', venues);
writeIndex('venues/index.json', venues);

// ── Competitions ─────────────────────────────────────────────────────────────
const competitionSummaries = competitions.map(({ id, name, shortName, sportId, tier, region, format, inception, govBody, winnersCount }) => ({
  id, name, shortName, sportId, tier, region, format, inception, govBody,
  winnersCount: winnersCount ?? 0,
}));

write('competitions/all.json', competitionSummaries);
writeIndex('competitions/index.json', competitionSummaries);

for (const comp of competitions) {
  write(`competitions/${comp.id}.json`, comp);
}

const competitionsBySport = groupBy(competitions, (c) => c.sportId);
for (const [sportId, list] of Object.entries(competitionsBySport)) {
  write(`sports/${sportId}/competitions.json`, list.map((c) => c.id));
}

// ── Matches ───────────────────────────────────────────────────────────────────
write('matches/all.json', matches);
writeIndex('matches/index.json', matches);

for (const match of matches) {
  write(`matches/${match.id}.json`, match);
}

const matchesBySport = groupBy(matches, (m) => m.sportId);
for (const [sportId, list] of Object.entries(matchesBySport)) {
  write(`sports/${sportId}/matches.json`, list.map((m) => m.id));
}

// ── Rankings ─────────────────────────────────────────────────────────────────
write('rankings/all.json', rankings);

const rankingsBySport = groupBy(rankings, (r) => r.sportId);
for (const [sportId, list] of Object.entries(rankingsBySport)) {
  write(`rankings/${sportId}.json`, list);
}

// ── Records ──────────────────────────────────────────────────────────────────
write('records/all.json', records);

const recordsBySport = groupBy(records, (r) => r.sportId);
for (const [sportId, list] of Object.entries(recordsBySport)) {
  write(`records/${sportId}.json`, list);
}

// ── Global search index ──────────────────────────────────────────────────────
const searchIndex = [
  ...sports.map((s)      => ({ id: s.id, type: 'sport',      label: s.name, tags: s.aliases || [], route: `/sports/${s.id}` })),
  ...countries.map((c)   => ({ id: c.id, type: 'country',    label: c.name, tags: [c.code], route: `/countries/${c.id}` })),
  ...athletes.map((a)    => ({ id: a.id, type: 'athlete',    label: a.name, tags: [a.sportId, a.countryId], route: `/athletes/${a.id}` })),
  ...teams.map((t)       => ({ id: t.id, type: 'team',       label: t.name, tags: [t.shortName, t.sportId, t.countryId], route: `/teams/${t.id}` })),
  ...competitions.map((c)=> ({ id: c.id, type: 'competition',label: c.name, tags: [c.shortName, c.sportId], route: `/competitions/${c.id}` })),
  ...venues.map((v)      => ({ id: v.id, type: 'venue',      label: v.name, tags: [v.city, v.countryId], route: `/venues/${v.id}` })),
];

write('search/index.json', searchIndex);

// ── Meta manifest ─────────────────────────────────────────────────────────────
const manifest = {
  generatedAt: new Date().toISOString(),
  counts: {
    sports:       sports.length,
    countries:    countries.length,
    athletes:     athletes.length,
    teams:        teams.length,
    venues:       venues.length,
    competitions: competitions.length,
    matches:      matches.length,
    rankings:     rankings.length,
    records:      records.length,
    searchEntries: searchIndex.length,
  },
};

write('manifest.json', manifest);

console.log('\nDone.');
console.log(JSON.stringify(manifest.counts, null, 2));
