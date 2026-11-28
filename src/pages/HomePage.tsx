import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, TrendingUp, Trophy, Globe, ChevronRight } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import type { Sport, Competition, Ranking } from '../data/loader';
import styles from './HomePage.module.css';

const FEATURED_SPORTS = ['cricket', 'football', 'basketball', 'tennis', 'formula-1', 'badminton', 'kabaddi', 'chess'];

export default function HomePage() {
  const { data: sports }   = useFetch<Sport[]>('sports/all.json');
  const { data: comps }    = useFetch<Competition[]>('competitions/all.json');
  const { data: rankings } = useFetch<Ranking[]>('rankings/all.json');
  const [query, setQuery]  = useState('');
  const navigate           = useNavigate();

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }, [query, navigate]);

  const featured = sports?.filter(s => FEATURED_SPORTS.includes(s.id)) ?? [];
  const topRankings = rankings?.slice(0, 3) ?? [];

  return (
    <div>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <span className={`badge badge--reference ${styles.heroBadge}`}>
            <span className="accent-dot" /> Phase 1 — Reference Data
          </span>
          <h1 className={styles.heroTitle}>
            The connected global<br />
            <span className={styles.heroAccent}>sports encyclopedia</span>
          </h1>
          <p className={styles.heroSub}>
            60+ sports · 49+ athletes · 44+ teams · 37 countries · zero backend
          </p>

          <form onSubmit={handleSearch} className={styles.heroSearch} role="search">
            <label htmlFor="hero-search" className="sr-only">Search Sportiya</label>
            <Search size={20} className={styles.heroSearchIcon} aria-hidden />
            <input
              id="hero-search"
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search sports, athletes, teams, countries…"
              className={styles.heroSearchInput}
              autoFocus
            />
            <button type="submit" className={styles.heroSearchBtn}>Search</button>
          </form>

          <div className={styles.heroLinks}>
            <Link to="/sports" className={styles.heroLink}>Explore sports <ChevronRight size={14} /></Link>
            <Link to="/athletes" className={styles.heroLink}>Browse athletes <ChevronRight size={14} /></Link>
            <Link to="/rankings" className={styles.heroLink}>See rankings <ChevronRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* Featured Sports */}
      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}><Trophy size={20} aria-hidden /> Sports directory</h2>
          <Link to="/sports" className={styles.seeAll}>See all 60+ <ChevronRight size={14} /></Link>
        </div>
        <div className={styles.sportsGrid}>
          {featured.map(sport => (
            <Link key={sport.id} to={`/sports/${sport.id}`} className={`card ${styles.sportCard}`}>
              <div className={styles.sportIcon} aria-hidden>{sport.icon}</div>
              <div>
                <h3 className={styles.sportName}>{sport.name}</h3>
                <p className={styles.sportTagline}>{sport.tagline}</p>
              </div>
            </Link>
          ))}
          {featured.length === 0 && Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className={`card ${styles.sportCardSkeleton}`} aria-hidden />
          ))}
        </div>
      </section>

      {/* Rankings preview */}
      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}><TrendingUp size={20} aria-hidden /> Latest rankings</h2>
          <Link to="/rankings" className={styles.seeAll}>All rankings <ChevronRight size={14} /></Link>
        </div>
        <div className={styles.rankingsGrid}>
          {topRankings.map(r => (
            <div key={r.id} className={`card ${styles.rankingCard}`}>
              <div className={styles.rankingHeader}>
                <h3 className={styles.rankingTitle}>{r.rankingType}</h3>
                <span className={styles.rankingBody}>{r.governingBody}</span>
              </div>
              <ol className={styles.rankingList}>
                {r.entries.slice(0, 5).map(e => (
                  <li key={e.rank} className={styles.rankingEntry}>
                    <span className={styles.rankNum}>{e.rank}</span>
                    <span className={styles.rankLabel}>{e.label}</span>
                    {e.points != null && <span className={styles.rankPoints}>{e.points}</span>}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* Countries */}
      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}><Globe size={20} aria-hidden /> Countries</h2>
          <Link to="/countries" className={styles.seeAll}>All 37 <ChevronRight size={14} /></Link>
        </div>
        <p className={styles.sectionDesc}>
          Explore sports landscapes, governing bodies and athletes by country.
        </p>
        <div className={styles.countryChips}>
          {(['India', 'Australia', 'England', 'France', 'Brazil', 'USA', 'Argentina', 'Spain', 'Jamaica', 'Kenya'] as const).map(name => {
            const c = sports === null ? null : name;
            return (
              <Link
                key={name}
                to={`/countries/${name.toLowerCase().replace(/ /g, '-')}`}
                className={styles.countryChip}
              >
                {name}
              </Link>
            );
          })}
          <Link to="/countries" className={`${styles.countryChip} ${styles.countryChipMore}`}>
            +27 more
          </Link>
        </div>
      </section>

      {/* Data notice */}
      <div className={`container ${styles.dataNotice}`}>
        <span className="badge badge--demo">Reference data</span>
        <p>
          All statistics and rankings on Sportiya are editorially compiled reference figures.
          No live data feed is active. Data accuracy is not guaranteed.{' '}
          <Link to="/records">View records</Link>
        </p>
      </div>
    </div>
  );
}
