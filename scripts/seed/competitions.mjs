import { src } from './common.mjs';

const w = (year, winner, runnerUp, host, winnerTeamId) => ({ year: String(year), winner, runnerUp: runnerUp || null, host: host || null, winnerTeamId: winnerTeamId || null });

function c(o) {
  return {
    aliases: [], level: 'international', gender: 'men', countryId: null, regionLabel: null, organizer: null, format: '', frequency: null, firstEdition: null,
    officialSite: null, description: '', qualification: null, previousWinners: [], previousWinnersNote: null, seasonIds: [], historyId: null, editions: [],
    dataStatus: 'reference', lastVerified: null, sources: src('curated'), ...o,
  };
}

const fifaWC = [
  w(1930, 'Uruguay', 'Argentina', 'Uruguay'), w(1934, 'Italy', 'Czechoslovakia', 'Italy'), w(1938, 'Italy', 'Hungary', 'France'), w(1950, 'Uruguay', 'Brazil', 'Brazil'),
  w(1954, 'West Germany', 'Hungary', 'Switzerland'), w(1958, 'Brazil', 'Sweden', 'Sweden'), w(1962, 'Brazil', 'Czechoslovakia', 'Chile'), w(1966, 'England', 'West Germany', 'England'),
  w(1970, 'Brazil', 'Italy', 'Mexico'), w(1974, 'West Germany', 'Netherlands', 'West Germany'), w(1978, 'Argentina', 'Netherlands', 'Argentina'), w(1982, 'Italy', 'West Germany', 'Spain'),
  w(1986, 'Argentina', 'West Germany', 'Mexico'), w(1990, 'West Germany', 'Argentina', 'Italy'), w(1994, 'Brazil', 'Italy', 'United States'), w(1998, 'France', 'Brazil', 'France'),
  w(2002, 'Brazil', 'Germany', 'South Korea / Japan'), w(2006, 'Italy', 'France', 'Germany'), w(2010, 'Spain', 'Netherlands', 'South Africa'), w(2014, 'Germany', 'Argentina', 'Brazil'),
  w(2018, 'France', 'Croatia', 'Russia'), w(2022, 'Argentina', 'France', 'Qatar', 'argentina-football-men'), w(2026, 'Spain', 'Argentina', 'Canada / Mexico / United States'),
];
w; // helper retained for readability

const cwc = [
  w(1975, 'West Indies', 'Australia', 'England'), w(1979, 'West Indies', 'England', 'England'), w(1983, 'India', 'West Indies', 'England', 'india-cricket-men'),
  w(1987, 'Australia', 'England', 'India / Pakistan'), w(1992, 'Pakistan', 'England', 'Australia / New Zealand'), w(1996, 'Sri Lanka', 'Australia', 'India / Pakistan / Sri Lanka'),
  w(1999, 'Australia', 'Pakistan', 'England'), w(2003, 'Australia', 'India', 'South Africa / Zimbabwe / Kenya'), w(2007, 'Australia', 'Sri Lanka', 'West Indies'),
  w(2011, 'India', 'Sri Lanka', 'India / Sri Lanka / Bangladesh', 'india-cricket-men'), w(2015, 'Australia', 'New Zealand', 'Australia / New Zealand'),
  w(2019, 'England', 'New Zealand', 'England / Wales'), w(2023, 'Australia', 'India', 'India', 'australia-cricket-men'),
];

const t20 = [
  w(2007, 'India', 'Pakistan', 'South Africa'), w(2009, 'Pakistan', 'Sri Lanka', 'England'), w(2010, 'England', 'Australia', 'West Indies'), w(2012, 'West Indies', 'Sri Lanka', 'Sri Lanka'),
  w(2014, 'Sri Lanka', 'India', 'Bangladesh'), w(2016, 'West Indies', 'England', 'India'), w(2021, 'Australia', 'New Zealand', 'UAE / Oman'), w(2022, 'England', 'Pakistan', 'Australia'),
  w(2024, 'India', 'South Africa', 'United States / West Indies', 'india-cricket-men'), w(2026, 'India', 'New Zealand', 'India / Sri Lanka', 'india-cricket-men'),
];

const ipl = [
  w(2008, 'Rajasthan Royals', 'Chennai Super Kings'), w(2009, 'Deccan Chargers', 'Royal Challengers Bangalore'), w(2010, 'Chennai Super Kings', 'Mumbai Indians', null, 'chennai-super-kings'),
  w(2011, 'Chennai Super Kings', 'Royal Challengers Bangalore', null, 'chennai-super-kings'), w(2012, 'Kolkata Knight Riders', 'Chennai Super Kings', null, 'kolkata-knight-riders'),
  w(2013, 'Mumbai Indians', 'Chennai Super Kings', null, 'mumbai-indians'), w(2014, 'Kolkata Knight Riders', 'Punjab Kings', null, 'kolkata-knight-riders'),
  w(2015, 'Mumbai Indians', 'Chennai Super Kings', null, 'mumbai-indians'), w(2016, 'Sunrisers Hyderabad', 'Royal Challengers Bangalore'), w(2017, 'Mumbai Indians', 'Rising Pune Supergiant', null, 'mumbai-indians'),
  w(2018, 'Chennai Super Kings', 'Sunrisers Hyderabad', null, 'chennai-super-kings'), w(2019, 'Mumbai Indians', 'Chennai Super Kings', null, 'mumbai-indians'), w(2020, 'Mumbai Indians', 'Delhi Capitals', null, 'mumbai-indians'),
  w(2021, 'Chennai Super Kings', 'Kolkata Knight Riders', null, 'chennai-super-kings'), w(2022, 'Gujarat Titans', 'Rajasthan Royals'), w(2023, 'Chennai Super Kings', 'Gujarat Titans', null, 'chennai-super-kings'),
  w(2024, 'Kolkata Knight Riders', 'Sunrisers Hyderabad', null, 'kolkata-knight-riders'), w(2025, 'Royal Challengers Bengaluru', 'Punjab Kings', null, 'royal-challengers-bengaluru'),
  w(2026, 'Royal Challengers Bengaluru', 'Gujarat Titans', null, 'royal-challengers-bengaluru'),
];

