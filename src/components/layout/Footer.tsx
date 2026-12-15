import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo} aria-label="Sportiya home">
            <Trophy size={18} strokeWidth={2.5} />
            <span>Sportiya</span>
          </Link>
          <p className={styles.tagline}>The connected global sports encyclopedia</p>
          <p className={styles.note}>
            All data on this platform is editorially compiled reference information.
            Statistics, rankings and records are for informational purposes only and
            may not reflect the latest figures. No live data feed is active.
          </p>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          <div className={styles.col}>
            <h3 className={styles.colHead}>Explore</h3>
            <Link to="/sports">Sports</Link>
            <Link to="/athletes">Athletes</Link>
            <Link to="/teams">Teams</Link>
            <Link to="/competitions">Competitions</Link>
          </div>
          <div className={styles.col}>
            <h3 className={styles.colHead}>Data</h3>
            <Link to="/countries">Countries</Link>
            <Link to="/rankings">Rankings</Link>
            <Link to="/records">Records</Link>
            <Link to="/search">Search</Link>
          </div>
          <div className={styles.col}>
            <h3 className={styles.colHead}>Network</h3>
            <a href="https://eport.live" rel="noopener noreferrer">eport.live</a>
            <a href="https://dhurta.org"  rel="noopener noreferrer">Dhurta.org</a>
            <a href="https://senses.dhurta.org" rel="noopener" title="Free photos, videos, music and 3D models">Senses</a>
            <a href="mailto:support@dhurta.org">Contact</a>
          </div>
        </nav>
      </div>
      <div className={`container ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} Sportiya — a Dhurta.Org project</span>
        <span>Data: reference compilation · No live feed</span>
      </div>
    </footer>
  );
}
