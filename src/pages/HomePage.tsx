import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useMedia } from '../data/media';
import Photo from '../components/ui/Photo';
import SportIcon from '../components/ui/SportIcon';
import SportImage from '../components/ui/SportImage';
import MatchRow from '../components/match/MatchRow';
import Scoreboard from '../components/match/Scoreboard';
import DatePicker from '../components/match/DatePicker';
import {
  type MatchData, UNVERIFIED, byDateAsc, byDateDesc, eventTitle, fmtDate, isFinished, sportName, titleCase, todayIso,
} from '../components/match/format';
import type { Sport, Ranking, Athlete, Record as SportRecord } from '../data/loader';
import styles from './HomePage.module.css';

const FEATURED_SPORTS = ['cricket', 'football', 'basketball', 'tennis', 'formula-1', 'badminton', 'athletics', 'chess'];
const FEATURED_ATHLETES = ['neeraj-chopra', 'virat-kohli', 'lionel-messi', 'p-v-sindhu', 'novak-djokovic', 'smriti-mandhana', 'd-gukesh', 'lewis-hamilton', 'simone-biles', 'lebron-james'];
const FEATURED_COMPETITIONS = ['icc-cricket-world-cup', 'fifa-world-cup', 'olympic-games', 'uefa-champions-league', 'indian-premier-league', 'wimbledon', 'formula-1-world-championship', 'nba'];
const RANKING_PREVIEW = ['icc-mens-test-team', 'fifa-mens-world', 'atp-mens-singles'];

type View = 'today' | 'upcoming' | 'completed' | 'date';
const VIEWS: [View, string][] = [['today', 'Today'], ['upcoming', 'Upcoming'], ['completed', 'Completed']];

/** Items in the order of `ids`, skipping any the dataset does not have. */
function pick<T extends { id: string }>(list: T[] | null, ids: string[]): T[] {
  return ids.map(id => list?.find(x => x.id === id)).filter((x): x is T => !!x);
}

function SectionHead({ id, title, to, link }: { id: string; title: string; to: string; link: string }) {
  return (
    <div className="section-head">
      <h2 className="section-title" id={id}>{title}</h2>
      <Link to={to} className="section-link">{link}<ChevronRight size={14} aria-hidden /></Link>
    </div>
  );
}

const govName = (g: Sport['governingBody']) => (typeof g === 'string' ? g : g?.name);