const wwc = [
  w(1991, 'United States', 'Norway', 'China', 'usa-football-women'), w(1995, 'Norway', 'Germany', 'Sweden'), w(1999, 'United States', 'China', 'United States', 'usa-football-women'), w(2003, 'Germany', 'Sweden', 'United States'),
  w(2007, 'Germany', 'Brazil', 'China'), w(2011, 'Japan', 'United States', 'Germany'), w(2015, 'United States', 'Japan', 'Canada', 'usa-football-women'), w(2019, 'United States', 'Netherlands', 'France', 'usa-football-women'),
  w(2023, 'Spain', 'England', 'Australia / New Zealand', 'spain-football-women'),
];

const cwcW = [
  w(1973, 'England', 'Australia', 'England'), w(1978, 'Australia', 'England', 'India'), w(1982, 'Australia', 'England', 'New Zealand'), w(1988, 'Australia', 'England', 'Australia'),
  w(1993, 'England', 'New Zealand', 'England'), w(1997, 'Australia', 'New Zealand', 'India'), w(2000, 'New Zealand', 'Australia', 'New Zealand'), w(2005, 'Australia', 'India', 'South Africa'),
  w(2009, 'England', 'New Zealand', 'Australia'), w(2013, 'Australia', 'West Indies', 'India'), w(2017, 'England', 'India', 'England'), w(2022, 'Australia', 'England', 'New Zealand'), w(2025, 'India', 'South Africa', 'India / Sri Lanka', 'india-cricket-women'),
];

const ucl = [
  w(2000, 'Real Madrid', 'Valencia'), w(2001, 'Bayern Munich', 'Valencia'), w(2002, 'Real Madrid', 'Bayer Leverkusen'), w(2003, 'AC Milan', 'Juventus'), w(2004, 'Porto', 'Monaco'), w(2005, 'Liverpool', 'AC Milan'), w(2006, 'FC Barcelona', 'Arsenal'), w(2007, 'AC Milan', 'Liverpool'),
  w(2008, 'Manchester United', 'Chelsea'), w(2009, 'FC Barcelona', 'Manchester United'), w(2010, 'Inter Milan', 'Bayern Munich'), w(2011, 'FC Barcelona', 'Manchester United'), w(2012, 'Chelsea', 'Bayern Munich'), w(2013, 'Bayern Munich', 'Borussia Dortmund'), w(2014, 'Real Madrid', 'Atlético Madrid'),
  w(2015, 'FC Barcelona', 'Juventus'), w(2016, 'Real Madrid', 'Atlético Madrid'), w(2017, 'Real Madrid', 'Juventus'), w(2018, 'Real Madrid', 'Liverpool'), w(2019, 'Liverpool', 'Tottenham Hotspur'), w(2020, 'Bayern Munich', 'Paris Saint-Germain'), w(2021, 'Chelsea', 'Manchester City'),
  w(2022, 'Real Madrid', 'Liverpool'), w(2023, 'Manchester City', 'Inter Milan'), w(2024, 'Real Madrid', 'Borussia Dortmund'), w(2025, 'Paris Saint-Germain', 'Inter Milan'), w(2026, 'Paris Saint-Germain', 'Arsenal'),
].map((x) => ({ ...x, winnerTeamId: { 'Real Madrid': 'real-madrid', 'FC Barcelona': 'fc-barcelona', 'Manchester United': 'manchester-united', Liverpool: 'liverpool-fc' }[x.winner] || null }));

const euro = [w(2000, 'France', 'Italy', 'Belgium / Netherlands'), w(2004, 'Greece', 'Portugal', 'Portugal'), w(2008, 'Spain', 'Germany', 'Austria / Switzerland'), w(2012, 'Spain', 'Italy', 'Poland / Ukraine'), w(2016, 'Portugal', 'France', 'France'), w(2020, 'Italy', 'England', 'Europe (played 2021)'), w(2024, 'Spain', 'England', 'Germany')];

const epl = [
  ['1992–93', 'Manchester United'], ['1993–94', 'Manchester United'], ['1994–95', 'Blackburn Rovers'], ['1995–96', 'Manchester United'], ['1996–97', 'Manchester United'], ['1997–98', 'Arsenal'], ['1998–99', 'Manchester United'],
  ['1999–2000', 'Manchester United'], ['2000–01', 'Manchester United'], ['2001–02', 'Arsenal'], ['2002–03', 'Manchester United'], ['2003–04', 'Arsenal'], ['2004–05', 'Chelsea'], ['2005–06', 'Chelsea'],
  ['2006–07', 'Manchester United'], ['2007–08', 'Manchester United'], ['2008–09', 'Manchester United'], ['2009–10', 'Chelsea'], ['2010–11', 'Manchester United'], ['2011–12', 'Manchester City'],
  ['2012–13', 'Manchester United'], ['2013–14', 'Manchester City'], ['2014–15', 'Chelsea'], ['2015–16', 'Leicester City'], ['2016–17', 'Chelsea'], ['2017–18', 'Manchester City'], ['2018–19', 'Manchester City'],
  ['2019–20', 'Liverpool'], ['2020–21', 'Manchester City'], ['2021–22', 'Manchester City'], ['2022–23', 'Manchester City'], ['2023–24', 'Manchester City'], ['2024–25', 'Liverpool'], ['2025–26', 'Arsenal'],
].map(([y, win]) => ({ year: y, winner: win, runnerUp: null, host: null, winnerTeamId: { 'Manchester United': 'manchester-united', Liverpool: 'liverpool-fc', Arsenal: 'arsenal-fc' }[win] || null }));

const isl = [
  w('2014', 'ATK'), w('2015', 'Chennaiyin FC'), w('2016', 'ATK'), w('2017–18', 'Chennaiyin FC'), w('2018–19', 'Bengaluru FC'), w('2019–20', 'ATK'), w('2020–21', 'Mumbai City FC', null, null, 'mumbai-city-fc'),
  w('2021–22', 'Hyderabad FC'), w('2022–23', 'ATK Mohun Bagan', null, null, 'mohun-bagan-sg'), w('2023–24', 'Mumbai City FC', null, null, 'mumbai-city-fc'), w('2024–25', 'Mohun Bagan Super Giant', null, null, 'mohun-bagan-sg'), w('2025–26', 'East Bengal'),
];

