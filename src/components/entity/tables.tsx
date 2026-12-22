import { Link } from 'react-router-dom';
import type { MediaMap } from '../../data/media';
import type { Ranking, Record as SportRecord, Competition } from '../../data/loader';
import { useFetch } from '../../hooks/useFetch';
import { fmtDate, fmtNum, titleCase, useNames, type AthleteSummary, type FullTeam, type MatchItem } from './data';
import { DataTable, NameCell, StatusTag, type Column } from './ui';
import s from './entity.module.css';

export function AthleteTable({ rows, media, framed, showSport = true, empty = 'No athletes listed' }: {
  rows: AthleteSummary[]; media: MediaMap; framed?: boolean; showSport?: boolean; empty?: string;
}) {
  const { sport, country } = useNames();
  const cols: Column<AthleteSummary>[] = [
    { key: 'name', header: 'Athlete', sort: a => a.name,
      cell: a => <NameCell to={`/athletes/${a.id}`} name={a.name} withPhoto photo={media[a.id]}
        meta={[showSport ? sport(a.sportId) : a.role, country(a.countryId)].join(' · ')} /> },
    ...(showSport ? [{ key: 'sport', header: 'Sport', hideSm: true, sort: (a: AthleteSummary) => sport(a.sportId), cell: (a: AthleteSummary) => sport(a.sportId) }] : []),
    { key: 'country', header: 'Nationality', hideSm: true, sort: a => country(a.countryId), cell: a => country(a.countryId) },
    { key: 'role', header: 'Role', hideSm: true, sort: a => a.role, cell: a => <span className={s.muted}>{a.role}</span> },
    { key: 'status', header: 'Status', sort: a => a.status, cell: a => <StatusTag status={a.status} /> },
  ];
  return <DataTable caption="Athletes" columns={cols} rows={rows} rowKey={a => a.id} framed={framed} empty={empty} />;
}

type TeamRow = Pick<FullTeam, 'id' | 'name' | 'shortName' | 'sportId' | 'countryId' | 'kind' | 'city'>;

export function TeamTable({ rows, framed, empty = 'No teams listed' }: { rows: TeamRow[]; framed?: boolean; empty?: string }) {
  const { sport, country } = useNames();
  const cols: Column<TeamRow>[] = [
    { key: 'name', header: 'Team', sort: t => t.name,
      cell: t => <NameCell to={`/teams/${t.id}`} name={t.name} code={t.shortName?.slice(0, 3)} meta={`${sport(t.sportId)} · ${titleCase(t.kind)}`} /> },
    { key: 'sport', header: 'Sport', hideSm: true, sort: t => sport(t.sportId), cell: t => sport(t.sportId) },
    { key: 'country', header: 'Country', sort: t => country(t.countryId), cell: t => country(t.countryId) },
    { key: 'city', header: 'City', hideSm: true, sort: t => t.city ?? '', cell: t => t.city ?? <span className={s.faint}>—</span> },
    { key: 'kind', header: 'Type', hideSm: true, sort: t => t.kind, cell: t => titleCase(t.kind) },
  ];
  return <DataTable caption="Teams" columns={cols} rows={rows} rowKey={t => t.id} framed={framed} empty={empty} />;
}

type CompRow = { id: string; name: string; sportId: string | null; level?: string; organizer?: string; firstEdition?: number | null }
  | Competition;

export function CompetitionTable({ rows, framed, empty = 'No competitions listed' }: { rows: CompRow[]; framed?: boolean; empty?: string }) {
  const { sport } = useNames();
  const x = (c: CompRow) => c as { level?: string; organizer?: string; firstEdition?: number | null };
  const cols: Column<CompRow>[] = [
    { key: 'name', header: 'Competition', sort: c => c.name,
      cell: c => <NameCell to={`/competitions/${c.id}`} name={c.name} meta={sport(c.sportId)} /> },
    { key: 'sport', header: 'Sport', hideSm: true, sort: c => sport(c.sportId), cell: c => sport(c.sportId) },
    { key: 'level', header: 'Level', sort: c => x(c).level ?? '', cell: c => (x(c).level ? titleCase(x(c).level!) : '—') },
    { key: 'org', header: 'Organiser', hideSm: true, sort: c => x(c).organizer ?? '', cell: c => <span className={s.muted}>{x(c).organizer ?? '—'}</span> },
    { key: 'first', header: 'First held', numeric: true, hideSm: true, sort: c => x(c).firstEdition ?? 9999, cell: c => x(c).firstEdition ?? '—' },
  ];
  return <DataTable caption="Competitions" columns={cols} rows={rows} rowKey={c => c.id} framed={framed} empty={empty} />;
}

