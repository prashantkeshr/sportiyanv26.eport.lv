import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import FavoriteButton from '../components/FavoriteButton';
import { titleCase, useMany, useNames, type FullCompetition, type FullTeam, type MatchItem, type Winner } from '../components/entity/data';
import { Breadcrumbs, DataTable, Empty, Facts, Loading, Missing, NameCell, Panel, Select, Sources, Tabs, type Column } from '../components/entity/ui';
import { MatchTable, TeamTable, sortMatches } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

const teamName = (w: Winner) => w.winnerTeamId
  ? <Link className={s.link} to={`/teams/${w.winnerTeamId}`}>{w.winner}</Link>
  : <strong>{w.winner}</strong>;

export default function CompetitionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: comp, loading, error } = useFetch<FullCompetition>(`competitions/${id}.json`);
  const { data: matches } = useFetch<MatchItem[]>('matches/all.json');
  const { data: teamIndex } = useFetch<FullTeam[]>('teams/all.json');
  const teams = useMany<FullTeam>((teamIndex ?? []).map(t => `teams/${t.id}.json`));
  const { sport, country } = useNames();
  const [picked, setPicked] = useState('');

  usePageMeta(comp?.name ?? 'Competition', comp?.description?.slice(0, 160));

  if (loading) return <div className="container"><Loading /></div>;
  if (error || !comp) return <Missing what="Competition" to="/competitions" />;

  const winners = [...(comp.previousWinners ?? [])].sort((a, b) => String(b.year).localeCompare(String(a.year)));
  const own = (matches ?? []).filter(m => m.competitionId === comp.id);
  const seasons = Array.from(new Set([...winners.map(w => String(w.year)), ...own.flatMap(m => (m.season ? [m.season] : []))]))
    .sort((a, b) => b.localeCompare(a));
  const season = seasons.includes(picked) ? picked : seasons[0];
  const edition = winners.find(w => String(w.year) === season);
  const seasonMatches = sortMatches(own.filter(m => m.season === season), false);
  const fixtures = sortMatches(own.filter(m => m.status !== 'completed'), false);
  const results = sortMatches(own.filter(m => m.status === 'completed'));
  const participants = (teams ?? []).filter(t => t.competitionIds?.includes(comp.id));
  const titles = Array.from(winners.reduce((m, w) => m.set(w.winner, (m.get(w.winner) ?? 0) + 1), new Map<string, number>()))
    .map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const mostTitles = titles[0]?.count ?? 1;
  const hasRunnerUp = winners.some(w => w.runnerUp);
  const hasHost = winners.some(w => w.host);

  const winnerColumns: Column<Winner>[] = [
    { key: 'year', header: 'Edition', sort: w => String(w.year), cell: w => w.year },
    { key: 'winner', header: 'Winner', sort: w => w.winner, cell: teamName },
    ...(hasRunnerUp ? [{ key: 'ru', header: 'Runner-up', cell: (w: Winner) => w.runnerUp ?? '—' }] : []),
    ...(hasHost ? [{ key: 'host', header: 'Host', hideSm: true, cell: (w: Winner) => <span className={s.muted}>{w.host ?? '—'}</span> }] : []),
  ];
  const winnersView = winners.length ? (
    <Panel title="Roll of winners" note={comp.previousWinnersNote}>
      <DataTable caption="Winners by edition" columns={winnerColumns} rows={winners} rowKey={w => `${w.year}-${w.winner}`} />
    </Panel>
  ) : <Empty title="Winners not listed" description={comp.previousWinnersNote ?? 'No winner roll is held for this competition.'} />;

  return (
    <div className={`container ${s.page}`}>
      <Breadcrumbs items={[{ label: 'Competitions', to: '/competitions' }, { label: comp.name }]} />
      <header className={`${s.profile} ${s.profileNoMedia}`}>
        <div>
          <p className={s.eyebrow}>
            {comp.sportId ? <Link to={`/sports/${comp.sportId}`}>{sport(comp.sportId)}</Link> : <span>Multi-sport</span>}
            {comp.level && <><span aria-hidden>·</span><span>{titleCase(comp.level)}</span></>}
          </p>
          <div className={s.profileTitleRow}>
            <h1 className={s.title}>{comp.name}</h1>
            <FavoriteButton item={{ id: comp.id, type: 'competition', label: comp.name, route: `/competitions/${comp.id}` }} />
          </div>
        </div>
        <Facts items={[
          ['Organiser', comp.organizer],
          ['First held', comp.firstEdition],
          ['Frequency', comp.frequency],
          ['Country', comp.countryId && <Link to={`/countries/${comp.countryId}`}>{country(comp.countryId)}</Link>],
          ['Region', comp.regionLabel],
          ['Official site', comp.officialSite && <a href={comp.officialSite} target="_blank" rel="noreferrer">Visit</a>],
        ]} />
      </header>

      <Tabs key={comp.id} label={`${comp.name} sections`} tabs={[
        { id: 'overview', label: 'Overview', content: () => (
          <div className={s.split}>
            <div>
              {seasons.length > 0 && (
                <Panel title="Edition" note={<Select label="Season" value={season} onChange={setPicked} options={seasons.map(v => ({ value: v, label: v }))} />}>
                  {edition ? (
                    <ul className={s.list}>
                      <li><span className={s.muted}>Winner</span>{teamName(edition)}</li>
                      {edition.runnerUp && <li><span className={s.muted}>Runner-up</span><span>{edition.runnerUp}</span></li>}
                      {edition.host && <li><span className={s.muted}>Host</span><span>{edition.host}</span></li>}
                    </ul>
                  ) : <div className={s.panelBody}><p className={s.prose}>No winner is recorded for {season}.</p></div>}
                  {seasonMatches.length > 0 && <MatchTable rows={seasonMatches} />}
                </Panel>
              )}
              {(comp.description || comp.format) && (
                <Panel title="About" pad>
                  {comp.description && <p className={s.prose}>{comp.description}</p>}
                  {comp.format && <p className={s.prose}>{comp.format}</p>}
                </Panel>
              )}
            </div>
            <aside>
              {titles.length > 0 && (
                <Panel title="Most titles" note="Within listed editions">
                  <DataTable caption="Titles by winner" rows={titles.slice(0, 6)} rowKey={t => t.name} columns={[
                    { key: 'name', header: 'Winner', cell: t => <NameCell name={t.name} /> },
                    { key: 'bar', header: 'Share', cell: t => <span className={s.barTrack} aria-hidden><span className={s.barFill} style={{ width: `${(t.count / mostTitles) * 100}%` }} /></span> },
                    { key: 'count', header: 'Titles', numeric: true, cell: t => <strong>{t.count}</strong> },
                  ]} />
                </Panel>
              )}
              <Sources sources={comp.sources} />
            </aside>
          </div>
        ) },
        { id: 'participants', label: 'Participants', content: () => teams === null ? <Loading />
          : <TeamTable rows={participants} framed empty="No participating teams linked in this dataset" /> },
        { id: 'fixtures', label: 'Fixtures', content: () => <MatchTable rows={fixtures} framed empty="No scheduled fixtures listed" /> },
        { id: 'results', label: 'Results', content: () => <MatchTable rows={results} framed empty="No results listed" /> },
        { id: 'winners', label: 'Winners', content: () => winnersView },
        { id: 'history', label: 'History', content: () => (
          <Panel title="History and format" pad>
            {comp.description && <p className={s.prose}>{comp.description}</p>}
            {comp.firstEdition && <p className={s.prose}>First edition: {comp.firstEdition}.</p>}
            {comp.format && <p className={s.prose}>Format: {comp.format}</p>}
            {comp.qualification && <p className={s.prose}>Qualification: {comp.qualification}</p>}
            {comp.venueNote && <p className={s.prose}>Venue: {comp.venueNote}</p>}
          </Panel>
        ) },
      ]} />
    </div>
  );
}
