import { useEffect, useState } from 'react';
import { fetchData, type Athlete, type Country, type Sport } from '../../data/loader';
import { useFetch } from '../../hooks/useFetch';

export interface Source { label: string; url?: string }
export interface AthleteSummary extends Athlete { achievementCount: number; statCount: number }
export interface Stat { id: string; label: string; value: string | number; scope?: string; asOf?: string; unit?: string }
export interface FullAthlete extends Omit<Athlete, 'birthDate' | 'achievements' | 'statistics' | 'timeline'> {
  birthDate?: string | null; birthPlace?: string | null; gender?: string; playingStyle?: string | null;
  teamIds?: string[]; aliases?: string[]; achievements?: string[]; awards?: string[];
  statistics?: Stat[]; timeline?: { year: number; text?: string; event?: string }[]; sources?: Source[];
}
export interface Honour { title: string; years: (number | string)[]; count: number; note?: string }
export interface FullTeam {
  id: string; name: string; shortName: string; sportId: string; countryId: string; kind: string; gender?: string;
  city?: string | null; founded?: number | null; description?: string; venueId?: string | null;
  honours?: Honour[]; coach?: string | null; captain?: string | null; rivalries?: string[];
  competitionIds?: string[]; sources?: Source[];
}
export interface Winner { year: number | string; winner: string; runnerUp?: string | null; host?: string | null; winnerTeamId?: string | null }
export interface FullCompetition {
  id: string; name: string; shortName?: string; sportId: string | null; level?: string; gender?: string;
  countryId?: string | null; regionLabel?: string | null; organizer?: string; format?: string; frequency?: string;
  firstEdition?: number | null; officialSite?: string; description?: string; qualification?: string | null;
  previousWinners?: Winner[]; previousWinnersNote?: string | null; venueNote?: string; sources?: Source[];
}
export interface MatchItem {
  id: string; sportId: string; competitionId?: string | null; matchType: string; date: string; status: string;
  teams: { teamId?: string | null; label: string }[]; season?: string | null; venueLabel?: string;
  result?: { winner?: string | null; summary?: string; score?: string } | null;
}
export interface Venue { id: string; name: string; city: string; countryId: string; capacity?: number }

const cache = new Map<string, Promise<unknown>>();
function cached<T>(path: string): Promise<T> {
  let p = cache.get(path);
  if (!p) {
    p = fetchData<T>(path);
    cache.set(path, p);
    p.catch(() => cache.delete(path));
  }
  return p as Promise<T>;
}

/** Loads many detail files; null while loading. Failed files are skipped. */
export function useMany<T>(paths: string[]): T[] | null {
  const key = paths.join('|');
  const [state, setState] = useState<{ key: string; data: T[] }>();
  useEffect(() => {
    let alive = true;
    Promise.allSettled((key ? key.split('|') : []).map(p => cached<T>(p))).then(results => {
      if (!alive) return;
      setState({ key, data: results.flatMap(r => (r.status === 'fulfilled' ? [r.value] : [])) });
    });
    return () => { alive = false; };
  }, [key]);
  return state && state.key === key ? state.data : null;
}

export const titleCase = (s: string) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

/** Sport and country display names, with a readable fallback for ids not in the directory. */
export function useNames() {
  const { data: sports } = useFetch<Sport[]>('sports/all.json');
  const { data: countries } = useFetch<Country[]>('countries/all.json');
  const sport = (id?: string | null) => (id ? sports?.find(s => s.id === id)?.name ?? titleCase(id) : 'Multi-sport');
  const country = (id?: string | null) => (id ? countries?.find(c => c.id === id)?.name ?? titleCase(id) : '—');
  return { sport, country, sports, countries };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function fmtDate(iso?: string | null) {
  const m = iso?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : iso ?? '—';
}
export const fmtMonth = (key: string) => `${MONTHS[Number(key.slice(5, 7)) - 1]} ${key.slice(0, 4)}`;
export const fmtNum = (v: number | string) => (typeof v === 'number' ? v.toLocaleString('en-GB', { maximumFractionDigits: 3 }) : v);
export const uniq = (values: string[]) => Array.from(new Set(values)).sort();

/** Match data names national sides by country id; those are treated as the men's side. */
export function teamMatches(team: FullTeam, matches: MatchItem[]) {
  return matches.filter(m => m.teams.some(t =>
    t.teamId === team.id ||
    (team.kind === 'national' && team.gender !== 'women' && m.sportId === team.sportId && t.teamId === team.countryId)));
}
