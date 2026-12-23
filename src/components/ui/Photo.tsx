import { useState } from 'react';
import type { MediaItem } from '../../data/media';
import styles from './Photo.module.css';

interface Props { item?: MediaItem; alt: string; className?: string; eager?: boolean; small?: boolean }

/** Fills its parent box; shows neutral initials when no licensed photo exists. */
export default function Photo({ item, alt, className = '', eager, small }: Props) {
  const [failed, setFailed] = useState<string>();
  const src = item && (small ? item.thumb ?? item.url : item.url);
  if (!src || failed === src) {
    const initials = alt.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    return <span className={`${styles.placeholder} ${className}`} role="img" aria-label={alt}>{initials}</span>;
  }
  return (
    <img className={`${styles.img} ${className}`} src={src} alt={alt}
      loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(src)} />
  );
}
