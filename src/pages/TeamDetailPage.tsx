import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import FavoriteButton from '../components/FavoriteButton';
import type { Team } from '../data/loader';
import styles from './DetailPage.module.css';

interface Honour { title: string; years: number[]; count: number; note?: string }
interface FullTeam extends Team { honours?: Honour[]; rivalries?: string[]; competitionIds?: string[] }

export default function TeamDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: team, loading, error } = useFetch<FullTeam>(`teams/${id}.json`);

  usePageMeta(team?.name ?? 'Team', team?.description?.slice(0, 160));

  if (loading) return <div className="container"><p className={styles.loading}>Loading…</p></div>;
  if (error || !team) return <div className="container"><p className={styles.error}>Team not found.</p></div>;

  return (
    <div className="container">
      <div className={styles.hero}>
        <div>
          <div className={styles.heroBadges}>
            <span className="badge badge--reference">{team.sportId}</span>
            <span className="badge badge--demo">{team.kind}</span>
            <span className="badge badge--demo">{team.countryId}</span>
            <FavoriteButton item={{ id: team.id, type: 'team', label: team.name, route: `/teams/${team.id}` }} />
          </div>
          <h1 className={styles.heroTitle}>{team.name}</h1>
          <p className={styles.heroTagline}>
            {team.city && `${team.city} · `}{team.founded && `Est. ${team.founded}`}
          </p>
        </div>
      </div>
      <div className={styles.body}>
        {team.description && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>About</h2>
            <p className={styles.prose}>{team.description}</p>
          </section>
        )}
        {team.honours && team.honours.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Honours</h2>
            <div style={{ overflowX: 'auto' }}>
              <table className={styles.statsTable}>
                <thead><tr><th>Title</th><th>Wins</th><th>Years</th></tr></thead>
                <tbody>
                  {team.honours.map((h: Honour, i: number) => (
                    <tr key={i}>
                      <td>{h.title}</td>
                      <td><strong>{h.count}</strong></td>
                      <td style={{ color: 'var(--color-text-muted)' }}>{h.years.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        <div className={styles.quickLinks}>
          <Link to="/teams" className={styles.quickLink}>← All teams</Link>
          <Link to={`/sports/${team.sportId}`} className={styles.quickLink}>{team.sportId} →</Link>
          <Link to={`/countries/${team.countryId}`} className={styles.quickLink}>{team.countryId} →</Link>
        </div>
      </div>
    </div>
  );
}
