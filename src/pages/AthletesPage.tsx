import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import type { Athlete } from '../data/loader';
import styles from './ListPage.module.css';

export default function AthletesPage() {
  const { data, loading } = useFetch<Athlete[]>('athletes/all.json');
  const [q, setQ]         = useState('');
  const [sport, setSport] = useState('All');

  const sports = useMemo(() => {
    if (!data) return [];
    return ['All', ...Array.from(new Set(data.map(a => a.sportId))).sort()];
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter(a => {
      const mq = !q || a.name.toLowerCase().includes(q.toLowerCase());
      const ms = sport === 'All' || a.sportId === sport;
      return mq && ms;
    });
  }, [data, q, sport]);

  return (
    <div className="container">
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Athletes</h1>
        <p className={styles.pageSub}>{data?.length ?? '…'} athletes across sports</p>
      </div>
      <div className={styles.filters}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} aria-hidden />
          <input type="search" value={q} onChange={e => setQ(e.target.value)}
            placeholder="Filter athletes…" className={styles.filterInput} />
        </div>
        <div className={styles.chips}>
          {sports.map(s => (
            <button key={s} onClick={() => setSport(s)}
              className={`${styles.chip} ${sport === s ? styles.chipActive : ''}`}>
              {s === 'All' ? 'All sports' : s}
            </button>
          ))}
        </div>
      </div>
      {loading && <p className={styles.loading}>Loading…</p>}
      <div className={styles.tableGrid}>
        {filtered.map(a => (
          <Link key={a.id} to={`/athletes/${a.id}`} className={`card ${styles.tableCard}`}>
            <div className={styles.tableCardMain}>
              <div className={styles.tableCardTitle}>{a.name}</div>
              <div className={styles.tableCardSub}>{a.role} · {a.countryId}</div>
            </div>
            <div className={styles.tableCardMeta}>
              <span className="badge badge--reference">{a.sportId}</span>
              {a.status === 'active' && <span className="badge badge--live" style={{marginLeft:'4px'}}>Active</span>}
            </div>
          </Link>
        ))}
        {!loading && filtered.length === 0 && <p className={styles.empty}>No athletes match.</p>}
      </div>
    </div>
  );
}
