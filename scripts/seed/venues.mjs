const SOURCES = {
  "narendra-modi-stadium": {
    "label": "Wikipedia: Narendra Modi Stadium",
    "url": "https://en.wikipedia.org/wiki/Narendra_Modi_Stadium"
  },
  "lusail-stadium": {
    "label": "Wikipedia: Lusail Stadium",
    "url": "https://en.wikipedia.org/wiki/Lusail_Stadium"
  },
  "lords": {
    "label": "Wikipedia: Lord's",
    "url": "https://en.wikipedia.org/wiki/Lord's"
  },
  "mcg": {
    "label": "Wikipedia: Melbourne Cricket Ground",
    "url": "https://en.wikipedia.org/wiki/Melbourne_Cricket_Ground"
  },
  "eden-gardens": {
    "label": "Wikipedia: Eden Gardens",
    "url": "https://en.wikipedia.org/wiki/Eden_Gardens"
  },
  "wankhede-stadium": {
    "label": "Wikipedia: Wankhede Stadium",
    "url": "https://en.wikipedia.org/wiki/Wankhede_Stadium"
  },
  "chepauk": {
    "label": "Wikipedia: M. A. Chidambaram Stadium",
    "url": "https://en.wikipedia.org/wiki/M._A._Chidambaram_Stadium"
  },
  "kensington-oval": {
    "label": "Wikipedia: Kensington Oval",
    "url": "https://en.wikipedia.org/wiki/Kensington_Oval"
  },
  "wembley-stadium": {
    "label": "Wikipedia: Wembley Stadium",
    "url": "https://en.wikipedia.org/wiki/Wembley_Stadium"
  },
  "old-trafford": {
    "label": "Wikipedia: Old Trafford",
    "url": "https://en.wikipedia.org/wiki/Old_Trafford"
  },
  "anfield": {
    "label": "Wikipedia: Anfield",
    "url": "https://en.wikipedia.org/wiki/Anfield"
  },
  "emirates-stadium": {
    "label": "Wikipedia: Emirates Stadium",
    "url": "https://en.wikipedia.org/wiki/Emirates_Stadium"
  },
  "santiago-bernabeu": {
    "label": "Wikipedia: Bernabéu (stadium)",
    "url": "https://en.wikipedia.org/wiki/Bernabéu_(stadium)"
  },
  "camp-nou": {
    "label": "Wikipedia: Camp Nou",
    "url": "https://en.wikipedia.org/wiki/Camp_Nou"
  },
  "salt-lake-stadium": {
    "label": "Wikipedia: Salt Lake Stadium",
    "url": "https://en.wikipedia.org/wiki/Salt_Lake_Stadium"
  },
  "wimbledon-centre-court": {
    "label": "Wikipedia: Centre Court",
    "url": "https://en.wikipedia.org/wiki/Centre_Court"
  },
  "silverstone": {
    "label": "Wikipedia: Silverstone Circuit",
    "url": "https://en.wikipedia.org/wiki/Silverstone_Circuit"
  },
  "crypto-com-arena": {
    "label": "Wikipedia: Crypto.com Arena",
    "url": "https://en.wikipedia.org/wiki/Crypto.com_Arena"
  },
  "td-garden": {
    "label": "Wikipedia: TD Garden",
    "url": "https://en.wikipedia.org/wiki/TD_Garden"
  }
};

const v = (id, name, city, countryId, sportIds, capacity, opened, description, capNote) => ({
  id, name, city, countryId, sportIds, capacity, capacityNote: capNote || 'Approximate; capacities change with renovation and event configuration.', opened,
  description, dataStatus: 'reference', lastVerified: '2026-12-23', sources: [SOURCES[id]],
});

export const venues = [
  v('narendra-modi-stadium', 'Narendra Modi Stadium', 'Ahmedabad', 'india', ['cricket'], 132000, 2020, 'A cricket stadium in Ahmedabad, opened in 2020, and the world\'s largest cricket stadium by capacity. Hosted the 2023 Cricket World Cup final.'),
  v('lusail-stadium', 'Lusail Stadium', 'Lusail', 'qatar', ['football'], 88966, 2021, 'The 2022 FIFA World Cup final venue near Doha.', 'FIFA World Cup 2022 listed capacity.'),
  v('lords', 'Lord\'s Cricket Ground', 'London', 'england', ['cricket'], 31100, 1814, 'The home of Marylebone Cricket Club and venue of the 1983 Cricket World Cup final, where India beat the West Indies. The ground\'s current site dates from 1814.'),
  v('mcg', 'Melbourne Cricket Ground', 'Melbourne', 'australia', ['cricket'], 100024, 1853, 'A Melbourne stadium, venue of the first Test match in 1877 and the first ODI in 1971.'),
  v('eden-gardens', 'Eden Gardens', 'Kolkata', 'india', ['cricket'], 68000, 1864, 'One of India\'s most storied cricket grounds, home to Kolkata Knight Riders.'),
  v('wankhede-stadium', 'Wankhede Stadium', 'Mumbai', 'india', ['cricket'], 33100, 1974, 'A Mumbai cricket ground and venue of India\'s 2011 Cricket World Cup final win.'),
  v('chepauk', 'M. A. Chidambaram Stadium (Chepauk)', 'Chennai', 'india', ['cricket'], 38200, 1916, 'A historic cricket ground in Chennai, home to Chennai Super Kings.'),
  v('kensington-oval', 'Kensington Oval', 'Bridgetown', 'west-indies', ['cricket'], 30549, null, 'A Barbados ground; venue of the 2024 T20 World Cup final.'),
  v('wembley-stadium', 'Wembley Stadium', 'London', 'england', ['football'], 90000, 2007, 'England\'s national football stadium.'),
  v('old-trafford', 'Old Trafford', 'Manchester', 'england', ['football'], 74158, 1910, 'Home of Manchester United.'),
  v('anfield', 'Anfield', 'Liverpool', 'england', ['football'], 61276, 1884, 'Home of Liverpool FC.'),
  v('emirates-stadium', 'Emirates Stadium', 'London', 'england', ['football'], 60704, 2006, 'Home of Arsenal FC.'),
  v('santiago-bernabeu', 'Santiago Bernabéu', 'Madrid', 'spain', ['football'], 83186, 1947, 'Home of Real Madrid.'),
  v('camp-nou', 'Camp Nou', 'Barcelona', 'spain', ['football'], 62652, 1957, 'Home of FC Barcelona, undergoing phased redevelopment.', 'Capacity during phased redevelopment.'),
  v('salt-lake-stadium', 'Vivekananda Yuba Bharati Krirangan (Salt Lake Stadium)', 'Kolkata', 'india', ['football'], 68000, 1984, 'A major football stadium in Kolkata used by Mohun Bagan Super Giant.'),
  v('wimbledon-centre-court', 'Centre Court, Wimbledon', 'London', 'england', ['tennis'], 14979, 1922, 'The principal court of The Championships, Wimbledon.'),
  v('silverstone', 'Silverstone Circuit', 'Silverstone', 'england', ['formula-1'], null, 1948, 'Host of the first Formula One World Championship race in 1950.', 'Capacity varies by event.'),
  v('crypto-com-arena', 'Crypto.com Arena', 'Los Angeles', 'united-states', ['basketball'], 19079, 1999, 'Home arena of the Los Angeles Lakers.'),
  v('td-garden', 'TD Garden', 'Boston', 'united-states', ['basketball', 'ice-hockey'], 19156, 1995, 'Home arena of the Boston Celtics.'),
];
