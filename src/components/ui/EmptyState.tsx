/** Premium illustrated empty-state block */

import { Link } from 'react-router-dom';
import styles from './EmptyState.module.css';

type Variant = 'favorites' | 'search' | 'generic';

interface Props {
  variant?: Variant;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

function FavoritesIllustration() {
  return (
    <svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden className={styles.svg}>
      {/* Background rings */}
      <circle cx="60" cy="52" r="42" fill="rgba(0,230,118,0.04)" />
      <circle cx="60" cy="52" r="30" fill="rgba(0,230,118,0.06)" />
      {/* Star outline */}
      <path
        d="M60 20 L65 36 L82 36 L69 46 L74 62 L60 52 L46 62 L51 46 L38 36 L55 36 Z"
        fill="none"
        stroke="rgba(0,230,118,0.3)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Smaller decorative stars */}
      <path d="M20 25 L21.4 29.3 L26 29.3 L22.3 31.9 L23.7 36.2 L20 33.7 L16.3 36.2 L17.7 31.9 L14 29.3 L18.6 29.3 Z"
        fill="rgba(0,230,118,0.15)" />
      <path d="M94 18 L95 21.5 L98.5 21.5 L95.8 23.5 L96.8 27 L94 25 L91.2 27 L92.2 23.5 L89.5 21.5 L93 21.5 Z"
        fill="rgba(59,130,246,0.2)" />
      <path d="M15 68 L15.8 70.4 L18.2 70.4 L16.4 71.7 L17.2 74.1 L15 72.7 L12.8 74.1 L13.6 71.7 L11.8 70.4 L14.2 70.4 Z"
        fill="rgba(0,230,118,0.12)" />
      <path d="M105 72 L105.6 73.8 L107.5 73.8 L106 74.9 L106.6 76.7 L105 75.6 L103.4 76.7 L104 74.9 L102.5 73.8 L104.4 73.8 Z"
        fill="rgba(59,130,246,0.15)" />
      {/* Dotted orbit */}
      <circle cx="60" cy="52" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="3 6" />
    </svg>
  );
}

function SearchIllustration() {
  return (
    <svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden className={styles.svg}>
      <circle cx="52" cy="45" r="28" fill="rgba(59,130,246,0.06)" />
      <circle cx="52" cy="45" r="20" fill="rgba(59,130,246,0.08)" />
      <circle cx="52" cy="45" r="20" fill="none" stroke="rgba(59,130,246,0.3)" strokeWidth="2" />
      <line x1="66" y1="61" x2="82" y2="78" stroke="rgba(59,130,246,0.3)" strokeWidth="3" strokeLinecap="round" />
      {/* Question mark inside */}
      <text x="47" y="51" fontFamily="system-ui" fontSize="18" fill="rgba(59,130,246,0.4)" fontWeight="bold">?</text>
      <circle cx="60" cy="52" r="42" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="3 6" />
    </svg>
  );
}

function GenericIllustration() {
  return (
    <svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden className={styles.svg}>
      <circle cx="60" cy="52" r="38" fill="rgba(255,255,255,0.03)" />
      <circle cx="60" cy="52" r="25" fill="rgba(255,255,255,0.03)" />
      {[0,60,120,180,240,300].map(deg => {
        const rad = deg * Math.PI / 180;
        return (
          <circle key={deg}
            cx={60 + Math.cos(rad) * 32}
            cy={52 + Math.sin(rad) * 28}
            r="4"
            fill="rgba(255,255,255,0.06)" />
        );
      })}
      <circle cx="60" cy="52" r="8" fill="rgba(0,230,118,0.15)" />
    </svg>
  );
}

const ILLUSTRATIONS = {
  favorites: FavoritesIllustration,
  search: SearchIllustration,
  generic: GenericIllustration,
};

const DEFAULTS: Record<Variant, { title: string; description: string }> = {
  favorites: {
    title: 'No favorites yet',
    description: 'Tap the star on any sport, athlete, team or competition to save it here.',
  },
  search: {
    title: 'No results found',
    description: 'Try different keywords or browse the sports directory.',
  },
  generic: {
    title: 'Nothing here yet',
    description: '',
  },
};

export default function EmptyState({ variant = 'generic', title, description, ctaLabel, ctaHref }: Props) {
  const Illustration = ILLUSTRATIONS[variant];
  const defaults = DEFAULTS[variant];

  return (
    <div className={styles.wrap} role="status">
      <Illustration />
      <h3 className={styles.title}>{title ?? defaults.title}</h3>
      {(description ?? defaults.description) && (
        <p className={styles.desc}>{description ?? defaults.description}</p>
      )}
      {ctaLabel && ctaHref && (
        <Link to={ctaHref} className={styles.cta}>{ctaLabel}</Link>
      )}
    </div>
  );
}
