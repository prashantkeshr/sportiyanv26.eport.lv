import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Nav from './Nav';
import Footer from './Footer';
import styles from './Layout.module.css';

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className={styles.root}>
      {/* A button, not an anchor: the hash belongs to the router. */}
      <button type="button" className={`btn btn--primary ${styles.skip}`}
        onClick={() => document.getElementById('main')?.focus()}>
        Skip to content
      </button>
      <Nav />
      <main id="main" tabIndex={-1} className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}
