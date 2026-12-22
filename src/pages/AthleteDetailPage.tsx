import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useMedia } from '../data/media';
import type { Ranking, Record as SportRecord } from '../data/loader';
import FavoriteButton from '../components/FavoriteButton';
import Photo from '../components/ui/Photo';
import { fmtDate, fmtNum, useNames, type AthleteSummary, type FullAthlete, type FullTeam, type Stat } from '../components/entity/data';
import { Breadcrumbs, DataTable, Empty, Facts, Loading, Missing, NameCell, Panel, PhotoCredit, Sources, StatusTag, Tabs, Timeline, type Column } from '../components/entity/ui';
import { RecordTable } from '../components/entity/tables';
import s from '../components/entity/entity.module.css';

const statValue = (x: Stat) => `${fmtNum(x.value)}${x.unit ? ` ${x.unit}` : ''}`;

const STAT_COLUMNS: Column<Stat>[] = [
  { key: 'label', header: 'Statistic', cell: x => <NameCell name={x.label} meta={[x.scope, x.asOf].filter(Boolean).join(' · ')} /> },
  { key: 'value', header: 'Value', numeric: true, cell: x => <strong>{statValue(x)}</strong> },
  { key: 'scope', header: 'Scope', hideSm: true, sort: x => x.scope ?? '', cell: x => x.scope ?? '—' },
  { key: 'asOf', header: 'As of', hideSm: true, cell: x => <span className={s.muted}>{x.asOf ?? '—'}</span> },
];

