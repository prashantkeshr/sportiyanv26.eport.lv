import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useMedia } from '../data/media';
import FavoriteButton from '../components/FavoriteButton';
import { teamMatches, titleCase, useMany, useNames, type AthleteSummary, type FullAthlete, type FullCompetition, type FullTeam, type Honour, type MatchItem, type Venue } from '../components/entity/data';
import { Breadcrumbs, DataTable, Empty, Facts, Loading, Missing, NameCell, Panel, Sources, Tabs, Timeline, type Column } from '../components/entity/ui';
import { AthleteTable, CompetitionTable, MatchTable, sortMatches } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

const HONOUR_COLUMNS: Column<Honour>[] = [
  { key: 'title', header: 'Title', sort: h => h.title, cell: h => <NameCell name={h.title} meta={h.years.join(', ')} /> },
  { key: 'count', header: 'Wins', numeric: true, sort: h => h.count, cell: h => <strong>{h.count}</strong> },
  { key: 'years', header: 'Years', hideSm: true, cell: h => <span className={s.muted}>{h.years.join(', ')}{h.note ? ` (${h.note})` : ''}</span> },
];

export default function TeamDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: team, loading, error } = useFetch<FullTeam>(`teams/${id}.json`);
  const { data: athletes } = useFetch<AthleteSummary[]>('athletes/all.json');
  const { data: teams } = useFetch<FullTeam[]>('teams/all.json');
  const { data: matches } = useFetch<MatchItem[]>('matches/all.json');
  const { data: venues } = useFetch<Venue[]>('venues/all.json');
  const media = useMedia('athletes');
  const { sport, country } = useNames();
  // Only full athlete files carry teamIds, so load those in the same sport.
  const candidates = useMany<FullAthlete>(team ? (athletes ?? []).filter(a => a.sportId === team.sportId).map(a => `athletes/${a.id}.json`) : []);
  const comps = useMany<FullCompetition>((team?.competitionIds ?? []).map(c => `competitions/${c}.json`));

  usePageMeta(team?.name ?? 'Team', team?.description?.slice(0, 160));

  if (loading) return <div className="container"><Loading /></div>;
  if (error || !team) return <Missing what="Team" to="/teams" />;

  const squadIds = new Set((candidates ?? []).filter(a => a.teamIds?.includes(team.id)).map(a => a.id));
  const squad = (athletes ?? []).filter(a => squadIds.has(a.id));
  const own = teamMatches(team, matches ?? []);
  const fixtures = sortMatches(own.filter(m => m.status !== 'completed'), false);
  const results = sortMatches(own.filter(m => m.status === 'completed'));
  const honours = team.honours ?? [];
  const venue = venues?.find(v => v.id === team.venueId);
  const rivals = (team.rivalries ?? []).flatMap(r => teams?.find(t => t.id === r) ?? []);
  const history = [
    ...(team.founded ? [{ year: team.founded, text: 'Founded' }] : []),
    ...honours.flatMap(h => h.years.map(year => ({ year, text: h.title }))),
  ].sort((a, b) => String(a.year).localeCompare(String(b.year)));

  const squadView = candidates === null
    ? <Loading />
    : <AthleteTable rows={squad} media={media} showSport={false} empty="No athletes in this dataset are linked to this team" />;

  return (
    <div className={`container ${s.page}`}>
      <Breadcrumbs items={[{ label: 'Teams', to: '/teams' }, { label: team.name }]} />
      <header className={`${s.profile} ${s.profileCrest}`}>
        <div className={`${s.media} ${s.crest}`} aria-hidden>{team.shortName}</div>
        <div>
          <p className={s.eyebrow}>
            <Link to={`/sports/${team.sportId}`}>{sport(team.sportId)}</Link>
            <span aria-hidden>·</span>
            <span>{titleCase(team.kind)} team</span>
          </p>
          <div className={s.profileTitleRow}>
            <h1 className={s.title}>{team.name}</h1>
            <FavoriteButton item={{ id: team.id, type: 'team', label: team.name, route: `/teams/${team.id}` }} />
          </div>
        </div>
        <Facts items={[
          ['Country', <Link to={`/countries/${team.countryId}`}>{country(team.countryId)}</Link>],
          ['City', team.city],
          ['Founded', team.founded],
          ['Home venue', venue && `${venue.name}, ${venue.city}`],
          ['Coach', team.coach],
          ['Captain', team.captain],
        ]} />
      </header>

      <Tabs key={team.id} label={`${team.name} profile`} tabs={[
        { id: 'overview', label: 'Overview', content: () => (
          <div className={s.split}>
            <div>
              {team.description && <Panel title="About" pad><p className={s.prose}>{team.description}</p></Panel>}
              {results.length > 0 && <Panel title="Recent results"><MatchTable rows={results.slice(0, 5)} /></Panel>}
              {fixtures.length > 0 && <Panel title="Scheduled fixtures"><MatchTable rows={fixtures.slice(0, 5)} /></Panel>}
              {honours.length > 0 && <Panel title="Honours"><DataTable caption="Honours" columns={HONOUR_COLUMNS} rows={honours} rowKey={h => h.title} /></Panel>}
            </div>
            <aside>
              {comps && comps.length > 0 && (
                <Panel title="Competitions">
                  <ul className={s.list}>{comps.map(c => <li key={c.id}><Link className={s.link} to={`/competitions/${c.id}`}>{c.name}</Link></li>)}</ul>
                </Panel>
              )}
              {rivals.length > 0 && (
                <Panel title="Rivalries">
                  <ul className={s.list}>{rivals.map(t => <li key={t.id}><Link className={s.link} to={`/teams/${t.id}`}>{t.name}</Link></li>)}</ul>
                </Panel>
              )}
              <Sources sources={team.sources} />
            </aside>
          </div>
        ) },
        { id: 'squad', label: 'Squad', content: () => (
          <Panel title="Players in this database" note="Current and former players; not a matchday squad">{squadView}</Panel>
        ) },
        { id: 'fixtures', label: 'Fixtures', content: () => <MatchTable rows={fixtures} framed empty="No scheduled fixtures listed" /> },
        { id: 'results', label: 'Results', content: () => <MatchTable rows={results} framed empty="No results listed" /> },
        { id: 'honours', label: 'Honours', content: () => honours.length
          ? <DataTable caption="Honours" columns={HONOUR_COLUMNS} rows={honours} rowKey={h => h.title} framed />
          : <Empty title="No honours recorded" /> },
        { id: 'history', label: 'History', content: () => (
          <>
            {history.length > 0
              ? <Panel title="Title history" pad><Timeline items={history} /></Panel>
              : <Empty title="No dated history recorded" />}
            {comps && comps.length > 0 && <Panel title="Competes in"><CompetitionTable rows={comps} /></Panel>}
          </>
        ) },
      ]} />
    </div>
  );
}
