import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import type { Country } from '../data/loader';
import styles from './DetailPage.module.css';

interface FullCountry extends Country {
  associations: { name: string; sportId: string | null }[];
}

export default function CountryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: country, loading, error } = useFetch<FullCountry>(`countries/${id}.json`);

  if (loading) return <div className="container"><p className={styles.loading}>Loading…</p></div>;
  if (error || !country) return <div className="container"><p className={styles.error}>Country not found.</p></div>;

  return (
    <div className="container">
      <div className={styles.hero}>
        <div>
          <div className={styles.heroBadges}>
            <span className="badge badge--reference">{country.code}</span>
            <span className="badge badge--demo">{country.region}</span>
          </div>
          <h1 className={styles.heroTitle}>{country.name}</h1>
        </div>
      </div>
      <div className={styles.body}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Sports overview</h2>
          <p className={styles.prose}>{country.sportsOverview}</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Major sports</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            {country.majorSportIds.map(s => (
              <Link key={s} to={`/sports/${s}`} className="badge badge--reference" style={{ textDecoration: 'none' }}>
                {s}
              </Link>
            ))}
          </div>
        </section>

        {country.associations.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Governing bodies</h2>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {country.associations.map((a, i) => (
                <li key={i} style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                  {a.name}
                  {a.sportId && (
                    <> · <Link to={`/sports/${a.sportId}`} style={{ color: 'var(--color-brand)' }}>{a.sportId}</Link></>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className={styles.quickLinks}>
          <Link to="/countries" className={styles.quickLink}>← All countries</Link>
          <Link to="/athletes" className={styles.quickLink}>Athletes →</Link>
        </div>
      </div>
    </div>
  );
}
