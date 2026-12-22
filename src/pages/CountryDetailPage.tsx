import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useMedia } from '../data/media';
import type { Competition, Country } from '../data/loader';
import FavoriteButton from '../components/FavoriteButton';
import { useMany, useNames, type AthleteSummary, type FullCompetition, type FullTeam, type Source } from '../components/entity/data';
import { Breadcrumbs, Empty, Facts, Loading, Missing, Panel, Sources, Tabs } from '../components/entity/ui';
import { AthleteTable, CompetitionTable, TeamTable } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

export default function CountryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: country, loading, error } = useFetch<Country & { sources?: Source[] }>(`countries/${id}.json`);
  const { data: allAthletes } = useFetch<AthleteSummary[]>('athletes/all.json');
  const { data: allTeams } = useFetch<FullTeam[]>('teams/all.json');
  const { data: compIndex } = useFetch<Competition[]>('competitions/all.json');
  const comps = useMany<FullCompetition>((compIndex ?? []).map(c => `competitions/${c.id}.json`));
  const teams = (allTeams ?? []).filter(t => t.countryId === id);
  const teamDetails = useMany<FullTeam>(teams.map(t => `teams/${t.id}.json`));
  const media = useMedia('athletes');
  const { sport } = useNames();

  usePageMeta(country?.name ?? 'Country', country?.sportsOverview?.slice(0, 160));

  if (loading) return <div className="container"><Loading /></div>;
  if (error || !country) return <Missing what="Country" to="/countries" />;

  const athletes = (allAthletes ?? []).filter(a => a.countryId === id);
  const national = teams.filter(t => t.kind === 'national');
  const clubs = teams.filter(t => t.kind !== 'national');
  const entered = new Set((teamDetails ?? []).flatMap(t => t.competitionIds ?? []));
  const countryComps = (comps ?? []).filter(c => c.countryId === id || entered.has(c.id));
  const majorSports = (
    <Panel title="Major sports">
      <ul className={s.list}>{country.majorSportIds.map(x => <li key={x}><Link className={s.link} to={`/sports/${x}`}>{sport(x)}</Link></li>)}</ul>
    </Panel>
  );
  const associations = country.associations.length ? (
    <Panel title="Governing bodies">
      <ul className={s.list}>
        {country.associations.map(a => (
          <li key={a.name}>
            <span>{a.name}</span>
            {a.sportId && <Link className={s.textLink} to={`/sports/${a.sportId}`}>{sport(a.sportId)}</Link>}
          </li>
        ))}
      </ul>
    </Panel>
  ) : <Empty title="No associations listed" />;

  return (
    <div className={`container ${s.page}`}>
      <Breadcrumbs items={[{ label: 'Countries', to: '/countries' }, { label: country.name }]} />
      <header className={`${s.profile} ${s.profileCrest}`}>
        <div className={`${s.media} ${s.crest}`} aria-hidden>{country.code}</div>
        <div>
          <p className={s.eyebrow}>{country.region}</p>
          <div className={s.profileTitleRow}>
            <h1 className={s.title}>{country.name}</h1>
            <FavoriteButton item={{ id: country.id, type: 'country', label: country.name, route: `/countries/${country.id}` }} />
          </div>
        </div>
        <Facts items={[['National teams', national.length], ['Clubs and franchises', clubs.length], ['Athletes', athletes.length]]} />
      </header>

      <Tabs key={country.id} label={`${country.name} sections`} tabs={[
        { id: 'overview', label: 'Overview', content: () => (
          <div className={s.split}>
            <div>
              {country.sportsOverview && <Panel title="Sporting overview" pad><p className={s.prose}>{country.sportsOverview}</p></Panel>}
              {national.length > 0 && <Panel title="National teams"><TeamTable rows={national} /></Panel>}
              {athletes.length > 0 && <Panel title="Athletes"><AthleteTable rows={athletes.slice(0, 6)} media={media} /></Panel>}
            </div>
            <aside>{majorSports}<Sources sources={country.sources} /></aside>
          </div>
        ) },
        { id: 'teams', label: 'Teams', content: () => (
          <>
            {national.length > 0 && <Panel title="National teams"><TeamTable rows={national} /></Panel>}
            {clubs.length > 0 && <Panel title="Clubs and franchises"><TeamTable rows={clubs} /></Panel>}
            {teams.length === 0 && <Empty title="No teams listed" />}
          </>
        ) },
        { id: 'athletes', label: 'Athletes', content: () => <AthleteTable rows={athletes} media={media} framed /> },
        { id: 'competitions', label: 'Competitions', content: () => comps === null ? <Loading />
          : <CompetitionTable rows={countryComps} framed empty="No competitions linked to this country" /> },
        { id: 'associations', label: 'Associations', content: () => associations },
      ]} />
    </div>
  );
}
