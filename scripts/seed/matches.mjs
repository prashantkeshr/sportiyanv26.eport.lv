// Match results and officially scheduled fixtures. No live feed.
// status: 'upcoming' | 'completed'. Each record cites the page it was checked against.

const CHECKED = '2026-12-23';

/** Wikipedia source entry from a page title. */
const wp = (title) => ({
  label: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_')).replace(/%2C/g, ',')}`,
});

const t = (teamId, label) => ({ teamId, label });
const p = (label) => ({ teamId: null, label });
const inn = (team, runs, wickets, overs, extra) => ({ team, runs, wickets, overs, ...(extra || {}) });
const bat = (name, runs, balls) => ({ name, runs, balls });
const bowl = (name, wickets, runs, overs) => ({ name, wickets, runs, overs });

const m = (id, sportId, competitionId, matchType, teams, venue, date, season, sources, extra) => ({
  id, sportId, competitionId, matchType,
  teams,
  venueId: venue, date,
  status: 'completed',
  result: null,
  season,
  ...extra,
  dataStatus: 'reference',
  lastVerified: CHECKED,
  sources,
});
const won = (winner, summary, score) => ({ result: { winner, summary, ...(score ? { score } : {}) } });
const wonBy = (winnerLabel, summary, score) => ({ result: { winner: null, winnerLabel, summary, ...(score ? { score } : {}) } });

