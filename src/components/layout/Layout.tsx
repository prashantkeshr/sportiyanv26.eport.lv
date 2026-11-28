import type { ReactNode } from 'react';
import Nav from './Nav';
import Footer from './Footer';
import styles from './Layout.module.css';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.root}>
      <Nav />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}
