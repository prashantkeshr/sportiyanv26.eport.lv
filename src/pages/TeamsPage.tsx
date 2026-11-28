import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import type { Team } from '../data/loader';
import styles from './ListPage.module.css';

export default function TeamsPage() {
  const { data, loading } = useFetch<Team[]>('teams/all.json');
  const [q, setQ]         = useState('');
  const [kind, setKind]   = useState('All');

  const kinds = useMemo(() => {
    if (!data) return [];
    return ['All', ...Array.from(new Set(data.map(t => t.kind))).sort()];
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter(t => {
      const mq = !q || t.name.toLowerCase().includes(q.toLowerCase()) || t.shortName?.toLowerCase().includes(q.toLowerCase());
      const mk = kind === 'All' || t.kind === kind;
      return mq && mk;
    });
  }, [data, q, kind]);

  return (
    <div className="container">
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Teams</h1>
        <p className={styles.pageSub}>{data?.length ?? '…'} teams — national, club & franchise</p>
      </div>
      <div className={styles.filters}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input type="search" value={q} onChange={e => setQ(e.target.value)}
            placeholder="Filter teams…" className={styles.filterInput} />
        </div>
        <div className={styles.chips}>
          {kinds.map(k => (
            <button key={k} onClick={() => setKind(k)}
              className={`${styles.chip} ${kind === k ? styles.chipActive : ''}`}>
              {k === 'All' ? 'All kinds' : k}
            </button>
          ))}
        </div>
      </div>
      {loading && <p className={styles.loading}>Loading…</p>}
      <div className={styles.tableGrid}>
        {filtered.map(t => (
          <Link key={t.id} to={`/teams/${t.id}`} className={`card ${styles.tableCard}`}>
            <div className={styles.tableCardMain}>
              <div className={styles.tableCardTitle}>{t.name}</div>
              <div className={styles.tableCardSub}>{t.sportId} · {t.countryId}{t.city ? ` · ${t.city}` : ''}</div>
            </div>
            <span className="badge badge--demo">{t.kind}</span>
          </Link>
        ))}
        {!loading && filtered.length === 0 && <p className={styles.empty}>No teams match.</p>}
      </div>
    </div>
  );
}
