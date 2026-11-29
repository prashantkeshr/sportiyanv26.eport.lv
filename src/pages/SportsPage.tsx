import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import SportIcon, { sportColor } from '../components/ui/SportIcon';
import type { Sport } from '../data/loader';
import styles from './ListPage.module.css';

const CATEGORIES = ['All', 'major', 'motorsport', 'combat', 'individual', 'regional', 'adaptive'];

export default function SportsPage() {
  const { data, loading } = useFetch<Sport[]>('sports/all.json');
  const [q, setQ]         = useState('');
  const [cat, setCat]     = useState('All');

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter(s => {
      const matchQ   = !q || s.name.toLowerCase().includes(q.toLowerCase()) ||
                       s.aliases?.some(a => a.toLowerCase().includes(q.toLowerCase()));
      const matchCat = cat === 'All' || s.category === cat;
      return matchQ && matchCat;
    });
  }, [data, q, cat]);

  return (
    <div className="container">
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Sports directory</h1>
        <p className={styles.pageSub}>{data?.length ?? '…'} sports across all categories</p>
      </div>

      <div className={styles.filters}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} aria-hidden />
          <input
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Filter sports…"
            className={styles.filterInput}
            aria-label="Filter sports"
          />
        </div>
        <div className={styles.chips} role="group" aria-label="Filter by category">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`${styles.chip} ${cat === c ? styles.chipActive : ''}`}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className={styles.loading}>Loading…</p>}

      <div className={styles.grid}>
        {filtered.map(sport => (
          <Link key={sport.id} to={`/sports/${sport.id}`} className={`card ${styles.card}`}
            style={{ '--sport-col': sportColor(sport.id) } as React.CSSProperties}>
            <div className={styles.cardIcon}>
              <SportIcon id={sport.id} size={28} />
            </div>
            <div className={styles.cardBody}>
              <h2 className={styles.cardTitle}>{sport.name}</h2>
              <p className={styles.cardSub}>{sport.tagline}</p>
              <div className={styles.cardMeta}>
                <span className={`badge badge--reference`}>{sport.category}</span>
                {sport.olympic && <span className={`badge badge--demo`}>Olympic</span>}
              </div>
            </div>
          </Link>
        ))}
        {!loading && filtered.length === 0 && (
          <p className={styles.empty}>No sports match your filter.</p>
        )}
      </div>
    </div>
  );
}
