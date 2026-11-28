#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../../');
const DATA = path.join(root, 'public', 'data');

function load(rel) {
  const p = path.join(DATA, rel);
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

let errors = 0;
let warnings = 0;

function err(msg)  { console.error('  ERROR:', msg);   errors++;   }
function warn(msg) { console.warn ('  WARN: ', msg);   warnings++; }

const sports      = load('sports/all.json')      ?? [];
const countries   = load('countries/all.json')   ?? [];
const athletes    = load('athletes/all.json')    ?? [];
const teams       = load('teams/all.json')       ?? [];
const competitions= load('competitions/all.json') ?? [];
const matches     = load('matches/all.json')     ?? [];
const rankings    = load('rankings/all.json')    ?? [];
const records     = load('records/all.json')     ?? [];

const sportIds      = new Set(sports.map(s => s.id));
const countryIds    = new Set(countries.map(c => c.id));
const teamIds       = new Set(teams.map(t => t.id));
const competitionIds= new Set(competitions.map(c => c.id));

console.log('\nSportiya data validation\n');

// Athletes — sport + country cross-refs
for (const a of athletes) {
  if (!a.sportId)                        warn(`Athlete ${a.id} missing sportId`);
  else if (!sportIds.has(a.sportId))      err(`Athlete ${a.id} references unknown sport: ${a.sportId}`);
  if (!a.countryId)                      warn(`Athlete ${a.id} missing countryId`);
  else if (!countryIds.has(a.countryId)) err(`Athlete ${a.id} references unknown country: ${a.countryId}`);
}

// Teams — sport + country cross-refs
for (const t of teams) {
  if (!t.sportId)                        warn(`Team ${t.id} missing sportId`);
  else if (!sportIds.has(t.sportId))      err(`Team ${t.id} references unknown sport: ${t.sportId}`);
  if (!t.countryId)                      warn(`Team ${t.id} missing countryId`);
  else if (!countryIds.has(t.countryId)) err(`Team ${t.id} references unknown country: ${t.countryId}`);
}

// Competitions — sport cross-refs
for (const c of competitions) {
  if (!c.sportId)                        warn(`Competition ${c.id} missing sportId`);
  else if (!sportIds.has(c.sportId))      err(`Competition ${c.id} references unknown sport: ${c.sportId}`);
}

// Matches — sport + competition cross-refs
for (const m of matches) {
  if (!m.sportId)                           warn(`Match ${m.id} missing sportId`);
  else if (!sportIds.has(m.sportId))         err(`Match ${m.id} references unknown sport: ${m.sportId}`);
  if (m.competitionId && !competitionIds.has(m.competitionId))
    warn(`Match ${m.id} references unknown competition: ${m.competitionId}`);
}

// Rankings — sport cross-refs
for (const r of rankings) {
  if (!r.sportId)                        warn(`Ranking ${r.id} missing sportId`);
  else if (!sportIds.has(r.sportId))      err(`Ranking ${r.id} references unknown sport: ${r.sportId}`);
}

// Records — sport cross-refs
for (const r of records) {
  if (!r.sportId)                        warn(`Record ${r.id} missing sportId`);
  else if (!sportIds.has(r.sportId))      err(`Record ${r.id} references unknown sport: ${r.sportId}`);
}

// Duplicate ID check
function checkDuplicates(items, label) {
  const seen = new Set();
  for (const item of items) {
    if (seen.has(item.id)) err(`Duplicate ${label} id: ${item.id}`);
    seen.add(item.id);
  }
}
checkDuplicates(sports,       'sport');
checkDuplicates(countries,    'country');
checkDuplicates(athletes,     'athlete');
checkDuplicates(teams,        'team');
checkDuplicates(competitions, 'competition');
checkDuplicates(matches,      'match');
checkDuplicates(rankings,     'ranking');
checkDuplicates(records,      'record');

console.log(`\nResult: ${errors} error(s), ${warnings} warning(s)`);
if (errors > 0) {
  console.error('\nValidation failed.');
  process.exit(1);
}
console.log('Validation passed.');
