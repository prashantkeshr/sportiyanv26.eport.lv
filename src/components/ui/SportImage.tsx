import { useMedia } from '../../data/media';
import Photo from './Photo';
import SportIcon from './SportIcon';
import styles from './SportImage.module.css';

interface Props {
  sportId: string;
  width?: number;
  height?: number;
  className?: string;
}

/** Licensed sport photograph, or a plain glyph tile when none is on file. */
export default function SportImage({ sportId, className }: Props) {
  const item = useMedia('sports')[sportId];
  const cls = className ? `${styles.wrap} ${className}` : styles.wrap;
  return (
    <div className={cls} aria-hidden>
      {item
        ? <Photo item={item} alt="" small />
        : <div className={styles.fallback}><SportIcon id={sportId} size={32} /></div>}
    </div>
  );
}
