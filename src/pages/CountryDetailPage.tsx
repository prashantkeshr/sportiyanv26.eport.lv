import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import FavoriteButton from '../components/FavoriteButton';
import type { Country, Athlete, Team } from '../data/loader';
import styles from './DetailPage.module.css';

interface Association { name: string; sportId: string | null }
interface FullCountry extends Country { associations: Association[] }

export default function CountryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: country, loading, error } = useFetch<FullCountry>(`countries/${id}.json`);
  const { data: athleteIds }  = useFetch<string[]>(`countries/${id}/athletes.json`);
  const { data: teamIds }     = useFetch<string[]>(`countries/${id}/teams.json`);
  const { data: allAthletes } = useFetch<Athlete[]>('athletes/all.json');
  const { data: allTeams }    = useFetch<Team[]>('teams/all.json');

  usePageMeta(country?.name ?? 'Country', country?.sportsOverview?.slice(0, 160));

  if (loading) return <div className="container"><p className={styles.loading}>Loading…</p></div>;
  if (error || !country) return <div className="container"><p className={styles.error}>Country not found.</p></div>;

  const athletes = allAthletes && athleteIds
    ? allAthletes.filter(a => athleteIds.includes(a.id))
    : [];
  const teams = allTeams && teamIds
    ? allTeams.filter(t => teamIds.includes(t.id))
    : [];

  return (
    <div className="container">
      <div className={styles.hero}>
        <div>
          <div className={styles.heroBadges}>
            <span className="badge badge--reference">{country.code}</span>
            <span className="badge badge--demo">{country.region}</span>
            <FavoriteButton item={{ id: country.id, type: 'country', label: country.name, route: `/countries/${country.id}` }} />
          </div>
          <h1 className={styles.heroTitle}>{country.name}</h1>
          <div className={styles.heroMeta}>
            <span className={styles.heroMetaItem}>{athletes.length} athletes</span>
            <span className={styles.heroMetaItem}>{teams.length} teams</span>
            <span className={styles.heroMetaItem}>{country.majorSportIds.length} major sports</span>
          </div>
        </div>
      </div>

      <div className={styles.body}>
        {country.sportsOverview && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Sports overview</h2>
            <p className={styles.prose}>{country.sportsOverview}</p>
          </section>
        )}

        {/* Major sports */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Major sports</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            {country.majorSportIds.map(s => (
              <Link key={s} to={`/sports/${s}`} className="badge badge--reference" style={{ textDecoration: 'none', textTransform: 'capitalize' }}>
                {s}
              </Link>
            ))}
          </div>
        </section>

        {/* Athletes */}
        {athletes.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Athletes ({athletes.length})</h2>
            <div className={styles.miniGrid}>
              {athletes.map(a => (
                <Link key={a.id} to={`/athletes/${a.id}`} className={`card ${styles.miniCard}`}>
                  <div className={styles.miniCardMain}>
                    <span className={styles.miniCardName}>{a.name}</span>
                    <span className={styles.miniCardSub}>{a.role}</span>
                  </div>
                  <div className={styles.miniCardMeta}>
                    <span className="badge badge--reference">{a.sportId}</span>
                    {a.status === 'active' && <span className="badge badge--live">Active</span>}
                    {a.status === 'legend'  && <span className="badge badge--reference">Legend</span>}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Teams */}
        {teams.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Teams ({teams.length})</h2>
            <div className={styles.miniGrid}>
              {teams.map(t => (
                <Link key={t.id} to={`/teams/${t.id}`} className={`card ${styles.miniCard}`}>
                  <div className={styles.miniCardMain}>
                    <span className={styles.miniCardName}>{t.name}</span>
                    <span className={styles.miniCardSub}>{t.city ?? t.kind}</span>
                  </div>
                  <span className="badge badge--reference">{t.sportId}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Governing bodies */}
        {country.associations.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Governing bodies</h2>
            <ul className={styles.assocList}>
              {country.associations.map((a, i) => (
                <li key={i} className={styles.assocItem}>
                  <span>{a.name}</span>
                  {a.sportId && (
                    <Link to={`/sports/${a.sportId}`} className="badge badge--reference" style={{ textDecoration: 'none' }}>
                      {a.sportId}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className={styles.quickLinks}>
          <Link to="/countries" className={styles.quickLink}>← All countries</Link>
          <Link to="/athletes"  className={styles.quickLink}>All athletes →</Link>
          <Link to="/teams"     className={styles.quickLink}>All teams →</Link>
        </div>
      </div>
    </div>
  );
}
