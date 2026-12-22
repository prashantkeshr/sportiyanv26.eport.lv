/** Outline sport glyphs: one 24px grid, one stroke weight, currentColor. */
import type { ReactNode } from 'react';

interface Props {
  id: string;
  size?: number;
  className?: string;
}

/** All sports share the principal accent; identity comes from the glyph. */
export function sportColor(_id: string): string {
  return 'var(--color-brand)';
}

export function sportGradientVar(_id: string): string {
  return 'var(--color-bg-elevated)';
}

const GLYPHS: Record<string, ReactNode> = {
  cricket:    <><path d="M14.5 3.5l6 6-9 9-6-6z" /><path d="M8.5 15.500l-5 5" /><circle cx="18" cy="18" r="2.500" /></>,
  football:   <><circle cx="12" cy="12" r="9" /><path d="M12 8l3.800 2.8-1.450 4.450h-4.700L8.200 10.800z" /><path d="M12 8V3M15.800 10.800l4.750-1.550M14.350 15.250l2.950 4.050M9.650 15.250L6.700 19.300M8.200 10.800L3.450 9.250" /></>,
  basketball: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3v18M5.600 5.600c3.500 3.500 3.500 9.300 0 12.800M18.400 5.600c-3.500 3.500-3.500 9.300 0 12.800" /></>,
  tennis:     <><circle cx="12" cy="12" r="9" /><path d="M5.600 5.600c3.500 3.500 3.500 9.300 0 12.800M18.400 5.600c-3.500 3.500-3.500 9.300 0 12.800" /></>,
  badminton:  <><path d="M7 14l-3-9 8 2 8-2-3 9M12 7v7M8 5.500L10 14M16 5.500L14 14" /><path d="M7 14h10a5 5 0 01-10 0z" /></>,
  hockey:     <><path d="M16 3l-6 14a4 4 0 01-4 3H4v-4h2.500L12 3" /><circle cx="18" cy="18" r="2" /></>,
  volleyball: <><circle cx="12" cy="12" r="9" /><path d="M12 12V3M12 12l7.800 4.500M12 12l-7.800 4.500M12 7c3 0 6 1.500 7.500 3M16 15c-1 2.500-3 4.500-5.500 5.500M7 14c-1-2.500-1-5.500.5-8" /></>,
  rugby:      <><path d="M5 19C2 16 3 9 7 6s9-4 12-1 2 9-1 12-10 5-13 2zM9 15l6-6M10 11l3 3M11 10l3 3" /></>,
  bat:        <><path d="M4 20l5-5M9 15l8.500-11 2.500 2.500L9 15z" /><circle cx="6" cy="6" r="2.500" /></>,
  golf:       <><path d="M8 20V3l10 4-10 4M4 21h9" /></>,
  paddle:     <><circle cx="10" cy="10" r="7" /><path d="M15 15l5 5" /><circle cx="19" cy="6" r="1.500" /></>,
  motor:      <><path d="M5 21V4h14l-2.500 4.500L19 13H5M10 4v9M14.500 4l-.5 9" /></>,
  boxing:     <><path d="M7 14V8a4 4 0 018 0v1h1a3 3 0 013 3c0 3-2 5-4 5H7zM7 14h8M8 17v3h7v-3" /></>,
  combat:     <><path d="M4 8l8-4 8 4M6 10l12 8M18 10L6 18M4 21h16" /></>,
  athletics:  <><rect x="3" y="6" width="18" height="12" rx="6" /><rect x="7" y="10" width="10" height="4" rx="2" /></>,
  water:      <><path d="M3 15c2 0 2 1.500 4.500 1.500S10 15 12 15s2 1.500 4.500 1.500S19 15 21 15M3 20c2 0 2 1 4.500 1S10 20 12 20s2 1 4.500 1S19 20 21 20M6 11l5-4 4 4" /><circle cx="17" cy="6" r="2" /></>,
  rings:      <><circle cx="7" cy="16" r="4" /><circle cx="17" cy="16" r="4" /><path d="M7 3v9M17 3v9" /></>,
  barbell:    <><path d="M2 12h20M5 7v10M8 5v14M16 5v14M19 7v10" /></>,
  cycling:    <><circle cx="6" cy="16" r="4" /><circle cx="18" cy="16" r="4" /><path d="M6 16l4-8h6l2 8M10 8l4 8H6M9 5h3" /></>,
  target:     <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  chess:      <><path d="M6 21h12M8 21l1-11h6l1 11M7 10V4h2.500v2h5V4H17v6z" /></>,
  court:      <><rect x="3" y="5" width="18" height="14" /><path d="M12 5v14M7.500 5v14M16.500 5v14" /></>,
  snow:       <><path d="M3 19l6-11 4 6 2-3 6 8zM3 22h18" /></>,
  sail:       <><path d="M12 3v13H4zM14 6l6 10h-6M3 19h18l-2 3H5z" /></>,
  game:       <><rect x="3" y="7" width="18" height="11" rx="4" /><path d="M8 10v5M5.500 12.500h5M15 11h.01M18 14h.01" /></>,
  generic:    <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c6 5 6 13 0 18M12 3c-6 5-6 13 0 18" /></>,
};

const ALIAS: Record<string, keyof typeof GLYPHS> = {
  'field-hockey': 'hockey', 'ice-hockey': 'hockey', baseball: 'bat', softball: 'bat',
  'table-tennis': 'paddle', carrom: 'court', squash: 'paddle', 'wheelchair-tennis': 'tennis',
  'formula-1': 'motor', motorsport: 'motor', motogp: 'motor', rally: 'motor', 'endurance-racing': 'motor', nascar: 'motor',
  mma: 'boxing', wrestling: 'combat', judo: 'combat', taekwondo: 'combat', karate: 'combat', fencing: 'combat', mallakhamb: 'rings',
  marathon: 'athletics', 'track-and-field': 'athletics', 'para-athletics': 'athletics',
  swimming: 'water', diving: 'water', surfing: 'water', triathlon: 'water', 'para-swimming': 'water',
  gymnastics: 'rings', weightlifting: 'barbell', 'para-powerlifting': 'barbell', rowing: 'water', kayaking: 'water',
  archery: 'target', shooting: 'target', boccia: 'target', sailing: 'sail', skiing: 'snow', snowboarding: 'snow',
  'figure-skating': 'snow', kabaddi: 'court', 'kho-kho': 'court', handball: 'volleyball', 'sitting-volleyball': 'volleyball',
  'sepak-takraw': 'volleyball', 'wheelchair-basketball': 'basketball', 'para-badminton': 'badminton',
  goalball: 'football', esports: 'game',
};

export default function SportIcon({ id, size = 24, className }: Props) {
  const glyph = GLYPHS[id] ?? GLYPHS[ALIAS[id]] ?? GLYPHS.generic;
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"
      className={className} aria-hidden="true" focusable="false"
    >
      {glyph}
    </svg>
  );
}