export default function HomePage() {
  usePageMeta('', 'Scores, athletes, competitions, rankings and records: a reference sports database.');
  const { data: sports } = useFetch<Sport[]>('sports/all.json');
  const { data: athletes } = useFetch<Athlete[]>('athletes/all.json');
  const { data: matches } = useFetch<MatchData[]>('matches/all.json');
  const { data: competitions } = useFetch<{ id: string; name: string; sportId: string; format: string }[]>('competitions/all.json');
  const { data: rankings } = useFetch<Ranking[]>('rankings/all.json');
  const { data: records } = useFetch<SportRecord[]>('records/all.json');
  const media = useMedia('athletes');

  const featured = pick(athletes, FEATURED_ATHLETES);
  const lead = featured.find(a => media[a.id]) ?? featured[0];
  const rail = featured.filter(a => a !== lead).slice(0, 6);
  const leadPhoto = lead ? media[lead.id] : undefined;

  const today = todayIso();
  const upcoming = (matches ?? []).filter(m => !isFinished(m) && m.date >= today).sort(byDateAsc);

  return (
    <div className="container">
      <h1 className="sr-only">Sportiya sports reference</h1>

      <div className={styles.hero}>
        <article className={`panel ${styles.lead}`} aria-label="Featured athlete">
          {lead ? (
            <>
              <figure className={styles.leadMedia}>
                <Photo item={leadPhoto} alt={lead.name} eager />
                {leadPhoto && (
                  <figcaption><Link to="/credits">Photo: {leadPhoto.author}, {leadPhoto.license}</Link></figcaption>
                )}
              </figure>
              <div className={styles.leadText}>
                <p className="eyebrow">Featured athlete · {sportName(lead.sportId)}</p>
                <h2 className={styles.leadName}><Link to={`/athletes/${lead.id}`}>{lead.name}</Link></h2>
                <p className={styles.leadBio}>{lead.bio}</p>
                <dl className={styles.facts}>
                  <div><dt>Country</dt><dd>{titleCase(lead.countryId)}</dd></div>
                  <div><dt>Role</dt><dd>{lead.role}</dd></div>
                  <div><dt>Status</dt><dd>{titleCase(lead.status)}</dd></div>
                </dl>
                <div className={styles.actions}>
                  <Link to={`/athletes/${lead.id}`} className="btn btn--primary btn--sm">View profile</Link>
                  <Link to="/compare" className="btn btn--sm">Compare athletes</Link>
                </div>
              </div>
            </>
          ) : <div className={`skeleton ${styles.leadSkeleton}`} aria-hidden />}
        </article>

        <section className={`panel ${styles.next}`} aria-labelledby="next-h">
          <div className="panel-head">
            <h2 className={styles.panelTitle} id="next-h">Next scheduled</h2>
            <Link to="/calendar" className="section-link">Calendar</Link>
          </div>
          {upcoming.length
            ? <ul className="list-rows">{upcoming.slice(0, 4).map(m => <li key={m.id}><MatchRow match={m} /></li>)}</ul>
            : <p className="panel-body text-muted">No future fixtures on file.</p>}
        </section>
      </div>

      <ScoreSection matches={matches} competitions={competitions} />

      <section className="section" aria-labelledby="sports-h">
        <SectionHead id="sports-h" title="Sports" to="/sports" link={sports ? `All ${sports.length} sports` : 'All sports'} />
        <div className="grid grid-4">
          {pick(sports, FEATURED_SPORTS).map(sp => (
            <Link key={sp.id} to={`/sports/${sp.id}`} className={`card ${styles.sport}`}>
              <span className={styles.sportThumb}><SportImage sportId={sp.id} /></span>
              <span className="list-row__main">
                <span className="list-row__title">{sp.name}</span>
                <span className="list-row__meta">{govName(sp.governingBody)}</span>
              </span>
              <span className="text-faint"><SportIcon id={sp.id} size={18} /></span>
            </Link>
          ))}
        </div>
      </section>

      {rail.length > 0 && (
        <section className="section" aria-labelledby="ath-h">
          <SectionHead id="ath-h" title="Athletes" to="/athletes" link="All athletes" />
          <ul className={styles.athletes}>
            {rail.map(a => (
              <li key={a.id}>
                <Link to={`/athletes/${a.id}`} className={`card ${styles.athlete}`}>
                  <span className="media-frame media-frame--portrait"><Photo item={media[a.id]} alt={a.name} /></span>
                  <span className={styles.athleteText}>
                    <span className="list-row__title">{a.name}</span>
                    <span className="list-row__meta">{sportName(a.sportId)} · {titleCase(a.countryId)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className={styles.split}>
        <section className="section" aria-labelledby="comp-h">
          <SectionHead id="comp-h" title="Competitions" to="/competitions" link="All competitions" />
          <ul className="panel list-rows">
            {pick(competitions, FEATURED_COMPETITIONS).map(c => (
              <li key={c.id}>
                <Link to={`/competitions/${c.id}`} className="list-row">
                  <SportIcon id={c.sportId} size={18} />
                  <span className="list-row__main">
                    <span className="list-row__title">{c.name}</span>
                    <span className="list-row__meta">{sportName(c.sportId)}</span>
                  </span>
                  <ChevronRight size={14} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="rec-h">
          <SectionHead id="rec-h" title="Records" to="/records" link="All records" />
          <div className="panel table-wrap">
            <table className="data-table">
              <thead><tr><th>Record</th><th>Holder</th><th className="num">Mark</th></tr></thead>
              <tbody>
                {records?.filter((_, i) => i % 3 === 0).slice(0, 8).map(r => (
                  <tr key={r.id}>
                    <td>{r.title}</td>
                    <td>{r.holder.athleteId ? <Link to={`/athletes/${r.holder.athleteId}`}>{r.holder.name}</Link> : r.holder.name}</td>
                    <td className="num"><strong>{r.value}</strong> <span className="text-faint">{r.unit}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="section" aria-labelledby="rank-h">
        <SectionHead id="rank-h" title="Rankings" to="/rankings" link="All rankings" />
        <div className="grid grid-3">
          {pick(rankings, RANKING_PREVIEW).map(r => (
            <div key={r.id} className="panel">
              <div className="panel-head">
                <h3 className={styles.panelTitle}>{r.governingBody} {r.rankingType}</h3>
              </div>
              <table className="data-table">
                <thead><tr><th className="rank">#</th><th>Name</th><th className="num">Pts</th></tr></thead>
                <tbody>
                  {r.entries.slice(0, 5).map(e => (
                    <tr key={e.rank}><td className="rank">{e.rank}</td><td>{e.label}</td><td className="num">{e.points}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className={styles.asOf}>Snapshot dated {fmtDate(r.asOf)}. Not current standings.</p>
            </div>
          ))}
        </div>
      </section>

      <Archive matches={matches} />

      <p className="section notice">
        <span className="badge badge--demo">Reference data</span>
        Figures are compiled for demonstration and await source verification. No live feed is connected.
      </p>
    </div>
  );
}

function ScoreSection({ matches, competitions }: { matches: MatchData[] | null; competitions: { id: string; name: string }[] | null }) {
  const [view, setView] = useState<View>('today');
  const [sport, setSport] = useState('');
  const [date, setDate] = useState('');
  const today = todayIso();

  const scoped = (matches ?? []).filter(m => !sport || m.sportId === sport);
  const sportIds = [...new Set(matches?.map(m => m.sportId))];
  const days = [...new Set(scoped.map(m => m.date))].sort();

  const list =
    view === 'upcoming' ? scoped.filter(m => !isFinished(m) && m.date >= today).sort(byDateAsc).slice(0, 8)
    : view === 'completed' ? scoped.filter(isFinished).sort(byDateDesc).slice(0, 8)
    : scoped.filter(m => m.date === (view === 'date' ? date : today));
  const nextDay = days.find(d => d > today);

  return (
    <section className="section" aria-labelledby="scores-h">
      <SectionHead id="scores-h" title="Scoreboard" to="/matches" link="Match centre" />
      <div className={styles.scoreTools}>
        <div className="chips" role="group" aria-label="Period">
          {VIEWS.map(([id, label]) => (
            <button key={id} type="button" className="chip" aria-pressed={view === id}
              onClick={() => { setView(id); setDate(''); }}>{label}</button>
          ))}
        </div>
        <DatePicker value={view === 'date' ? date : ''} days={days} today={today}
          onChange={v => { setDate(v); setView(v ? 'date' : 'today'); }} />
      </div>
      <div className="chips" role="group" aria-label="Sport">
        {['', ...sportIds].map(id => (
          <button key={id || 'all'} type="button" className="chip" aria-pressed={sport === id} onClick={() => setSport(id)}>
            {id ? sportName(id) : 'All sports'}
          </button>
        ))}
      </div>
      <div className={styles.scoreList}>
        {!matches ? <div className={`skeleton ${styles.scoreSkeleton}`} aria-hidden />
          : list.length ? <Scoreboard matches={list} competitions={competitions} />
          : (
            <div className="empty-state" role="status">
              <p className="empty-state__title">
                No fixtures {view === 'today' ? `today, ${fmtDate(today)}` : view === 'date' ? `on ${fmtDate(date)}` : 'in this view'}
              </p>
              {nextDay && view === 'today' && (
                <button type="button" className="btn btn--sm" onClick={() => { setDate(nextDay); setView('date'); }}>
                  Next match day: {fmtDate(nextDay)}
                </button>
              )}
            </div>
          )}
      </div>
    </section>
  );
}

/** Editorial block built only from match records that carry written notes. */
function Archive({ matches }: { matches: MatchData[] | null }) {
  const reports = (matches ?? [])
    .filter(m => isFinished(m) && !UNVERIFIED.has(m.id) && m.result?.summary)
    .sort(byDateDesc);
  const [first, ...rest] = reports;
  if (!first) return null;
  return (
    <section className="section" aria-labelledby="arch-h">
      <SectionHead id="arch-h" title="From the results archive" to="/matches?status=finished" link="All results" />
      <div className={styles.split}>
        <article className={`panel ${styles.story}`}>
          <p className="eyebrow">Reference · {sportName(first.sportId)} · {fmtDate(first.date)}</p>
          <h3 className={styles.storyTitle}><Link to={`/matches/${first.id}`}>{eventTitle(first)}: {first.matchType}</Link></h3>
          <p>{first.result?.summary}</p>
        </article>
        <ul className="panel list-rows">
          {rest.slice(0, 5).map(m => (
            <li key={m.id}>
              <Link to={`/matches/${m.id}`} className="list-row">
                <span className="list-row__main">
                  <span className="list-row__title">{m.result?.summary}</span>
                  <span className="list-row__meta">{sportName(m.sportId)} · {fmtDate(m.date)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
