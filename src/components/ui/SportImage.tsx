import { useState } from 'react';
import { sportColor } from './SportIcon';
import styles from './SportImage.module.css';

const UNSPLASH = 'https://images.unsplash.com';

const PHOTOS: Record<string, string> = {
  'football':      'photo-1540747913346-19212a4cf528',
  'basketball':    'photo-1546519638-68a109498fbe',
  'cricket':       'photo-1531415074968-036ba1b575da',
  'tennis':        'photo-1545809074-59472b3f5ecc',
  'formula-1':     'photo-1568605114967-8130f3a36994',
  'badminton':     'photo-1626224583764-f87db24ac4ea',
  'chess':         'photo-1529699211952-734e80c4d42b',
  'swimming':      'photo-1530549387789-4c1017266635',
  'athletics':     'photo-1527436826045-f1a19a9b05b7',
  'golf':          'photo-1535131749006-b7f58c99034b',
  'boxing':        'photo-1593356660886-cf8e5f5e70ca',
  'volleyball':    'photo-1612872087720-bb876e2e67d1',
  'kabaddi':       'photo-1543357481-c959218be267',
  'hockey':        'photo-1546817174-7f8601c3f1f7',
  'cycling':       'photo-1526676037777-05a232554f77',
  'wrestling':     'photo-1544466613-b02e1a2dc809',
  'rugby':         'photo-1557456170-0cf4f4d0d362',
  'archery':       'photo-1544531585-9847b68c8c86',
  'gymnastics':    'photo-1565992441121-4367b2a0e0d6',
  'weightlifting': 'photo-1526506118085-60ce8714f8c5',
  'rowing':        'photo-1588392382834-a891154bca4d',
  'table-tennis':  'photo-1534158914592-062992fbe900',
  'squash':        'photo-1612534847738-b3af9bc31f0c',
};

function buildUrl(id: string, w: number, h: number) {
  return `${UNSPLASH}/${id}?w=${w}&h=${h}&fit=crop&q=80&auto=format`;
}

interface Props {
  sportId: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function SportImage({ sportId, width = 600, height = 400, className }: Props) {
  const photoId = PHOTOS[sportId];
  const color = sportColor(sportId);
  const [err, setErr] = useState(!photoId);

  const cls = `${styles.wrap}${className ? ` ${className}` : ''}`;

  if (err) {
    return (
      <div
        className={cls}
        style={{ '--sport-col': color } as React.CSSProperties}
        aria-hidden
      >
        <div className={styles.fallback} />
      </div>
    );
  }

  return (
    <div className={cls} aria-hidden>
      <img
        src={buildUrl(photoId, width, height)}
        alt=""
        className={styles.img}
        onError={() => setErr(true)}
        loading="lazy"
        decoding="async"
        width={width}
        height={height}
      />
    </div>
  );
}
