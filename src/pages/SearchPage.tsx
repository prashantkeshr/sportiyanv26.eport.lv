import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import type { SearchEntry } from '../data/loader';
import listStyles from './ListPage.module.css';
import styles from './SearchPage.module.css';

const TYPES = ['All', 'sport', 'athlete', 'team', 'competition', 'country', 'venue'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [q, setQ]       = useState(searchParams.get('q') ?? '');
  const [type, setType] = useState('All');
  const { data, loading } = useFetch<SearchEntry[]>('search/index.json');

  useEffect(() => {
    const param = searchParams.get('q');
    if (param) setQ(param);
  }, [searchParams]);

  const results = useMemo(() => {
    if (!data || !q.trim()) return [];
    const lq = q.toLowerCase();
    return data.filter(e => {
      const matchQ = e.label.toLowerCase().includes(lq) || e.tags.some(t => t?.toLowerCase().includes(lq));
      const matchT = type === 'All' || e.type === type;
      return matchQ && matchT;
    });
  }, [data, q, type]);

  return (
    <div className="container">
      <div className={listStyles.pageHead}>
        <h1 className={listStyles.pageTitle}>Search</h1>
      </div>

      <form className={styles.searchForm} onSubmit={e => { e.preventDefault(); setSearchParams(q ? { q } : {}); }}>
        <div className={listStyles.searchWrap} style={{ width: '100%', maxWidth: '560px' }}>
          <Search size={18} className={listStyles.searchIcon} />
          <input
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search sports, athletes, teams, countries…"
            className={listStyles.filterInput}
            style={{ width: '100%' }}
            autoFocus
          />
        </div>
      </form>

      <div className={listStyles.chips} style={{ marginTop: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {TYPES.map(t => (
          <button key={t} onClick={() => setType(t)}
            className={`${listStyles.chip} ${type === t ? listStyles.chipActive : ''}`}>
            {t === 'All' ? 'All types' : t}
          </button>
        ))}
      </div>

      {loading && <p className={listStyles.loading}>Loading index…</p>}

      {!loading && q.trim() && (
        <p className={styles.resultCount}>
          {results.length} result{results.length !== 1 ? 's' : ''} for "{q}"
        </p>
      )}

      {!q.trim() && !loading && (
        <p className={listStyles.loading}>Type something to search…</p>
      )}

      <div className={listStyles.tableGrid} style={{ paddingBottom: 'var(--space-16)' }}>
        {results.map(r => (
          <Link key={`${r.type}-${r.id}`} to={r.route} className={`card ${listStyles.tableCard}`}>
            <div className={listStyles.tableCardMain}>
              <div className={listStyles.tableCardTitle}>{r.label}</div>
              <div className={listStyles.tableCardSub}>{r.tags.filter(Boolean).join(' · ')}</div>
            </div>
            <span className="badge badge--reference">{r.type}</span>
          </Link>
        ))}
        {!loading && q.trim() && results.length === 0 && (
          <p className={listStyles.empty}>No results for "{q}".</p>
        )}
      </div>
    </div>
  );
}
