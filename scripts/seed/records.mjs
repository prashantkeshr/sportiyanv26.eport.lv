// Sporting records, each checked against the page listed in SOURCE.

const SOURCE = {
  "cricket-test-most-runs": "List of Test cricket records",
  "cricket-test-most-wickets": "List of Test cricket records",
  "cricket-odi-most-runs": "List of One Day International cricket records",
  "cricket-odi-highest-score-individual": "List of One Day International cricket records",
  "cricket-t20i-fastest-fifty": "List of Twenty20 International records",
  "cricket-test-highest-team": "List of Test cricket records",
  "cricket-odi-highest-team": "List of One Day International cricket records",
  "football-wc-top-scorer-alltime": "List of FIFA World Cup top goalscorers",
  "football-cl-most-goals": "List of UEFA Champions League top scorers",
  "football-most-international-goals-men": "List of men's footballers with 50 or more international goals",
  "athletics-mens-100m-wr": "100 metres",
  "athletics-womens-100m-wr": "100 metres",
  "athletics-mens-marathon-wr": "Marathon world record progression",
  "athletics-womens-marathon-wr": "Marathon world record progression",
  "athletics-mens-javelin-wr": "Men's javelin throw world record progression",
  "athletics-mens-javelin-olympic": "Athletics at the 2024 Summer Olympics – Men's javelin throw",
  "athletics-india-mens-javelin-nr": "List of Indian records in athletics",
  "tennis-mens-most-gs": "List of Grand Slam men's singles champions",
  "tennis-womens-most-gs": "List of Grand Slam women's singles champions",
  "f1-most-wdc": "Lewis Hamilton",
  "f1-most-wins-career": "Lewis Hamilton",
  "f1-most-poles-career": "Lewis Hamilton",
  "chess-highest-fide-rating": "Magnus Carlsen",
  "kabaddi-pkls-most-titles": "Pro Kabaddi League",
  "hockey-india-most-olympic-golds": "India men's national field hockey team",
};
const wp = (title) => ({ label: `Wikipedia: ${title}`, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}` });


const r = (id, sportId, category, title, holder, value, unit, context, date) => ({
  id, sportId, category, title,
  holder,
  value, unit, context,
  date: date || null,
  dataStatus: 'reference',
  lastVerified: '2026-12-23',
  sources: [wp(SOURCE[id])],
});

export const records = [
  // ── CRICKET ──────────────────────────────────────────────────────────────
  r('cricket-test-most-runs', 'cricket', 'Batting - Test', 'Most Test Runs (Men)',
    { name: 'Sachin Tendulkar', athleteId: 'sachin-tendulkar', countryId: 'india' },
    15921, 'runs', '1989-2013', '2013-11-16'),

  r('cricket-test-most-wickets', 'cricket', 'Bowling - Test', 'Most Test Wickets (Men)',
    { name: 'Muttiah Muralitharan', countryId: 'sri-lanka' },
    800, 'wickets', '133 Tests, 1992-2010', '2010-07-22'),

  r('cricket-odi-most-runs', 'cricket', 'Batting - ODI', 'Most ODI Runs (Men)',
    { name: 'Sachin Tendulkar', athleteId: 'sachin-tendulkar', countryId: 'india' },
    18426, 'runs', '1989-2012', '2012-03-18'),

  r('cricket-odi-highest-score-individual', 'cricket', 'Batting - ODI', "Highest Individual Score (Men's ODI)",
    { name: 'Rohit Sharma', athleteId: 'rohit-sharma', countryId: 'india' },
    264, 'runs', 'vs Sri Lanka at Eden Gardens, 2014', '2014-11-13'),

  r('cricket-t20i-fastest-fifty', 'cricket', 'Batting - T20I', 'Fastest T20I Fifty (Men)',
    { name: 'Dipendra Singh Airee', countryId: null },
    9, 'balls', 'Nepal vs Mongolia at the Asian Games, 2023', '2023-09-27'),

  r('cricket-test-highest-team', 'cricket', 'Team - Test', 'Highest Team Total (Test)',
    { name: 'Sri Lanka', teamId: 'sri-lanka-cricket-men', countryId: 'sri-lanka' },
    952, 'runs', 'Sri Lanka 952/6 d vs India at Colombo, 1997', '1997-08-04'),

  r('cricket-odi-highest-team', 'cricket', 'Team - ODI', 'Highest Team Total (ODI)',
    { name: 'England', teamId: 'england-cricket-men', countryId: 'england' },
    498, 'runs', 'England 498/4 vs Netherlands at Amstelveen, 2022', '2022-06-17'),

  // ── FOOTBALL ─────────────────────────────────────────────────────────────
  r('football-wc-top-scorer-alltime', 'football', 'Goals - World Cup', 'All-Time World Cup Top Scorer',
    { name: 'Kylian Mbappé', athleteId: 'kylian-mbappe', countryId: 'france' },
    22, 'goals', '3 World Cups (2018-2026)', '2026-07-19'),

  r('football-cl-most-goals', 'football', 'Goals - Champions League', 'All-Time UEFA Champions League Goals',
    { name: 'Cristiano Ronaldo', countryId: 'portugal' },
    140, 'goals', 'Career total in the competition proper', null),

  r('football-most-international-goals-men', 'football', 'Goals - International', "Most Men's International Goals",
    { name: 'Cristiano Ronaldo', countryId: 'portugal' },
    146, 'goals', '2003-2026 (as of December 2026)', null),

  // ── ATHLETICS ────────────────────────────────────────────────────────────
  r('athletics-mens-100m-wr', 'athletics', 'Track - 100m', "Men's 100m World Record",
    { name: 'Usain Bolt', countryId: 'jamaica' },
    9.58, 'seconds', 'Berlin World Championships, 2009', '2009-08-16'),

  r('athletics-womens-100m-wr', 'athletics', 'Track - 100m', "Women's 100m World Record",
    { name: 'Florence Griffith-Joyner', countryId: 'united-states' },
    10.49, 'seconds', 'Indianapolis, 1988', '1988-07-16'),

  r('athletics-mens-marathon-wr', 'athletics', 'Road - Marathon', "Men's Marathon World Record",
    { name: 'Sabastian Sawe', countryId: 'kenya' },
    '1:59:30', 'h:mm:ss', 'London Marathon, 2026', '2026-04-26'),

  r('athletics-womens-marathon-wr', 'athletics', 'Road - Marathon', "Women's Marathon World Record",
    { name: 'Ruth Chepngetich', countryId: 'kenya' },
    '2:09:56', 'h:mm:ss', 'Mixed race; Chicago Marathon, 2024', '2024-10-13'),

  r('athletics-mens-javelin-wr', 'athletics', 'Field - Javelin', "Men's Javelin World Record",
    { name: 'Jan Zelezny', countryId: 'czech-republic' },
    98.48, 'metres', 'Jena, Germany, 1996', '1996-05-25'),

  r('athletics-mens-javelin-olympic', 'athletics', 'Field - Javelin', "Men's Javelin Olympic Record",
    { name: 'Arshad Nadeem', countryId: 'pakistan' },
    92.97, 'metres', 'Paris 2024 Olympics', '2024-08-08'),

  r('athletics-india-mens-javelin-nr', 'athletics', 'Field - Javelin', "India Men's Javelin National Record",
    { name: 'Neeraj Chopra', athleteId: 'neeraj-chopra', countryId: 'india' },
    90.23, 'metres', 'Doha Diamond League, 2025', '2025-05-16'),

  // ── TENNIS ──────────────────────────────────────────────────────────────
  r('tennis-mens-most-gs', 'tennis', 'Grand Slams', "Men's Grand Slam Singles Titles",
    { name: 'Novak Djokovic', countryId: 'serbia' },
    24, 'titles', '2008-2023', '2023-09-10'),

  r('tennis-womens-most-gs', 'tennis', 'Grand Slams', "Women's Grand Slam Singles Titles",
    { name: 'Margaret Court', countryId: 'australia' },
    24, 'titles', '1960-1973 (Serena Williams holds the Open Era record with 23)', null),

  // ── FORMULA 1 ───────────────────────────────────────────────────────────
  r('f1-most-wdc', 'formula-1', 'Championships', 'Most Drivers World Championships',
    { name: 'Lewis Hamilton / Michael Schumacher', countryId: null },
    7, 'titles', 'Hamilton: 2008, 2014-15, 2017-20; Schumacher: 1994-95, 2000-04', '2020-11-15'),

  r('f1-most-wins-career', 'formula-1', 'Race Wins', 'Most Career Race Wins',
    { name: 'Lewis Hamilton', countryId: 'united-kingdom' },
    106, 'wins', 'As of the end of the 2026 season', '2026-12-06'),

  r('f1-most-poles-career', 'formula-1', 'Pole Positions', 'Most Career Pole Positions',
    { name: 'Lewis Hamilton', countryId: 'united-kingdom' },
    105, 'pole positions', 'As of the end of the 2026 season', '2026-12-06'),

  // ── CHESS ────────────────────────────────────────────────────────────────
  r('chess-highest-fide-rating', 'chess', 'FIDE Rating', 'Highest FIDE Classical Rating (All-Time)',
    { name: 'Magnus Carlsen', countryId: 'norway' },
    2882, 'Elo', 'Reached May 2014', '2014-05-01'),

  // ── KABADDI ─────────────────────────────────────────────────────────────
  r('kabaddi-pkls-most-titles', 'kabaddi', 'Team Titles', 'Most PKL Titles',
    { name: 'Patna Pirates', teamId: 'patna-pirates', countryId: 'india' },
    3, 'titles', 'Seasons 3, 4 and 5', null),

  // ── FIELD HOCKEY ─────────────────────────────────────────────────────────
  r('hockey-india-most-olympic-golds', 'field-hockey', 'Olympic Gold', "India Men's Hockey Olympic Golds",
    { name: 'India', teamId: 'india-hockey-men', countryId: 'india' },
    8, 'gold medals', '1928, 1932, 1936, 1948, 1952, 1956, 1964, 1980', '1980-07-26'),
];
