/** Custom SVG sport icons — one per supported sport ID */

interface Props {
  id: string;
  size?: number;
  className?: string;
}

const PALETTE: Record<string, string> = {
  cricket:        'hsl(100 70% 50%)',
  football:       'hsl(220 85% 60%)',
  basketball:     'hsl(28 90% 55%)',
  tennis:         'hsl(55 85% 55%)',
  'formula-1':    'hsl(355 80% 58%)',
  motorsport:     'hsl(355 80% 58%)',
  badminton:      'hsl(190 70% 50%)',
  kabaddi:        'hsl(15 80% 55%)',
  chess:          'hsl(270 50% 60%)',
  hockey:         'hsl(200 80% 55%)',
  swimming:       'hsl(195 85% 50%)',
  athletics:      'hsl(40 90% 55%)',
  'track-and-field':'hsl(40 90% 55%)',
  volleyball:     'hsl(240 70% 60%)',
  boxing:         'hsl(0 70% 55%)',
  cycling:        'hsl(160 70% 45%)',
  wrestling:      'hsl(20 70% 50%)',
  squash:         'hsl(80 65% 45%)',
  'table-tennis': 'hsl(0 80% 55%)',
  golf:           'hsl(130 60% 40%)',
  rugby:          'hsl(30 85% 50%)',
  gymnastics:     'hsl(300 60% 60%)',
  archery:        'hsl(50 80% 55%)',
  weightlifting:  'hsl(260 60% 55%)',
  rowing:         'hsl(195 75% 50%)',
  'martial-arts': 'hsl(10 80% 50%)',
  shooting:       'hsl(200 50% 55%)',
  surfing:        'hsl(195 90% 55%)',
  skateboarding:  'hsl(270 70% 65%)',
  skiing:         'hsl(200 70% 60%)',
  snowboarding:   'hsl(195 60% 65%)',
  kayaking:       'hsl(185 75% 50%)',
};

const GRAD_KEYS = new Set([
  'cricket','football','basketball','tennis','motorsport','badminton','chess',
  'kabaddi','hockey','swimming','athletics','volleyball','boxing','cycling',
  'wrestling','golf','rugby','gymnastics','archery',
]);

export function sportColor(id: string): string {
  return PALETTE[id] ?? 'hsl(220 25% 55%)';
}

export function sportGradientVar(id: string): string {
  const key = id === 'formula-1' ? 'motorsport' : id;
  return GRAD_KEYS.has(key) ? `var(--grad-${key})` : 'var(--grad-default)';
}

