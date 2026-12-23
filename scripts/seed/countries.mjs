// [id, name, code, region, hue, overview, associations[[name, sportId]], majorSports[]]
const rows = [
  ['india', 'India', 'IND', 'Asia', 28, 'Cricket is India\'s most popular sport, followed by football and kabaddi, with field hockey and badminton next. India hosts the Indian Premier League.',
    [['Board of Control for Cricket in India (BCCI)', 'cricket'], ['All India Football Federation (AIFF)', 'football'], ['Hockey India', 'field-hockey'], ['Badminton Association of India (BAI)', 'badminton'], ['Athletics Federation of India (AFI)', 'athletics'], ['Wrestling Federation of India', 'wrestling'], ['All India Chess Federation (AICF)', 'chess'], ['Amateur Kabaddi Federation of India', 'kabaddi'], ['Kho Kho Federation of India', 'kho-kho'], ['Indian Olympic Association (IOA)', null], ['Paralympic Committee of India', null]],
    ['cricket', 'field-hockey', 'badminton', 'kabaddi', 'chess', 'athletics', 'wrestling', 'football']],
  ['united-states', 'United States', 'USA', 'North America', 215, 'American football is the most popular spectator sport in the United States; baseball, basketball, ice hockey and soccer also have large followings.',
    [['USA Basketball', 'basketball'], ['U.S. Soccer', 'football'], ['USA Track & Field', 'athletics'], ['USA Swimming', 'swimming']], ['baseball', 'basketball', 'ice-hockey', 'football']],
  ['england', 'England', 'ENG', 'Europe', 355, 'Football is England\'s most popular sport, followed by cricket, tennis and rugby. Cricket, football, rugby, hockey, tennis and badminton were all codified in England.',
    [['England and Wales Cricket Board (ECB)', 'cricket'], ['The Football Association', 'football']], ['football', 'cricket', 'rugby', 'tennis']],
  ['united-kingdom', 'Great Britain & Northern Ireland', 'GBR', 'Europe', 225, 'The United Kingdom competes at the Olympics as Great Britain and Northern Ireland (Team GB), organised by the British Olympic Association. It has been represented at every modern Games.',
    [['British Olympic Association', null]], []],
  ['australia', 'Australia', 'AUS', 'Oceania', 48, 'Sport is an important part of Australian culture. Soccer, basketball, Australian football, cricket and netball are among the most played team sports.',
    [['Cricket Australia', 'cricket'], ['Football Australia', 'football']], ['football', 'basketball', 'cricket']],
  ['argentina', 'Argentina', 'ARG', 'South America', 200, 'Football is Argentina\'s most popular sport and the men\'s team has won three World Cups. Basketball, field hockey and rugby union are other team-sport strengths.',
    [['Argentine Football Association (AFA)', 'football']], ['football', 'rugby', 'field-hockey', 'basketball']],
  ['france', 'France', 'FRA', 'Europe', 222, 'Cycling, fencing, football and handball are widely followed in France, whose men\'s football team won the World Cup in 1998 and 2018.',
    [['French Football Federation (FFF)', 'football']], ['cycling', 'fencing', 'football', 'handball']],
  ['brazil', 'Brazil', 'BRA', 'South America', 130, 'Football is Brazil\'s most popular sport; the men\'s team has won a record five World Cups. Volleyball, basketball, mixed martial arts, tennis and motor sport are also popular.',
    [['Brazilian Football Confederation (CBF)', 'football']], ['football', 'volleyball', 'basketball', 'mma', 'tennis']],
  ['germany', 'Germany', 'GER', 'Europe', 55, 'Football is Germany\'s most popular sport. The men\'s team has won four World Cups and three European Championships.',
    [['German Football Association (DFB)', 'football']], ['football']],
  ['spain', 'Spain', 'ESP', 'Europe', 12, 'Football is Spain\'s most popular sport. The men won the World Cup in 2010 and 2026 and the women in 2023; tennis, basketball, cycling and handball are also prominent.',
    [['Royal Spanish Football Federation (RFEF)', 'football']], ['football', 'tennis', 'basketball', 'handball']],
  ['italy', 'Italy', 'ITA', 'Europe', 150, 'Football is Italy\'s most popular sport; the men\'s team has won four World Cups. Basketball, volleyball and rugby are other popular team sports.',
    [['Italian Football Federation (FIGC)', 'football']], ['football', 'basketball', 'volleyball', 'rugby']],
  ['jamaica', 'Jamaica', 'JAM', 'North America', 100, 'Athletics is Jamaica\'s leading sport, with cricket and football also popular.',
    [], ['athletics', 'cricket', 'football']],
  ['kenya', 'Kenya', 'KEN', 'Africa', 5, 'Kenya has a range of traditional sports; most modern sports arrived during British colonisation.',
    [], ['athletics', 'marathon']],
  ['ethiopia', 'Ethiopia', 'ETH', 'Africa', 120, 'Football is Ethiopia\'s most popular sport, followed by athletics. The country is best known internationally for its middle- and long-distance runners.',
    [], ['football', 'athletics', 'marathon']],
  ['japan', 'Japan', 'JPN', 'Asia', 350, 'Sumo is considered Japan\'s national sport. Baseball, football, basketball, tennis and martial arts such as judo are popular.',
    [['Japan Football Association (JFA)', 'football']], ['baseball', 'football', 'basketball', 'tennis', 'judo']],
  ['china', 'China', 'CHN', 'Asia', 2, 'Basketball and football are the most popular sports in China by fan surveys; the country\'s early international success came mainly in table tennis.',
    [], ['basketball', 'football', 'table-tennis']],
  ['south-africa', 'South Africa', 'RSA', 'Africa', 145, 'Football, rugby union and cricket are South Africa\'s three most popular mainstream sports.',
    [['Cricket South Africa', 'cricket']], ['football', 'rugby', 'cricket']],
  ['new-zealand', 'New Zealand', 'NZL', 'Oceania', 195, 'Rugby union is New Zealand\'s national and most popular sport. The country also has success in cricket, sailing and motorsport.',
    [['New Zealand Cricket', 'cricket']], ['rugby', 'cricket', 'sailing']],
  ['pakistan', 'Pakistan', 'PAK', 'Asia', 140, 'Cricket is Pakistan\'s most popular sport and field hockey is the national sport; the country also has a strong record in squash.',
    [['Pakistan Cricket Board', 'cricket']], ['cricket', 'field-hockey', 'football']],
  ['sri-lanka', 'Sri Lanka', 'SRI', 'Asia', 175, 'Popular sports in Sri Lanka include cricket, rugby union, badminton and athletics. The men\'s cricket team won the 1996 World Cup.',
    [['Sri Lanka Cricket', 'cricket']], ['cricket', 'rugby', 'badminton', 'athletics']],
  ['bangladesh', 'Bangladesh', 'BAN', 'Asia', 160, 'Cricket is Bangladesh\'s most popular sport, followed by football. Ha-du-du is the national sport.',
    [['Bangladesh Cricket Board', 'cricket']], ['cricket', 'football', 'kabaddi']],
  ['west-indies', 'West Indies', 'WIN', 'North America', 340, 'The West Indies cricket team represents a group of mainly English-speaking Caribbean countries and territories. It won the Cricket World Cup in 1975 and 1979 and the T20 World Cup in 2012 and 2016.',
    [['Cricket West Indies', 'cricket']], ['cricket']],
  ['netherlands', 'Netherlands', 'NED', 'Europe', 25, 'Football is the most popular sport in the Netherlands, followed among team sports by field hockey and volleyball. Speed skating, cycling, tennis and golf are widely played.',
    [['Royal Dutch Football Association (KNVB)', 'football']], ['football', 'field-hockey', 'volleyball', 'cycling', 'tennis', 'golf']],
  ['portugal', 'Portugal', 'POR', 'Europe', 135, 'Football is Portugal\'s most popular sport; the men won UEFA Euro 2016.',
    [['Portuguese Football Federation', 'football']], ['football']],
  ['norway', 'Norway', 'NOR', 'Europe', 5, 'A Nordic country of about 5.6 million people.',
    [], []],
  ['canada', 'Canada', 'CAN', 'North America', 355, 'Ice hockey and lacrosse are Canada\'s official national sports.',
    [['Hockey Canada', 'ice-hockey']], ['ice-hockey']],
  ['croatia', 'Croatia', 'CRO', 'Europe', 215, 'Football is Croatia\'s most enduring sport; handball, basketball and water polo are other major team sports. The men reached the 2018 World Cup final.',
    [['Croatian Football Federation', 'football']], ['football', 'handball', 'basketball']],
  ['morocco', 'Morocco', 'MAR', 'Africa', 10, 'Football is Morocco\'s most popular sport; athletics, basketball and boxing are also popular.',
    [], ['football', 'athletics', 'basketball', 'boxing']],
  ['qatar', 'Qatar', 'QAT', 'Asia', 340, 'Sport in Qatar centres on football. The country hosted the 2006 Asian Games and the 2022 FIFA World Cup.',
    [], ['football']],
  ['serbia', 'Serbia', 'SRB', 'Europe', 355, 'Popular sports in Serbia include football, basketball, handball, tennis, volleyball and water polo.',
    [], ['football', 'basketball', 'handball', 'tennis', 'volleyball']],
  ['denmark', 'Denmark', 'DEN', 'Europe', 355, 'Football is Denmark\'s biggest club sport and the men won Euro 1992. Handball, cycling, sailing and badminton are also popular.',
    [], ['football', 'handball', 'cycling', 'sailing', 'badminton']],
  ['indonesia', 'Indonesia', 'INA', 'Asia', 355, 'Badminton is arguably Indonesia\'s most successful sport; football, volleyball and basketball are also popular.',
    [], ['badminton', 'football', 'volleyball', 'basketball']],
  ['switzerland', 'Switzerland', 'SUI', 'Europe', 355, 'Winter sports are enjoyed throughout Switzerland, while football and ice hockey are the most popular sports.',
    [], ['football', 'ice-hockey', 'skiing']],
  ['south-korea', 'South Korea', 'KOR', 'Asia', 225, 'Football and baseball are regarded as South Korea\'s most popular sports. Taekwondo is a martial art with Korean origins.',
    [], ['football', 'baseball', 'taekwondo']],
  ['uruguay', 'Uruguay', 'URU', 'South America', 205, 'Football is Uruguay\'s most popular sport. The country hosted and won the first World Cup in 1930 and won again in 1950.',
    [], ['football']],
  ['hungary', 'Hungary', 'HUN', 'Europe', 140, 'Hungary\'s men reached the FIFA World Cup final in 1938 and 1954.',
    [], ['football']],
  ['mexico', 'Mexico', 'MEX', 'North America', 140, 'Football is Mexico\'s most popular sport, followed by boxing. Mexico hosted the 1970 and 1986 men\'s World Cups and co-hosted in 2026.',
    [], ['football', 'boxing', 'baseball']],
];