export const matches = [
  // ── CRICKET ──────────────────────────────────────────────────────────────
  m('icc-cwc-2023-final', 'cricket', 'icc-cricket-world-cup', 'ODI Final',
    [t('india-cricket-men', 'India'), t('australia-cricket-men', 'Australia')],
    'narendra-modi-stadium', '2023-11-19', '2023', [wp('2023 Cricket World Cup final')], {
      ...won('australia-cricket-men', 'Australia beat India by 6 wickets to win their sixth ODI World Cup title.', '240 – 241/4'),
      venueLabel: 'Narendra Modi Stadium, Ahmedabad',
      innings: [
        inn('India', 240, 10, 50, {
          topScorers: [bat('KL Rahul', 66, 107), bat('Virat Kohli', 54, 63), bat('Rohit Sharma', 47, 31)],
          topBowlers: [bowl('Mitchell Starc', 3, 55, 10), bowl('Pat Cummins', 2, 34, 10)],
        }),
        inn('Australia', 241, 4, 43, {
          topScorers: [bat('Travis Head', 137, 120), bat('Marnus Labuschagne', 58, 110)],
          topBowlers: [bowl('Jasprit Bumrah', 2, 43, 9)],
        }),
      ],
      highlights: ['Travis Head scored 137 off 120 balls and was named player of the match.'],
    }),

  m('ipl-2024-final', 'cricket', 'indian-premier-league', 'T20 Final',
    [t('kolkata-knight-riders', 'KKR'), t('sunrisers-hyderabad', 'SRH')],
    'chepauk', '2024-05-26', '2024', [wp('2024 Indian Premier League final')], {
      ...won('kolkata-knight-riders', 'KKR beat SRH by 8 wickets to win their third IPL title.', '113 – 114/2'),
      venueLabel: 'M. A. Chidambaram Stadium, Chennai',
      innings: [
        inn('SRH', 113, 10, 18.3, {
          topScorers: [bat('Pat Cummins', 24, 19), bat('Aiden Markram', 20, 23)],
          topBowlers: [bowl('Andre Russell', 3, 19, 2.3), bowl('Mitchell Starc', 2, 14, 3)],
        }),
        inn('KKR', 114, 2, 10.3, {
          topScorers: [bat('Venkatesh Iyer', 52, 26), bat('Rahmanullah Gurbaz', 39, 32)],
          topBowlers: [bowl('Pat Cummins', 1, 18, 2)],
        }),
      ],
      highlights: ['Mitchell Starc was named player of the match.'],
    }),

  m('t20wc-2024-final', 'cricket', 'icc-t20-world-cup', 'T20I Final',
    [t('india-cricket-men', 'India'), t('south-africa-cricket-men', 'South Africa')],
    'kensington-oval', '2024-06-29', '2024', [wp("2024 Men's T20 World Cup final")], {
      ...won('india-cricket-men', 'India beat South Africa by 7 runs to win their second T20 World Cup.', '176/7 – 169/8'),
      venueLabel: 'Kensington Oval, Bridgetown, Barbados',
      innings: [
        inn('India', 176, 7, 20, {
          topScorers: [bat('Virat Kohli', 76, 59), bat('Axar Patel', 47, 31)],
          topBowlers: [bowl('Keshav Maharaj', 2, 23, 3), bowl('Anrich Nortje', 2, 26, 4)],
        }),
        inn('South Africa', 169, 8, 20, {
          topScorers: [bat('Heinrich Klaasen', 52, 27), bat('Quinton de Kock', 39, 31)],
          topBowlers: [bowl('Hardik Pandya', 3, 20, 3), bowl('Jasprit Bumrah', 2, 18, 4), bowl('Arshdeep Singh', 2, 20, 4)],
        }),
      ],
      highlights: ['Virat Kohli was named player of the match.'],
    }),

  m('ind-aus-melbourne-test-2024', 'cricket', null, 'Test Match (4th Test)',
    [t('india-cricket-men', 'India'), t('australia-cricket-men', 'Australia')],
    'mcg', '2024-12-26', 'Border–Gavaskar Trophy 2024-25', [wp('Indian cricket team in Australia in 2024–25')], {
      ...won('australia-cricket-men', 'Australia won the Boxing Day Test by 184 runs.'),
      venueLabel: 'Melbourne Cricket Ground',
      innings: [
        inn('Australia', 474, 10, 122.4, { topScorers: [bat('Steve Smith', 140, 197)] }),
        inn('India', 369, 10, 119.3, { topScorers: [bat('Nitish Kumar Reddy', 114, 189)] }),
        inn('Australia', 234, 10, 83.4, { topScorers: [bat('Marnus Labuschagne', 70, 139)] }),
        inn('India', 155, 10, 79.1, { topScorers: [bat('Yashasvi Jaiswal', 84, 208)] }),
      ],
      highlights: ['Jasprit Bumrah took 4/99 and 5/57.', 'Pat Cummins was named player of the match.'],
    }),

  m('ipl-2025-final', 'cricket', 'indian-premier-league', 'T20 Final',
    [t('royal-challengers-bengaluru', 'Royal Challengers Bengaluru'), p('Punjab Kings')],
    'narendra-modi-stadium', '2025-06-03', '2025', [wp('2025 Indian Premier League final')], {
      ...won('royal-challengers-bengaluru', 'Royal Challengers Bengaluru beat Punjab Kings by 6 runs to win their first IPL title.', '190/9 – 184/7'),
      venueLabel: 'Narendra Modi Stadium, Ahmedabad',
      innings: [inn('Royal Challengers Bengaluru', 190, 9, 20), inn('Punjab Kings', 184, 7, 20)],
      highlights: ['Krunal Pandya was named player of the match.'],
    }),

  m('wtc-2025-final', 'cricket', 'icc-world-test-championship', 'Test Final',
    [t('australia-cricket-men', 'Australia'), t('south-africa-cricket-men', 'South Africa')],
    'lords', '2025-06-11', '2023–25', [wp('2025 World Test Championship final')], {
      ...won('south-africa-cricket-men', "South Africa beat Australia by 5 wickets at Lord's."),
      venueLabel: "Lord's, London",
      innings: [
        inn('Australia', 212, 10, 56.4), inn('South Africa', 138, 10, 57.1),
        inn('Australia', 207, 10, 65), inn('South Africa', 282, 5, 83.4),
      ],
      highlights: ['Aiden Markram was named player of the match.'],
    }),

  m('womens-cwc-2025-final', 'cricket', 'icc-womens-cricket-world-cup', "Women's ODI Final",
    [t('india-cricket-women', 'India'), p('South Africa')],
    null, '2025-11-02', '2025', [wp("2025 Women's Cricket World Cup final")], {
      ...won('india-cricket-women', "India beat South Africa by 52 runs to win the Women's Cricket World Cup.", '298/7 – 246'),
      venueLabel: 'DY Patil Stadium, Navi Mumbai',
      innings: [inn('India', 298, 7, 50), inn('South Africa', 246, 10, 45.3)],
      highlights: ['Shafali Verma was named player of the match.'],
    }),

  m('t20wc-2026-final', 'cricket', 'icc-t20-world-cup', 'T20I Final',
    [t('india-cricket-men', 'India'), t('new-zealand-cricket-men', 'New Zealand')],
    'narendra-modi-stadium', '2026-03-08', '2026', [wp("2026 Men's T20 World Cup final")], {
      ...won('india-cricket-men', 'India beat New Zealand by 96 runs to retain the T20 World Cup.', '255/5 – 159'),
      venueLabel: 'Narendra Modi Stadium, Ahmedabad',
      innings: [inn('India', 255, 5, 20), inn('New Zealand', 159, 10, 19)],
      highlights: ['Jasprit Bumrah was named player of the match.'],
    }),

  m('ipl-2026-final', 'cricket', 'indian-premier-league', 'T20 Final',
    [p('Gujarat Titans'), t('royal-challengers-bengaluru', 'Royal Challengers Bengaluru')],
    'narendra-modi-stadium', '2026-05-31', '2026', [wp('2026 Indian Premier League final')], {
      ...won('royal-challengers-bengaluru', 'Royal Challengers Bengaluru beat Gujarat Titans by 5 wickets to retain the IPL title.', '155/8 – 161/5'),
      venueLabel: 'Narendra Modi Stadium, Ahmedabad',
      innings: [inn('Gujarat Titans', 155, 8, 20), inn('Royal Challengers Bengaluru', 161, 5, 18)],
      highlights: ['Virat Kohli was named player of the match.'],
    }),

  m('womens-t20wc-2026-final', 'cricket', null, "Women's T20I Final",
    [p('England'), t('australia-cricket-women', 'Australia')],
    'lords', '2026-07-05', '2026', [wp("2026 Women's T20 World Cup final")], {
      ...won('australia-cricket-women', "Australia beat England by 7 wickets to win the Women's T20 World Cup.", '150/4 – 153/3'),
      venueLabel: "Lord's, London",
      innings: [inn('England', 150, 4, 20), inn('Australia', 153, 3, 17.1)],
      highlights: ['Beth Mooney was named player of the match.'],
    }),

  m('aus-nz-perth-test-2026', 'cricket', null, 'Test Match (1st Test)',
    [t('australia-cricket-men', 'Australia'), t('new-zealand-cricket-men', 'New Zealand')],
    null, '2026-12-09', '2026-27', [wp('New Zealand cricket team in Australia in 2026–27')], {
      result: { winner: null, summary: 'The first Test was drawn.' },
      venueLabel: 'Perth Stadium, Perth',
      innings: [inn('Australia', 379, 10, 112.5), inn('New Zealand', 480, 10, 168.2), inn('Australia', 307, 6, 135.1)],
    }),

  m('aus-nz-adelaide-test-2026', 'cricket', null, 'Test Match (2nd Test)',
    [t('new-zealand-cricket-men', 'New Zealand'), t('australia-cricket-men', 'Australia')],
    null, '2026-12-17', '2026-27', [wp('New Zealand cricket team in Australia in 2026–27')], {
      ...won('new-zealand-cricket-men', 'New Zealand beat Australia by 77 runs in the second Test.'),
      venueLabel: 'Adelaide Oval, Adelaide',
      innings: [
        inn('New Zealand', 384, 10, 131.3), inn('Australia', 363, 10, 116.5),
        inn('New Zealand', 329, 8, 90.5), inn('Australia', 273, 10, 88.1),
      ],
    }),

  // ── FOOTBALL ─────────────────────────────────────────────────────────────
  m('fifa-wc-2022-final', 'football', 'fifa-world-cup', 'Final',
    [t('argentina-football-men', 'Argentina'), t('france-football-men', 'France')],
    'lusail-stadium', '2022-12-18', '2022', [wp('2022 FIFA World Cup final')], {
      ...won('argentina-football-men', 'Argentina beat France 4–2 on penalties after a 3–3 draw.', '3–3 (AET)'),
      venueLabel: 'Lusail Stadium, Qatar',
      goals: [
        { minute: 23, scorer: 'Lionel Messi', team: 'Argentina', type: 'penalty' },
        { minute: 36, scorer: 'Ángel Di María', team: 'Argentina', type: 'goal' },
        { minute: 80, scorer: 'Kylian Mbappé', team: 'France', type: 'penalty' },
        { minute: 81, scorer: 'Kylian Mbappé', team: 'France', type: 'goal' },
        { minute: 108, scorer: 'Lionel Messi', team: 'Argentina', type: 'goal' },
        { minute: 118, scorer: 'Kylian Mbappé', team: 'France', type: 'penalty' },
      ],
      highlights: [
        'Mbappé scored twice in 97 seconds to level at 2–2.',
        'Mbappé became the second male player to score a hat-trick in a World Cup final.',
        'Argentina won their third World Cup.',
      ],
    }),

  m('epl-man-city-arsenal-2024', 'football', 'english-premier-league', 'League Match',
    [t('manchester-city', 'Manchester City'), t('arsenal-fc', 'Arsenal')],
    null, '2024-03-31', '2023-24', [wp('2023–24 Manchester City F.C. season')], {
      result: { winner: null, summary: 'Manchester City and Arsenal drew 0–0.', score: '0–0' },
      venueLabel: 'City of Manchester Stadium, Manchester',
    }),

  m('isl-2023-24-final', 'football', 'indian-super-league', 'Final',
    [t('mohun-bagan-sg', 'Mohun Bagan SG'), t('mumbai-city-fc', 'Mumbai City FC')],
    'salt-lake-stadium', '2024-05-04', '2023-24', [wp('2024 Indian Super League final')], {
      ...won('mumbai-city-fc', 'Mumbai City beat Mohun Bagan SG 3–1 to win their second ISL Cup.', '1–3'),
      venueLabel: 'Salt Lake Stadium, Kolkata',
      highlights: ['Cummings (44′) put Mohun Bagan ahead; Pereyra Díaz (53′), Bipin (81′) and Vojtuš (90+7′) replied for Mumbai City.'],
    }),

  m('euro-2024-final', 'football', 'uefa-european-championship', 'Final',
    [p('Spain'), p('England')],
    null, '2024-07-14', '2024', [wp('UEFA Euro 2024 final')], {
      ...wonBy('Spain', 'Spain beat England 2–1 to win UEFA Euro 2024.', '2–1'),
      venueLabel: 'Olympiastadion, Berlin',
      goals: [
        { minute: 47, scorer: 'Nico Williams', team: 'Spain', type: 'goal' },
        { minute: 73, scorer: 'Cole Palmer', team: 'England', type: 'goal' },
        { minute: 86, scorer: 'Mikel Oyarzabal', team: 'Spain', type: 'goal' },
      ],
    }),

  m('ucl-2024-25-final', 'football', 'uefa-champions-league', 'Final',
    [t('paris-saint-germain', 'PSG'), t('inter-milan', 'Inter Milan')],
    null, '2025-05-31', '2024-25', [wp('2025 UEFA Champions League final')], {
      ...won('paris-saint-germain', 'PSG beat Inter Milan 5–0 to win their first Champions League title.', '5–0'),
      venueLabel: 'Allianz Arena, Munich',
      goals: [
        { minute: 12, scorer: 'Achraf Hakimi', team: 'PSG', type: 'goal' },
        { minute: 20, scorer: 'Désiré Doué', team: 'PSG', type: 'goal' },
        { minute: 63, scorer: 'Désiré Doué', team: 'PSG', type: 'goal' },
        { minute: 73, scorer: 'Khvicha Kvaratskhelia', team: 'PSG', type: 'goal' },
        { minute: 86, scorer: 'Senny Mayulu', team: 'PSG', type: 'goal' },
      ],
      highlights: ['Désiré Doué was named man of the match.'],
    }),

  m('ucl-2025-26-final', 'football', 'uefa-champions-league', 'Final',
    [t('paris-saint-germain', 'PSG'), t('arsenal-fc', 'Arsenal')],
    null, '2026-05-30', '2025-26', [wp('2026 UEFA Champions League final')], {
      ...won('paris-saint-germain', 'PSG beat Arsenal 4–3 on penalties after a 1–1 draw.', '1–1 (AET)'),
      venueLabel: 'Puskás Aréna, Budapest',
      goals: [
        { minute: 6, scorer: 'Kai Havertz', team: 'Arsenal', type: 'goal' },
        { minute: 65, scorer: 'Ousmane Dembélé', team: 'PSG', type: 'penalty' },
      ],
    }),

  m('fifa-wc-2026-final', 'football', 'fifa-world-cup', 'Final',
    [p('Spain'), t('argentina-football-men', 'Argentina')],
    null, '2026-07-19', '2026', [wp('2026 FIFA World Cup final')], {
      ...wonBy('Spain', 'Spain beat Argentina 1–0 after extra time to win the 2026 World Cup.', '1–0 (AET)'),
      venueLabel: 'MetLife Stadium, East Rutherford, New Jersey',
      goals: [{ minute: 106, scorer: 'Ferran Torres', team: 'Spain', type: 'goal' }],
    }),

  // ── TENNIS ──────────────────────────────────────────────────────────────
  m('wimbledon-2024-mens-final', 'tennis', 'wimbledon', "Men's Final",
    [p('Carlos Alcaraz'), p('Novak Djokovic')],
    'wimbledon-centre-court', '2024-07-14', '2024', [wp("2024 Wimbledon Championships – Men's singles")],
    wonBy('Carlos Alcaraz', 'Alcaraz beat Djokovic 6–2, 6–2, 7–6 to retain his Wimbledon title.')),

  m('ao-2025-mens-final', 'tennis', 'australian-open', "Men's Final",
    [p('Jannik Sinner'), p('Alexander Zverev')],
    null, '2025-01-26', '2025', [wp("2025 Australian Open – Men's singles")],
    wonBy('Jannik Sinner', 'Sinner beat Zverev 6–3, 7–6, 6–3 to win his second Australian Open.')),

  m('wimbledon-2025-mens-final', 'tennis', 'wimbledon', "Men's Final",
    [p('Jannik Sinner'), p('Carlos Alcaraz')],
    'wimbledon-centre-court', '2025-07-13', '2025', [wp("2025 Wimbledon Championships – Men's singles")],
    wonBy('Jannik Sinner', 'Sinner beat Alcaraz 4–6, 6–4, 6–4, 6–4 to win his first Wimbledon title.')),

  m('ao-2026-mens-final', 'tennis', 'australian-open', "Men's Final",
    [p('Carlos Alcaraz'), p('Novak Djokovic')],
    null, '2026-02-01', '2026', [wp("2026 Australian Open – Men's singles")],
    wonBy('Carlos Alcaraz', 'Alcaraz beat Djokovic 2–6, 6–2, 6–3, 7–5.')),

  m('french-open-2026-mens-final', 'tennis', 'french-open', "Men's Final",
    [p('Alexander Zverev'), p('Flavio Cobolli')],
    null, '2026-06-07', '2026', [wp("2026 French Open – Men's singles")],
    wonBy('Alexander Zverev', 'Zverev beat Cobolli 6–1, 4–6, 6–4, 6–7, 6–1.')),

  m('wimbledon-2026-mens-final', 'tennis', 'wimbledon', "Men's Final",
    [p('Jannik Sinner'), p('Alexander Zverev')],
    'wimbledon-centre-court', '2026-07-12', '2026', [wp("2026 Wimbledon Championships – Men's singles")],
    wonBy('Jannik Sinner', 'Sinner beat Zverev 6–7, 7–6, 6–3, 6–4 to retain his Wimbledon title.')),

  m('us-open-2026-mens-final', 'tennis', 'us-open', "Men's Final",
    [p('Alexander Zverev'), p('Ben Shelton')],
    null, '2026-09-13', '2026', [wp("2026 US Open – Men's singles")],
    wonBy('Alexander Zverev', 'Zverev beat Shelton 6–3, 7–6, 5–7, 6–2.')),

  // ── FORMULA 1 ───────────────────────────────────────────────────────────
  m('f1-2024-abu-dhabi-gp', 'formula-1', 'formula-1-world-championship', 'Grand Prix',
    [t('mclaren', 'Lando Norris (McLaren)'), t('ferrari', 'Carlos Sainz Jr. (Ferrari)'), t('ferrari', 'Charles Leclerc (Ferrari)')],
    null, '2024-12-08', '2024', [wp('2024 Abu Dhabi Grand Prix')], {
      ...wonBy('Lando Norris', 'Lando Norris won the Abu Dhabi Grand Prix ahead of Sainz and Leclerc.'),
      venueLabel: 'Yas Marina Circuit, Abu Dhabi',
    }),

  m('f1-2025-bahrain-gp', 'formula-1', 'formula-1-world-championship', 'Grand Prix',
    [t('mclaren', 'Oscar Piastri (McLaren)'), p('George Russell (Mercedes)'), t('mclaren', 'Lando Norris (McLaren)')],
    null, '2025-04-13', '2025', [wp('2025 Bahrain Grand Prix')], {
      ...wonBy('Oscar Piastri', 'Oscar Piastri won the Bahrain Grand Prix ahead of Russell and Norris.'),
      venueLabel: 'Bahrain International Circuit, Sakhir',
    }),

  m('f1-2025-abu-dhabi-gp', 'formula-1', 'formula-1-world-championship', 'Grand Prix',
    [t('red-bull-racing', 'Max Verstappen (Red Bull)'), t('mclaren', 'Oscar Piastri (McLaren)'), t('mclaren', 'Lando Norris (McLaren)')],
    null, '2025-12-07', '2025', [wp('2025 Abu Dhabi Grand Prix')], {
      ...wonBy('Max Verstappen', 'Max Verstappen won the Abu Dhabi Grand Prix ahead of Piastri and Norris.'),
      venueLabel: 'Yas Marina Circuit, Abu Dhabi',
    }),

  m('f1-2026-abu-dhabi-gp', 'formula-1', 'formula-1-world-championship', 'Grand Prix',
    [t('red-bull-racing', 'Max Verstappen (Red Bull)'), t('mclaren', 'Oscar Piastri (McLaren)'), p('Kimi Antonelli (Mercedes)')],
    null, '2026-12-06', '2026', [wp('2026 Abu Dhabi Grand Prix')], {
      ...wonBy('Max Verstappen', 'Max Verstappen won the Abu Dhabi Grand Prix ahead of Piastri and Antonelli.'),
      venueLabel: 'Yas Marina Circuit, Abu Dhabi',
    }),

  // ── KABADDI ─────────────────────────────────────────────────────────────
  m('pkl-s10-final', 'kabaddi', 'pro-kabaddi-league', 'Final',
    [p('Puneri Paltan'), p('Haryana Steelers')],
    null, '2024-03-01', '10', [wp('2023–24 Pro Kabaddi League')], {
      ...wonBy('Puneri Paltan', 'Puneri Paltan beat Haryana Steelers 28–25 to win their first PKL title.', '28–25'),
      venueLabel: 'Hyderabad',
    }),

  // ── ATHLETICS ───────────────────────────────────────────────────────────
  m('paris-2024-mens-100m-final', 'athletics', 'olympic-games', "Men's 100m Final",
    [p('Noah Lyles'), p('Kishane Thompson')],
    null, '2024-08-04', 'Paris 2024', [wp("Athletics at the 2024 Summer Olympics – Men's 100 metres")],
    wonBy('Noah Lyles', 'Noah Lyles won gold in 9.79s, 0.005 seconds ahead of Kishane Thompson.')),

  m('paris-2024-mens-javelin-final', 'athletics', 'olympic-games', "Men's Javelin Final",
    [p('Arshad Nadeem'), p('Neeraj Chopra')],
    null, '2024-08-08', 'Paris 2024', [wp("Athletics at the 2024 Summer Olympics – Men's javelin throw")],
    wonBy('Arshad Nadeem', "Pakistan's Arshad Nadeem won gold with an Olympic-record 92.97m; Neeraj Chopra won silver.")),

  // ── BASKETBALL ──────────────────────────────────────────────────────────
  m('nba-finals-2024', 'basketball', 'nba', 'NBA Finals Game 5',
    [t('boston-celtics', 'Boston Celtics'), p('Dallas Mavericks')],
    'td-garden', '2024-06-17', '2023-24', [wp('2024 NBA Finals')], {
      ...won('boston-celtics', 'Boston beat Dallas 106–88 to win the series 4–1.', '106–88'),
      venueLabel: 'TD Garden, Boston',
    }),

  m('paris-2024-mens-basketball-final', 'basketball', 'olympic-games', "Men's Final",
    [p('USA'), p('France')],
    null, '2024-08-10', 'Paris 2024', [wp("Basketball at the 2024 Summer Olympics – Men's tournament")], {
      ...wonBy('USA', "USA beat France 98–87 to win men's basketball gold.", '98–87'),
      venueLabel: 'Accor Arena, Paris',
    }),

  m('nba-finals-2026', 'basketball', 'nba', 'NBA Finals Game 5',
    [p('New York Knicks'), p('San Antonio Spurs')],
    null, '2026-06-13', '2025-26', [wp('2026 NBA Finals')], {
      ...wonBy('New York Knicks', 'New York beat San Antonio 94–90 to win the series 4–1.', '94–90'),
      venueLabel: 'Frost Bank Center, San Antonio',
    }),

  // ── SCHEDULED ───────────────────────────────────────────────────────────
  m('aus-nz-melbourne-test-2026', 'cricket', null, 'Test Match (3rd Test)',
    [t('australia-cricket-men', 'Australia'), t('new-zealand-cricket-men', 'New Zealand')],
    'mcg', '2026-12-26', '2026-27', [wp('New Zealand cricket team in Australia in 2026–27')],
    { status: 'upcoming', venueLabel: 'Melbourne Cricket Ground' }),

  m('aus-nz-sydney-test-2027', 'cricket', null, 'Test Match (4th Test)',
    [t('australia-cricket-men', 'Australia'), t('new-zealand-cricket-men', 'New Zealand')],
    null, '2027-01-04', '2026-27', [wp('New Zealand cricket team in Australia in 2026–27')],
    { status: 'upcoming', venueLabel: 'Sydney Cricket Ground' }),

  m('ao-2027-mens-final', 'tennis', 'australian-open', "Men's Final",
    [p('TBD'), p('TBD')],
    null, '2027-01-31', '2027', [wp('2027 Australian Open')],
    { status: 'upcoming', venueLabel: 'Melbourne Park' }),

  m('ipl-2027-final', 'cricket', 'indian-premier-league', 'T20 Final',
    [p('TBD'), p('TBD')],
    null, '2027-05-30', '2027', [wp('2027 Indian Premier League')],
    { status: 'upcoming' }),

  m('wimbledon-2027-mens-final', 'tennis', 'wimbledon', "Men's Final",
    [p('TBD'), p('TBD')],
    'wimbledon-centre-court', '2027-07-11', '2027',
    [{ label: 'LTA: What is the schedule for Wimbledon 2027?', url: 'https://www.lta.org.uk/fan-zone/wimbledon-championships/news/what-is-the-schedule-for-wimbledon-2027' }],
    { status: 'upcoming' }),

  m('icc-cwc-2027-final', 'cricket', 'icc-cricket-world-cup', 'ODI Final',
    [p('TBD'), p('TBD')],
    null, '2027-11-21', '2027', [wp('2027 Cricket World Cup')],
    { status: 'upcoming', venueLabel: 'Wanderers Stadium, Johannesburg' }),
];
