import { useState, useCallback, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ChevronRight, TrendingUp, Trophy, Globe, Zap, ArrowRight } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { useCountUp } from '../hooks/useCountUp';
import SportIcon, { sportColor } from '../components/ui/SportIcon';
import SportImage from '../components/ui/SportImage';
import type { Sport, Ranking, Athlete } from '../data/loader';
import styles from './HomePage.module.css';

const FEATURED_SPORTS = [
  'cricket','football','basketball','tennis',
  'formula-1','badminton','kabaddi','chess',
];

interface StatItem { value: number; suffix: string; label: string; icon: string }
const STATS: StatItem[] = [
  { value: 60, suffix: '+', label: 'Sports',    icon: '🏅' },
  { value: 49, suffix: '+', label: 'Athletes',  icon: '👤' },
  { value: 44, suffix: '+', label: 'Teams',     icon: '🏟️' },
  { value: 37, suffix: '',  label: 'Countries', icon: '🌍' },
];

const COUNTRY_CHIPS = [
  'India','Australia','England','France','Brazil',
  'USA','Argentina','Spain','Jamaica','Kenya',
];

const DISCOVER_ITEMS = [
  { to: '/matches',  Icon: Zap,        title: 'Matches',     sub: 'Browse 31 matches across 2025–2027',  color: 'green'  },
  { to: '/records',  Icon: Trophy,     title: 'Records',     sub: '25 world-class sporting records',      color: 'gold'   },
  { to: '/compare',  Icon: TrendingUp, title: 'Compare',     sub: 'Athletes vs athletes, team vs team',   color: 'blue'   },
  { to: '/calendar', Icon: Globe,      title: 'Calendar',    sub: 'Upcoming events through 2027',         color: 'orange' },
];

function StatCard({ value, suffix, label, icon }: StatItem) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(value, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setActive(true); obs.unobserve(el); }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.statCard}>
      <span className={styles.statIcon}>{icon}</span>
      <span className={styles.statValue}>{count}{suffix}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