export default function SportIcon({ id, size = 24, className }: Props) {
  const c = sportColor(id);
  const dk = 'rgba(0,0,0,0.28)';
  const wh = 'rgba(255,255,255,0.4)';
  const p = { viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg', className, 'aria-hidden': true } as const;

  switch (id) {

    /* ── Cricket ─────────────────────────────────────── */
    case 'cricket': return (
      <svg {...p}>
        <circle cx="8" cy="8" r="5" fill={c} />
        <path d="M4.5 6.2 Q8 4.5 11.5 6.2" stroke={dk} strokeWidth="1" fill="none" />
        <path d="M4.5 9.8 Q8 11.5 11.5 9.8" stroke={dk} strokeWidth="1" fill="none" />
        <path d="M12.5 11.5 L20.5 19.5 C21.3 20.3 20.8 21.5 19.5 21.2 L18 21 L10 13 Z"
          fill={c} opacity="0.9" />
        <line x1="19" y1="21" x2="23" y2="23" stroke={c} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );

    /* ── Football / Soccer ───────────────────────────── */
    case 'football': return (
      <svg {...p}>
        <circle cx="12" cy="12" r="10" fill={c} />
        <circle cx="12" cy="12" r="10" stroke={dk} strokeWidth="0.5" />
        <polygon points="12,5 15,8.5 13.5,12.5 10.5,12.5 9,8.5" fill={dk} />
        <polygon points="12,2 14.5,4.5 15,8.5 12,7 9,8.5 9.5,4.5" fill={dk} opacity="0.6" />
        <polygon points="4.5,8 7,7.5 9,8.5 7.5,12.5 4.5,12.5" fill={dk} opacity="0.7" />
        <polygon points="19.5,8 17,7.5 15,8.5 16.5,12.5 19.5,12.5" fill={dk} opacity="0.7" />
        <polygon points="4.5,15.5 6.5,19 9.5,19.5 10.5,16.5 7.5,15.5" fill={dk} opacity="0.6" />
        <polygon points="19.5,15.5 17.5,19 14.5,19.5 13.5,16.5 16.5,15.5" fill={dk} opacity="0.6" />
        <polygon points="12,22 9.5,20 10.5,16.5 13.5,16.5 14.5,20" fill={dk} opacity="0.5" />
      </svg>
    );

    /* ── Basketball ──────────────────────────────────── */
    case 'basketball': return (
      <svg {...p}>
        <circle cx="12" cy="12" r="10" fill={c} />
        <path d="M2 12 Q12 9.5 22 12" stroke={dk} strokeWidth="1.3" fill="none" />
        <path d="M12 2 Q14.5 12 12 22" stroke={dk} strokeWidth="1.3" fill="none" />
        <path d="M4.5 4.5 Q9 12 4.5 19.5" stroke={dk} strokeWidth="1.3" fill="none" />
        <path d="M19.5 4.5 Q15 12 19.5 19.5" stroke={dk} strokeWidth="1.3" fill="none" />
      </svg>
    );

    /* ── Tennis ──────────────────────────────────────── */
    case 'tennis': return (
      <svg {...p}>
        <ellipse cx="12" cy="10" rx="8" ry="9" stroke={c} strokeWidth="2" />
        <line x1="4.2" y1="10" x2="19.8" y2="10" stroke={c} strokeWidth="0.7" opacity="0.6" />
        <line x1="4.5" y1="7" x2="19.5" y2="7"  stroke={c} strokeWidth="0.7" opacity="0.4" />
        <line x1="4.5" y1="13" x2="19.5" y2="13" stroke={c} strokeWidth="0.7" opacity="0.4" />
        <line x1="12" y1="1.2" x2="12" y2="18.8" stroke={c} strokeWidth="0.7" opacity="0.6" />
        <line x1="8"  y1="1.8" x2="8"  y2="18.2" stroke={c} strokeWidth="0.7" opacity="0.4" />
        <line x1="16" y1="1.8" x2="16" y2="18.2" stroke={c} strokeWidth="0.7" opacity="0.4" />
        <line x1="10.5" y1="19" x2="13.5" y2="19" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="12" y1="19" x2="12" y2="23"   stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="20" cy="4" r="2.5" fill={c} />
      </svg>
    );

    /* ── Formula 1 / Motorsport ──────────────────────── */
    case 'formula-1':
    case 'motorsport': return (
      <svg {...p}>
        <rect x="8" y="2.5" width="8" height="2" rx="1" fill={c} />
        <path d="M10 4.5 L14 4.5 L16 8 L16.5 15 L15 19.5 L9 19.5 L7.5 15 L8 8 Z" fill={c} />
        <rect x="5" y="17" width="14" height="2.5" rx="1" fill={c} />
        <ellipse cx="12" cy="10.5" rx="2.5" ry="3" fill="rgba(0,0,0,0.5)" />
        <line x1="6" y1="17" x2="4" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="18" y1="17" x2="20" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );

    /* ── Badminton ────────────────────────────────────── */
    case 'badminton': return (
      <svg {...p}>
        <circle cx="12" cy="20.5" r="2.5" fill={c} />
        <line x1="12" y1="18" x2="12" y2="5"  stroke={c} strokeWidth="1.3" />
        <line x1="12" y1="18" x2="6"  y2="5"  stroke={c} strokeWidth="1.3" />
        <line x1="12" y1="18" x2="18" y2="5"  stroke={c} strokeWidth="1.3" />
        <line x1="12" y1="18" x2="3.5" y2="9" stroke={c} strokeWidth="1.3" />
        <line x1="12" y1="18" x2="20.5" y2="9" stroke={c} strokeWidth="1.3" />
        <path d="M3.5 9 Q7 3.5 12 3 Q17 3.5 20.5 9"
          stroke={c} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </svg>
    );

    /* ── Kabaddi ──────────────────────────────────────── */
    case 'kabaddi': return (
      <svg {...p}>
        <circle cx="17" cy="4" r="2.5" fill={c} />
        <line x1="17" y1="6.5" x2="14" y2="13" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="8.5" x2="8"  y2="6"  stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="8.5" x2="20" y2="10" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="14" y1="13" x2="8"  y2="19" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="14" y1="13" x2="17" y2="21" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <circle cx="8" cy="6" r="1.5" fill={c} opacity="0.6" />
      </svg>
    );

    /* ── Chess ────────────────────────────────────────── */
    case 'chess': return (
      <svg {...p}>
        <circle cx="8"  cy="4.5" r="2" fill={c} />
        <circle cx="12" cy="2.5" r="2.3" fill={c} />
        <circle cx="16" cy="4.5" r="2" fill={c} />
        <path d="M6 4.5 L7.5 12 L16.5 12 L18 4.5 L16 6 L12 4.5 L8 6 Z" fill={c} />
        <rect x="9" y="12" width="6" height="2" fill={c} />
        <rect x="7" y="14" width="10" height="2.5" rx="1" fill={c} />
        <rect x="5" y="16.5" width="14" height="3" rx="1.5" fill={c} />
      </svg>
    );

    /* ── Hockey ───────────────────────────────────────── */
    case 'hockey': return (
      <svg {...p}>
        <line x1="4" y1="2" x2="16" y2="15" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M14.5 14 L18.5 18 Q20 20 20 21 Q14.5 21.5 12.5 18.5"
          stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="6" cy="20" rx="4" ry="2" fill={c} opacity="0.85" />
      </svg>
    );

    /* ── Swimming ─────────────────────────────────────── */
    case 'swimming': return (
      <svg {...p}>
        <path d="M2 7 Q4.5 5 7 7 Q9.5 9 12 7 Q14.5 5 17 7 Q19.5 9 22 7"
          stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M2 12 Q4.5 10 7 12 Q9.5 14 12 12 Q14.5 10 17 12 Q19.5 14 22 12"
          stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M2 17 Q4.5 15 7 17 Q9.5 19 12 17 Q14.5 15 17 17 Q19.5 19 22 17"
          stroke={c} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <circle cx="18" cy="4" r="2" fill={c} />
        <line x1="18" y1="6" x2="15" y2="10" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );

    /* ── Athletics / Track-and-field ─────────────────── */
    case 'athletics':
    case 'track-and-field': return (
      <svg {...p}>
        <circle cx="17" cy="3.5" r="2" fill={c} />
        <line x1="16.5" y1="5.5" x2="13"  y2="13" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="15"   y1="8"   x2="20"  y2="6"  stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="15"   y1="8"   x2="10"  y2="11" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="13"   y1="13"  x2="7"   y2="21" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="13"   y1="13"  x2="17"  y2="22" stroke={c} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );

    /* ── Volleyball ───────────────────────────────────── */
    case 'volleyball': return (
      <svg {...p}>
        <circle cx="12" cy="12" r="10" fill={c} />
        <path d="M12 2 Q15.5 7 15 12 Q14.5 17 12 22"
          stroke={dk} strokeWidth="1.5" fill="none" />
        <path d="M12 2 Q8.5 7 9 12 Q9.5 17 12 22"
          stroke={dk} strokeWidth="1.5" fill="none" />
        <path d="M2.5 8.5 Q8 11 12 12 Q16 13 21.5 10"
          stroke={dk} strokeWidth="1.5" fill="none" />
        <path d="M2.5 15 Q8 13 12 12 Q16 11 21.5 15"
          stroke={dk} strokeWidth="1.5" fill="none" />
      </svg>
    );

    /* ── Boxing ───────────────────────────────────────── */
    case 'boxing': return (
      <svg {...p}>
        <path d="M8 20 L8 11 Q8 7.5 11 7.5 L14.5 7.5 Q15.5 7.5 15.5 9 L15.5 10.5 Q17.5 10.5 18.5 12.5 L18.5 16.5 Q18.5 20 15.5 20 Z" fill={c} />
        <path d="M10 8.5 L11.5 6.5 Q13.5 4 15 6.5 L15.5 8.5" fill={dk} stroke={c} strokeWidth="0.5" />
        <path d="M8 14.5 Q5.5 14.5 5.5 16.5 Q5.5 18.5 8 18" stroke={c} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <line x1="11" y1="9.5" x2="11" y2="13" stroke={dk} strokeWidth="1" />
        <line x1="10" y1="10" x2="12" y2="10" stroke={dk} strokeWidth="0.8" />
        <line x1="10" y1="11.5" x2="12" y2="11.5" stroke={dk} strokeWidth="0.8" />
      </svg>
    );

    /* ── Cycling ──────────────────────────────────────── */
    case 'cycling': return (
      <svg {...p}>
        <circle cx="6"  cy="17" r="5" stroke={c} strokeWidth="1.8" />
        <circle cx="18" cy="17" r="5" stroke={c} strokeWidth="1.8" />
        <line x1="6"  y1="17" x2="12" y2="8"  stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="18" y1="17" x2="12" y2="8"  stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="12" y1="8"  x2="12" y2="17" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="6"  y1="17" x2="12" y2="17" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="12" y1="8"  x2="9.5" y2="6" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="8.5" y1="5.5" x2="11" y2="5.5" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="12" y1="8"  x2="14.5" y2="7" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="13.5" y1="6.5" x2="16" y2="6.5" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );

    /* ── Golf ─────────────────────────────────────────── */
    case 'golf': return (
      <svg {...p}>
        <line x1="12" y1="2.5" x2="12" y2="19" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 2.5 L20 7 L12 11 Z" fill={c} />
        <circle cx="12" cy="21" r="2.5" fill={c} />
        <circle cx="11" cy="20.5" r="0.5" fill={dk} />
        <circle cx="13" cy="20.5" r="0.5" fill={dk} />
        <circle cx="12" cy="21.8" r="0.5" fill={dk} />
      </svg>
    );

    /* ── Rugby ────────────────────────────────────────── */
    case 'rugby': return (
      <svg {...p}>
        <ellipse cx="12" cy="12" rx="8.5" ry="6" fill={c} />
        <path d="M4 10 Q12 6.5 20 10" stroke={dk} strokeWidth="0.9" fill="none" />
        <path d="M4 14 Q12 17.5 20 14" stroke={dk} strokeWidth="0.9" fill="none" />
        <line x1="12" y1="6.5"  x2="12" y2="17.5" stroke={wh} strokeWidth="1.2" />
        <line x1="10.5" y1="9"  x2="13.5" y2="9"  stroke={wh} strokeWidth="0.9" />
        <line x1="10"   y1="11" x2="14"   y2="11" stroke={wh} strokeWidth="0.9" />
        <line x1="10"   y1="13" x2="14"   y2="13" stroke={wh} strokeWidth="0.9" />
        <line x1="10.5" y1="15" x2="13.5" y2="15" stroke={wh} strokeWidth="0.9" />
      </svg>
    );

    /* ── Gymnastics ───────────────────────────────────── */
    case 'gymnastics': return (
      <svg {...p}>
        <circle cx="12" cy="4" r="2.5" fill={c} />
        <line x1="12" y1="6.5" x2="12" y2="14" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="8.5" x2="6"  y2="4.5" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="8.5" x2="18" y2="4.5" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="14"  x2="6"  y2="21"  stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="14"  x2="18" y2="21"  stroke={c} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );

    /* ── Archery ──────────────────────────────────────── */
    case 'archery': return (
      <svg {...p}>
        <path d="M5 2 Q1.5 12 5 22" stroke={c} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <line x1="5" y1="2" x2="5" y2="22" stroke={c} strokeWidth="0.9" opacity="0.5" />
        <line x1="7" y1="12" x2="22" y2="12" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M19 9 L22 12 L19 15" stroke={c} strokeWidth="1.8" fill="none"
          strokeLinejoin="round" strokeLinecap="round" />
        <line x1="8"  y1="12" x2="6.5" y2="9.5" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="8"  y1="12" x2="6.5" y2="14.5" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="10" y1="12" x2="8.5" y2="10"   stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="10" y1="12" x2="8.5" y2="14"   stroke={c} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );

    /* ── Weightlifting ────────────────────────────────── */
    case 'weightlifting': return (
      <svg {...p}>
        <line x1="4" y1="12" x2="20" y2="12" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="2" y="8.5" width="4"  height="7" rx="1" fill={c} />
        <rect x="18" y="8.5" width="4" height="7" rx="1" fill={c} />
        <line x1="6.5"  y1="10" x2="6.5"  y2="14" stroke={dk} strokeWidth="1.5" />
        <line x1="17.5" y1="10" x2="17.5" y2="14" stroke={dk} strokeWidth="1.5" />
        <circle cx="12" cy="12" r="2.5" fill={c} />
      </svg>
    );

    /* ── Wrestling ────────────────────────────────────── */
    case 'wrestling': return (
      <svg {...p}>
        <circle cx="6"  cy="4" r="2" fill={c} />
        <circle cx="18" cy="4" r="2" fill={c} />
        <line x1="6"  y1="6"  x2="8"  y2="12" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="18" y1="6"  x2="16" y2="12" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="7.5" y1="8.5" x2="12" y2="9" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="16.5" y1="8.5" x2="12" y2="9" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="8"  y1="12" x2="5"  y2="19" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="8"  y1="12" x2="11" y2="20" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="12" x2="19" y2="19" stroke={c} strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="12" x2="13" y2="20" stroke={c} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );

    /* ── Squash / Table Tennis ────────────────────────── */
    case 'squash':
    case 'table-tennis': return (
      <svg {...p}>
        <ellipse cx="11" cy="10" rx="8" ry="9" stroke={c} strokeWidth="1.8" />
        <line x1="3.2"  y1="10" x2="18.8" y2="10" stroke={c} strokeWidth="0.7" opacity="0.5" />
        <line x1="11"   y1="1.2" x2="11" y2="18.8" stroke={c} strokeWidth="0.7" opacity="0.5" />
        <line x1="10"   y1="19" x2="12" y2="19" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="11"   y1="19" x2="11" y2="23" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="20" cy="4"  r="2.5"  fill={c} />
      </svg>
    );

    /* ── Rowing ───────────────────────────────────────── */
    case 'rowing': return (
      <svg {...p}>
        <line x1="3"  y1="20" x2="21" y2="4"  stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="21" y1="20" x2="3"  y2="4"  stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="4"  cy="19.5" rx="2.8" ry="1.2" transform="rotate(-40 4 19.5)"   fill={c} />
        <ellipse cx="20" cy="19.5" rx="2.8" ry="1.2" transform="rotate(40 20 19.5)"   fill={c} />
        <circle cx="12" cy="12" r="2.5" fill={c} opacity="0.4" />
      </svg>
    );

    /* ── Surfing ──────────────────────────────────────── */
    case 'surfing': return (
      <svg {...p}>
        <path d="M2 16 Q5 12 9 14 Q13 16 17 11 Q19 8 22 10"
          stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M2 20 Q5 17 8 19 Q11 21 14 18 Q17 15 22 17"
          stroke={c} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <circle cx="14" cy="5" r="2" fill={c} />
        <line x1="14" y1="7" x2="11" y2="14" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M9 10 L15 10 L14 14 Z" fill={c} opacity="0.8" />
      </svg>
    );

    /* ── Generic / fallback ──────────────────────────── */
    default: return (
      <svg {...p}>
        <path d="M12 2 L14.9 9.3 L22.5 9.6 L16.9 14.5 L18.9 22 L12 18 L5.1 22 L7.1 14.5 L1.5 9.6 L9.1 9.3 Z"
          fill={c} />
      </svg>
    );
  }
}
