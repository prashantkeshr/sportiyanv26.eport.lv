import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import FavoriteButton from '../components/FavoriteButton';
import type { Athlete } from '../data/loader';
import styles from './DetailPage.module.css';

interface StatEntry { id: string; label: string; value: string | number; scope?: string; asOf?: string; unit?: string }
interface TimelineEntry { year: number; event: string }
interface FullAthlete extends Athlete {
  birthDate?: string; birthPlace?: string; achievements?: string[];
  statistics?: StatEntry[]; timeline?: TimelineEntry[]; awards?: string[];
}

export default function AthleteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: athlete, loading, error } = useFetch<FullAthlete>(`athletes/${id}.json`);

  usePageMeta(athlete?.name ?? 'Athlete', athlete?.bio?.slice(0, 160));

  if (loading) return <div className="container"><p className={styles.loading}>Loading…</p></div>;
  if (error || !athlete) return <div className="container"><p className={styles.error}>Athlete not found.</p></div>;

  return (
    <div className="container">
      <div className={styles.hero}>
        <div>
          <div className={styles.heroBadges}>
            <span className="badge badge--reference">{athlete.sportId}</span>
            <span className="badge badge--demo">{athlete.countryId}</span>
            {athlete.status === 'active' && <span className="badge badge--live">Active</span>}
            {athlete.status === 'retired' && <span className="badge badge--completed">Retired</span>}
            {athlete.status === 'legend'  && <span className="badge badge--reference">Legend</span>}
            <FavoriteButton item={{ id: athlete.id, type: 'athlete', label: athlete.name, route: `/athletes/${athlete.id}` }} />
          </div>
          <h1 className={styles.heroTitle}>{athlete.name}</h1>
          <p className={styles.heroTagline}>{athlete.role}</p>
          <div className={styles.heroMeta}>
            {athlete.birthDate  && <span className={styles.heroMetaItem}>Born: {athlete.birthDate}</span>}
            {athlete.birthPlace && <span className={styles.heroMetaItem}>{athlete.birthPlace}</span>}
          </div>
        </div>
      </div>

      <div className={styles.body}>
        {athlete.bio && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Biography</h2>
            <p className={styles.prose}>{athlete.bio}</p>
          </section>
        )}

        {athlete.statistics && athlete.statistics.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Career statistics</h2>
            <div style={{ overflowX: 'auto' }}>
              <table className={styles.statsTable}>
                <thead>
                  <tr>
                    <th>Stat</th><th>Value</th><th>Scope</th><th>As of</th>
                  </tr>
                </thead>
                <tbody>
                  {athlete.statistics.map((s: StatEntry) => (
                    <tr key={s.id}>
                      <td>{s.label}</td>
                      <td><strong>{s.value}{s.unit ? ` ${s.unit}` : ''}</strong></td>
                      <td>{s.scope ?? '—'}</td>
                      <td>{s.asOf ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {athlete.achievements && athlete.achievements.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Career achievements</h2>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {athlete.achievements.map((a: string, i: number) => (
                <li key={i} style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>{a}</li>
              ))}
            </ul>
          </section>
        )}

        {athlete.timeline && athlete.timeline.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Timeline</h2>
            <div className={styles.timeline}>
              {athlete.timeline.map((t: TimelineEntry, i: number) => (
                <div key={i} className={styles.timelineItem}>
                  <span className={styles.timelineYear}>{t.year}</span>
                  <div className={styles.timelineDot} aria-hidden />
                  <p className={styles.timelineContent}>{t.event}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className={styles.quickLinks}>
          <Link to="/athletes" className={styles.quickLink}>← All athletes</Link>
          <Link to={`/sports/${athlete.sportId}`} className={styles.quickLink}>{athlete.sportId} →</Link>
          <Link to={`/countries/${athlete.countryId}`} className={styles.quickLink}>{athlete.countryId} →</Link>
        </div>
      </div>
    </div>
  );
}
