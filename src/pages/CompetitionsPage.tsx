import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import type { Competition } from '../data/loader';
import styles from './ListPage.module.css';

export default function CompetitionsPage() {
  const { data, loading } = useFetch<Competition[]>('competitions/all.json');
  const [q, setQ]   = useState('');
  const [tier, setTier] = useState('All');

  const tiers = useMemo(() => {
    if (!data) return [];
    return ['All', ...Array.from(new Set(data.map(c => c.tier))).sort()];
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter(c => {
      const mq = !q || c.name.toLowerCase().includes(q.toLowerCase());
      const mt = tier === 'All' || c.tier === tier;
      return mq && mt;
    });
  }, [data, q, tier]);

  return (
    <div className="container">
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Competitions</h1>
        <p className={styles.pageSub}>{data?.length ?? '…'} competitions worldwide</p>
      </div>
      <div className={styles.filters}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input type="search" value={q} onChange={e => setQ(e.target.value)}
            placeholder="Filter competitions…" className={styles.filterInput} />
        </div>
        <div className={styles.chips}>
          {tiers.map(t => (
            <button key={t} onClick={() => setTier(t)}
              className={`${styles.chip} ${tier === t ? styles.chipActive : ''}`}>
              {t === 'All' ? 'All tiers' : t}
            </button>
          ))}
        </div>
      </div>
      {loading && <p className={styles.loading}>Loading…</p>}
      <div className={styles.tableGrid}>
        {filtered.map(c => (
          <Link key={c.id} to={`/competitions/${c.id}`} className={`card ${styles.tableCard}`}>
            <div className={styles.tableCardMain}>
              <div className={styles.tableCardTitle}>{c.name}</div>
              <div className={styles.tableCardSub}>{c.sportId} · {c.region}{c.inception ? ` · since ${c.inception}` : ''}</div>
            </div>
            <div className={styles.tableCardMeta}>
              <span className="badge badge--reference">{c.tier}</span>
            </div>
          </Link>
        ))}
        {!loading && filtered.length === 0 && <p className={styles.empty}>No competitions match.</p>}
      </div>
    </div>
  );
}
