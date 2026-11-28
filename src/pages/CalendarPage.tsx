import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './CalendarPage.module.css';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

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

type StatusFilter = 'all' | 'upcoming' | 'completed';

function fmtDate(iso: string) {
  const d = new Date(iso + 'T00:00:00');
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function monthLabel(key: string) {
  const [y, m] = key.split('-');
  return `${MONTHS[parseInt(m) - 1]} ${y}`;
}

function statusClass(status: string) {
  if (status === 'upcoming') return 'badge--reference';
  if (status === 'live')     return 'badge--live';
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

export default function CalendarPage() {
  usePageMeta('Calendar', 'Browse all Sportiya fixtures and results, grouped by month.');

  const { data: matches, loading } = useFetch<MatchItem[]>('matches/all.json');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sportFilter, setSportFilter] = useState('all');

  const sports = useMemo(() => {
    if (!matches) return ['all'];
    const unique = Array.from(new Set(matches.map(m => m.sportId))).sort();
    return ['all', ...unique];
  }, [matches]);

  const filtered = useMemo(() => {
    if (!matches) return [];
    return matches
      .filter(m => statusFilter === 'all' || m.status === statusFilter)
      .filter(m => sportFilter === 'all' || m.sportId === sportFilter)
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [matches, statusFilter, sportFilter]);

  const grouped = useMemo(() => {
    const map: Record<string, MatchItem[]> = {};
    for (const m of filtered) {
      const d = new Date(m.date + 'T00:00:00');
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      (map[key] ??= []).push(m);
    }
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  const counts = useMemo(() => {
    if (!matches) return { upcoming: 0, completed: 0 };
    return {
      upcoming:  matches.filter(m => m.status === 'upcoming').length,
      completed: matches.filter(m => m.status === 'completed').length,
    };
  }, [matches]);

  if (loading) return <div className="container"><p style={{ color: 'var(--color-text-muted)', padding: 'var(--space-8) 0' }}>Loading…</p></div>;

  return (
    <div className="container">
      <div className={styles.head}>
        <h1 className={styles.title}>Calendar</h1>
        <p className={styles.sub}>
          {matches?.length ?? 0} fixtures · {counts.upcoming} upcoming · {counts.completed} completed
        </p>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          {(['all', 'upcoming', 'completed'] as StatusFilter[]).map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${statusFilter === f ? styles.filterActive : ''}`}
              onClick={() => setStatusFilter(f)}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              {f !== 'all' && (
                <span className={styles.filterCount}>{counts[f]}</span>
              )}
            </button>
          ))}
        </div>

        <select
          className={styles.sportSelect}
          value={sportFilter}
          onChange={e => setSportFilter(e.target.value)}
          aria-label="Filter by sport"
        >
          {sports.map(s => (
            <option key={s} value={s}>
              {s === 'all' ? 'All sports' : sportLabel(s)}
            </option>
          ))}
        </select>
      </div>

      {grouped.length === 0 && (
        <p className={styles.empty}>No fixtures match the selected filters.</p>
      )}

      {grouped.map(([key, items]) => (
        <section key={key} className={styles.month}>
          <h2 className={styles.monthLabel}>{monthLabel(key)}</h2>
          <div className={styles.matchList}>
            {items.map(match => {
              const teamStr = match.teams.map(t => t.label).join(' vs ');
              const isUpcoming = match.status === 'upcoming';
              return (
                <Link
                  key={match.id}
                  to={`/matches/${match.id}`}
                  className={`${styles.matchRow} ${isUpcoming ? styles.matchUpcoming : ''}`}
                >
                  <div className={styles.matchDate}>{fmtDate(match.date)}</div>
                  <div className={styles.matchInfo}>
                    <span className={styles.matchType}>{match.matchType}</span>
                    <span className={styles.matchTeams}>{teamStr}</span>
                  </div>
                  <div className={styles.matchMeta}>
                    <span className={`badge badge--reference ${styles.sportBadge}`}>
                      {sportLabel(match.sportId)}
                    </span>
                    <span className={`badge ${statusClass(match.status)}`}>
                      {match.status}
                    </span>
                    {match.result?.score && (
                      <span className={styles.score}>{match.result.score}</span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
