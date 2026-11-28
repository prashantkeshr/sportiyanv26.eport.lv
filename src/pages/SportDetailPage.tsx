import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { usePageMeta } from '../hooks/usePageMeta';
import FavoriteButton from '../components/FavoriteButton';
import type { Sport, Athlete, Team, Competition, Ranking, Record } from '../data/loader';
import styles from './DetailPage.module.css';

export default function SportDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: sport, loading, error } = useFetch<Sport>(`sports/${id}.json`);
  const { data: athletes }   = useFetch<string[]>(`sports/${id}/athletes.json`);
  const { data: teams }      = useFetch<string[]>(`sports/${id}/teams.json`);
  const { data: comps }      = useFetch<string[]>(`sports/${id}/competitions.json`);
  const { data: rankings }   = useFetch<Ranking[]>(`rankings/${id}.json`);
  const { data: records }    = useFetch<Record[]>(`records/${id}.json`);

  usePageMeta(sport?.name ?? 'Sport', sport?.tagline);

  if (loading) return <div className="container"><p className={styles.loading}>Loading…</p></div>;
  if (error || !sport) return <div className="container"><p className={styles.error}>Sport not found.</p></div>;

  return (
    <div className="container">
      <div className={styles.hero}>
        <div className={styles.heroIcon}>{sport.icon}</div>
        <div>
          <div className={styles.heroBadges}>
            <span className="badge badge--reference">{sport.category}</span>
            {sport.olympic && <span className="badge badge--demo">Olympic</span>}
            <span className="badge badge--demo">{sport.dataStatus}</span>
            <FavoriteButton item={{ id: sport.id, type: 'sport', label: sport.name, route: `/sports/${sport.id}`, icon: sport.icon }} />
          </div>
          <h1 className={styles.heroTitle}>{sport.name}</h1>
          <p className={styles.heroTagline}>{sport.tagline}</p>
          {sport.governingBody && (
            <p className={styles.govBody}>Governing body: <strong>{sport.governingBody}</strong></p>
          )}
        </div>
      </div>

      <div className={styles.body}>
        {sport.description && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>About</h2>
            <p className={styles.prose}>{sport.description}</p>
          </section>
        )}

        {/* Rankings */}
        {rankings && rankings.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Rankings</h2>
            <div className={styles.rankGrid}>
              {rankings.map(r => (
                <div key={r.id} className={`card ${styles.rankCard}`}>
                  <div className={styles.rankHead}>
                    <span className={styles.rankType}>{r.rankingType}</span>
                    <span className={styles.rankAsOf}>as of {r.asOf}</span>
                  </div>
                  <ol className={styles.rankList}>
                    {r.entries.slice(0, 10).map(e => (
                      <li key={e.rank} className={styles.rankEntry}>
                        <span className={styles.rankNum}>{e.rank}</span>
                        <span className={styles.rankLabel}>{e.label}</span>
                        {e.points != null && <span className={styles.rankPts}>{e.points}</span>}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Records */}
        {records && records.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Records</h2>
            <div className={styles.recordGrid}>
              {records.map(rec => (
                <div key={rec.id} className={`card ${styles.recordCard}`}>
                  <span className={styles.recordCat}>{rec.category}</span>
                  <h3 className={styles.recordTitle}>{rec.title}</h3>
                  <div className={styles.recordValue}>
                    <span className={styles.recordNum}>{rec.value}</span>
                    <span className={styles.recordUnit}>{rec.unit}</span>
                  </div>
                  <p className={styles.recordHolder}>{rec.holder.name}</p>
                  <p className={styles.recordCtx}>{rec.context}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quick links */}
        <div className={styles.quickLinks}>
          {athletes && athletes.length > 0 && (
            <Link to="/athletes" className={styles.quickLink}>
              {athletes.length} athlete{athletes.length !== 1 ? 's' : ''} →
            </Link>
          )}
          {teams && teams.length > 0 && (
            <Link to="/teams" className={styles.quickLink}>
              {teams.length} team{teams.length !== 1 ? 's' : ''} →
            </Link>
          )}
          {comps && comps.length > 0 && (
            <Link to="/competitions" className={styles.quickLink}>
              {comps.length} competition{comps.length !== 1 ? 's' : ''} →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