const pkl = [
  w('Season 1 (2014)', 'Jaipur Pink Panthers', 'U Mumba', null, null),
  w('Season 2 (2015)', 'U Mumba', 'Bengaluru Bulls', null, 'u-mumba'),
  w('Season 3 (2016)', 'Patna Pirates', 'U Mumba', null, 'patna-pirates'),
  w('Season 4 (2016)', 'Patna Pirates', 'Jaipur Pink Panthers', null, 'patna-pirates'),
  w('Season 5 (2017)', 'Patna Pirates', 'Gujarat Fortune Giants', null, 'patna-pirates'),
  w('Season 6 (2018–19)', 'Bengaluru Bulls', 'Gujarat Fortune Giants', null, null),
  w('Season 7 (2019)', 'Bengal Warriors', 'Dabang Delhi', null, null),
  w('Season 8 (2021–22)', 'Dabang Delhi KC', 'Patna Pirates', null, null),
  w('Season 9 (2022)', 'Jaipur Pink Panthers', 'Puneri Paltan', null, null),
  w('Season 10 (2023–24)', 'Puneri Paltan', 'Haryana Steelers', null, null),
  w('Season 11 (2024)', 'Haryana Steelers', 'Patna Pirates', null, null),
  w('Season 12 (2025)', 'Dabang Delhi KC', 'Puneri Paltan', null, null),
];

const hockeyWC = [
  w(1971, 'Pakistan', 'Spain', 'Spain'), w(1973, 'Netherlands', 'India', 'Netherlands'), w(1975, 'India', 'Pakistan', 'Malaysia', 'india-hockey-men'), w(1978, 'Pakistan', 'Netherlands', 'Argentina'),
  w(1982, 'Pakistan', 'West Germany', 'India'), w(1986, 'Australia', 'England', 'England'), w(1990, 'Netherlands', 'Pakistan', 'Pakistan'), w(1994, 'Pakistan', 'Netherlands', 'Australia'),
  w(1998, 'Netherlands', 'Spain', 'Netherlands'), w(2002, 'Germany', 'Australia', 'Malaysia'), w(2006, 'Germany', 'Australia', 'Germany'), w(2010, 'Australia', 'Germany', 'India'),
  w(2014, 'Australia', 'Netherlands', 'Netherlands'), w(2018, 'Belgium', 'Netherlands', 'India'), w(2023, 'Germany', 'Belgium', 'India'), w(2026, 'Germany', 'Spain', 'Belgium / Netherlands'),
];

const f1Drivers = [
  [1950, 'Giuseppe Farina'], [1951, 'Juan Manuel Fangio'], [1952, 'Alberto Ascari'], [1953, 'Alberto Ascari'], [1954, 'Juan Manuel Fangio'], [1955, 'Juan Manuel Fangio'], [1956, 'Juan Manuel Fangio'], [1957, 'Juan Manuel Fangio'],
  [1958, 'Mike Hawthorn'], [1959, 'Jack Brabham'], [1960, 'Jack Brabham'], [1961, 'Phil Hill'], [1962, 'Graham Hill'], [1963, 'Jim Clark'], [1964, 'John Surtees'], [1965, 'Jim Clark'], [1966, 'Jack Brabham'],
  [1967, 'Denny Hulme'], [1968, 'Graham Hill'], [1969, 'Jackie Stewart'], [1970, 'Jochen Rindt'], [1971, 'Jackie Stewart'], [1972, 'Emerson Fittipaldi'], [1973, 'Jackie Stewart'], [1974, 'Emerson Fittipaldi'],
  [1975, 'Niki Lauda'], [1976, 'James Hunt'], [1977, 'Niki Lauda'], [1978, 'Mario Andretti'], [1979, 'Jody Scheckter'], [1980, 'Alan Jones'], [1981, 'Nelson Piquet'], [1982, 'Keke Rosberg'], [1983, 'Nelson Piquet'],
  [1984, 'Niki Lauda'], [1985, 'Alain Prost'], [1986, 'Alain Prost'], [1987, 'Nelson Piquet'], [1988, 'Ayrton Senna'], [1989, 'Alain Prost'], [1990, 'Ayrton Senna'], [1991, 'Ayrton Senna'], [1992, 'Nigel Mansell'],
  [1993, 'Alain Prost'], [1994, 'Michael Schumacher'], [1995, 'Michael Schumacher'], [1996, 'Damon Hill'], [1997, 'Jacques Villeneuve'], [1998, 'Mika Häkkinen'], [1999, 'Mika Häkkinen'], [2000, 'Michael Schumacher'],
  [2001, 'Michael Schumacher'], [2002, 'Michael Schumacher'], [2003, 'Michael Schumacher'], [2004, 'Michael Schumacher'], [2005, 'Fernando Alonso'], [2006, 'Fernando Alonso'], [2007, 'Kimi Räikkönen'],
  [2008, 'Lewis Hamilton'], [2009, 'Jenson Button'], [2010, 'Sebastian Vettel'], [2011, 'Sebastian Vettel'], [2012, 'Sebastian Vettel'], [2013, 'Sebastian Vettel'], [2014, 'Lewis Hamilton'], [2015, 'Lewis Hamilton'],
  [2016, 'Nico Rosberg'], [2017, 'Lewis Hamilton'], [2018, 'Lewis Hamilton'], [2019, 'Lewis Hamilton'], [2020, 'Lewis Hamilton'], [2021, 'Max Verstappen'], [2022, 'Max Verstappen'], [2023, 'Max Verstappen'], [2024, 'Max Verstappen'], [2025, 'Lando Norris'], [2026, 'Kimi Antonelli'],
].map(([y, n]) => ({ year: String(y), winner: n, runnerUp: null, host: null, winnerTeamId: null }));

const chessWC = [w(2007, 'Viswanathan Anand'), w(2008, 'Viswanathan Anand'), w(2010, 'Viswanathan Anand'), w(2012, 'Viswanathan Anand'), w(2013, 'Magnus Carlsen'), w(2014, 'Magnus Carlsen'), w(2016, 'Magnus Carlsen'), w(2018, 'Magnus Carlsen'), w(2021, 'Magnus Carlsen'), w(2023, 'Ding Liren'), w(2024, 'D. Gukesh'), w(2026, 'Javokhir Sindarov')];

