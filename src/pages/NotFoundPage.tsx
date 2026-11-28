import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container" style={{ paddingBlock: 'var(--space-20)', textAlign: 'center' }}>
      <div style={{ fontSize: '4rem', marginBottom: 'var(--space-4)' }}>🏟️</div>
      <h1 style={{ fontSize: 'var(--text-4xl)', marginBottom: 'var(--space-4)' }}>404</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-6)' }}>
        This page is out of bounds.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
          background: 'var(--color-accent)', color: '#000', fontWeight: 700,
          padding: 'var(--space-3) var(--space-6)', borderRadius: 'var(--radius-full)',
        }}
      >
        Back to home
      </Link>
    </div>
  );
}