export default function AthleteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: athlete, loading, error } = useFetch<FullAthlete>(`athletes/${id}.json`);
  const { data: everyone } = useFetch<AthleteSummary[]>('athletes/all.json');
  const { data: teams } = useFetch<FullTeam[]>('teams/all.json');
  const { data: records } = useFetch<SportRecord[]>('records/all.json');
  const { data: rankings } = useFetch<Ranking[]>('rankings/all.json');
  const media = useMedia('athletes');
  const { sport, country } = useNames();

  usePageMeta(athlete?.name ?? 'Athlete', athlete?.bio?.slice(0, 160));

  if (loading) return <div className="container"><Loading /></div>;
  if (error || !athlete) return <Missing what="Athlete" to="/athletes" />;

  const ownTeams = (athlete.teamIds ?? []).flatMap(t => teams?.find(x => x.id === t) ?? []);
  const stats = athlete.statistics ?? [];
  const timeline = (athlete.timeline ?? []).map(t => ({ year: t.year, text: t.text ?? t.event ?? '' })).sort((a, b) => a.year - b.year);
  const achievements = [...(athlete.achievements ?? []), ...(athlete.awards ?? [])];
  const ownRecords = (records ?? []).filter(r => r.holder.athleteId === athlete.id || r.holder.name === athlete.name);
  const positions = (rankings ?? []).flatMap(r => r.entries.filter(e => e.label === athlete.name).map(e => ({ r, e })));
  const related = (everyone ?? [])
    .filter(a => a.sportId === athlete.sportId && a.id !== athlete.id)
    .sort((a, b) => Number(b.countryId === athlete.countryId) - Number(a.countryId === athlete.countryId))
    .slice(0, 6);
  const photo = media[athlete.id];
  const none = (what: string) => <Empty title={`No ${what} recorded`} description={`This reference dataset does not hold ${what} for ${athlete.name}.`} />;

  const statsTable = (rows: Stat[]) => <DataTable caption={`Statistics for ${athlete.name}`} columns={STAT_COLUMNS} rows={rows} rowKey={x => x.id} />;

  return (
    <div className={`container ${s.page}`}>
      <Breadcrumbs items={[{ label: 'Athletes', to: '/athletes' }, { label: athlete.name }]} />
      <header className={s.profile}>
        <div className={`${s.media} ${s.portrait}`}><Photo item={photo} alt={athlete.name} eager /></div>
        <div>
          <p className={s.eyebrow}>
            <Link to={`/sports/${athlete.sportId}`}>{sport(athlete.sportId)}</Link>
            <span aria-hidden>·</span>
            <Link to={`/countries/${athlete.countryId}`}>{country(athlete.countryId)}</Link>
          </p>
          <div className={s.profileTitleRow}>
            <h1 className={s.title}>{athlete.name}</h1>
            <FavoriteButton item={{ id: athlete.id, type: 'athlete', label: athlete.name, route: `/athletes/${athlete.id}` }} />
          </div>
        </div>
        <Facts items={[
          ['Nationality', <Link to={`/countries/${athlete.countryId}`}>{country(athlete.countryId)}</Link>],
          ['Sport', <Link to={`/sports/${athlete.sportId}`}>{sport(athlete.sportId)}</Link>],
          ['Role', athlete.role],
          [ownTeams.length > 1 ? 'Teams' : 'Team', ownTeams.length > 0 && ownTeams.map((t, i) => (
            <span key={t.id}>{i > 0 && ', '}<Link to={`/teams/${t.id}`}>{t.name}</Link></span>))],
          ['Status', <StatusTag status={athlete.status} />],
          ['Born', athlete.birthDate && fmtDate(athlete.birthDate)],
          ['Birthplace', athlete.birthPlace],
          ['Style', athlete.playingStyle],
        ]} />
        <PhotoCredit item={photo} />
      </header>

      <Tabs key={athlete.id} label={`${athlete.name} profile`} tabs={[
        { id: 'overview', label: 'Overview', content: () => (
          <div className={s.split}>
            <div>
              {stats.length > 0 && (
                <Panel title="Key figures">
                  <div className={s.figures}>
                    {stats.slice(0, 4).map(x => (
                      <div key={x.id} className={s.figure}>
                        <span className={s.figureValue}>{statValue(x)}</span>
                        <span className={s.figureLabel}>{x.label}</span>
                      </div>
                    ))}
                  </div>
                </Panel>
              )}
              {athlete.bio && <Panel title="Summary" pad><p className={s.prose}>{athlete.bio}</p></Panel>}
              {achievements.length > 0 && (
                <Panel title="Leading achievements">
                  <ul className={s.list}>{achievements.slice(0, 5).map(a => <li key={a}>{a}</li>)}</ul>
                </Panel>
              )}
            </div>
            <aside>
              {positions.length > 0 && (
                <Panel title="Ranking listings">
                  <ul className={s.list}>
                    {positions.map(({ r, e }) => (
                      <li key={r.id}>
                        <span>{r.rankingType}<span className={s.faint}> · as of {fmtDate(r.asOf)}</span></span>
                        <strong>#{e.rank}</strong>
                      </li>
                    ))}
                  </ul>
                </Panel>
              )}
              {related.length > 0 && (
                <Panel title="Related athletes">
                  <ul className={s.list}>
                    {related.map(a => (
                      <li key={a.id}>
                        <NameCell to={`/athletes/${a.id}`} name={a.name} withPhoto photo={media[a.id]} />
                        <span className={s.faint}>{country(a.countryId)}</span>
                      </li>
                    ))}
                  </ul>
                </Panel>
              )}
            </aside>
          </div>
        ) },
        { id: 'biography', label: 'Biography', content: () => athlete.bio ? (
          <>
            <Panel title="Biography" pad><p className={s.prose}>{athlete.bio}</p></Panel>
            <Sources sources={athlete.sources} />
          </>
        ) : none('a biography') },
        { id: 'statistics', label: 'Statistics', content: () => stats.length
          ? <Panel title="Career statistics" note="Figures as dated; not updated in real time">{statsTable(stats)}</Panel>
          : none('statistics') },
        { id: 'career', label: 'Career', content: () => timeline.length || ownTeams.length ? (
          <div className={s.split}>
            {timeline.length ? <Panel title="Career timeline" pad><Timeline items={timeline} /></Panel> : none('timeline events')}
            {ownTeams.length > 0 && (
              <Panel title="Associated teams">
                <ul className={s.list}>{ownTeams.map(t => <li key={t.id}><Link className={s.link} to={`/teams/${t.id}`}>{t.name}</Link></li>)}</ul>
              </Panel>
            )}
          </div>
        ) : none('career events') },
        { id: 'achievements', label: 'Achievements', content: () => achievements.length
          ? <Panel title="Achievements"><ul className={s.list}>{achievements.map(a => <li key={a}>{a}</li>)}</ul></Panel>
          : none('achievements') },
        { id: 'records', label: 'Records', content: () => ownRecords.length
          ? <Panel title="Records held"><RecordTable rows={ownRecords} /></Panel>
          : none('records') },
      ]} />
    </div>
  );
}
