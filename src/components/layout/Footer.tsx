import { Link } from 'react-router-dom';
import { Logo } from './Nav';
import styles from './Footer.module.css';

const COLUMNS = [
  ['Follow', [['Scores', '/matches'], ['Calendar', '/calendar'], ['Cricket', '/sports/cricket'], ['Football', '/sports/football']]],
  ['Explore', [['Sports', '/sports'], ['Athletes', '/athletes'], ['Teams', '/teams'], ['Tournaments', '/competitions'], ['Countries', '/countries']]],
  ['Sportiya', [['About', '/about'], ['Corrections', '/corrections'], ['Privacy', '/privacy'], ['Terms', '/terms']]],
  ['Data', [['Rankings', '/rankings'], ['Records', '/records'], ['Compare', '/compare'], ['Search', '/search'], ['Photo credits', '/credits']]],
] as const;

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.note}>
            A sports reference database. Statistics, rankings, records and match entries may be
            out of date or wrong, and no live feed is connected.
          </p>
        </div>

        <nav className={styles.links} aria-label="Footer">
          {COLUMNS.map(([head, links]) => (
            <div key={head} className={styles.col}>
              <h2 className="eyebrow">{head}</h2>
              {links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
            </div>
          ))}
          <div className={styles.col}>
            <h2 className="eyebrow">Network</h2>
            <a href="https://eport.live" rel="noopener noreferrer">eport.live</a>
            <a href="https://dhurta.org" rel="noopener noreferrer">Dhurta.org</a>
            <a href="https://senses.dhurta.org" rel="noopener" title="Free photos, videos, music and 3D models">Senses</a>
            <a href="mailto:support@dhurta.org">Contact</a>
          </div>
        </nav>
      </div>
      <div className={`container ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} Sportiya, a Dhurta.Org project</span>
        <span>Reference compilation. No live data.</span>
      </div>
    </footer>
  );
}