function athleteInitials(name: string) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}
function formatId(id: string) {
  return id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

export default function HomePage() {
  const { data: sports }   = useFetch<Sport[]>('sports/all.json');
  const { data: rankings } = useFetch<Ranking[]>('rankings/all.json');
  const { data: athletes } = useFetch<Athlete[]>('athletes/all.json');
  const [query, setQuery]  = useState('');
  const navigate           = useNavigate();

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }, [query, navigate]);

  const featured       = sports?.filter(s => FEATURED_SPORTS.includes(s.id)) ?? [];
  const topRankings    = rankings?.slice(0, 3) ?? [];
  const featAthletes   = athletes?.slice(0, 6) ?? [];

  return (
    <div>

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Welcome">
        <div className={styles.heroBg} aria-hidden />
        <div className={styles.heroNoise} aria-hidden />

        <div className={`container ${styles.heroInner}`}>
          {/* Left content */}
          <div className={styles.heroContent}>
            <span className={`badge badge--electric ${styles.heroBadge}`}>
              <span className="accent-dot" style={{ background: 'var(--color-brand)' }} />
              World Sports Intelligence
            </span>

            <h1 className={styles.heroTitle}>
              The World<br />
              <span className={styles.heroAccent}>Runs On</span><br />
              Sport.
            </h1>

            <p className={styles.heroSub}>
              60+ sports · 49+ athletes · 37 countries — all in one place.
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
              <button type="submit" className={styles.heroSearchBtn}>
                Search <ArrowRight size={14} />
              </button>
            </form>

            <div className={styles.heroLinks}>
              <Link to="/sports"   className={styles.heroLink}><ChevronRight size={14} /> Sports</Link>
              <Link to="/athletes" className={styles.heroLink}><ChevronRight size={14} /> Athletes</Link>
              <Link to="/rankings" className={styles.heroLink}><ChevronRight size={14} /> Rankings</Link>
              <Link to="/matches"  className={styles.heroLink}><ChevronRight size={14} /> Matches</Link>
            </div>
          </div>

          {/* Right decoration — floating orbs */}
          <div className={styles.heroDecor} aria-hidden>
            <div className={styles.heroDecorRing} />
            {FEATURED_SPORTS.slice(0, 6).map((id, i) => (
              <div key={id}
                className={`${styles.heroOrb} ${styles[`heroOrb${i}` as keyof typeof styles]}`}
                style={{ '--sport-color': sportColor(id) } as React.CSSProperties}>
                <SportIcon id={id} size={28} />
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={styles.heroScroll} aria-hidden>
          <div className={styles.heroScrollDot} />
        </div>
      </section>

      {/* ── Stats strip ───────────────────────────────────── */}
      <div className={styles.statsStrip}>
        <div className="container">
          <div className={styles.statsGrid}>
            {STATS.map(s => <StatCard key={s.label} {...s} />)}
          </div>
        </div>
      </div>

      {/* ── Featured sports (photo cards) ─────────────────── */}
      <section className={`container ${styles.section}`} aria-labelledby="sports-title">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle} id="sports-title">
            <Trophy size={20} aria-hidden /> Sports directory
          </h2>
          <Link to="/sports" className={styles.seeAll}>
            All 60+ sports <ChevronRight size={14} />
          </Link>
        </div>

        <div className={styles.photoGrid}>
          {featured.map((sport, i) => (
            <Link
              key={sport.id}
              to={`/sports/${sport.id}`}
              className={styles.photoCard}
              style={{ '--sport-col': sportColor(sport.id) } as React.CSSProperties}
              data-reveal
              data-delay={String(i + 1)}
            >
              <div className={styles.photoCardImg}>
                <SportImage sportId={sport.id} width={440} height={260} />
                <div className={styles.photoCardOverlay} />
                <div className={styles.photoCardIcon}>
                  <SportIcon id={sport.id} size={22} />
                </div>
                {sport.olympic && (
                  <span className={`badge badge--electric ${styles.photoCardBadge}`}>Olympic</span>
                )}
              </div>
              <div className={styles.photoCardBody}>
                <h3 className={styles.photoCardName}>{sport.name}</h3>
                <p className={styles.photoCardTagline}>{sport.tagline}</p>
                <div className={styles.photoCardFooter}>
                  <span className={styles.photoCardCat}>{sport.category}</span>
                  <ChevronRight size={14} className={styles.photoCardArrow} />
                </div>
              </div>
            </Link>
          ))}
          {featured.length === 0 && Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className={`${styles.photoCard} ${styles.photoCardSkeleton}`} aria-hidden />
          ))}
        </div>
      </section>

      {/* ── Featured athletes ─────────────────────────────── */}
      {featAthletes.length > 0 && (
        <section className={styles.athletesSection} aria-labelledby="athletes-title">
          <div className="container">
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle} id="athletes-title">
                <span aria-hidden>👤</span> Notable athletes
              </h2>
              <Link to="/athletes" className={styles.seeAll}>
                All 49+ <ChevronRight size={14} />
              </Link>
            </div>
            <div className={styles.athletesGrid}>
              {featAthletes.map((a, i) => (
                <Link
                  key={a.id}
                  to={`/athletes/${a.id}`}
                  className={styles.athleteCard}
                  style={{ '--sport-col': sportColor(a.sportId) } as React.CSSProperties}
                  data-reveal
                  data-delay={String(i + 1)}
                >
                  <div
                    className={styles.athleteAvatar}
                    style={{ '--sport-col': sportColor(a.sportId) } as React.CSSProperties}
                  >
                    {athleteInitials(a.name)}
                    <div className={styles.athleteAvatarIcon}>
                      <SportIcon id={a.sportId} size={12} />
                    </div>
                  </div>
                  <div className={styles.athleteInfo}>
                    <span className={styles.athleteName}>{a.name}</span>
                    <span className={styles.athleteMeta}>
                      {formatId(a.sportId)} · {formatId(a.countryId)}
                    </span>
                    {a.bio && (
                      <p className={styles.athleteBio}>
                        {a.bio.slice(0, 72)}{a.bio.length > 72 ? '…' : ''}
                      </p>
                    )}
                  </div>
                  <ChevronRight size={14} className={styles.athleteArrow} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Rankings ──────────────────────────────────────── */}
      <section className={`container ${styles.section}`} aria-labelledby="rankings-title">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle} id="rankings-title">
            <TrendingUp size={20} aria-hidden /> Latest rankings
          </h2>
          <Link to="/rankings" className={styles.seeAll}>
            All rankings <ChevronRight size={14} />
          </Link>
        </div>
        <div className={styles.rankingsGrid}>
          {topRankings.map((r, i) => (
            <div key={r.id} className={`card-glass ${styles.rankingCard}`}
              data-reveal data-delay={String(i + 1)}>
              <div className={styles.rankingHeader}>
                <h3 className={styles.rankingTitle}>{r.rankingType}</h3>
                <span className={styles.rankingBody}>{r.governingBody}</span>
              </div>
              <ol className={styles.rankingList}>
                {r.entries.slice(0, 5).map(e => (
                  <li key={e.rank} className={styles.rankingEntry}>
                    <span className={`${styles.rankNum} ${e.rank <= 3 ? styles[`rank${e.rank}` as keyof typeof styles] : ''}`}>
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
      <section className={`container ${styles.section}`} aria-label="Explore more">
        <div className={styles.discoverGrid}>
          {DISCOVER_ITEMS.map(({ to, Icon, title, sub, color }, i) => (
            <Link
              key={to}
              to={to}
              className={`${styles.discoverCard} ${styles[`discoverCard_${color}` as keyof typeof styles]}`}
              data-reveal
              data-delay={String(i + 1)}
            >
              <div className={styles.discoverIconWrap}>
                <Icon size={22} className={styles.discoverIcon} />
              </div>
              <h3 className={styles.discoverTitle}>{title}</h3>
              <p className={styles.discoverSub}>{sub}</p>
              <div className={styles.discoverFooter}>
                <span className={styles.discoverLink}>Explore</span>
                <ChevronRight size={16} className={styles.discoverArrow} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Data notice ───────────────────────────────────── */}
      <div className={`container ${styles.dataNotice}`}>
        <span className="badge badge--demo">Reference data</span>
        <p>
          All statistics and rankings on Sportiya are editorially compiled reference figures.
          No live data feed is active.{' '}
          <Link to="/records">View records</Link>
        </p>
      </div>
    </div>
  );
}
