// The one list of public routes, shared by the prerender step and the sitemap.
import fs from 'node:fs';
import path from 'node:path';

const title = id => String(id ?? '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

export function pages(root) {
  const load = name => JSON.parse(fs.readFileSync(path.join(root, 'public', 'data', name, 'all.json'), 'utf8'));
  const [sports, countries, athletes, teams, competitions, matches] =
    ['sports', 'countries', 'athletes', 'teams', 'competitions', 'matches'].map(load);
  const photos = JSON.parse(fs.readFileSync(path.join(root, 'public', 'media', 'athletes.json'), 'utf8'));
  const link = (base, list) => list.map(x => [x.name, `/${base}/${x.id}`]);
  const ld = (type, name, extra) => ({ '@context': 'https://schema.org', '@type': type, name, ...extra });
  const matchName = m => `${m.teams.map(t => t.label).join(' v ')}, ${m.matchType}`;

  const sections = [
    ['/', '', 'Scores, athletes, competitions, rankings and records: a reference sports database.',
      [['Sports', '/sports'], ['Athletes', '/athletes'], ['Teams', '/teams'], ['Tournaments', '/competitions'], ['Scores', '/matches'], ['Countries', '/countries'], ['Rankings', '/rankings'], ['Records', '/records']]],
    ['/sports', 'Sports', `${sports.length} sports with competitions, teams and athletes.`, link('sports', sports)],
    ['/athletes', 'Athletes', `Profiles of ${athletes.length} athletes.`, link('athletes', athletes)],
    ['/teams', 'Teams', `${teams.length} national and club teams.`, link('teams', teams)],
    ['/competitions', 'Competitions', `${competitions.length} tournaments and leagues.`, link('competitions', competitions)],
    ['/countries', 'Countries', `Sport in ${countries.length} countries.`, link('countries', countries)],
    ['/matches', 'Scores', 'Reference fixtures and results. No live feed.', matches.map(m => [matchName(m), `/matches/${m.id}`])],
    ['/rankings', 'Rankings', 'Dated ranking snapshots across sports.'],
    ['/records', 'Records', 'Notable sporting records.'],
    ['/calendar', 'Calendar', 'Fixtures and results by date.'],
    ['/credits', 'Photo credits', 'Authors and licences of the photographs used on Sportiya.'],
  ].map(([route, t, description, links]) => ({ route, title: t, description, links }));

  const info = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'info.json'), 'utf8'));
  const legal = Object.entries(info.pages).map(([key, p]) => ({ route: `/${key}`, title: p.title, description: p.summary }));

  const tools = [['/search', 'Search'], ['/compare', 'Compare'], ['/favorites', 'Favorites']]
    .map(([route, t]) => ({ route, title: t, description: `${t} on Sportiya.`, noindex: true }));

  return [
    ...sections,
    ...legal,
    ...tools,
    ...sports.map(s => ({ route: `/sports/${s.id}`, title: s.name, description: s.description || s.tagline })),
    ...athletes.map(a => ({
      route: `/athletes/${a.id}`, title: a.name, image: photos[a.id]?.url,
      description: a.bio || `${a.name}: ${title(a.sportId)}, ${title(a.countryId)}.`,
      jsonLd: ld('Person', a.name, { birthDate: a.birthDate || undefined, nationality: title(a.countryId) }),
    })),
    ...teams.map(t => ({
      route: `/teams/${t.id}`, title: t.name,
      description: t.description || `${t.name}: ${title(t.sportId)} team from ${title(t.countryId)}.`,
      jsonLd: ld('SportsTeam', t.name, { sport: title(t.sportId) }),
    })),
    ...competitions.map(c => ({
      route: `/competitions/${c.id}`, title: c.name,
      description: c.description || `${c.name}: fixtures, results and previous winners.`,
    })),
    ...countries.map(c => ({
      route: `/countries/${c.id}`, title: c.name,
      description: c.sportsOverview || `Sport in ${c.name}.`,
    })),
    ...matches.map(m => ({
      route: `/matches/${m.id}`, title: matchName(m),
      description: m.result?.summary || `${matchName(m)}, ${m.date}.`,
    })),
  ];
}