export const competitions = [
  c({ id: 'fifa-world-cup', name: 'FIFA World Cup', shortName: 'World Cup', aliases: ['World Cup', 'WC', 'FIFA WC'], sportId: 'football', organizer: 'FIFA', frequency: 'Every four years', firstEdition: 1930, officialSite: 'https://www.fifa.com',
    format: 'Qualifying competitions worldwide feed a finals tournament with a group stage followed by knockout rounds. The 2026 edition expanded the finals to 48 teams.',
    description: 'The FIFA World Cup is the global championship of men\'s national football teams. Brazil have won it five times, Germany and Italy four times each, Argentina three, and France, Spain and Uruguay twice each.',
    qualification: 'Continental qualifying tournaments; the host nation(s) qualify automatically.', previousWinners: fifaWC, previousWinnersNote: 'Winners listed through the 2026 edition.', seasonIds: ['fifa-world-cup-2022'], dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: FIFA World Cup","url":"https://en.wikipedia.org/wiki/FIFA_World_Cup"},{"label":"Wikipedia: List of FIFA World Cup finals","url":"https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_finals"}] }),
  c({ id: 'fifa-womens-world-cup', name: 'FIFA Women\'s World Cup', shortName: 'Women\'s World Cup', sportId: 'football', gender: 'women', organizer: 'FIFA', frequency: 'Every four years', firstEdition: 1991, officialSite: 'https://www.fifa.com',
    format: 'Group stage followed by knockout rounds.', description: 'The global championship of women\'s national football teams, first held in 1991 in China.', previousWinners: wwc, previousWinnersNote: 'Winners listed through the 2023 edition.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: FIFA Women's World Cup","url":"https://en.wikipedia.org/wiki/FIFA_Women's_World_Cup"},{"label":"Wikipedia: List of FIFA Women's World Cup finals","url":"https://en.wikipedia.org/wiki/List_of_FIFA_Women's_World_Cup_finals"}] }),
  c({ id: 'uefa-champions-league', name: 'UEFA Champions League', shortName: 'Champions League', aliases: ['UCL', 'European Cup'], sportId: 'football', level: 'international', regionLabel: 'Europe', organizer: 'UEFA', frequency: 'Annual', firstEdition: 1955, officialSite: 'https://www.uefa.com',
    format: 'League phase followed by knockout rounds; the competition was known as the European Cup until the 1992–93 rebrand.', description: 'Europe\'s premier club football competition, organised by UEFA.', previousWinners: ucl, previousWinnersNote: 'Listed from 2000 onward; the full roll of honour dates from 1955–56.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: UEFA Champions League","url":"https://en.wikipedia.org/wiki/UEFA_Champions_League"},{"label":"Wikipedia: List of European Cup and UEFA Champions League finals","url":"https://en.wikipedia.org/wiki/List_of_European_Cup_and_UEFA_Champions_League_finals"}] }),
  c({ id: 'uefa-european-championship', name: 'UEFA European Championship', shortName: 'Euros', aliases: ['Euros', 'Euro'], sportId: 'football', regionLabel: 'Europe', organizer: 'UEFA', frequency: 'Every four years', firstEdition: 1960, officialSite: 'https://www.uefa.com',
    format: 'Qualifying followed by a group stage and knockout rounds.', description: 'The championship of European men\'s national teams.', previousWinners: euro, previousWinnersNote: 'Listed from 2000 onward.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: UEFA European Championship","url":"https://en.wikipedia.org/wiki/UEFA_European_Championship"},{"label":"Wikipedia: List of UEFA European Championship finals","url":"https://en.wikipedia.org/wiki/List_of_UEFA_European_Championship_finals"}] }),
  c({ id: 'english-premier-league', name: 'English Premier League', shortName: 'Premier League', aliases: ['EPL', 'PL'], sportId: 'football', level: 'domestic', countryId: 'england', organizer: 'Premier League', frequency: 'Annual', firstEdition: 1992, officialSite: 'https://www.premierleague.com',
    format: 'Twenty clubs play each other home and away; points decide the title.', description: 'The top tier of English football, formed in 1992.', previousWinners: epl, previousWinnersNote: 'Champions listed through 2025–26.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Premier League","url":"https://en.wikipedia.org/wiki/Premier_League"},{"label":"Wikipedia: List of English football champions","url":"https://en.wikipedia.org/wiki/List_of_English_football_champions"}] }),
  c({ id: 'indian-super-league', name: 'Indian Super League', shortName: 'ISL', aliases: ['ISL'], sportId: 'football', level: 'domestic', countryId: 'india', organizer: 'All India Football Federation', frequency: 'Annual', firstEdition: 2014, officialSite: 'https://www.indiansuperleague.com',
    format: 'Double round-robin league. Playoffs decided the ISL Cup until 2024–25; from 2025–26 the team topping the table is champion.', description: 'India\'s top-tier franchise football league, first played in 2014.', previousWinners: isl, previousWinnersNote: 'Champions listed through 2025–26. Up to 2024–25 this is the ISL Cup (playoff) winner; from 2025–26 the league-table winner.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Indian Super League","url":"https://en.wikipedia.org/wiki/Indian_Super_League"}] }),

  c({ id: 'icc-cricket-world-cup', name: 'ICC Cricket World Cup', shortName: 'Cricket World Cup', aliases: ['CWC', 'ODI World Cup', 'World Cup cricket'], sportId: 'cricket', organizer: 'ICC', frequency: 'Every four years', firstEdition: 1975, officialSite: 'https://www.icc-cricket.com',
    format: 'One Day International tournament with a league stage followed by semi-finals and a final.', description: 'The ICC Cricket World Cup is the global championship of One Day International cricket, first held in England in 1975.', previousWinners: cwc, previousWinnersNote: 'Winners listed through the 2023 edition.', seasonIds: ['icc-cricket-world-cup-2023'], dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Cricket World Cup","url":"https://en.wikipedia.org/wiki/Cricket_World_Cup"},{"label":"Wikipedia: List of Cricket World Cup finals","url":"https://en.wikipedia.org/wiki/List_of_Cricket_World_Cup_finals"}] }),
  c({ id: 'icc-t20-world-cup', name: 'ICC Men\'s T20 World Cup', shortName: 'T20 World Cup', aliases: ['T20 WC', 'T20 World Cup'], sportId: 'cricket', organizer: 'ICC', frequency: 'Every two years', firstEdition: 2007, officialSite: 'https://www.icc-cricket.com',
    format: 'Group stage, a Super stage and knockout rounds.', description: 'The global championship of men\'s Twenty20 International cricket.', previousWinners: t20, previousWinnersNote: 'Winners listed through the 2026 edition.', seasonIds: ['icc-t20-world-cup-2024'], dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Men's T20 World Cup","url":"https://en.wikipedia.org/wiki/Men's_T20_World_Cup"}] }),
  c({ id: 'icc-world-test-championship', name: 'ICC World Test Championship', shortName: 'WTC', aliases: ['WTC'], sportId: 'cricket', organizer: 'ICC', frequency: 'Two-year cycles', firstEdition: 2019, officialSite: 'https://www.icc-cricket.com',
    format: 'Test series count towards a points table; the top two sides contest a final.', description: 'A league of bilateral Test series culminating in a final.',
    previousWinners: [w(2021, 'New Zealand', 'India', 'England'), w(2023, 'Australia', 'India', 'England'), w(2025, 'South Africa', 'Australia', 'England')], previousWinnersNote: 'Results of each cycle final.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: World Test Championship","url":"https://en.wikipedia.org/wiki/World_Test_Championship"}] }),
  c({ id: 'icc-womens-cricket-world-cup', name: 'ICC Women\'s Cricket World Cup', shortName: 'Women\'s Cricket World Cup', sportId: 'cricket', gender: 'women', organizer: 'ICC', frequency: 'Every four years', firstEdition: 1973, officialSite: 'https://www.icc-cricket.com',
    format: 'One Day International tournament; the first two editions were decided on points and later editions by a final.', description: 'The global championship of women\'s One Day International cricket, first held in 1973.', previousWinners: cwcW, previousWinnersNote: 'Winners listed through the 2025 edition.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Women's Cricket World Cup","url":"https://en.wikipedia.org/wiki/Women's_Cricket_World_Cup"}] }),
  c({ id: 'indian-premier-league', name: 'Indian Premier League', shortName: 'IPL', aliases: ['IPL'], sportId: 'cricket', level: 'domestic', countryId: 'india', organizer: 'BCCI', frequency: 'Annual', firstEdition: 2008, officialSite: 'https://www.iplt20.com',
    format: 'Franchise T20 league with a league stage followed by playoffs.', description: 'India\'s franchise Twenty20 cricket league, first played in 2008.', previousWinners: ipl, previousWinnersNote: 'Winners listed through 2026.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Indian Premier League","url":"https://en.wikipedia.org/wiki/Indian_Premier_League"},{"label":"Wikipedia: List of Indian Premier League seasons and results","url":"https://en.wikipedia.org/wiki/List_of_Indian_Premier_League_seasons_and_results"}] }),
  c({ id: 'womens-premier-league', name: 'Women\'s Premier League', shortName: 'WPL', aliases: ['WPL'], sportId: 'cricket', level: 'domestic', countryId: 'india', gender: 'women', organizer: 'BCCI', frequency: 'Annual', firstEdition: 2023, officialSite: 'https://www.bcci.tv',
    format: 'Franchise T20 league.', description: 'India\'s franchise women\'s Twenty20 league, first played in 2023.', previousWinners: [w(2023, 'Mumbai Indians', 'Delhi Capitals'), w(2024, 'Royal Challengers Bengaluru', 'Delhi Capitals'), w(2025, 'Mumbai Indians', 'Delhi Capitals'), w(2026, 'Royal Challengers Bengaluru', 'Delhi Capitals')], previousWinnersNote: 'Winners listed through 2026.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Women's Premier League (cricket)","url":"https://en.wikipedia.org/wiki/Women's_Premier_League_(cricket)"}] }),
  c({ id: 'ranji-trophy', name: 'Ranji Trophy', sportId: 'cricket', level: 'domestic', countryId: 'india', organizer: 'BCCI', frequency: 'Annual', firstEdition: 1934, officialSite: 'https://www.bcci.tv',
    format: 'First-class (multi-day) competition between state and regional teams.', description: 'India\'s premier domestic first-class cricket championship, first played in the 1934–35 season.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Ranji Trophy","url":"https://en.wikipedia.org/wiki/Ranji_Trophy"}] }),

  c({ id: 'wimbledon', name: 'Wimbledon (The Championships)', shortName: 'Wimbledon', aliases: ['The Championships'], sportId: 'tennis', organizer: 'All England Lawn Tennis Club', frequency: 'Annual', firstEdition: 1877, officialSite: 'https://www.wimbledon.com',
    format: 'Knockout draws on grass; men\'s best of five sets, women\'s best of three.', description: 'The oldest tennis tournament in the world, played on grass at the All England Club in London since 1877.', previousWinnersNote: 'Winner rolls are not yet loaded; consult wimbledon.com.', venueNote: 'All England Lawn Tennis and Croquet Club, London.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Wimbledon Championships","url":"https://en.wikipedia.org/wiki/Wimbledon_Championships"}] }),
  c({ id: 'australian-open', name: 'Australian Open', shortName: 'AO', sportId: 'tennis', organizer: 'Tennis Australia', frequency: 'Annual', firstEdition: 1905, officialSite: 'https://ausopen.com', format: 'Knockout draws on hard courts in Melbourne.', description: 'The first Grand Slam tennis tournament of the year, played in Melbourne.', previousWinnersNote: 'Winner rolls are not yet loaded.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Australian Open","url":"https://en.wikipedia.org/wiki/Australian_Open"}] }),
  c({ id: 'french-open', name: 'French Open (Roland Garros)', shortName: 'Roland Garros', aliases: ['Roland Garros'], sportId: 'tennis', organizer: 'French Tennis Federation', frequency: 'Annual', firstEdition: 1891, officialSite: 'https://www.rolandgarros.com', format: 'Knockout draws on clay in Paris.', description: 'The clay-court Grand Slam in Paris.', previousWinnersNote: 'Winner rolls are not yet loaded.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: French Open","url":"https://en.wikipedia.org/wiki/French_Open"}] }),
  c({ id: 'us-open', name: 'US Open', shortName: 'US Open', sportId: 'tennis', organizer: 'United States Tennis Association', frequency: 'Annual', firstEdition: 1881, officialSite: 'https://www.usopen.org', format: 'Knockout draws on hard courts in New York.', description: 'The final Grand Slam of the tennis season, played in New York.', previousWinnersNote: 'Winner rolls are not yet loaded.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: US Open (tennis)","url":"https://en.wikipedia.org/wiki/US_Open_(tennis)"}] }),

  c({ id: 'nba', name: 'National Basketball Association', shortName: 'NBA', aliases: ['NBA'], sportId: 'basketball', level: 'domestic', countryId: 'united-states', organizer: 'NBA', frequency: 'Annual', firstEdition: 1946, officialSite: 'https://www.nba.com',
    format: 'Regular season followed by playoffs and a best-of-seven Finals.', description: 'North America\'s professional men\'s basketball league, formed in 1946 as the Basketball Association of America.', previousWinnersNote: 'See the Rankings section for NBA titles by franchise.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: National Basketball Association","url":"https://en.wikipedia.org/wiki/National_Basketball_Association"}] }),
  c({ id: 'wnba', name: 'Women\'s National Basketball Association', shortName: 'WNBA', sportId: 'basketball', level: 'domestic', countryId: 'united-states', gender: 'women', organizer: 'WNBA', frequency: 'Annual', firstEdition: 1997, officialSite: 'https://www.wnba.com', format: 'Regular season and playoffs.', description: 'The top professional women\'s basketball league in the United States, founded in 1996 and first played in 1997.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Women's National Basketball Association","url":"https://en.wikipedia.org/wiki/Women's_National_Basketball_Association"}] }),

  c({ id: 'formula-1-world-championship', name: 'Formula 1 World Championship', shortName: 'Formula 1', aliases: ['F1'], sportId: 'formula-1', organizer: 'FIA / Formula One Group', frequency: 'Annual', firstEdition: 1950, officialSite: 'https://www.formula1.com',
    format: 'A season of Grands Prix; Drivers\' and Constructors\' titles are decided on points.', description: 'The FIA Formula One World Championship, first held in 1950 with a race at Silverstone.', previousWinners: f1Drivers, previousWinnersNote: 'Drivers\' champions listed through the 2026 season.', seasonIds: ['formula-1-world-championship-2024'], dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Formula One","url":"https://en.wikipedia.org/wiki/Formula_One"},{"label":"Wikipedia: List of Formula One World Drivers' Champions","url":"https://en.wikipedia.org/wiki/List_of_Formula_One_World_Drivers'_Champions"}] }),

  c({ id: 'olympic-games', name: 'Olympic Games', shortName: 'Olympics', aliases: ['Olympics', 'Summer Olympics'], sportId: null, level: 'multisport', gender: 'open', organizer: 'International Olympic Committee', frequency: 'Every four years', firstEdition: 1896, officialSite: 'https://olympics.com',
    format: 'A multi-sport event with medal competitions across summer sports; the Winter Games are held separately.', description: 'The Olympic Games are the leading international multi-sport event. The modern Summer Games began in Athens in 1896.',
    historyId: 'olympic-games', seasonIds: ['olympic-games-2024', 'olympic-games-2020'], dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Olympic Games","url":"https://en.wikipedia.org/wiki/Olympic_Games"}] }),
  c({ id: 'paralympic-games', name: 'Paralympic Games', shortName: 'Paralympics', aliases: ['Paralympics'], sportId: null, level: 'multisport', gender: 'open', organizer: 'International Paralympic Committee', frequency: 'Every four years', firstEdition: 1960, officialSite: 'https://www.paralympic.org',
    format: 'A multi-sport event for athletes with impairments, with classification determining fair competition.', description: 'The Paralympic Games are the leading international multi-sport event for athletes with impairments, first held in Rome in 1960.', historyId: 'paralympic-games', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Paralympic Games","url":"https://en.wikipedia.org/wiki/Paralympic_Games"}] }),
  c({ id: 'asian-games', name: 'Asian Games', shortName: 'Asian Games', sportId: null, level: 'multisport', gender: 'open', regionLabel: 'Asia', organizer: 'Olympic Council of Asia', frequency: 'Every four years', firstEdition: 1951, officialSite: 'https://www.ocasia.org',
    format: 'A multi-sport event with Olympic and non-Olympic sports.', description: 'The Asian Games are the continental multi-sport event of Asia, first held in New Delhi in 1951.', historyId: 'asian-games', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Asian Games","url":"https://en.wikipedia.org/wiki/Asian_Games"}] }),
  c({ id: 'commonwealth-games', name: 'Commonwealth Games', shortName: 'Commonwealth Games', sportId: null, level: 'multisport', gender: 'open', regionLabel: 'Commonwealth', organizer: 'Commonwealth Sport', frequency: 'Every four years', firstEdition: 1930, officialSite: 'https://thecgf.com',
    format: 'A multi-sport event for members of the Commonwealth.', description: 'The Commonwealth Games bring together athletes from Commonwealth nations, first held in Hamilton, Canada in 1930.', historyId: 'commonwealth-games', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Commonwealth Games","url":"https://en.wikipedia.org/wiki/Commonwealth_Games"}] }),
  c({ id: 'pan-american-games', name: 'Pan American Games', shortName: 'Pan Am Games', sportId: null, level: 'multisport', gender: 'open', regionLabel: 'Americas', organizer: 'Panam Sports', frequency: 'Every four years', firstEdition: 1951, officialSite: 'https://www.panamsports.org',
    format: 'A multi-sport event for the Americas.', description: 'The Pan American Games are the continental multi-sport event of the Americas, first held in Buenos Aires in 1951.', historyId: 'pan-american-games', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Pan American Games","url":"https://en.wikipedia.org/wiki/Pan_American_Games"}] }),

  c({ id: 'world-athletics-championships', name: 'World Athletics Championships', shortName: 'Worlds (Athletics)', sportId: 'athletics', gender: 'open', organizer: 'World Athletics', frequency: 'Every two years (odd years)', firstEdition: 1983, officialSite: 'https://worldathletics.org',
    format: 'Heats, semi-finals and finals across track, field and road events.', description: 'The global championship of athletics, first held in Helsinki in 1983.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: World Athletics Championships","url":"https://en.wikipedia.org/wiki/World_Athletics_Championships"}] }),
  c({ id: 'bwf-world-championships', name: 'BWF World Championships', shortName: 'BWF Worlds', sportId: 'badminton', gender: 'open', organizer: 'BWF', frequency: 'Annual (except Olympic years)', firstEdition: 1977, officialSite: 'https://bwfbadminton.com',
    format: 'Knockout draws in singles, doubles and mixed doubles.', description: 'The global individual championship of badminton, first held in Malmö in 1977.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: BWF World Championships","url":"https://en.wikipedia.org/wiki/BWF_World_Championships"}] }),
  c({ id: 'fih-hockey-world-cup', name: 'FIH Hockey World Cup', shortName: 'Hockey World Cup', sportId: 'field-hockey', organizer: 'FIH', frequency: 'Every four years', firstEdition: 1971, officialSite: 'https://www.fih.hockey',
    format: 'Qualification tournaments followed by a final tournament.', description: 'The men\'s world championship of field hockey, first held in 1971.', previousWinners: hockeyWC, previousWinnersNote: 'Winners listed through 2026.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Men's FIH Hockey World Cup","url":"https://en.wikipedia.org/wiki/Men's_FIH_Hockey_World_Cup"}] }),
  c({ id: 'pro-kabaddi-league', name: 'Pro Kabaddi League', shortName: 'PKL', aliases: ['PKL'], sportId: 'kabaddi', level: 'domestic', countryId: 'india', organizer: 'Mashal Sports', frequency: 'Annual', firstEdition: 2014, officialSite: 'https://www.prokabaddi.com',
    format: 'Franchise league with playoffs.', description: 'India\'s franchise kabaddi league, first played in 2014.', previousWinners: pkl, previousWinnersNote: 'Champions listed through Season 12.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Pro Kabaddi League","url":"https://en.wikipedia.org/wiki/Pro_Kabaddi_League"}] }),
  c({ id: 'fide-world-chess-championship', name: 'FIDE World Chess Championship', shortName: 'World Chess Championship', sportId: 'chess', gender: 'open', organizer: 'FIDE', frequency: 'Every two years (varies)', firstEdition: 1886, officialSite: 'https://www.fide.com',
    format: 'A match between the reigning champion and a challenger.', description: 'The match for the title of World Chess Champion.', previousWinners: chessWC, previousWinnersNote: 'Winners listed from 2007.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: World Chess Championship","url":"https://en.wikipedia.org/wiki/World_Chess_Championship"}] }),
  c({ id: 'chess-olympiad', name: 'Chess Olympiad', shortName: 'Chess Olympiad', sportId: 'chess', gender: 'open', organizer: 'FIDE', frequency: 'Every two years', firstEdition: 1927, officialSite: 'https://www.fide.com',
    format: 'Team event with Open and Women\'s sections.', description: 'The Chess Olympiad is the biennial team chess championship. India won both the Open and Women\'s sections in Budapest in 2024; at Samarkand in 2026 Uzbekistan won the Open section and India the Women\'s.', dataStatus: 'reference', lastVerified: '2026-12-23', sources: [{"label":"Wikipedia: Chess Olympiad","url":"https://en.wikipedia.org/wiki/Chess_Olympiad"}] }),
];

const medalRows = (list) => list.map(([rank, countryId, gold, silver, bronze]) => ({ rank, countryId, gold, silver, bronze, total: gold + silver + bronze }));

export const seasons = [
  { id: 'fifa-world-cup-2022', competitionId: 'fifa-world-cup', label: '2022', startDate: '2022-11-20', endDate: '2022-12-18', host: 'Qatar', hostCountryIds: ['qatar'], venueIds: ['lusail-stadium'], status: 'completed',
    champion: { label: 'Argentina', teamId: 'argentina-football-men' }, runnerUp: { label: 'France', teamId: 'france-football-men' },
    summary: 'Argentina won the 2022 FIFA World Cup in Qatar, beating France on penalties after a 3–3 draw in the final at Lusail Stadium. Croatia finished third and Morocco, the first African semi-finalist, finished fourth.',
    keyFacts: [{ label: 'Teams', value: '32' }, { label: 'Matches', value: '64' }, { label: 'Goals', value: '172' }, { label: 'Final venue', value: 'Lusail Stadium' }],
    standings: [], medalTable: [],
    topPerformers: [{ label: 'Golden Ball', athleteId: 'lionel-messi', value: 'Lionel Messi' }, { label: 'Golden Boot', athleteId: 'kylian-mbappe', value: 'Kylian Mbappé — 8 goals' }, { label: 'Golden Glove', value: 'Emiliano Martínez' }, { label: 'Best Young Player', value: 'Enzo Fernández' }],
    matchIds: ['match-wc-2022-final'], dataStatus: 'reference', lastVerified: null, sources: src('fifa') },
  { id: 'icc-cricket-world-cup-2023', competitionId: 'icc-cricket-world-cup', label: '2023', startDate: '2023-10-05', endDate: '2023-11-19', host: 'India', hostCountryIds: ['india'], venueIds: ['narendra-modi-stadium', 'eden-gardens', 'wankhede-stadium'], status: 'completed',
    champion: { label: 'Australia', teamId: 'australia-cricket-men' }, runnerUp: { label: 'India', teamId: 'india-cricket-men' },
    summary: 'Australia won the 2023 Cricket World Cup in India, beating the hosts by six wickets in the final at Ahmedabad. Virat Kohli scored a record 765 runs in the tournament.',
    keyFacts: [{ label: 'Teams', value: '10' }, { label: 'Matches', value: '48' }, { label: 'Final venue', value: 'Narendra Modi Stadium, Ahmedabad' }],
    standings: [], medalTable: [],
    topPerformers: [{ label: 'Most runs', athleteId: 'virat-kohli', value: 'Virat Kohli — 765' }, { label: 'Most wickets', value: 'Mohammed Shami — 24' }, { label: 'Player of the Tournament', athleteId: 'virat-kohli', value: 'Virat Kohli' }],
    matchIds: ['match-cwc-2023-final'], dataStatus: 'reference', lastVerified: null, sources: src('icc', 'cricinfo') },
  { id: 'icc-t20-world-cup-2024', competitionId: 'icc-t20-world-cup', label: '2024', startDate: '2024-06-02', endDate: '2024-06-29', host: 'United States and West Indies', hostCountryIds: ['united-states', 'west-indies'], venueIds: ['kensington-oval'], status: 'completed',
    champion: { label: 'India', teamId: 'india-cricket-men' }, runnerUp: { label: 'South Africa', teamId: 'south-africa-cricket-men' },
    summary: 'India won the 2024 T20 World Cup, beating South Africa by seven runs in the final at Kensington Oval, Barbados. Jasprit Bumrah was named Player of the Tournament.',
    keyFacts: [{ label: 'Teams', value: '20' }, { label: 'Final venue', value: 'Kensington Oval, Bridgetown' }],
    standings: [], medalTable: [], topPerformers: [{ label: 'Player of the Tournament', athleteId: 'jasprit-bumrah', value: 'Jasprit Bumrah' }],
    matchIds: ['match-t20wc-2024-final'], dataStatus: 'reference', lastVerified: null, sources: src('icc', 'cricinfo') },
  { id: 'olympic-games-2024', competitionId: 'olympic-games', label: '2024', startDate: '2024-07-26', endDate: '2024-08-11', host: 'Paris, France', hostCountryIds: ['france'], venueIds: [], status: 'completed',
    champion: null, runnerUp: null,
    summary: 'The Games of the XXXIII Olympiad were held in Paris. The United States and China tied on 40 gold medals, with the United States finishing first on the total tally under the dataset\'s total-medals order.',
    keyFacts: [{ label: 'Events', value: '329' }, { label: 'Opening', value: '26 July 2024' }, { label: 'Closing', value: '11 August 2024' }],
    standings: [], medalTable: medalRows([[1, 'united-states', 40, 44, 42], [2, 'china', 40, 27, 24], [3, 'japan', 20, 12, 13], [4, 'australia', 18, 19, 16], [5, 'france', 16, 26, 22], [6, 'netherlands', 15, 7, 12], [7, 'united-kingdom', 14, 22, 29], [8, 'south-korea', 13, 9, 10], [9, 'italy', 12, 13, 15], [10, 'germany', 12, 13, 8], [71, 'india', 0, 1, 5]]),
    topPerformers: [{ label: 'India — athletics', athleteId: 'neeraj-chopra', value: 'Neeraj Chopra — javelin silver' }, { label: 'Badminton men\'s singles', athleteId: 'viktor-axelsen', value: 'Viktor Axelsen — gold' }], matchIds: [],
    dataStatus: 'reference', lastVerified: null, sources: src('olympics', 'olympedia') },
  { id: 'olympic-games-2020', competitionId: 'olympic-games', label: '2020 (held 2021)', startDate: '2021-07-23', endDate: '2021-08-08', host: 'Tokyo, Japan', hostCountryIds: ['japan'], venueIds: [], status: 'completed',
    champion: null, runnerUp: null,
    summary: 'The Games of the XXXII Olympiad were postponed by a year and held in Tokyo in 2021. India won seven medals, including its first athletics gold, through Neeraj Chopra in the javelin.',
    keyFacts: [{ label: 'Events', value: '339' }, { label: 'Opening', value: '23 July 2021' }, { label: 'Closing', value: '8 August 2021' }],
    standings: [], medalTable: medalRows([[1, 'united-states', 39, 41, 33], [2, 'china', 38, 32, 18], [3, 'japan', 27, 14, 17], [4, 'united-kingdom', 22, 21, 22], [48, 'india', 1, 2, 4]]),
    topPerformers: [{ label: 'India — athletics gold', athleteId: 'neeraj-chopra', value: 'Neeraj Chopra — javelin gold, 87.58 m' }, { label: 'India — weightlifting silver', athleteId: 'mirabai-chanu', value: 'Mirabai Chanu' }], matchIds: [],
    dataStatus: 'reference', lastVerified: null, sources: src('olympics', 'olympedia') },
  { id: 'formula-1-world-championship-2024', competitionId: 'formula-1-world-championship', label: '2024', startDate: '2024-03-02', endDate: '2024-12-08', host: 'Global calendar of 24 Grands Prix', hostCountryIds: [], venueIds: [], status: 'completed',
    champion: { label: 'Max Verstappen (Red Bull Racing)', teamId: 'red-bull-racing' }, runnerUp: { label: 'Lando Norris (McLaren)' },
    summary: 'Max Verstappen secured a fourth consecutive Drivers\' Championship. McLaren won the Constructors\' Championship.',
    keyFacts: [{ label: 'Grands Prix', value: '24' }],
    standings: [
      { title: 'Drivers\' Championship — top 10', columns: ['Pos', 'Driver', 'Team', 'Points'], rows: [[1, 'Max Verstappen', 'Red Bull Racing', 437], [2, 'Lando Norris', 'McLaren', 374], [3, 'Charles Leclerc', 'Ferrari', 356], [4, 'Oscar Piastri', 'McLaren', 292], [5, 'Carlos Sainz', 'Ferrari', 290], [6, 'George Russell', 'Mercedes', 245], [7, 'Lewis Hamilton', 'Mercedes', 223], [8, 'Sergio Pérez', 'Red Bull Racing', 152], [9, 'Fernando Alonso', 'Aston Martin', 70], [10, 'Nico Hülkenberg', 'Haas', 41]] },
      { title: 'Constructors\' Championship', columns: ['Pos', 'Team', 'Points'], rows: [[1, 'McLaren', 666], [2, 'Ferrari', 652], [3, 'Red Bull Racing', 589], [4, 'Mercedes', 468], [5, 'Aston Martin', 94], [6, 'Alpine', 65], [7, 'Haas', 58], [8, 'RB', 46], [9, 'Williams', 17], [10, 'Sauber', 4]] },
    ], medalTable: [], topPerformers: [], matchIds: [], dataStatus: 'reference', lastVerified: null, sources: src('f1', 'fia') },
];
