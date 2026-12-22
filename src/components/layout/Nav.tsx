import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, House, Menu, Moon, Search, Star, Sun, Users, Volleyball, ClipboardList, X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import styles from './Nav.module.css';

const PRIMARY = [
  ['Home', '/'], ['Scores', '/matches'], ['Cricket', '/sports/cricket'], ['Football', '/sports/football'],
  ['Sports', '/sports'], ['Athletes', '/athletes'], ['Teams', '/teams'], ['Tournaments', '/competitions'],
  ['Rankings', '/rankings'], ['Records', '/records'],
];
const MORE = [['Countries', '/countries'], ['Calendar', '/calendar'], ['Compare', '/compare']];

const BOTTOM = [
  { label: 'Home', to: '/', Icon: House },
  { label: 'Scores', to: '/matches', Icon: ClipboardList },
  { label: 'Sports', to: '/sports', Icon: Volleyball },
  { label: 'Athletes', to: '/athletes', Icon: Users },
];

export function Logo() {
  const base = import.meta.env.BASE_URL;
  return (
    <Link to="/" className={styles.logo} aria-label="Sportiya home">
      <img className={`${styles.mark} ${styles.onDark}`} src={`${base}brand/mark-on-dark.png`} alt="" width="48" height="26" />
      <img className={`${styles.word} ${styles.onDark}`} src={`${base}brand/wordmark-on-dark.png`} alt="" width="121" height="14" />
      <img className={`${styles.mark} ${styles.onLight}`} src={`${base}brand/mark.png`} alt="" width="48" height="26" />
      <img className={`${styles.word} ${styles.onLight}`} src={`${base}brand/wordmark.png`} alt="" width="121" height="14" />
    </Link>
  );
}

function SearchForm({ id, className }: { id: string; className: string }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
    setQuery('');
  };
  return (
    <form onSubmit={submit} className={className} role="search">
      <label htmlFor={id} className="sr-only">Search Sportiya</label>
      <Search size={15} aria-hidden />
      <input id={id} type="search" value={query} onChange={e => setQuery(e.target.value)}
        placeholder="Search athletes, teams, competitions" autoComplete="off" />
    </form>
  );
}

export default function Nav() {
  const { theme, setTheme } = useTheme();
  const { pathname } = useLocation();
  const [sheet, setSheet] = useState(false);
  const moreRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    setSheet(false);
    if (moreRef.current) moreRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setSheet(false);
      if (moreRef.current) moreRef.current.open = false;
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // "Sports" must not light up while Cricket or Football is the current page.
  const current = (to: string) =>
    to === '/' ? pathname === '/'
    : to === '/sports' ? pathname.startsWith('/sports') && !/^\/sports\/(cricket|football)$/.test(pathname)
    : pathname === to || pathname.startsWith(`${to}/`);

  const link = ([label, to]: string[], className: string) => (
    <Link key={to} to={to} className={`${className} ${current(to) ? styles.active : ''}`}
      aria-current={current(to) ? 'page' : undefined}>{label}</Link>
  );

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.top}`}>
          <Logo />
          <SearchForm id="nav-search" className={styles.search} />
          <div className={styles.actions}>
            <NavLink to="/search" className={`${styles.iconBtn} ${styles.mobileOnly}`} aria-label="Search">
              <Search size={18} aria-hidden />
            </NavLink>
            <NavLink to="/favorites" className={styles.iconBtn} aria-label="Favorites" title="Favorites">
              <Star size={18} aria-hidden />
            </NavLink>
            <button type="button" className={styles.iconBtn}
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>
              {theme === 'light' ? <Moon size={18} aria-hidden /> : <Sun size={18} aria-hidden />}
            </button>
          </div>
        </div>
        <nav className={styles.bar} aria-label="Main">
          <div className={`container ${styles.barInner}`}>
            <div className={styles.links}>{PRIMARY.map(l => link(l, styles.navLink))}</div>
            <details className={styles.more} ref={moreRef}>
              <summary className={styles.navLink}>More <ChevronDown size={14} aria-hidden /></summary>
              <div className={styles.menu}>{MORE.map(l => link(l, styles.menuLink))}</div>
            </details>
          </div>
        </nav>
      </header>

      {sheet && (
        <div className={styles.sheet} id="more-sheet">
          <nav aria-label="All sections" className={styles.sheetGrid}>
            {[...PRIMARY, ...MORE, ['Favorites', '/favorites'], ['Search', '/search']].map(l => link(l, styles.menuLink))}
          </nav>
        </div>
      )}

      <nav className={styles.bottom} aria-label="Primary">
        {BOTTOM.map(({ label, to, Icon }) => {
          const on = !sheet && (to === '/sports' ? pathname.startsWith('/sports') : current(to));
          return (
            <Link key={to} to={to} className={`${styles.tab} ${on ? styles.tabOn : ''}`}
              aria-current={on ? 'page' : undefined} onClick={() => setSheet(false)}>
              <Icon size={20} aria-hidden /><span>{label}</span>
            </Link>
          );
        })}
        <button type="button" className={`${styles.tab} ${sheet ? styles.tabOn : ''}`}
          aria-expanded={sheet} aria-controls="more-sheet" onClick={() => setSheet(v => !v)}>
          {sheet ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}<span>More</span>
        </button>
      </nav>
    </>
  );
}
