import { src } from './common.mjs';

const r = (id, sportId, category, title, holder, value, unit, context, date) => ({
  id, sportId, category, title,
  holder,
  value, unit, context,
  date: date || null,
  dataStatus: 'reference',
  lastVerified: null,
  sources: src('curated'),
});

export const records = [
  // ── CRICKET ──────────────────────────────────────────────────────────────
  r('cricket-test-most-runs', 'cricket', 'Batting - Test', 'Most Test Runs (Men)',
    { name: 'Sachin Tendulkar', athleteId: 'sachin-tendulkar', countryId: 'india' },
    15921, 'runs', '200 Tests, 1989-2013', '2013-11-16'),

  r('cricket-test-most-wickets', 'cricket', 'Bowling - Test', 'Most Test Wickets (Men)',
    { name: 'Muttiah Muralitharan', countryId: 'sri-lanka' },
    800, 'wickets', '133 Tests, 1992-2010', '2010-07-22'),

  r('cricket-odi-most-runs', 'cricket', 'Batting - ODI', 'Most ODI Runs (Men)',
    { name: 'Sachin Tendulkar', athleteId: 'sachin-tendulkar', countryId: 'india' },
    18426, 'runs', '463 ODIs, 1989-2012', '2012-03-18'),

  r('cricket-odi-highest-score-individual', 'cricket', 'Batting - ODI', "Highest Individual Score (Men's ODI)",
    { name: 'Rohit Sharma', athleteId: 'rohit-sharma', countryId: 'india' },
    264, 'runs', 'vs Sri Lanka at Eden Gardens, 2014', '2014-11-13'),

  r('cricket-t20i-fastest-fifty', 'cricket', 'Batting - T20I', 'Fastest T20I Fifty (Men)',
    { name: 'Yuvraj Singh', countryId: 'india' },
    12, 'balls', 'vs England at Durban, 2007 T20 World Cup', '2007-09-19'),

  r('cricket-test-highest-team', 'cricket', 'Team - Test', 'Highest Team Total (Test)',
    { name: 'Sri Lanka', teamId: 'sri-lanka', countryId: 'sri-lanka' },
    952, 'runs', 'Sri Lanka 952/6 d vs India at Colombo, 1997', '1997-08-04'),

  r('cricket-odi-highest-team', 'cricket', 'Team - ODI', 'Highest Team Total (ODI)',
    { name: 'England', teamId: 'england', countryId: 'england' },
    498, 'runs', 'England 498/4 vs Netherlands at Amstelveen, 2022', '2022-06-17'),

  // ── FOOTBALL ─────────────────────────────────────────────────────────────
  r('football-wc-top-scorer-alltime', 'football', 'Goals - World Cup', 'All-Time World Cup Top Scorer',
    { name: 'Miroslav Klose', countryId: 'germany' },
    16, 'goals', '4 World Cups (2002-2014)', '2014-07-13'),

  r('football-cl-most-goals', 'football', 'Goals - Champions League', 'All-Time UEFA Champions League Goals',
    { name: 'Cristiano Ronaldo', countryId: 'portugal' },
    140, 'goals', '1998/99 - 2022/23 (various clubs)', '2023-05-01'),

  r('football-most-international-goals-men', 'football', 'Goals - International', "Most Men's International Goals",
    { name: 'Cristiano Ronaldo', countryId: 'portugal' },
    135, 'goals', '2003-present (as of late 2024)', '2024-11-01'),

  // ── ATHLETICS ────────────────────────────────────────────────────────────
  r('athletics-mens-100m-wr', 'athletics', 'Track - 100m', "Men's 100m World Record",
    { name: 'Usain Bolt', countryId: 'jamaica' },
    9.58, 'seconds', 'Berlin World Championships, 2009', '2009-08-16'),

  r('athletics-womens-100m-wr', 'athletics', 'Track - 100m', "Women's 100m World Record",
    { name: 'Florence Griffith-Joyner', countryId: 'united-states' },
    10.49, 'seconds', 'Indianapolis, 1988', '1988-07-16'),

  r('athletics-mens-marathon-wr', 'athletics', 'Road - Marathon', "Men's Marathon World Record",
    { name: 'Kelvin Kiptum', countryId: 'kenya' },
    2.0035, 'hours', 'Chicago Marathon, 2023 (2:00:35)', '2023-10-08'),

  r('athletics-womens-marathon-wr', 'athletics', 'Road - Marathon', "Women's Marathon World Record",
    { name: 'Ruth Chepngetich', countryId: 'kenya' },
    2.0956, 'hours', 'Chicago Marathon, 2024 (2:09:56)', '2024-10-13'),

  r('athletics-mens-javelin-wr', 'athletics', 'Field - Javelin', "Men's Javelin World Record",
    { name: 'Jan Zelezny', countryId: 'czech-republic' },
    98.48, 'metres', 'Jena, Germany, 1996', '1996-05-25'),

  r('athletics-mens-javelin-olympic', 'athletics', 'Field - Javelin', "Men's Javelin Olympic Record",
    { name: 'Arshad Nadeem', countryId: 'pakistan' },
    92.97, 'metres', 'Paris 2024 Olympics', '2024-08-08'),

  r('athletics-india-mens-javelin-nr', 'athletics', 'Field - Javelin', "India Men's Javelin National Record",
    { name: 'Neeraj Chopra', athleteId: 'neeraj-chopra', countryId: 'india' },
    89.94, 'metres', 'Stockholm Diamond League, 2022', '2022-06-30'),

  // ── TENNIS ──────────────────────────────────────────────────────────────
  r('tennis-mens-most-gs', 'tennis', 'Grand Slams', "Men's Grand Slam Singles Titles",
    { name: 'Novak Djokovic', countryId: 'serbia' },
    24, 'titles', '2008-2023 (Australian Open, French Open, Wimbledon, US Open)', '2023-09-10'),

  r('tennis-womens-most-gs', 'tennis', 'Grand Slams', "Women's Grand Slam Singles Titles",
    { name: 'Serena Williams', countryId: 'united-states' },
    23, 'titles', '1999-2017', '2017-01-28'),

  // ── FORMULA 1 ───────────────────────────────────────────────────────────
  r('f1-most-wdc', 'formula-1', 'Championships', 'Most Drivers World Championships',
    { name: 'Lewis Hamilton / Michael Schumacher', countryId: null },
    7, 'titles', 'Hamilton: 2008, 2014-15, 2017-20; Schumacher: 1994-95, 2000-04', '2020-11-15'),

  r('f1-most-wins-career', 'formula-1', 'Race Wins', 'Most Career Race Wins',
    { name: 'Lewis Hamilton', countryId: 'united-kingdom' },
    104, 'wins', 'As of end-2024', '2024-12-08'),

  r('f1-most-poles-career', 'formula-1', 'Pole Positions', 'Most Career Pole Positions',
    { name: 'Lewis Hamilton', countryId: 'united-kingdom' },
    104, 'pole positions', 'As of end-2024', '2024-12-08'),

  // ── CHESS ────────────────────────────────────────────────────────────────
  r('chess-highest-fide-rating', 'chess', 'FIDE Rating', 'Highest FIDE Classical Rating (All-Time)',
    { name: 'Magnus Carlsen', countryId: 'norway' },
    2882, 'Elo', 'Reached May 2014', '2014-05-01'),

  // ── KABADDI ─────────────────────────────────────────────────────────────
  r('kabaddi-pkls-most-titles', 'kabaddi', 'Team Titles', 'Most PKL Titles',
    { name: 'Patna Pirates', teamId: 'patna-pirates', countryId: 'india' },
    4, 'titles', 'Seasons 4, 5, 6, 10', '2024-01-19'),

  // ── FIELD HOCKEY ─────────────────────────────────────────────────────────
  r('hockey-india-most-olympic-golds', 'field-hockey', 'Olympic Gold', "India Men's Hockey Olympic Golds",
    { name: 'India', teamId: 'india-hockey', countryId: 'india' },
    8, 'gold medals', '1928, 1932, 1936, 1948, 1952, 1956, 1964, 1980', '1980-07-26'),
];