const SOURCES = {
  "india": [
    {
      "label": "Wikipedia: Sport in India",
      "url": "https://en.wikipedia.org/wiki/Sport_in_India"
    },
    {
      "label": "Wikipedia: Board of Control for Cricket in India",
      "url": "https://en.wikipedia.org/wiki/Board_of_Control_for_Cricket_in_India"
    },
    {
      "label": "Wikipedia: All India Football Federation",
      "url": "https://en.wikipedia.org/wiki/All_India_Football_Federation"
    },
    {
      "label": "Wikipedia: Hockey India",
      "url": "https://en.wikipedia.org/wiki/Hockey_India"
    },
    {
      "label": "Wikipedia: Badminton Association of India",
      "url": "https://en.wikipedia.org/wiki/Badminton_Association_of_India"
    },
    {
      "label": "Wikipedia: Indian Athletics",
      "url": "https://en.wikipedia.org/wiki/Indian_Athletics"
    },
    {
      "label": "Wikipedia: Wrestling Federation of India",
      "url": "https://en.wikipedia.org/wiki/Wrestling_Federation_of_India"
    },
    {
      "label": "Wikipedia: All India Chess Federation",
      "url": "https://en.wikipedia.org/wiki/All_India_Chess_Federation"
    },
    {
      "label": "Wikipedia: India national kabaddi team",
      "url": "https://en.wikipedia.org/wiki/India_national_kabaddi_team"
    },
    {
      "label": "Wikipedia: Kho Kho Federation of India",
      "url": "https://en.wikipedia.org/wiki/Kho_Kho_Federation_of_India"
    },
    {
      "label": "Wikipedia: Indian Olympic Association",
      "url": "https://en.wikipedia.org/wiki/Indian_Olympic_Association"
    },
    {
      "label": "Wikipedia: Paralympic Committee of India",
      "url": "https://en.wikipedia.org/wiki/Paralympic_Committee_of_India"
    }
  ],
  "united-states": [
    {
      "label": "Wikipedia: Sports in the United States",
      "url": "https://en.wikipedia.org/wiki/Sports_in_the_United_States"
    },
    {
      "label": "Wikipedia: USA Basketball",
      "url": "https://en.wikipedia.org/wiki/USA_Basketball"
    },
    {
      "label": "Wikipedia: United States Soccer Federation",
      "url": "https://en.wikipedia.org/wiki/United_States_Soccer_Federation"
    },
    {
      "label": "Wikipedia: USA Track & Field",
      "url": "https://en.wikipedia.org/wiki/USA_Track_&_Field"
    },
    {
      "label": "Wikipedia: USA Swimming",
      "url": "https://en.wikipedia.org/wiki/USA_Swimming"
    }
  ],
  "england": [
    {
      "label": "Wikipedia: Sport in England",
      "url": "https://en.wikipedia.org/wiki/Sport_in_England"
    },
    {
      "label": "Wikipedia: England and Wales Cricket Board",
      "url": "https://en.wikipedia.org/wiki/England_and_Wales_Cricket_Board"
    },
    {
      "label": "Wikipedia: The Football Association",
      "url": "https://en.wikipedia.org/wiki/The_Football_Association"
    }
  ],
  "united-kingdom": [
    {
      "label": "Wikipedia: Great Britain at the Olympics",
      "url": "https://en.wikipedia.org/wiki/Great_Britain_at_the_Olympics"
    },
    {
      "label": "Wikipedia: British Olympic Association",
      "url": "https://en.wikipedia.org/wiki/British_Olympic_Association"
    }
  ],
  "australia": [
    {
      "label": "Wikipedia: Sport in Australia",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Australia"
    },
    {
      "label": "Wikipedia: Cricket Australia",
      "url": "https://en.wikipedia.org/wiki/Cricket_Australia"
    },
    {
      "label": "Wikipedia: Football Australia",
      "url": "https://en.wikipedia.org/wiki/Football_Australia"
    }
  ],
  "argentina": [
    {
      "label": "Wikipedia: Sport in Argentina",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Argentina"
    },
    {
      "label": "Wikipedia: Argentine Football Association",
      "url": "https://en.wikipedia.org/wiki/Argentine_Football_Association"
    }
  ],
  "france": [
    {
      "label": "Wikipedia: Sport in France",
      "url": "https://en.wikipedia.org/wiki/Sport_in_France"
    },
    {
      "label": "Wikipedia: French Football Federation",
      "url": "https://en.wikipedia.org/wiki/French_Football_Federation"
    }
  ],
  "brazil": [
    {
      "label": "Wikipedia: Sport in Brazil",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Brazil"
    },
    {
      "label": "Wikipedia: Brazilian Football Confederation",
      "url": "https://en.wikipedia.org/wiki/Brazilian_Football_Confederation"
    }
  ],
  "germany": [
    {
      "label": "Wikipedia: Sport in Germany",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Germany"
    },
    {
      "label": "Wikipedia: German Football Association",
      "url": "https://en.wikipedia.org/wiki/German_Football_Association"
    }
  ],
  "spain": [
    {
      "label": "Wikipedia: Sport in Spain",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Spain"
    },
    {
      "label": "Wikipedia: Royal Spanish Football Federation",
      "url": "https://en.wikipedia.org/wiki/Royal_Spanish_Football_Federation"
    }
  ],
  "italy": [
    {
      "label": "Wikipedia: Sport in Italy",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Italy"
    },
    {
      "label": "Wikipedia: Italian Football Federation",
      "url": "https://en.wikipedia.org/wiki/Italian_Football_Federation"
    }
  ],
  "jamaica": [
    {
      "label": "Wikipedia: Sport in Jamaica",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Jamaica"
    }
  ],
  "kenya": [
    {
      "label": "Wikipedia: Sport in Kenya",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Kenya"
    }
  ],
  "ethiopia": [
    {
      "label": "Wikipedia: Sport in Ethiopia",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Ethiopia"
    }
  ],
  "japan": [
    {
      "label": "Wikipedia: Sports in Japan",
      "url": "https://en.wikipedia.org/wiki/Sports_in_Japan"
    },
    {
      "label": "Wikipedia: Japan Football Association",
      "url": "https://en.wikipedia.org/wiki/Japan_Football_Association"
    }
  ],
  "china": [
    {
      "label": "Wikipedia: Sport in China",
      "url": "https://en.wikipedia.org/wiki/Sport_in_China"
    }
  ],
  "south-africa": [
    {
      "label": "Wikipedia: Sport in South Africa",
      "url": "https://en.wikipedia.org/wiki/Sport_in_South_Africa"
    },
    {
      "label": "Wikipedia: Cricket South Africa",
      "url": "https://en.wikipedia.org/wiki/Cricket_South_Africa"
    }
  ],
  "new-zealand": [
    {
      "label": "Wikipedia: Sport in New Zealand",
      "url": "https://en.wikipedia.org/wiki/Sport_in_New_Zealand"
    },
    {
      "label": "Wikipedia: New Zealand Cricket",
      "url": "https://en.wikipedia.org/wiki/New_Zealand_Cricket"
    }
  ],
  "pakistan": [
    {
      "label": "Wikipedia: Sport in Pakistan",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Pakistan"
    },
    {
      "label": "Wikipedia: Pakistan Cricket Board",
      "url": "https://en.wikipedia.org/wiki/Pakistan_Cricket_Board"
    }
  ],
  "sri-lanka": [
    {
      "label": "Wikipedia: Sport in Sri Lanka",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Sri_Lanka"
    },
    {
      "label": "Wikipedia: Sri Lanka Cricket",
      "url": "https://en.wikipedia.org/wiki/Sri_Lanka_Cricket"
    }
  ],
  "bangladesh": [
    {
      "label": "Wikipedia: Sport in Bangladesh",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Bangladesh"
    },
    {
      "label": "Wikipedia: Bangladesh Cricket Board",
      "url": "https://en.wikipedia.org/wiki/Bangladesh_Cricket_Board"
    }
  ],
  "west-indies": [
    {
      "label": "Wikipedia: West Indies cricket team",
      "url": "https://en.wikipedia.org/wiki/West_Indies_cricket_team"
    },
    {
      "label": "Wikipedia: Cricket West Indies",
      "url": "https://en.wikipedia.org/wiki/Cricket_West_Indies"
    }
  ],
  "netherlands": [
    {
      "label": "Wikipedia: Sport in the Netherlands",
      "url": "https://en.wikipedia.org/wiki/Sport_in_the_Netherlands"
    },
    {
      "label": "Wikipedia: Royal Dutch Football Association",
      "url": "https://en.wikipedia.org/wiki/Royal_Dutch_Football_Association"
    }
  ],
  "portugal": [
    {
      "label": "Wikipedia: Sport in Portugal",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Portugal"
    },
    {
      "label": "Wikipedia: Portuguese Football Federation",
      "url": "https://en.wikipedia.org/wiki/Portuguese_Football_Federation"
    }
  ],
  "norway": [
    {
      "label": "Wikipedia: Sport in Norway",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Norway"
    }
  ],
  "canada": [
    {
      "label": "Wikipedia: Sports in Canada",
      "url": "https://en.wikipedia.org/wiki/Sports_in_Canada"
    },
    {
      "label": "Wikipedia: Hockey Canada",
      "url": "https://en.wikipedia.org/wiki/Hockey_Canada"
    }
  ],
  "croatia": [
    {
      "label": "Wikipedia: Sport in Croatia",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Croatia"
    },
    {
      "label": "Wikipedia: Croatian Football Federation",
      "url": "https://en.wikipedia.org/wiki/Croatian_Football_Federation"
    }
  ],
  "morocco": [
    {
      "label": "Wikipedia: Sport in Morocco",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Morocco"
    }
  ],
  "qatar": [
    {
      "label": "Wikipedia: Sport in Qatar",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Qatar"
    }
  ],
  "serbia": [
    {
      "label": "Wikipedia: Sport in Serbia",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Serbia"
    }
  ],
  "denmark": [
    {
      "label": "Wikipedia: Sport in Denmark",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Denmark"
    }
  ],
  "indonesia": [
    {
      "label": "Wikipedia: Sports in Indonesia",
      "url": "https://en.wikipedia.org/wiki/Sports_in_Indonesia"
    }
  ],
  "switzerland": [
    {
      "label": "Wikipedia: Sport in Switzerland",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Switzerland"
    }
  ],
  "south-korea": [
    {
      "label": "Wikipedia: Sport in South Korea",
      "url": "https://en.wikipedia.org/wiki/Sport_in_South_Korea"
    }
  ],
  "uruguay": [
    {
      "label": "Wikipedia: Sport in Uruguay",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Uruguay"
    }
  ],
  "hungary": [
    {
      "label": "Wikipedia: List of FIFA World Cup finals",
      "url": "https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_finals"
    }
  ],
  "mexico": [
    {
      "label": "Wikipedia: Sport in Mexico",
      "url": "https://en.wikipedia.org/wiki/Sport_in_Mexico"
    }
  ]
};

export const countries = rows.map(([id, name, code, region, hue, overview, assoc, majorSports]) => ({
  id,
  name,
  code,
  region,
  hue,
  sportsOverview: overview,
  associations: assoc.map(([n, sportId]) => ({ name: n, sportId })),
  majorSportIds: majorSports,
  dataStatus: 'reference',
  sources: SOURCES[id],
  lastVerified: '2026-12-23',
}));
