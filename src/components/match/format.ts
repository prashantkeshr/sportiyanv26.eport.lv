export interface MatchTeam { teamId?: string | null; label: string }
export interface Innings {
  team: string; runs: number; wickets: number; overs: number; extras?: number;
  topScorers?: { name: string; runs: number; balls: number }[];
  topBowlers?: { name: string; wickets: number; runs: number; overs: number }[];
}
export interface Goal { minute: number; scorer: string; team: string; type?: string }
export interface MatchData {
  id: string;
  sportId: string;
  competitionId?: string | null;
  matchType: string;
  teams: MatchTeam[];
  venueId?: string | null;
  venueLabel?: string;
  date: string;
  status: string;
  season?: string | null;
  result?: { winner?: string | null; winnerLabel?: string; summary?: string; score?: string } | null;
  innings?: Innings[];
  goals?: Goal[];
  highlights?: string[];
  dataStatus?: string;
  sources?: { label: string; url?: string }[];
}

/**
 * Records in the demonstration dataset that are unconfirmed or conflict with the
 * public record. They stay listed, carry a warning, and are never used editorially.
 */
export const UNVERIFIED = new Set([
  'isl-2023-24-final', 'f1-2024-abu-dhabi-gp', 'f1-2025-bahrain-gp', 'ipl-2025-final',
  'wimbledon-2025-mens-final', 'isl-2025-26-final', 't20wc-2026-final', 'euro-2026-final',
  'wimbledon-2026-mens-final', 'nba-finals-2026',
]);

export const titleCase = (id?: string | null) =>
  (id ?? '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

export const sportName = (id?: string | null) =>
  !id ? 'Multi-sport' : id === 'formula-1' ? 'Formula 1' : titleCase(id);

export function fmtDate(iso: string, long = false) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', long
    ? { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }
    : { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Local calendar date as YYYY-MM-DD. */
export function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const isFinished = (m: MatchData) => m.status === 'completed';

/** Nothing here is live: a match is final, scheduled, or past its date without a result. */
export function statusLabel(m: MatchData) {
  if (isFinished(m)) return 'Final';
  return m.date < todayIso() ? 'No result on file' : 'Scheduled';
}

export function isWinner(m: MatchData, t: MatchTeam) {
  const r = m.result;
  if (!r) return false;
  if (r.winner && t.teamId === r.winner) return true;
  return !!r.winnerLabel && (t.label === r.winnerLabel || t.label.startsWith(r.winnerLabel + ' ('));
}

export function eventTitle(m: MatchData) {
  if (m.sportId === 'formula-1') {
    return titleCase(m.id.replace(/^f1-\d{4}-/, '')).replace(/\bGp\b/, 'Grand Prix');
  }
  return m.teams.map(t => t.label).join(' v ');
}

/** Per-side score text. Undefined when the record cannot attribute one reliably. */
export function sideScore(m: MatchData, index: number): { main: string; sub?: string } | undefined {
  if (m.sportId === 'cricket') {
    const label = m.teams[index]?.label;
    const list = m.innings ?? [];
    // Some records abbreviate team names (KKR) while innings use the full name.
    const own = list.filter(i => i.team === label
      || i.team.split(/\s+/).map(w => w[0]).join('').toUpperCase() === label);
    if (!own.length) return undefined;
    return {
      main: own.map(i => (i.wickets >= 10 ? `${i.runs}` : `${i.runs}/${i.wickets}`)).join(' & '),
      sub: own.length === 1 ? `${own[0].overs} ov` : undefined,
    };
  }
  if (m.sportId === 'football') {
    const parts = m.result?.score?.replace(/\(.*?\)/, '').split(/[-–]/);
    return parts?.length === 2 ? { main: parts[index].trim() } : undefined;
  }
  return undefined;
}

export function byDateDesc(a: MatchData, b: MatchData) { return b.date.localeCompare(a.date); }
export function byDateAsc(a: MatchData, b: MatchData) { return a.date.localeCompare(b.date); }
