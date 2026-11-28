import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import type { Country } from '../data/loader';
import styles from './ListPage.module.css';

export default function CountriesPage() {
  const { data, loading } = useFetch<Country[]>('countries/all.json');
  const [q, setQ] = useState('');
  const [region, setRegion] = useState('All');

  const regions = useMemo(() => {
    if (!data) return [];
    return ['All', ...Array.from(new Set(data.map(c => c.region))).sort()];
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter(c => {
      const mq = !q || c.name.toLowerCase().includes(q.toLowerCase()) || c.code.toLowerCase().includes(q.toLowerCase());
      const mr = region === 'All' || c.region === region;
      return mq && mr;
    });
  }, [data, q, region]);

  return (
    <div className="container">
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Countries</h1>
        <p className={styles.pageSub}>{data?.length ?? '…'} countries & territories</p>
      </div>
      <div className={styles.filters}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input type="search" value={q} onChange={e => setQ(e.target.value)}
            placeholder="Filter countries…" className={styles.filterInput} />
        </div>
        <div className={styles.chips}>
          {regions.map(r => (
            <button key={r} onClick={() => setRegion(r)}
              className={`${styles.chip} ${region === r ? styles.chipActive : ''}`}>
              {r === 'All' ? 'All regions' : r}
            </button>
          ))}
        </div>
      </div>
      {loading && <p className={styles.loading}>Loading…</p>}
      <div className={styles.tableGrid}>
        {filtered.map(c => (
          <Link key={c.id} to={`/countries/${c.id}`} className={`card ${styles.tableCard}`}>
            <div className={styles.tableCardMain}>
              <div className={styles.tableCardTitle}>{c.name}</div>
              <div className={styles.tableCardSub}>{c.code} · {c.region}</div>
            </div>
            <div className={styles.tableCardMeta}>
              {c.majorSportIds.slice(0, 2).map(s => (
                <span key={s} className="badge badge--demo" style={{ marginLeft: '4px' }}>{s}</span>
              ))}
            </div>
          </Link>
        ))}
        {!loading && filtered.length === 0 && <p className={styles.empty}>No countries match.</p>}
      </div>
    </div>
  );
}
