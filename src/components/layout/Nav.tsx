import { useState, useCallback } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Sun, Moon, Trophy, Star, CalendarDays, GitCompareArrows } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useFavorites } from '../../hooks/useFavorites';
import styles from './Nav.module.css';

const NAV_LINKS = [
  { label: 'Sports',       to: '/sports' },
  { label: 'Athletes',     to: '/athletes' },
  { label: 'Teams',        to: '/teams' },
  { label: 'Competitions', to: '/competitions' },
  { label: 'Countries',    to: '/countries' },
  { label: 'Rankings',     to: '/rankings' },
  { label: 'Records',      to: '/records' },
  { label: 'Matches',      to: '/matches' },
  { label: 'Calendar',     to: '/calendar' },
  { label: 'Compare',      to: '/compare' },
];

export default function Nav() {
  const { pref, setTheme } = useTheme();
  const { favorites } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setMenuOpen(false);
    }
  }, [query, navigate]);

  const toggleTheme = () => setTheme(pref === 'light' ? 'dark' : 'light');

  return (
    <header className={styles.header} role="banner">
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link to="/" className={styles.logo} aria-label="Sportiya home">
          <Trophy size={22} strokeWidth={2.5} aria-hidden />
          <span className={styles.logoText}>Sportiya</span>
        </Link>

        {/* Desktop nav */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {NAV_LINKS.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Search + actions */}
        <div className={styles.actions}>
          <form onSubmit={handleSearch} className={styles.searchForm} role="search">
            <label htmlFor="nav-search" className="sr-only">Search Sportiya</label>
            <Search size={15} className={styles.searchIcon} aria-hidden />
            <input
              id="nav-search"
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search…"
              className={styles.searchInput}
              autoComplete="off"
            />
          </form>

          <NavLink
            to="/calendar"
            className={({ isActive }) => `${styles.iconBtn} ${isActive ? styles.navLinkActive : ''}`}
            aria-label="Calendar"
            title="Calendar"
          >
            <CalendarDays size={18} aria-hidden />
          </NavLink>

          <NavLink
            to="/compare"
            className={({ isActive }) => `${styles.iconBtn} ${isActive ? styles.navLinkActive : ''}`}
            aria-label="Compare"
            title="Compare athletes & teams"
          >
            <GitCompareArrows size={18} aria-hidden />
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) => `${styles.iconBtn} ${isActive ? styles.navLinkActive : ''}`}
            aria-label={`Favorites${favorites.length > 0 ? ` (${favorites.length})` : ''}`}
            title="My Favorites"
          >
            <Star size={18} aria-hidden />
            {favorites.length > 0 && <span className={styles.favBadge}>{favorites.length}</span>}
          </NavLink>

          <button
            onClick={toggleTheme}
            className={styles.iconBtn}
            aria-label={pref === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {pref === 'light' ? <Moon size={18} aria-hidden /> : <Sun size={18} aria-hidden />}
          </button>

          <button
            className={styles.iconBtn}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className={styles.mobileMenu}>
          <nav aria-label="Mobile navigation">
            {NAV_LINKS.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <NavLink
            to="/matches"
            className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            🏆 Matches
          </NavLink>
          <NavLink
            to="/calendar"
            className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            📅 Calendar
          </NavLink>
          <NavLink
            to="/compare"
            className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            ⚖️ Compare
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            ★ Favorites{favorites.length > 0 ? ` (${favorites.length})` : ''}
          </NavLink>
          <form onSubmit={handleSearch} className={styles.mobileSearch} role="search">
            <label htmlFor="mobile-search" className="sr-only">Search Sportiya</label>
            <Search size={15} className={styles.searchIcon} aria-hidden />
            <input
              id="mobile-search"
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search sports, athletes, teams…"
              className={styles.searchInput}
              autoComplete="off"
            />
          </form>
        </div>
      )}
    </header>
  );
}
