import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ChevronRight, TrendingUp, Trophy, Globe, Zap } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import SportIcon, { sportColor } from '../components/ui/SportIcon';
import type { Sport, Ranking } from '../data/loader';
import styles from './HomePage.module.css';

const FEATURED_SPORTS = [
  'cricket','football','basketball','tennis',
  'formula-1','badminton','kabaddi','chess',
];

const STAT_ITEMS = [
  { icon: '🏅', value: '60+', label: 'Sports' },
  { icon: '👤', value: '49+', label: 'Athletes' },
  { icon: '🏟️', value: '44+', label: 'Teams' },
  { icon: '🌍', value: '37',  label: 'Countries' },
];

const COUNTRY_CHIPS = [
  'India','Australia','England','France','Brazil',
  'USA','Argentina','Spain','Jamaica','Kenya',
];

export default function HomePage() {
  const { data: sports }   = useFetch<Sport[]>('sports/all.json');
  const { data: rankings } = useFetch<Ranking[]>('rankings/all.json');
  const [query, setQuery]  = useState('');
  const navigate           = useNavigate();

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }, [query, navigate]);

  const featured    = sports?.filter(s => FEATURED_SPORTS.includes(s.id)) ?? [];
  const topRankings = rankings?.slice(0, 3) ?? [];

  return (
    <div>

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Welcome">
        <div className={styles.heroBg} aria-hidden />

        <div className={`container ${styles.heroInner}`}>
          {/* Left content */}
          <div className={styles.heroContent}>
            <span className={`badge badge--reference ${styles.heroBadge}`}>
              <span className="accent-dot" /> World Sports Intelligence
            </span>

            <h1 className={styles.heroTitle}>
              Explore the<br />
              <span className={styles.heroAccent}>global sports</span><br />
              universe
            </h1>

            <p className={styles.heroSub}>
              60+ sports · 49+ athletes · 44+ teams · 37 countries
            </p>

            <form onSubmit={handleSearch} className={styles.heroSearch} role="search">
              <label htmlFor="hero-search" className="sr-only">Search Sportiya</label>
              <Search size={18} className={styles.heroSearchIcon} aria-hidden />
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search sports, athletes, teams, countries…"
                className={styles.heroSearchInput}
                autoFocus
                autoComplete="off"
              />
              <button type="submit" className={styles.heroSearchBtn}>Search</button>
            </form>

            <div className={styles.heroLinks}>
              <Link to="/sports"   className={styles.heroLink}><ChevronRight size={14} /> Sports</Link>
              <Link to="/athletes" className={styles.heroLink}><ChevronRight size={14} /> Athletes</Link>
              <Link to="/rankings" className={styles.heroLink}><ChevronRight size={14} /> Rankings</Link>
              <Link to="/matches"  className={styles.heroLink}><ChevronRight size={14} /> Matches</Link>
            </div>
          </div>

          {/* Right decoration — floating sport icons */}
          <div className={styles.heroDecor} aria-hidden>
            {FEATURED_SPORTS.slice(0, 6).map((id, i) => (
              <div key={id} className={`${styles.heroOrb} ${styles[`heroOrb${i}`]}`}
                style={{ '--sport-color': sportColor(id) } as React.CSSProperties}>
                <SportIcon id={id} size={28} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats strip ───────────────────────────────────── */}
      <div className={styles.statsStrip}>
        <div className="container">
          <div className={styles.statsGrid}>
            {STAT_ITEMS.map(s => (
              <div key={s.label} className={styles.statCard}>
                <span className={styles.statIcon}>{s.icon}</span>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Featured sports ───────────────────────────────── */}
      <section className={`container ${styles.section}`} aria-labelledby="sports-title">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle} id="sports-title">
            <Trophy size={20} aria-hidden /> Sports directory
          </h2>
          <Link to="/sports" className={styles.seeAll}>See all 60+ <ChevronRight size={14} /></Link>
        </div>

        <div className={styles.sportsGrid}>
          {featured.map(sport => (
            <Link
              key={sport.id}
              to={`/sports/${sport.id}`}
              className={styles.sportCard}
              style={{
                '--sport-col': sportColor(sport.id),
              } as React.CSSProperties}
            >
              <div className={styles.sportCardBg} aria-hidden />
              <div className={styles.sportIconWrap}>
                <SportIcon id={sport.id} size={36} />
              </div>
              <div className={styles.sportCardBody}>
                <h3 className={styles.sportName}>{sport.name}</h3>
                <p className={styles.sportTagline}>{sport.tagline}</p>
              </div>
              <ChevronRight size={14} className={styles.sportArrow} />
            </Link>
          ))}
          {featured.length === 0 && Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className={styles.sportCardSkeleton} aria-hidden />
          ))}
        </div>
      </section>

      {/* ── Rankings ──────────────────────────────────────── */}
      <section className={`container ${styles.section}`} aria-labelledby="rankings-title">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle} id="rankings-title">
            <TrendingUp size={20} aria-hidden /> Latest rankings
          </h2>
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
                    <span className={`${styles.rankNum} ${e.rank <= 3 ? styles[`rank${e.rank}`] : ''}`}>
                      {e.rank}
                    </span>
                    <span className={styles.rankLabel}>{e.label}</span>
                    {e.points != null && <span className={styles.rankPoints}>{e.points}</span>}
                  </li>
                ))}
              </ol>
            </div>
          ))}
          {topRankings.length === 0 && Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={`card ${styles.rankingCard} ${styles.skeleton}`} aria-hidden />
          ))}
        </div>
      </section>

      {/* ── Countries ─────────────────────────────────────── */}
      <section className={`container ${styles.section}`} aria-labelledby="countries-title">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle} id="countries-title">
            <Globe size={20} aria-hidden /> Countries
          </h2>
          <Link to="/countries" className={styles.seeAll}>All 37 <ChevronRight size={14} /></Link>
        </div>
        <p className={styles.sectionDesc}>
          Explore sports landscapes, governing bodies and athletes by country.
        </p>
        <div className={styles.countryChips}>
          {COUNTRY_CHIPS.map(name => (
            <Link
              key={name}
              to={`/countries/${name.toLowerCase().replace(/ /g, '-')}`}
              className={styles.countryChip}
            >
              {name}
            </Link>
          ))}
          <Link to="/countries" className={`${styles.countryChip} ${styles.countryChipMore}`}>
            +27 more
          </Link>
        </div>
      </section>

      {/* ── Discover strip ────────────────────────────────── */}
      <section className={`container ${styles.section}`}>
        <div className={styles.discoverGrid}>
          <Link to="/matches"  className={styles.discoverCard}>
            <Zap size={22} className={styles.discoverIcon} />
            <h3 className={styles.discoverTitle}>Matches</h3>
            <p className={styles.discoverSub}>Browse 31 matches across 2025–2027</p>
            <ChevronRight size={16} className={styles.discoverArrow} />
          </Link>
          <Link to="/records"  className={styles.discoverCard}>
            <Trophy size={22} className={styles.discoverIcon} />
            <h3 className={styles.discoverTitle}>Records</h3>
            <p className={styles.discoverSub}>25 world-class sporting records</p>
            <ChevronRight size={16} className={styles.discoverArrow} />
          </Link>
          <Link to="/compare"  className={styles.discoverCard}>
            <TrendingUp size={22} className={styles.discoverIcon} />
            <h3 className={styles.discoverTitle}>Compare</h3>
            <p className={styles.discoverSub}>Athletes vs athletes, team vs team</p>
            <ChevronRight size={16} className={styles.discoverArrow} />
          </Link>
          <Link to="/calendar" className={styles.discoverCard}>
            <Globe size={22} className={styles.discoverIcon} />
            <h3 className={styles.discoverTitle}>Calendar</h3>
            <p className={styles.discoverSub}>Upcoming events through 2027</p>
            <ChevronRight size={16} className={styles.discoverArrow} />
          </Link>
        </div>
      </section>

      {/* ── Data notice ───────────────────────────────────── */}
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
