import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import type { SearchEntry } from '../data/loader';
import { titleCase } from '../components/entity/data';
import { search } from '../components/entity/search';
import { Loading, PageHeader, Panel, Segmented } from '../components/entity/ui';
import EmptyState from '../components/ui/EmptyState';
import s from '../components/entity/entity.module.css';
import styles from './SearchPage.module.css';

const GROUPS: [string, string][] = [
  ['athlete', 'Athletes'], ['match', 'Matches'], ['team', 'Teams'], ['competition', 'Competitions'],
  ['sport', 'Sports'], ['country', 'Countries'], ['venue', 'Venues'], ['record', 'Records'], ['ranking', 'Rankings'],
];
const RECENT_KEY = 'sportiya:recent-searches';

function loadRecent(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

/** Venues have no page of their own; send them to their country. */
const routeOf = (e: SearchEntry) => (e.type === 'venue' ? `/countries/${e.tags[1]}` : e.route);
const metaOf = (e: SearchEntry) =>
  e.meta ?? (e.type === 'venue' ? e.tags.filter(Boolean).map(titleCase).join(', ') : titleCase(e.type));

export default function SearchPage() {
  usePageMeta('Search', 'Search athletes, matches, teams, competitions, sports, countries and records.');
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const urlQ = params.get('q') ?? '';
  const [q, setQ] = useState(urlQ);
  const [type, setType] = useState('');
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(-1);
  const [recent, setRecent] = useState(loadRecent);
  const { data, loading } = useFetch<SearchEntry[]>('search/index.json');

  useEffect(() => { setQ(urlQ); }, [urlQ]);

  const results = useMemo(() => search(data ?? [], q), [data, q]);
  const suggestions = results.slice(0, 7);
  const shown = type ? results.filter(r => r.type === type) : results;
  const expanded = open && suggestions.length > 0;

  const remember = (term: string) => {
    const t = term.trim();
    if (!t) return;
    const next = [t, ...recent.filter(r => r.toLowerCase() !== t.toLowerCase())].slice(0, 8);
    setRecent(next);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
  };
  const clearRecent = () => {
    setRecent([]);
    try { localStorage.removeItem(RECENT_KEY); } catch { /* storage unavailable */ }
  };
  const submit = (term: string) => {
    remember(term);
    setQ(term);
    setOpen(false);
    setParams(term.trim() ? { q: term.trim() } : {});
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!expanded) { setOpen(true); return; }
      const n = suggestions.length;
      setCursor(c => (e.key === 'ArrowDown' ? (c + 1) % n : (c <= 0 ? n : c) - 1));
    } else if (e.key === 'Escape') {
      setOpen(false);
      setCursor(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const hit = expanded ? suggestions[cursor] : undefined;
      if (hit) { remember(q); navigate(routeOf(hit)); }
      else submit(q);
    }
  };

  return (
    <div className={`container ${s.page}`}>
      <PageHeader title="Search" crumbs={[{ label: 'Search' }]} />
      <div className={styles.box}>
        <label className="sr-only" htmlFor="page-search">Search Sportiya</label>
        <input id="page-search" type="search" className={`input ${styles.input}`} autoFocus autoComplete="off"
          placeholder="Athletes, matches, teams, competitions, countries…"
          role="combobox" aria-expanded={expanded} aria-controls="search-suggestions" aria-autocomplete="list"
          aria-activedescendant={expanded && cursor >= 0 ? `suggestion-${cursor}` : undefined}
          value={q} onKeyDown={onKey} onBlur={() => setOpen(false)}
          onChange={e => { setQ(e.target.value); setOpen(true); setCursor(-1); }} />
        <ul id="search-suggestions" role="listbox" aria-label="Suggestions" className={styles.suggestions} hidden={!expanded}>
          {suggestions.map((r, i) => (
            <li key={`${r.type}-${r.id}`} id={`suggestion-${i}`} role="option" aria-selected={i === cursor}
              className={i === cursor ? styles.current : undefined}
              onMouseDown={e => e.preventDefault()}
              onClick={() => { remember(q); navigate(routeOf(r)); }}>
              <span>{r.label}</span><span className={s.faint}>{titleCase(r.type)}</span>
            </li>
          ))}
        </ul>
      </div>

      {loading && <Loading />}

      {!q.trim() && !loading && (
        recent.length > 0 ? (
          <Panel title="Recent searches" note={<button type="button" className="btn btn--sm" onClick={clearRecent}><X size={12} aria-hidden />Clear</button>}>
            <ul className={s.list}>
              {recent.map(r => <li key={r}><button type="button" className={s.link} onClick={() => submit(r)}>{r}</button></li>)}
            </ul>
          </Panel>
        ) : <EmptyState title="Start typing to search" description="Minor spelling mistakes are tolerated." />
      )}

      {q.trim() && !loading && (
        <>
          <div className={s.toolbar}>
            <Segmented label="Result type" value={type} onChange={setType}
              options={[{ value: '', label: 'All' }, ...GROUPS.map(([value, label]) => ({ value, label }))]} />
            <span className={s.count} aria-live="polite">{shown.length} result{shown.length === 1 ? '' : 's'}</span>
          </div>
          {shown.length === 0 && <EmptyState variant="search" ctaLabel="Browse sports" ctaHref="/sports" />}
          <div className={s.cols}>
            {GROUPS.map(([key, label]) => {
              const items = shown.filter(r => r.type === key);
              if (!items.length) return null;
              const limit = type ? items.length : 8;
              return (
                <Panel key={key} title={label} note={items.length > limit
                  ? <button type="button" className={s.textLink} onClick={() => setType(key)}>Show all {items.length}</button>
                  : items.length}>
                  <ul className={s.list}>
                    {items.slice(0, limit).map(r => (
                      <li key={r.id}>
                        <Link to={routeOf(r)} className={s.link} onClick={() => remember(q)}>{r.label}</Link>
                        <span className={s.faint}>{metaOf(r)}</span>
                      </li>
                    ))}
                  </ul>
                </Panel>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
