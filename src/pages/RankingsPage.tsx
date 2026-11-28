import { useState, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch';
import type { Ranking } from '../data/loader';
import styles from './DetailPage.module.css';
import listStyles from './ListPage.module.css';

export default function RankingsPage() {
  const { data, loading } = useFetch<Ranking[]>('rankings/all.json');
  const [sport, setSport] = useState('All');

  const sports = useMemo(() => {
    if (!data) return [];
    return ['All', ...Array.from(new Set(data.map(r => r.sportId))).sort()];
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    return sport === 'All' ? data : data.filter(r => r.sportId === sport);
  }, [data, sport]);

  return (
    <div className="container">
      <div className={listStyles.pageHead}>
        <h1 className={listStyles.pageTitle}>Rankings</h1>
        <p className={listStyles.pageSub}>Reference rankings — not live data</p>
      </div>
      <div className={listStyles.filters}>
        <div className={listStyles.chips} role="group" aria-label="Filter by sport">
          {sports.map(s => (
            <button key={s} onClick={() => setSport(s)}
              className={`${listStyles.chip} ${sport === s ? listStyles.chipActive : ''}`}>
              {s === 'All' ? 'All sports' : s}
            </button>
          ))}
        </div>
      </div>
      {loading && <p className={styles.loading}>Loading…</p>}
      <div style={{ display: 'grid', gap: 'var(--space-6)', paddingBottom: 'var(--space-16)' }}>
        {filtered.map(r => (
          <div key={r.id} style={{ display: 'grid', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: 'var(--text-lg)' }}>{r.rankingType}</h2>
              <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                <span className="badge badge--reference">{r.governingBody}</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-faint)' }}>as of {r.asOf}</span>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className={styles.statsTable}>
                <thead><tr><th>#</th><th>Name / Team</th><th>Points / Rating</th></tr></thead>
                <tbody>
                  {r.entries.map(e => (
                    <tr key={e.rank}>
                      <td><strong>{e.rank}</strong></td>
                      <td>{e.label}</td>
                      <td>{e.points != null ? e.points : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