export const sortMatches = (list: MatchItem[], newestFirst = true) =>
  [...list].sort((a, b) => (newestFirst ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

export function MatchTable({ rows, framed, empty = 'No matches listed' }: { rows: MatchItem[]; framed?: boolean; empty?: string }) {
  const { sport } = useNames();
  const cols: Column<MatchItem>[] = [
    { key: 'match', header: 'Match',
      cell: m => <NameCell to={`/matches/${m.id}`} name={m.teams.map(t => t.label).join(' v ')} meta={`${fmtDate(m.date)} · ${m.matchType}`} /> },
    { key: 'date', header: 'Date', hideSm: true, sort: m => m.date, cell: m => fmtDate(m.date) },
    { key: 'sport', header: 'Sport', hideSm: true, cell: m => sport(m.sportId) },
    { key: 'stage', header: 'Stage', hideSm: true, cell: m => <span className={s.muted}>{m.matchType}</span> },
    { key: 'result', header: 'Result', numeric: true,
      cell: m => m.status === 'completed'
        ? (m.result?.score ? <strong title={m.result.summary}>{m.result.score}</strong> : <span className={s.faint}>Final</span>)
        : <span className={s.tag}>Scheduled</span> },
  ];
  return <DataTable caption="Matches" columns={cols} rows={rows} rowKey={m => m.id} framed={framed} empty={empty} />;
}

type Entry = Ranking['entries'][number];

export function RankingTable({ ranking }: { ranking: Ranking }) {
  const { data: athletes } = useFetch<AthleteSummary[]>('athletes/all.json');
  const { data: teams } = useFetch<FullTeam[]>('teams/all.json');
  const values = ranking.entries.flatMap(e => (e.points != null ? [e.points] : []));
  const max = Math.max(0, ...values);
  // Time-based lists rank lower values first; a proportional bar would mislead there.
  const bars = values.length > 1 && max > 0 && values[0] >= values[values.length - 1];

  const route = (e: Entry) => {
    const athlete = athletes?.find(a => a.name === e.label);
    if (athlete) return `/athletes/${athlete.id}`;
    if (!e.teamId) return undefined;
    const team = teams?.find(t => t.id === e.teamId)
      ?? teams?.find(t => t.countryId === e.teamId && t.sportId === ranking.sportId && t.kind === 'national' && t.name === `${e.label} (${/women/i.test(ranking.rankingType + ranking.id) ? 'Women' : 'Men'}'s ${titleCase(ranking.sportId)})`);
    return team ? `/teams/${team.id}` : undefined;
  };

  const cols: Column<Entry>[] = [
    { key: 'rank', header: '#', cell: e => e.rank },
    { key: 'name', header: 'Name', cell: e => <NameCell to={route(e)} name={e.label} /> },
    ...(bars ? [{ key: 'bar', header: 'Relative', hideSm: true,
      cell: (e: Entry) => <span className={s.barTrack} aria-hidden><span className={s.barFill} style={{ width: `${((e.points ?? 0) / max) * 100}%` }} /></span> }] : []),
    { key: 'points', header: bars ? 'Points' : 'Value', numeric: true, cell: e => (e.points != null ? <strong>{fmtNum(e.points)}</strong> : '—') },
  ];
  return <DataTable caption={ranking.rankingType} columns={cols} rows={ranking.entries} rowKey={e => `${e.rank}-${e.label}`} />;
}

export function RecordTable({ rows, framed, showSport, empty = 'No records listed' }: {
  rows: SportRecord[]; framed?: boolean; showSport?: boolean; empty?: string;
}) {
  const { sport } = useNames();
  const value = (r: SportRecord) => `${fmtNum(r.value)} ${r.unit}`;
  const cols: Column<SportRecord>[] = [
    { key: 'title', header: 'Record', sort: r => r.title,
      cell: r => <NameCell name={r.title} meta={`${r.holder.name} · ${r.context}`} /> },
    ...(showSport ? [{ key: 'sport', header: 'Sport', hideSm: true, sort: (r: SportRecord) => sport(r.sportId), cell: (r: SportRecord) => sport(r.sportId) }] : []),
    { key: 'holder', header: 'Holder', hideSm: true, sort: r => r.holder.name,
      cell: r => r.holder.athleteId
        ? <Link className={s.link} to={`/athletes/${r.holder.athleteId}`}>{r.holder.name}</Link>
        : r.holder.teamId ? <Link className={s.link} to={`/teams/${r.holder.teamId}`}>{r.holder.name}</Link> : r.holder.name },
    { key: 'value', header: 'Mark', numeric: true, cell: r => <strong>{value(r)}</strong> },
    { key: 'context', header: 'Context', hideSm: true, cell: r => <span className={s.muted}>{r.context}</span> },
    { key: 'date', header: 'Set', hideSm: true, sort: r => r.date ?? '', cell: r => (r.date ? fmtDate(r.date) : '—') },
  ];
  return <DataTable caption="Records" columns={cols} rows={rows} rowKey={r => r.id} framed={framed} empty={empty} />;
}
