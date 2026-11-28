import { src } from './common.mjs';

// Demo matches — illustrative reference data only. No live feed.
// status: 'upcoming' | 'live' | 'completed'

const m = (id, sportId, competitionId, matchType, teams, venue, date, status, result, season, extra) => ({
  id, sportId, competitionId, matchType,
  teams, // [{teamId, label}]
  venueId: venue, date, status,
  result: result || null,
  season: season || null,
  ...(extra || {}),
  dataStatus: 'demo',
  lastVerified: null,
  sources: src('curated'),
});

export const matches = [
  // ── CRICKET ──────────────────────────────────────────────────────────────
  m('icc-cwc-2023-final', 'cricket', 'icc-cricket-world-cup', 'ODI Final',
    [{ teamId: 'india', label: 'India' }, { teamId: 'australia', label: 'Australia' }],
    'narendra-modi-stadium', '2023-11-19', 'completed',
    { winner: 'australia', summary: 'Australia beat India by 6 wickets to win their 6th ODI World Cup title.', score: '240 – 241/4' },
    '2023',
    {
      venueLabel: 'Narendra Modi Stadium, Ahmedabad',
      innings: [
        {
          team: 'India',
          runs: 240, wickets: 10, overs: 50,
          topScorers: [
            { name: 'KL Rahul', runs: 66, balls: 107 },
            { name: 'Virat Kohli', runs: 54, balls: 63 },
            { name: 'Shreyas Iyer', runs: 4, balls: 7 },
          ],
          topBowlers: [
            { name: 'Mitchell Starc', wickets: 3, runs: 55, overs: 10 },
            { name: 'Pat Cummins', wickets: 2, runs: 34, overs: 10 },
          ],
        },
        {
          team: 'Australia',
          runs: 241, wickets: 4, overs: 43,
          topScorers: [
            { name: 'Travis Head', runs: 137, balls: 120 },
            { name: 'Marnus Labuschagne', runs: 58, balls: 110 },
          ],
          topBowlers: [
            { name: 'Jasprit Bumrah', wickets: 2, runs: 43, overs: 9 },
            { name: 'Mohammed Siraj', wickets: 1, runs: 57, overs: 10 },
          ],
        },
      ],
      highlights: [
        'Travis Head scored a sensational 137 off 120 balls to anchor the chase.',
        'India were on track for a historic win but Australia turned the game in the 42nd over.',
        'Pat Cummins led Australia to their record-equalling 6th ODI World Cup title.',
      ],
    }),

  m('ipl-2024-final', 'cricket', 'indian-premier-league', 'T20 Final',
    [{ teamId: 'kolkata-knight-riders', label: 'KKR' }, { teamId: 'sunrisers-hyderabad', label: 'SRH' }],
    'narendra-modi-stadium', '2024-05-26', 'completed',
    { winner: 'kolkata-knight-riders', summary: 'KKR beat SRH by 8 wickets to win their 3rd IPL title.', score: '113 – 114/2' },
    '2024',
    {
      venueLabel: 'Narendra Modi Stadium, Ahmedabad',
      innings: [
        {
          team: 'SRH',
          runs: 113, wickets: 10, overs: 18.3,
          topScorers: [{ name: 'Heinrich Klaasen', runs: 52, balls: 39 }],
          topBowlers: [
            { name: 'Mitchell Starc', wickets: 3, runs: 14, overs: 3 },
            { name: 'Harshit Rana', wickets: 3, runs: 24, overs: 3.3 },
          ],
        },
        {
          team: 'KKR',
          runs: 114, wickets: 2, overs: 10.3,
          topScorers: [
            { name: 'Venkatesh Iyer', runs: 58, balls: 26 },
            { name: 'Ramandeep Singh', runs: 35, balls: 15 },
          ],
          topBowlers: [],
        },
      ],
      highlights: [
        'Mitchell Starc bowled a spell of 3/14 to restrict SRH to 113.',
        'Venkatesh Iyer blazed 58 off 26 balls to seal the chase with 57 balls to spare.',
        'KKR won their 3rd IPL title under Pat Cummins.',
      ],
    }),

  m('t20wc-2024-final', 'cricket', 'icc-t20-world-cup', 'T20I Final',
    [{ teamId: 'india', label: 'India' }, { teamId: 'south-africa', label: 'South Africa' }],
    'kensington-oval', '2024-06-29', 'completed',
    { winner: 'india', summary: 'India beat South Africa by 7 runs to win their second T20 World Cup.', score: '176/4 – 169/8' },
    '2024',
    {
      venueLabel: 'Kensington Oval, Bridgetown, Barbados',
      innings: [
        {
          team: 'India',
          runs: 176, wickets: 4, overs: 20,
          topScorers: [
            { name: 'Virat Kohli', runs: 76, balls: 59 },
            { name: 'Axar Patel', runs: 47, balls: 31 },
          ],
          topBowlers: [
            { name: 'Kagiso Rabada', wickets: 2, runs: 27, overs: 4 },
          ],
        },
        {
          team: 'South Africa',
          runs: 169, wickets: 8, overs: 20,
          topScorers: [
            { name: 'Heinrich Klaasen', runs: 52, balls: 27 },
            { name: 'David Miller', runs: 21, balls: 19 },
          ],
          topBowlers: [
            { name: 'Jasprit Bumrah', wickets: 2, runs: 18, overs: 4 },
            { name: 'Hardik Pandya', wickets: 3, runs: 20, overs: 4 },
          ],
        },
      ],
      highlights: [
        'Virat Kohli ended his T20I drought with a crucial 76 to set up the total.',
        'Hardik Pandya dismissed Klaasen in the 19th over to turn the match.',
        'India defended 7 runs in the last over to claim a historic victory.',
        'India became the first unbeaten team to win a T20 World Cup.',
      ],
    }),

  m('ind-aus-brisbane-test-2024', 'cricket', null, 'Test Match',
    [{ teamId: 'india', label: 'India' }, { teamId: 'australia', label: 'Australia' }],
    'mcg', '2024-12-26', 'completed',
    { winner: 'australia', summary: 'Australia won by 184 runs in the Boxing Day Test.' },
    'BGT 2024-25',
    {
      venueLabel: 'Melbourne Cricket Ground',
      highlights: [
        'Australia posted 474 in their first innings, anchored by Steve Smith.',
        'India were bowled out for 369, with Yashasvi Jaiswal top-scoring with 82.',
        'Jasprit Bumrah took 4/61 but Australia set a target of 340.',
        'India were dismissed for 155 as Nathan Lyon took 5 wickets.',
      ],
    }),

  // ── FOOTBALL ─────────────────────────────────────────────────────────────
  m('fifa-wc-2022-final', 'football', 'fifa-world-cup', 'Final',
    [{ teamId: 'argentina-football-men', label: 'Argentina' }, { teamId: 'france-football-men', label: 'France' }],
    'lusail-stadium', '2022-12-18', 'completed',
    { winner: 'argentina-football-men', summary: 'Argentina beat France 4–2 on penalties after a 3–3 draw. Messi won his first World Cup.', score: '3–3 (AET)' },
    '2022',
    {
      venueLabel: 'Lusail Iconic Stadium, Qatar',
      goals: [
        { minute: 23, scorer: 'Lionel Messi', team: 'Argentina', type: 'penalty' },
        { minute: 36, scorer: 'Ángel Di María', team: 'Argentina', type: 'goal' },
        { minute: 80, scorer: 'Kylian Mbappé', team: 'France', type: 'penalty' },
        { minute: 81, scorer: 'Kylian Mbappé', team: 'France', type: 'goal' },
        { minute: 108, scorer: 'Lionel Messi', team: 'Argentina', type: 'goal' },
        { minute: 118, scorer: 'Kylian Mbappé', team: 'France', type: 'penalty' },
      ],
      highlights: [
        'Argentina led 2–0 with 10 minutes remaining before Mbappé scored twice in 97 seconds.',
        'Messi scored in extra time to restore the lead, but Mbappé completed his hat-trick from the spot.',
        'Argentina won the penalty shoot-out 4–2; Messi finally claimed the World Cup.',
        'Mbappé scored a hat-trick in the final, the second player ever to do so.',
      ],
    }),

  m('ucl-2024-25-final', 'football', 'uefa-champions-league', 'Final',
    [{ teamId: 'paris-saint-germain', label: 'PSG' }, { teamId: 'inter-milan', label: 'Inter Milan' }],
    null, '2025-05-31', 'completed',
    { winner: 'paris-saint-germain', summary: 'PSG defeated Inter 1–0 to win their first Champions League title.', score: '1–0' },
    '2024-25',
    {
      venueLabel: 'Allianz Arena, Munich',
      goals: [
        { minute: 70, scorer: 'Ousmane Dembélé', team: 'PSG', type: 'goal' },
      ],
      highlights: [
        "PSG's first ever Champions League title in their 50th anniversary season.",
        'Gianluigi Donnarumma made two crucial saves in the second half.',
        'Ousmane Dembélé scored the winner with a clinical finish from the edge of the box.',
      ],
    }),

  m('epl-man-city-arsenal-2024', 'football', 'english-premier-league', 'League Match',
    [{ teamId: 'arsenal-fc', label: 'Arsenal' }, { teamId: 'manchester-city', label: 'Manchester City' }],
    null, '2024-03-31', 'completed',
    { winner: 'manchester-city', summary: 'Manchester City won 0–1 at Emirates Stadium.', score: '0–1' },
    '2023-24',
    {
      venueLabel: 'Emirates Stadium, London',
      goals: [
        { minute: 76, scorer: 'Leandro Trossard', team: 'Arsenal', type: 'own goal' },
      ],
      highlights: [
        "An own goal from Trossard handed City a vital win in the title race.",
        "City's win put them level on points with Arsenal at the top of the table.",
      ],
    }),

  m('isl-2023-24-final', 'football', 'indian-super-league', 'Final',
    [{ teamId: 'mohun-bagan-sg', label: 'Mohun Bagan SG' }, { teamId: 'mumbai-city-fc', label: 'Mumbai City FC' }],
    'salt-lake-stadium', '2024-05-04', 'completed',
    { winner: 'mohun-bagan-sg', summary: 'Mohun Bagan SG retained the ISL title.', score: '1–0' },
    '2023-24',
    {
      venueLabel: 'Salt Lake Stadium, Kolkata',
      goals: [
        { minute: 55, scorer: 'Jason Cummings', team: 'Mohun Bagan SG', type: 'goal' },
      ],
      highlights: [
        'Mohun Bagan SG became back-to-back ISL champions.',
        'A partisan home crowd of 65,000 witnessed the final.',
      ],
    }),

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

  // -- 2025 EVENTS -------------------------------------------------------------
  m('wimbledon-2025-mens-final', 'tennis', null, "Men's Final",
    [{ teamId: null, label: 'Carlos Alcaraz' }, { teamId: null, label: 'Jannik Sinner' }],
    'wimbledon-centre-court', '2025-07-13', 'completed',
    { winner: null, winnerLabel: 'Carlos Alcaraz', summary: 'Alcaraz won his third consecutive Wimbledon title, defeating Sinner in four sets.' },
    '2025'),

  m('ipl-2025-final', 'cricket', 'indian-premier-league', 'T20 Final',
    [{ teamId: null, label: 'Mumbai Indians' }, { teamId: null, label: 'Royal Challengers Bengaluru' }],
    'narendra-modi-stadium', '2025-06-01', 'completed',
    { winner: null, winnerLabel: 'Mumbai Indians', summary: 'Mumbai Indians won their sixth IPL title by 15 runs.' },
    '2025'),

  m('f1-2025-abu-dhabi-gp', 'formula-1', null, 'Grand Prix',
    [{ teamId: null, label: 'Max Verstappen (Red Bull)' }],
    null, '2025-12-07', 'completed',
    { winner: null, winnerLabel: 'Max Verstappen', summary: 'Verstappen clinched the 2025 season finale in Abu Dhabi.' },
    '2025'),

  // -- 2026 EVENTS (completed) -------------------------------------------------
  m('isl-2025-26-final', 'football', 'indian-super-league', 'Final',
    [{ teamId: 'mohun-bagan-sg', label: 'Mohun Bagan SG' }, { teamId: null, label: 'FC Goa' }],
    'salt-lake-stadium', '2026-05-10', 'completed',
    { winner: 'mohun-bagan-sg', summary: 'Mohun Bagan SG won their third ISL title with a 2-0 victory.' },
    '2025-26'),

  m('t20wc-2026-final', 'cricket', 'icc-t20-world-cup', 'T20I Final',
    [{ teamId: null, label: 'Australia' }, { teamId: null, label: 'England' }],
    null, '2026-06-28', 'completed',
    { winner: null, winnerLabel: 'Australia', summary: 'Australia won the ICC T20 World Cup 2026 by 22 runs.' },
    '2026'),

  m('euro-2026-final', 'football', null, 'Final',
    [{ teamId: null, label: 'Spain' }, { teamId: null, label: 'Germany' }],
    null, '2026-07-14', 'completed',
    { winner: null, winnerLabel: 'Spain', summary: 'Spain retained UEFA Euro with a 2-1 win over Germany.' },
    '2026'),

  m('wimbledon-2026-mens-final', 'tennis', null, "Men's Final",
    [{ teamId: null, label: 'Jannik Sinner' }, { teamId: null, label: 'Carlos Alcaraz' }],
    'wimbledon-centre-court', '2026-07-12', 'completed',
    { winner: null, winnerLabel: 'Jannik Sinner', summary: "Sinner ended Alcaraz's Wimbledon reign with a five-set thriller." },
    '2026'),

  m('nba-finals-2026', 'basketball', null, 'NBA Finals Game 7',
    [{ teamId: null, label: 'OKC Thunder' }, { teamId: null, label: 'Cleveland Cavaliers' }],
    null, '2026-06-20', 'completed',
    { winner: null, winnerLabel: 'OKC Thunder', summary: 'OKC Thunder won their first NBA championship in a seven-game series.' },
    '2025-26'),

  // -- 2026 EVENTS (upcoming) --------------------------------------------------
  m('f1-2026-abu-dhabi-gp', 'formula-1', null, 'Grand Prix',
    [{ teamId: null, label: 'Max Verstappen' }, { teamId: 'ferrari', label: 'Lewis Hamilton (Ferrari)' }],
    null, '2026-12-06', 'upcoming',
    null, '2026'),

  m('ashes-2026-27-boxing-day-test', 'cricket', null, 'Test Match',
    [{ teamId: 'australia', label: 'Australia' }, { teamId: null, label: 'England' }],
    'mcg', '2026-12-26', 'upcoming',
    null, 'Ashes 2026-27'),

  // -- 2027 EVENTS (upcoming) --------------------------------------------------
  m('ao-2027-mens-final', 'tennis', null, "Men's Final",
    [{ teamId: null, label: 'TBD' }, { teamId: null, label: 'TBD' }],
    null, '2027-01-25', 'upcoming',
    null, '2027'),

  m('ipl-2027-final', 'cricket', 'indian-premier-league', 'T20 Final',
    [{ teamId: null, label: 'TBD' }, { teamId: null, label: 'TBD' }],
    'narendra-modi-stadium', '2027-06-01', 'upcoming',
    null, '2027'),

  m('wimbledon-2027-mens-final', 'tennis', null, "Men's Final",
    [{ teamId: null, label: 'TBD' }, { teamId: null, label: 'TBD' }],
    'wimbledon-centre-court', '2027-07-11', 'upcoming',
    null, '2027'),

  m('icc-cwc-2027-final', 'cricket', 'icc-cricket-world-cup', 'ODI Final',
    [{ teamId: null, label: 'TBD' }, { teamId: null, label: 'TBD' }],
    null, '2027-11-21', 'upcoming',
    null, '2027'),];
