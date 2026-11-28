import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import FavoriteButton from '../components/FavoriteButton';
import type { Competition } from '../data/loader';
import styles from './DetailPage.module.css';

interface Winner { year: number; winner: string; runnerUp?: string; host?: string }
interface FullComp extends Competition { winners?: Winner[]; seasons?: unknown[] }

export default function CompetitionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: comp, loading, error } = useFetch<FullComp>(`competitions/${id}.json`);

  usePageMeta(comp?.name ?? 'Competition');

  if (loading) return <div className="container"><p className={styles.loading}>Loading…</p></div>;
  if (error || !comp) return <div className="container"><p className={styles.error}>Competition not found.</p></div>;

  const sortedWinners = comp.winners ? [...comp.winners].sort((a, b) => b.year - a.year) : [];

  return (
    <div className="container">
      <div className={styles.hero}>
        <div>
          <div className={styles.heroBadges}>
            <span className="badge badge--reference">{comp.sportId}</span>
            <span className="badge badge--demo">{comp.tier}</span>
            <span className="badge badge--demo">{comp.region}</span>
            <FavoriteButton item={{ id: comp.id, type: 'competition', label: comp.name, route: `/competitions/${comp.id}` }} />
          </div>
          <h1 className={styles.heroTitle}>{comp.name}</h1>
          <p className={styles.heroTagline}>
            {comp.format}{comp.inception ? ` · since ${comp.inception}` : ''}
            {comp.govBody ? ` · ${comp.govBody}` : ''}
          </p>
        </div>
      </div>
      <div className={styles.body}>
        {sortedWinners.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Winners ({sortedWinners.length} editions)</h2>
            <div style={{ overflowX: 'auto' }}>
              <table className={styles.winnersTable}>
                <thead>
                  <tr><th>Year</th><th>Winner</th><th>Runner-up</th>{sortedWinners[0]?.host ? <th>Host</th> : null}</tr>
                </thead>
                <tbody>
                  {sortedWinners.map((w: Winner) => (
                    <tr key={w.year}>
                      <td><strong>{w.year}</strong></td>
                      <td style={{ color: 'var(--color-accent)' }}>{w.winner}</td>
                      <td>{w.runnerUp ?? '—'}</td>
                      {w.host !== undefined && <td style={{ color: 'var(--color-text-muted)' }}>{w.host}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        <div className={styles.quickLinks}>
          <Link to="/competitions" className={styles.quickLink}>← All competitions</Link>
          <Link to={`/sports/${comp.sportId}`} className={styles.quickLink}>{comp.sportId} →</Link>
        </div>
      </div>
    </div>
  );
}
