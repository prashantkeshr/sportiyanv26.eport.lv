/** Measured line diagrams of the playing area, drawn with theme tokens. */
import type { ReactNode } from 'react';

interface Props {
  sportId: string;
  className?: string;
}

const PITCH: ReactNode = <><rect x="20" y="15" width="360" height="170" /><path d="M200 15v170M20 55h55v90H20M380 55h-55v90h55" /><circle cx="200" cy="100" r="34" /></>;
const RACKET: ReactNode = <><rect x="30" y="20" width="340" height="160" /><path d="M200 20v160M30 45h340M30 155h340M110 45v110M290 45v110M110 100h180" /></>;
const TRACK: ReactNode = <><rect x="20" y="20" width="360" height="160" rx="80" /><rect x="44" y="44" width="312" height="112" rx="56" /><rect x="68" y="68" width="264" height="64" rx="32" /><path d="M200 132v48" /></>;
const POOL: ReactNode = <><rect x="20" y="20" width="360" height="160" /><path d="M20 52h360M20 84h360M20 116h360M20 148h360" /></>;

const DIAGRAMS: Record<string, ReactNode> = {
  football: PITCH,
  'field-hockey': PITCH,
  cricket: <><ellipse cx="200" cy="100" rx="178" ry="88" /><ellipse cx="200" cy="100" rx="88" ry="48" /><rect x="188" y="66" width="24" height="68" /><path d="M180 76h40M180 124h40" /></>,
  basketball: <><rect x="20" y="15" width="360" height="170" /><path d="M200 15v170M20 70h62v60H20M380 70h-62v60h62M20 30c120 0 120 140 0 140M380 30c-120 0-120 140 0 140" /><circle cx="200" cy="100" r="28" /></>,
  tennis: RACKET,
  badminton: RACKET,
  'table-tennis': RACKET,
  volleyball: <><rect x="40" y="20" width="320" height="160" /><path d="M200 8v184M146 20v160M254 20v160" /></>,
  kabaddi: <><rect x="20" y="15" width="360" height="170" /><path d="M200 15v170M135 15v170M265 15v170M95 15v170M305 15v170" /></>,
  athletics: TRACK,
  'formula-1': <path d="M55 150c-30-20-25-75 10-90s70 10 105-5 45-35 90-30 40 45 75 55 25 60-10 70-60-15-100-5-80 30-170 5z" />,
  swimming: POOL,
};

const GENERIC: ReactNode = <><rect x="20" y="15" width="360" height="170" /><path d="M20 100h360M200 15v170" /></>;

export default function SportIllustration({ sportId, className }: Props) {
  return (
    <svg
      viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet" className={className}
      aria-hidden="true" focusable="false"
      style={{ background: 'var(--color-bg-elevated)' }}
      fill="none" stroke="var(--color-text-faint)" strokeWidth="1" strokeOpacity="0.6"
    >
      {DIAGRAMS[sportId] ?? GENERIC}
    </svg>
  );
}
