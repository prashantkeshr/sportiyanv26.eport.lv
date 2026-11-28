import { src } from './common.mjs';

const v = (id, name, city, countryId, sportIds, capacity, opened, description, capNote) => ({
  id, name, city, countryId, sportIds, capacity, capacityNote: capNote || 'Approximate; capacities change with renovation and event configuration.', opened,
  description, dataStatus: 'reference', lastVerified: null, sources: src('curated'),
});

export const venues = [
  v('narendra-modi-stadium', 'Narendra Modi Stadium', 'Ahmedabad', 'india', ['cricket'], 132000, 1982, 'A cricket stadium in Ahmedabad, rebuilt and reopened in 2020, widely reported as the world\'s largest cricket ground by capacity. Hosted the 2023 Cricket World Cup final.'),
  v('lusail-stadium', 'Lusail Stadium', 'Lusail', 'qatar', ['football'], 88966, 2021, 'The 2022 FIFA World Cup final venue near Doha.', 'FIFA World Cup 2022 listed capacity.'),
  v('lords', 'Lord\'s Cricket Ground', 'London', 'england', ['cricket'], 31100, 1814, 'The home of Marylebone Cricket Club and venue of the 1983 Cricket World Cup final, where India beat the West Indies. The ground\'s current site dates from 1814.'),
  v('mcg', 'Melbourne Cricket Ground', 'Melbourne', 'australia', ['cricket', 'football'], 100024, 1853, 'Australia\'s largest stadium, venue of the first Test match in 1877 and the first ODI in 1971.'),
  v('eden-gardens', 'Eden Gardens', 'Kolkata', 'india', ['cricket'], 66000, 1864, 'One of India\'s most storied cricket grounds, home to Kolkata Knight Riders.'),
  v('wankhede-stadium', 'Wankhede Stadium', 'Mumbai', 'india', ['cricket'], 33000, 1975, 'A Mumbai cricket ground and venue of India\'s 2011 Cricket World Cup final win.'),
  v('chepauk', 'M. A. Chidambaram Stadium (Chepauk)', 'Chennai', 'india', ['cricket'], 50000, 1916, 'A historic cricket ground in Chennai, home to Chennai Super Kings.'),
  v('kensington-oval', 'Kensington Oval', 'Bridgetown', 'west-indies', ['cricket'], 11000, null, 'A Barbados ground; venue of the 2024 T20 World Cup final.', 'Approximate current capacity.'),
  v('wembley-stadium', 'Wembley Stadium', 'London', 'england', ['football'], 90000, 2007, 'England\'s national football stadium.'),
  v('old-trafford', 'Old Trafford', 'Manchester', 'england', ['football'], 74000, 1910, 'Home of Manchester United.'),
  v('anfield', 'Anfield', 'Liverpool', 'england', ['football'], 61000, 1884, 'Home of Liverpool FC.'),
  v('emirates-stadium', 'Emirates Stadium', 'London', 'england', ['football'], 60700, 2006, 'Home of Arsenal FC.'),
  v('santiago-bernabeu', 'Santiago Bernabéu', 'Madrid', 'spain', ['football'], 80000, 1947, 'Home of Real Madrid.'),
  v('camp-nou', 'Camp Nou', 'Barcelona', 'spain', ['football'], null, 1957, 'Home of FC Barcelona, undergoing phased redevelopment.', 'Capacity varies with redevelopment phases.'),
  v('salt-lake-stadium', 'Vivekananda Yuba Bharati Krirangan (Salt Lake Stadium)', 'Kolkata', 'india', ['football'], 68000, 1984, 'A major football stadium in Kolkata used by Mohun Bagan Super Giant.'),
  v('wimbledon-centre-court', 'Centre Court, Wimbledon', 'London', 'england', ['tennis'], 15000, 1922, 'The principal court of The Championships, Wimbledon.'),
  v('silverstone', 'Silverstone Circuit', 'Silverstone', 'england', ['formula-1'], null, 1948, 'Host of the first Formula One World Championship race in 1950.', 'Capacity varies by event.'),
  v('crypto-com-arena', 'Crypto.com Arena', 'Los Angeles', 'united-states', ['basketball'], 19000, 1999, 'Home arena of the Los Angeles Lakers.'),
  v('td-garden', 'TD Garden', 'Boston', 'united-states', ['basketball', 'ice-hockey'], 19156, 1995, 'Home arena of the Boston Celtics.'),
];
