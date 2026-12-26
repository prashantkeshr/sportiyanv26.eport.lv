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
  const sized = !small && item?.mid && item.mid !== item.url;
  return (
    <img className={`${styles.img} ${className}`} src={src} alt={alt}
      srcSet={sized ? `${item.mid} 500w, ${item.url} 960w` : undefined}
      sizes={sized ? '(min-width: 900px) 500px, 100vw' : undefined}
      loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(src)} />
  );
}
