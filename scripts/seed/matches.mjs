import { src } from './common.mjs';

// Demo matches — illustrative reference data only. No live feed.
// status: 'upcoming' | 'live' | 'completed'
// result: optional for completed matches

const m = (id, sportId, competitionId, matchType, teams, venue, date, status, result, season) => ({
  id, sportId, competitionId, matchType,
  teams, // [{teamId, label}]
  venueId: venue, date, status,
  result: result || null,
  season: season || null,
  dataStatus: 'demo',
  lastVerified: null,
  sources: src('curated'),
});

export const matches = [
  // ── CRICKET ──────────────────────────────────────────────────────────────
  m('icc-cwc-2023-final', 'cricket', 'icc-cricket-world-cup', 'ODI Final',
    [{ teamId: 'india', label: 'India' }, { teamId: 'australia', label: 'Australia' }],
    'narendra-modi-stadium', '2023-11-19', 'completed',
    { winner: 'australia', summary: 'Australia beat India by 6 wickets to win their 6th ODI World Cup title.' },
    '2023'),

  m('ipl-2024-final', 'cricket', 'indian-premier-league', 'T20 Final',
    [{ teamId: 'kolkata-knight-riders', label: 'KKR' }, { teamId: 'sunrisers-hyderabad', label: 'SRH' }],
    'narendra-modi-stadium', '2024-05-26', 'completed',
    { winner: 'kolkata-knight-riders', summary: 'KKR beat SRH by 8 wickets to win their 3rd IPL title.' },
    '2024'),

  m('t20wc-2024-final', 'cricket', 'icc-t20-world-cup', 'T20I Final',
    [{ teamId: 'india', label: 'India' }, { teamId: 'south-africa', label: 'South Africa' }],
    'kensington-oval', '2024-06-29', 'completed',
    { winner: 'india', summary: 'India beat South Africa by 7 runs to win their second T20 World Cup.' },
    '2024'),

  m('ind-aus-brisbane-test-2024', 'cricket', null, 'Test Match',
    [{ teamId: 'india', label: 'India' }, { teamId: 'australia', label: 'Australia' }],
    'mcg', '2024-12-26', 'completed',
    { winner: 'australia', summary: 'Australia won by 184 runs in the Boxing Day Test.' },
    'BGT 2024-25'),

  // ── FOOTBALL ─────────────────────────────────────────────────────────────
  m('fifa-wc-2022-final', 'football', 'fifa-world-cup', 'Final',
    [{ teamId: 'argentina', label: 'Argentina' }, { teamId: 'france', label: 'France' }],
    'lusail-stadium', '2022-12-18', 'completed',
    { winner: 'argentina', summary: 'Argentina beat France 4–2 on penalties after a 3–3 draw. Messi won his first World Cup.' },
    '2022'),

  m('ucl-2024-25-final', 'football', 'uefa-champions-league', 'Final',
    [{ teamId: 'paris-saint-germain', label: 'PSG' }, { teamId: 'inter-milan', label: 'Inter Milan' }],
    null, '2025-05-31', 'completed',
    { winner: 'paris-saint-germain', summary: 'PSG defeated Inter 1–0 to win their first Champions League title.' },
    '2024-25'),

  m('epl-man-city-arsenal-2024', 'football', 'english-premier-league', 'League Match',
    [{ teamId: 'manchester-city', label: 'Manchester City' }, { teamId: 'arsenal', label: 'Arsenal' }],
    null, '2024-03-31', 'completed',
    { winner: 'manchester-city', summary: 'Manchester City won 0–1 at Emirates Stadium.' },
    '2023-24'),

  m('isl-2023-24-final', 'football', 'indian-super-league', 'Final',
    [{ teamId: 'mohun-bagan', label: 'Mohun Bagan SG' }, { teamId: 'mumbai-city', label: 'Mumbai City FC' }],
    'salt-lake-stadium', '2024-05-04', 'completed',
    { winner: 'mohun-bagan', summary: 'Mohun Bagan SG retained the ISL title.' },
    '2023-24'),

  // ── TENNIS ──────────────────────────────────────────────────────────────
  m('wimbledon-2024-mens-final', 'tennis', null, "Men's Final",
    [{ teamId: null, label: 'Carlos Alcaraz' }, { teamId: null, label: 'Novak Djokovic' }],
    'wimbledon-centre-court', '2024-07-14', 'completed',
    { winner: null, winnerLabel: 'Carlos Alcaraz', summary: "Alcaraz beat Djokovic 6–2, 6–2, 7–6 to retain his Wimbledon title." },
    '2024'),

  m('ao-2025-mens-final', 'tennis', null, "Men's Final",
    [{ teamId: null, label: 'Jannik Sinner' }, { teamId: null, label: 'Alexander Zverev' }],
    null, '2025-01-26', 'completed',
    { winner: null, winnerLabel: 'Jannik Sinner', summary: 'Sinner defeated Zverev in four sets to win his second Australian Open.' },
    '2025'),

  // ── FORMULA 1 ───────────────────────────────────────────────────────────
  m('f1-2024-abu-dhabi-gp', 'formula-1', null, 'Grand Prix',
    [{ teamId: 'red-bull-racing', label: 'Max Verstappen (Red Bull)' }],
    null, '2024-12-08', 'completed',
    { winner: null, winnerLabel: 'Carlos Sainz', summary: "Carlos Sainz won the Abu Dhabi GP, the final race of the 2024 season." },
    '2024'),

  m('f1-2025-bahrain-gp', 'formula-1', null, 'Grand Prix',
    [{ teamId: 'ferrari', label: 'Charles Leclerc (Ferrari)' }],
    null, '2025-03-02', 'completed',
    { winner: null, winnerLabel: 'Max Verstappen', summary: 'Verstappen won the 2025 season opener in Bahrain.' },
    '2025'),

  // ── KABADDI ─────────────────────────────────────────────────────────────
  m('pkl-s10-final', 'kabaddi', 'pro-kabaddi-league', 'Final',
    [{ teamId: 'patna-pirates', label: 'Patna Pirates' }, { teamId: null, label: 'Haryana Steelers' }],
    null, '2024-01-19', 'completed',
    { winner: 'patna-pirates', summary: 'Patna Pirates won their fourth PKL title in Season 10.' },
    '10'),

  // ── ATHLETICS ───────────────────────────────────────────────────────────
  m('paris-2024-mens-100m-final', 'athletics', null, "Men's 100m Final",
    [{ teamId: null, label: 'Noah Lyles' }, { teamId: null, label: 'Kishane Thompson' }],
    null, '2024-08-04', 'completed',
    { winner: null, winnerLabel: 'Noah Lyles', summary: "Noah Lyles won gold in 9.79s at Paris 2024, the closest 100m finish in Olympic history." },
    'Paris 2024'),

  m('paris-2024-mens-javelin-final', 'athletics', null, "Men's Javelin Final",
    [{ teamId: null, label: 'Neeraj Chopra' }, { teamId: null, label: 'Anderson Peters' }],
    null, '2024-08-08', 'completed',
    { winner: null, winnerLabel: 'Arshad Nadeem', summary: "Pakistan's Arshad Nadeem won gold with an Olympic-record 92.97m; Neeraj Chopra won silver." },
    'Paris 2024'),

  // ── BASKETBALL ──────────────────────────────────────────────────────────
  m('nba-finals-2024', 'basketball', null, 'NBA Finals Game 5',
    [{ teamId: 'boston-celtics', label: 'Boston Celtics' }, { teamId: null, label: 'Dallas Mavericks' }],
    'td-garden', '2024-06-17', 'completed',
    { winner: 'boston-celtics', summary: 'Boston Celtics won the 2024 NBA championship, their 18th title.' },
    '2023-24'),

  m('paris-2024-mens-basketball-final', 'basketball', null, "Men's Final",
    [{ teamId: null, label: 'USA' }, { teamId: null, label: 'France' }],
    null, '2024-08-10', 'completed',
    { winner: null, winnerLabel: 'USA', summary: "USA beat France 98–87 to win men's basketball gold at Paris 2024." },
    'Paris 2024'),
];
