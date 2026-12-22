import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import Scoreboard from '../components/match/Scoreboard';
import DatePicker from '../components/match/DatePicker';
import { type MatchData, byDateAsc, byDateDesc, fmtDate, isFinished, sportName, todayIso } from '../components/match/format';
import s from './MatchesPage.module.css';

const TABS = [['all', 'All'], ['upcoming', 'Upcoming'], ['finished', 'Finished']] as const;

export default function MatchesPage() {
  usePageMeta('Scores', 'Reference fixtures and results across sports, grouped by competition.');
  const { data, loading, error } = useFetch<MatchData[]>('matches/all.json');
  const { data: competitions } = useFetch<{ id: string; name: string }[]>('competitions/all.json');

  const [params, setParams] = useSearchParams();
  const tab = params.get('status') ?? 'all';
  const sport = params.get('sport') ?? '';
  const date = params.get('date') ?? '';
  const q = params.get('q') ?? '';

  const set = (key: string, value: string) => setParams(prev => {
    const next = new URLSearchParams(prev);
    if (value) next.set(key, value); else next.delete(key);
    return next;
  }, { replace: true });

  const sports = useMemo(() => [...new Set(data?.map(m => m.sportId))].sort(), [data]);

  const scoped = useMemo(() => (data ?? []).filter(m =>
    (!sport || m.sportId === sport) &&
    (tab === 'all' || (tab === 'finished') === isFinished(m)) &&
    (!q || `${m.teams.map(t => t.label).join(' ')} ${m.matchType}`.toLowerCase().includes(q.toLowerCase())),
  ), [data, sport, tab, q]);

  const days = useMemo(() => [...new Set(scoped.map(m => m.date))].sort(), [scoped]);

  const upcoming = scoped.filter(m => !isFinished(m) && (!date || m.date === date)).sort(byDateAsc);
  const finished = scoped.filter(m => isFinished(m) && (!date || m.date === date)).sort(byDateDesc);

  return (
    <div className="container">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol><li><Link to="/">Home</Link></li><li aria-current="page">Scores</li></ol>
      </nav>
      <header className="page-head">
        <h1 className="page-title">Match centre</h1>
        <p className="page-sub">Reference fixtures and results from a demonstration dataset. Nothing on this page is live.</p>
      </header>

      <div className="tabs" role="group" aria-label="Status">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" className={`tab ${tab === id ? 'is-active' : ''}`}
            aria-pressed={tab === id} onClick={() => set('status', id === 'all' ? '' : id)}>
            {label}
          </button>
        ))}
      </div>

      <div className={s.filters}>
        <div className="chips" role="group" aria-label="Sport">
          {['', ...sports].map(id => (
            <button key={id || 'all'} type="button" className="chip" aria-pressed={sport === id}
              onClick={() => set('sport', id)}>
              {id ? sportName(id) : 'All sports'}
            </button>
          ))}
        </div>
        <div className={s.tools}>
          <DatePicker value={date} days={days} today={todayIso()} onChange={v => set('date', v)} />
          <input type="search" className={`input ${s.search}`} placeholder="Filter by team or round"
            aria-label="Filter by team or round" value={q} onChange={e => set('q', e.target.value)} />
        </div>
      </div>

      {loading && <div className={`skeleton ${s.loading}`} aria-label="Loading fixtures" />}
      {error && <div className="empty-state" role="alert">The fixture list could not be loaded.</div>}

      {!loading && !error && upcoming.length + finished.length === 0 && (
        <div className="empty-state" role="status">
          <p className="empty-state__title">
            {date ? `No fixtures on ${fmtDate(date)}` : 'No fixtures match these filters'}
          </p>
          <p>Change the filters or step to another match day.</p>
        </div>
      )}

      {upcoming.length > 0 && (
        <section className="section" aria-labelledby="up-h">
          <div className="section-head"><h2 className="section-title" id="up-h">Upcoming</h2></div>
          <Scoreboard matches={upcoming} competitions={competitions} />
        </section>
      )}
      {finished.length > 0 && (
        <section className="section" aria-labelledby="fin-h">
          <div className="section-head"><h2 className="section-title" id="fin-h">Finished</h2></div>
          <Scoreboard matches={finished} competitions={competitions} />
        </section>
      )}
    </div>
  );
}
