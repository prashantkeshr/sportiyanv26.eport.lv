import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './MatchesPage.module.css';

interface MatchResult {
  winner?: string | null;
  winnerLabel?: string;
  summary?: string;
  score?: string;
}
interface MatchItem {
  id: string;
  sportId: string;
  competitionId: string | null;
  matchType: string;
  teams: { teamId?: string | null; label: string }[];
  date: string;
  status: 'upcoming' | 'live' | 'completed';
  result?: MatchResult | null;
  season?: string | null;
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function fmtDate(iso: string) {
  const d = new Date(iso + 'T00:00:00');
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function statusClass(status: string) {
  if (status === 'live')     return 'badge--live';
  if (status === 'upcoming') return 'badge--reference';
  return 'badge--completed';
}

function sportLabel(id: string) {
  const labels: Record<string, string> = {
    cricket: 'Cricket', football: 'Football', tennis: 'Tennis',
    'formula-1': 'F1', kabaddi: 'Kabaddi', athletics: 'Athletics',
    basketball: 'Basketball',
  };
  return labels[id] ?? id;
}

export default function MatchesPage() {
  usePageMeta('Matches', 'Browse all Sportiya fixtures and results across sports.');

  const { data, loading } = useFetch<MatchItem[]>('matches/all.json');
  const [q, setQ]           = useState('');
  const [sport, setSport]   = useState('All');
  const [status, setStatus] = useState('All');

  const sports = useMemo(() => {
    if (!data) return ['All'];
    return ['All', ...Array.from(new Set(data.map(m => m.sportId))).sort()];
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data
      .filter(m => {
        const teams = m.teams.map(t => t.label).join(' ');
        const mq = !q || teams.toLowerCase().includes(q.toLowerCase()) || m.matchType.toLowerCase().includes(q.toLowerCase());
        const ms = sport === 'All' || m.sportId === sport;
        const mt = status === 'All' || m.status === status;
        return mq && ms && mt;
      })
      .sort((a, b) => {
        // upcoming first (ascending date), completed last (descending date)
        if (a.status === 'upcoming' && b.status !== 'upcoming') return -1;
        if (b.status === 'upcoming' && a.status !== 'upcoming') return 1;
        if (a.status === 'upcoming') return a.date.localeCompare(b.date);
        return b.date.localeCompare(a.date);
      });
  }, [data, q, sport, status]);

  const counts = useMemo(() => {
    if (!data) return { upcoming: 0, completed: 0 };
    return {
      upcoming:  data.filter(m => m.status === 'upcoming').length,
      completed: data.filter(m => m.status === 'completed').length,
    };
  }, [data]);

  return (
    <div className="container">
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Matches</h1>
        <p className={styles.pageSub}>
          {data?.length ?? '…'} fixtures · {counts.upcoming} upcoming · {counts.completed} completed
        </p>
      </div>

      <div className={styles.filters}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} aria-hidden />
          <input
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search teams or type…"
            className={styles.filterInput}
            aria-label="Search matches"
          />
        </div>

        <div className={styles.chips}>
          {(['All','upcoming','completed'] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`${styles.chip} ${status === s ? styles.chipActive : ''}`}
            >
              {s === 'All' ? 'All status' : s.charAt(0).toUpperCase() + s.slice(1)}
              {s === 'upcoming' && ` (${counts.upcoming})`}
              {s === 'completed' && ` (${counts.completed})`}
            </button>
          ))}
        </div>

        <div className={styles.chips}>
          {sports.map(s => (
            <button
              key={s}
              onClick={() => setSport(s)}
              className={`${styles.chip} ${sport === s ? styles.chipActive : ''}`}
            >
              {s === 'All' ? 'All sports' : sportLabel(s)}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className={styles.loading}>Loading…</p>}

      <div className={styles.matchGrid}>
        {filtered.map(match => {
          const teamStr = match.teams.map(t => t.label).join(' vs ');
          const isUpcoming = match.status === 'upcoming';
          return (
            <Link
              key={match.id}
              to={`/matches/${match.id}`}
              className={`card ${styles.matchCard} ${isUpcoming ? styles.upcoming : ''}`}
            >
              <div className={styles.cardTop}>
                <span className={`badge badge--reference`}>{sportLabel(match.sportId)}</span>
                <span className={`badge ${statusClass(match.status)}`}>{match.status}</span>
                {match.result?.score && (
                  <span className={styles.score}>{match.result.score}</span>
                )}
              </div>
              <div className={styles.cardTeams}>{teamStr}</div>
              <div className={styles.cardMeta}>
                <span className={styles.cardType}>{match.matchType}</span>
                <span className={styles.cardDate}>{fmtDate(match.date)}</span>
              </div>
              {match.result?.summary && (
                <p className={styles.cardSummary}>{match.result.summary}</p>
              )}
            </Link>
          );
        })}
        {!loading && filtered.length === 0 && (
          <p className={styles.empty}>No matches match the filters.</p>
        )}
      </div>
    </div>
  );
}
