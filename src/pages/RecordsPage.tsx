import { useState, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch';
import type { Record } from '../data/loader';
import styles from './DetailPage.module.css';
import listStyles from './ListPage.module.css';

export default function RecordsPage() {
  const { data, loading } = useFetch<Record[]>('records/all.json');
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
        <h1 className={listStyles.pageTitle}>Records</h1>
        <p className={listStyles.pageSub}>World, Olympic and national records — reference data</p>
      </div>
      <div className={listStyles.filters}>
        <div className={listStyles.chips}>
          {sports.map(s => (
            <button key={s} onClick={() => setSport(s)}
              className={`${listStyles.chip} ${sport === s ? listStyles.chipActive : ''}`}>
              {s === 'All' ? 'All sports' : s}
            </button>
          ))}
        </div>
      </div>
      {loading && <p className={styles.loading}>Loading…</p>}
      <div className={styles.recordGrid} style={{ paddingBottom: 'var(--space-16)' }}>
        {filtered.map(rec => (
          <div key={rec.id} className={`card ${styles.recordCard}`}>
            <span className={styles.recordCat}>{rec.category}</span>
            <h3 className={styles.recordTitle}>{rec.title}</h3>
            <div className={styles.recordValue}>
              <span className={styles.recordNum}>{rec.value}</span>
              <span className={styles.recordUnit}>{rec.unit}</span>
            </div>
            <p className={styles.recordHolder}>{rec.holder.name}</p>
            <p className={styles.recordCtx}>{rec.context}</p>
            {rec.date && <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-faint)', marginTop: 'var(--space-1)' }}>{rec.date}</p>}
          </div>
        ))}
        {!loading && filtered.length === 0 && <p className={styles.loading}>No records match.</p>}
      </div>
    </div>
  );
}
