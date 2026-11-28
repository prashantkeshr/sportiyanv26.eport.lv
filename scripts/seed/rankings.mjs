import { src } from './common.mjs';

// Rankings — reference/demo data. No live feed.
// Figures sourced from publicly available rankings as of approximate dates.

const rk = (id, sportId, body, type, asOf, entries) => ({
  id, sportId, governingBody: body, rankingType: type,
  asOf, entries,
  dataStatus: 'reference',
  lastVerified: null,
  sources: src('curated'),
});

const e = (rank, label, teamId, points, change) => ({
  rank, label, teamId: teamId || null, points: points || null, change: change || 0,
});

export const rankings = [
  // ICC Men's Test Rankings (teams)
  rk('icc-mens-test-team', 'cricket', 'ICC', 'Team – Test', '2024-11-01', [
    e(1, 'India', 'india', 121),
    e(2, 'Australia', 'australia', 116),
    e(3, 'England', 'england', 108),
    e(4, 'New Zealand', 'new-zealand', 95),
    e(5, 'South Africa', 'south-africa', 89),
    e(6, 'Pakistan', 'pakistan', 76),
    e(7, 'Sri Lanka', 'sri-lanka', 71),
    e(8, 'West Indies', 'west-indies', 62),
    e(9, 'Bangladesh', 'bangladesh', 51),
    e(10, 'Zimbabwe', null, 20),
  ]),

  // ICC Men's ODI Rankings (teams)
  rk('icc-mens-odi-team', 'cricket', 'ICC', 'Team – ODI', '2024-11-01', [
    e(1, 'India', 'india', 125),
    e(2, 'Australia', 'australia', 119),
    e(3, 'England', 'england', 103),
    e(4, 'South Africa', 'south-africa', 97),
    e(5, 'New Zealand', 'new-zealand', 91),
    e(6, 'Pakistan', 'pakistan', 82),
    e(7, 'Afghanistan', null, 68),
    e(8, 'West Indies', 'west-indies', 55),
    e(9, 'Sri Lanka', 'sri-lanka', 53),
    e(10, 'Bangladesh', 'bangladesh', 48),
  ]),

  // ICC Men's T20I Rankings (teams)
  rk('icc-mens-t20i-team', 'cricket', 'ICC', 'Team – T20I', '2024-11-01', [
    e(1, 'India', 'india', 270),
    e(2, 'South Africa', 'south-africa', 264),
    e(3, 'England', 'england', 253),
    e(4, 'Australia', 'australia', 248),
    e(5, 'Afghanistan', null, 232),
    e(6, 'West Indies', 'west-indies', 221),
    e(7, 'New Zealand', 'new-zealand', 219),
    e(8, 'Pakistan', 'pakistan', 215),
    e(9, 'Sri Lanka', 'sri-lanka', 189),
    e(10, 'Bangladesh', 'bangladesh', 162),
  ]),

  // FIFA Men's World Rankings
  rk('fifa-mens-world', 'football', 'FIFA', "Men's World Ranking", '2024-11-01', [
    e(1, 'Argentina', 'argentina', 1890.68),
    e(2, 'France', 'france', 1856.67),
    e(3, 'England', 'england', 1818.09),
    e(4, 'Spain', 'spain', 1816.76),
    e(5, 'Brazil', 'brazil', 1812.56),
    e(6, 'Portugal', 'portugal', 1796.08),
    e(7, 'Netherlands', 'netherlands', 1795.86),
    e(8, 'Belgium', null, 1783.49),
    e(9, 'Italy', 'italy', 1769.71),
    e(10, 'Germany', 'germany', 1753.90),
    e(67, 'India', 'india', 1215.98),
  ]),

  // FIFA Women's World Rankings
  rk('fifa-womens-world', 'football', 'FIFA', "Women's World Ranking", '2024-11-01', [
    e(1, 'Spain', 'spain', 2104.67),
    e(2, 'USA', 'united-states', 2074.99),
    e(3, 'England', 'england', 2057.43),
    e(4, 'Germany', 'germany', 2043.21),
    e(5, 'France', 'france', 2039.55),
    e(6, 'Australia', 'australia', 2024.11),
    e(7, 'Canada', 'canada', 2016.80),
    e(8, 'Netherlands', 'netherlands', 2008.45),
    e(9, 'Sweden', null, 2003.90),
    e(10, 'Japan', 'japan', 1996.32),
  ]),

  // ATP Men's Singles Rankings
  rk('atp-mens-singles', 'tennis', 'ATP', "Men's Singles", '2024-11-04', [
    e(1, 'Jannik Sinner', null, 11780),
    e(2, 'Carlos Alcaraz', null, 9255),
    e(3, 'Novak Djokovic', null, 7110),
    e(4, 'Alexander Zverev', null, 6940),
    e(5, 'Daniil Medvedev', null, 5765),
    e(6, 'Andrey Rublev', null, 4305),
    e(7, 'Grigor Dimitrov', null, 4300),
    e(8, 'Casper Ruud', null, 4050),
    e(9, 'Alex de Minaur', null, 3625),
    e(10, 'Taylor Fritz', null, 3600),
  ]),

  // WTA Women's Singles Rankings
  rk('wta-womens-singles', 'tennis', 'WTA', "Women's Singles", '2024-11-04', [
    e(1, 'Aryna Sabalenka', null, 11185),
    e(2, 'Iga Swiatek', null, 10750),
    e(3, 'Coco Gauff', null, 7355),
    e(4, 'Elena Rybakina', null, 6730),
    e(5, 'Jasmine Paolini', null, 5950),
    e(6, 'Mirra Andreeva', null, 4720),
    e(7, 'Daria Kasatkina', null, 4680),
    e(8, 'Barbora Krejcikova', null, 4310),
    e(9, 'Emma Navarro', null, 4225),
    e(10, 'Liudmila Samsonova', null, 3990),
  ]),

  // BWF Men's Singles Rankings
  rk('bwf-mens-singles', 'badminton', 'BWF', "Men's Singles", '2024-11-01', [
    e(1, 'Viktor Axelsen', null, 112485),
    e(2, 'Shi Yuqi', null, 95720),
    e(3, 'Anders Antonsen', null, 93860),
    e(4, 'Lee Zii Jia', null, 87420),
    e(5, 'Jonatan Christie', null, 83750),
    e(6, 'Lakshya Sen', null, 76430),
    e(7, 'H. S. Prannoy', null, 73110),
    e(8, 'Kidambi Srikanth', null, 61240),
    e(9, 'Wang Tzu-wei', null, 58970),
    e(10, 'Zhao Jun Peng', null, 55620),
  ]),

  // BWF Women's Singles Rankings
  rk('bwf-womens-singles', 'badminton', 'BWF', "Women's Singles", '2024-11-01', [
    e(1, 'An Se-young', null, 115230),
    e(2, 'He Bing Jiao', null, 98740),
    e(3, 'Akane Yamaguchi', null, 93520),
    e(4, 'Chen Yu Fei', null, 88140),
    e(5, 'PV Sindhu', null, 72350),
    e(6, 'Han Yue', null, 69870),
    e(7, 'Pornpawee Chochuwong', null, 64520),
    e(8, 'Gregoria Mariska', null, 59890),
    e(9, 'Wang Zhi Yi', null, 57230),
    e(10, 'Busanan Ongbamrungphan', null, 53410),
  ]),

  // FIDE Chess World Rankings
  rk('fide-chess-classical', 'chess', 'FIDE', 'Classical Chess', '2024-11-01', [
    e(1, 'Magnus Carlsen', null, 2831),
    e(2, 'D. Gukesh', null, 2794),
    e(3, 'Hikaru Nakamura', null, 2794),
    e(4, 'Fabiano Caruana', null, 2793),
    e(5, 'Arjun Erigaisi', null, 2778),
    e(6, 'Ian Nepomniachtchi', null, 2766),
    e(7, 'Alireza Firouzja', null, 2760),
    e(8, 'Wei Yi', null, 2756),
    e(9, 'Praggnanandhaa R', null, 2747),
    e(10, 'Nodirbek Abdusattorov', null, 2742),
  ]),

  // F1 Drivers' Championship 2024 (final)
  rk('f1-2024-drivers', 'formula-1', 'FIA', 'Drivers Championship 2024', '2024-12-08', [
    e(1, 'Max Verstappen', null, 437),
    e(2, 'Lando Norris', null, 374),
    e(3, 'Charles Leclerc', null, 356),
    e(4, 'Oscar Piastri', null, 292),
    e(5, 'Carlos Sainz', null, 290),
    e(6, 'George Russell', null, 245),
    e(7, 'Lewis Hamilton', null, 221),
    e(8, 'Fernando Alonso', null, 162),
    e(9, 'Nico Hülkenberg', null, 31),
    e(10, 'Lance Stroll', null, 24),
  ]),

  // F1 Constructors' Championship 2024 (final)
  rk('f1-2024-constructors', 'formula-1', 'FIA', 'Constructors Championship 2024', '2024-12-08', [
    e(1, 'McLaren', 'mclaren', 666),
    e(2, 'Ferrari', 'ferrari', 652),
    e(3, 'Red Bull Racing', 'red-bull-racing', 589),
    e(4, 'Mercedes', 'mercedes-amg-petronas', 468),
    e(5, 'Aston Martin', null, 86),
    e(6, 'Alpine', null, 65),
    e(7, 'Haas', null, 58),
    e(8, 'RB', null, 46),
    e(9, 'Williams', null, 17),
    e(10, 'Kick Sauber', null, 4),
  ]),

  // World Athletics Men's 100m All-Time Top 10
  rk('wa-mens-100m-alltime', 'athletics', 'World Athletics', "Men's 100m All-Time", '2024-11-01', [
    e(1, 'Usain Bolt (JAM) – 9.58s, Berlin 2009', null, 9.58),
    e(2, 'Tyson Gay (USA) – 9.69s, Shanghai 2009', null, 9.69),
    e(3, 'Yohan Blake (JAM) – 9.69s, Lausanne 2012', null, 9.69),
    e(4, 'Asafa Powell (JAM) – 9.72s, Lausanne 2008', null, 9.72),
    e(5, 'Nesta Carter (JAM) – 9.78s, Rieti 2010', null, 9.78),
    e(6, 'Mo Greene (USA) – 9.79s, Athens 1999', null, 9.79),
    e(7, 'Steve Mullings (JAM) – 9.80s, Eugene 2011', null, 9.80),
    e(8, 'Trayvon Bromell (USA) – 9.80s, Eugene 2021', null, 9.80),
    e(9, 'Noah Lyles (USA) – 9.79s, Paris 2024', null, 9.79),
    e(10, 'Kishane Thompson (JAM) – 9.79s, Paris 2024', null, 9.79),
  ]),
];
