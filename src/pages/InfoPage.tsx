import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import info from '../data/info.json';
import styles from './InfoPage.module.css';

export type InfoKey = keyof typeof info.pages;

export default function InfoPage({ page }: { page: InfoKey }) {
  const { title, summary, sections } = info.pages[page];
  usePageMeta(title, summary);

  return (
    <article className={`container ${styles.page}`}>
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <span aria-current="page">{title}</span>
      </nav>
      <h1>{title}</h1>
      <p className={styles.summary}>{summary}</p>
      <p className={styles.updated}>Last updated {info.updated}</p>
      {sections.map(s => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.body.map(p => <p key={p}>{p}</p>)}
        </section>
      ))}
      <p className={styles.contact}>
        Questions or corrections: <a href={`mailto:${info.contact}`}>{info.contact}</a>
      </p>
    </article>
  );
}
