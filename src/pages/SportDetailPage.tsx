import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useMedia } from '../data/media';
import FavoriteButton from '../components/FavoriteButton';
import Photo from '../components/ui/Photo';
import SportIcon from '../components/ui/SportIcon';
import type { Competition, Ranking, Record as SportRecord } from '../data/loader';
import { fmtDate, titleCase, useMany, type AthleteSummary, type FullCompetition, type FullTeam, type MatchItem, type Source } from '../components/entity/data';
import { Breadcrumbs, Empty, Facts, Loading, Missing, Panel, PhotoCredit, Sources, Tabs, Timeline } from '../components/entity/ui';
import { AthleteTable, CompetitionTable, MatchTable, RankingTable, RecordTable, TeamTable, sortMatches } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

interface FullSport {
  id: string; name: string; category: string; tagline: string; description: string; format?: string;
  rules?: string[]; glossary?: { term: string; definition: string }[]; milestones?: { year: number; text: string }[];
  related?: string[]; governingBody?: string | { name: string; url?: string }; olympic?: boolean | string | null;
  paralympic?: boolean; sources?: Source[];
}

export default function SportDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: sport, loading, error } = useFetch<FullSport>(`sports/${id}.json`);
  const { data: athletes } = useFetch<AthleteSummary[]>('athletes/all.json');
  const { data: teams } = useFetch<FullTeam[]>('teams/all.json');
  const { data: compIndex } = useFetch<Competition[]>('competitions/all.json');
  const { data: matches } = useFetch<MatchItem[]>('matches/all.json');
  const { data: rankings } = useFetch<Ranking[]>('rankings/all.json');
  const { data: records } = useFetch<SportRecord[]>('records/all.json');
  const comps = useMany<FullCompetition>((compIndex ?? []).filter(c => c.sportId === id).map(c => `competitions/${c.id}.json`));
  const athleteMedia = useMedia('athletes');
  const sportMedia = useMedia('sports');

  usePageMeta(sport?.name ?? 'Sport', sport?.tagline);

  if (loading) return <div className="container"><Loading /></div>;
  if (error || !sport) return <Missing what="Sport" to="/sports" />;

  const ownAthletes = (athletes ?? []).filter(a => a.sportId === sport.id);
  const ownTeams = (teams ?? []).filter(t => t.sportId === sport.id);
  const ownMatches = sortMatches((matches ?? []).filter(m => m.sportId === sport.id));
  const ownRankings = (rankings ?? []).filter(r => r.sportId === sport.id);
  const ownRecords = (records ?? []).filter(r => r.sportId === sport.id);
  const gov = typeof sport.governingBody === 'string' ? { name: sport.governingBody, url: undefined } : sport.governingBody;
  const photo = sportMedia[sport.id];
  const compTable = comps === null ? <Loading /> : <CompetitionTable rows={comps} framed />;

  const rankingPanels = ownRankings.length ? (
    <div className={s.cols}>
      {ownRankings.map(r => (
        <Panel key={r.id} title={r.rankingType} note={`${r.governingBody} · as of ${fmtDate(r.asOf)}`}><RankingTable ranking={r} /></Panel>
      ))}
    </div>
  ) : <Empty title="No rankings listed" description={`This dataset holds no ${sport.name} ranking.`} />;

  return (
    <div className={`container ${s.page}`}>
      <Breadcrumbs items={[{ label: 'Sports', to: '/sports' }, { label: sport.name }]} />
      <header className={`${s.profile} ${s.profileCrest}`}>
        <div className={`${s.media} ${s.crest}`}>
          {photo ? <Photo item={photo} alt={sport.name} eager /> : <SportIcon id={sport.id} size={40} />}
        </div>
        <div>
          <p className={s.eyebrow}>{titleCase(sport.category)} sport</p>
          <div className={s.profileTitleRow}>
            <h1 className={s.title}>{sport.name}</h1>
            <FavoriteButton item={{ id: sport.id, type: 'sport', label: sport.name, route: `/sports/${sport.id}` }} />
          </div>
          <p className={s.sub}>{sport.tagline}</p>
        </div>
        <Facts items={[
          ['Governing body', gov && (gov.url ? <a href={gov.url} target="_blank" rel="noreferrer">{gov.name}</a> : gov.name)],
          ['Olympic', sport.olympic ? (typeof sport.olympic === 'string' ? `${titleCase(sport.olympic)} Games` : 'Yes') : 'No'],
          ['Paralympic', sport.paralympic && 'Yes'],
        ]} />
        <PhotoCredit item={photo} />
      </header>

      <Tabs key={sport.id} label={`${sport.name} sections`} tabs={[
        { id: 'overview', label: 'Overview', content: () => (
          <div className={s.split}>
            <div>
              <Panel title="About" pad>
                <p className={s.prose}>{sport.description}</p>
                {sport.format && <p className={s.prose}>Format: {sport.format}</p>}
              </Panel>
              {ownMatches.length > 0 && <Panel title="Matches"><MatchTable rows={ownMatches.slice(0, 5)} /></Panel>}
              {!!sport.rules?.length && (
                <Panel title="How it is played"><ul className={s.list}>{sport.rules.map(r => <li key={r}>{r}</li>)}</ul></Panel>
              )}
              {!!sport.milestones?.length && (
                <Panel title="Milestones" pad><Timeline items={sport.milestones} /></Panel>
              )}
            </div>
            <aside>
              {!!sport.glossary?.length && (
                <Panel title="Glossary" pad>
                  {sport.glossary.map(g => <p key={g.term} className={s.prose}><strong>{g.term}.</strong> {g.definition}</p>)}
                </Panel>
              )}
              {!!sport.related?.length && (
                <Panel title="Related sports">
                  <ul className={s.list}>{sport.related.map(r => <li key={r}><Link className={s.link} to={`/sports/${r}`}>{titleCase(r)}</Link></li>)}</ul>
                </Panel>
              )}
              <Sources sources={sport.sources} />
            </aside>
          </div>
        ) },
        { id: 'competitions', label: 'Competitions', content: () => compTable },
        { id: 'teams', label: 'Teams', content: () => <TeamTable rows={ownTeams} framed /> },
        { id: 'athletes', label: 'Athletes', content: () => <AthleteTable rows={ownAthletes} media={athleteMedia} framed showSport={false} /> },
        { id: 'matches', label: 'Matches', content: () => <MatchTable rows={ownMatches} framed /> },
        { id: 'rankings', label: 'Rankings', content: () => rankingPanels },
        { id: 'records', label: 'Records', content: () => <RecordTable rows={ownRecords} framed /> },
      ]} />
    </div>
  );
}
