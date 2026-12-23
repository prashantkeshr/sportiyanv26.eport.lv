import { slug } from './common.mjs';

const CAT_HUE = { major: 155, motorsport: 12, combat: 350, individual: 205, regional: 38, adaptive: 270 };

// [id, name, category, layout, icon, tagline, description, rules[], format, gov, govUrl, aliases[]]
const rows = [
  // ---------------- MAJOR ----------------
  ['cricket', 'Cricket', 'major', 'cricket', 'Target', 'A bat-and-ball game of patience, power and pace.',
    'Cricket returns to the Olympics at Los Angeles 2028. It is played between two teams of eleven, alternating between batting and fielding. It is contested in Test, One Day International and Twenty20 formats.',
    ['A batting side tries to score runs while the fielding side tries to take ten wickets or bowl out the innings.', 'An over is six legal deliveries bowled from one end by a single bowler.', 'Test matches allow two innings per side over up to five days; limited-overs formats restrict each innings to a fixed number of overs.', 'The side with more runs, once all innings are complete, wins the match.'],
    'Test (up to 5 days), ODI (50 overs a side), T20 (20 overs a side), plus domestic and franchise formats.', 'International Cricket Council (ICC)', 'https://www.icc-cricket.com', ['cric', 'test cricket', 't20', 'odi']],
  ['football', 'Football', 'major', 'football', 'Goal', 'The world game, played in more countries than any other.',
    'Association football (soccer) is contested by two teams of eleven who try to put a ball into the opposing goal without using their hands or arms. It has the largest global audience of any sport, from the FIFA World Cup to community leagues.',
    ['Two teams of eleven play two 45-minute halves plus stoppage time.', 'Only the goalkeeper may handle the ball inside their own penalty area.', 'A player is in an offside position if nearer to the opponents\' goal line than both the ball and the second-last opponent, when involved in active play.', 'Knockout matches level after extra time are settled by a penalty shootout.'],
    'League seasons, cup knockouts, group-plus-knockout tournaments and two-leg ties.', 'FIFA', 'https://www.fifa.com', ['soccer', 'association football']],
  ['basketball', 'Basketball', 'major', 'basketball', 'CircleDot', 'Fast, vertical and decided by possessions.',
    'Basketball pits two teams of five against each other on a rectangular court, scoring by shooting a ball through a raised hoop. It spans the NBA, EuroLeague, national leagues and FIBA international tournaments, plus the 3x3 variant.',
    ['Field goals count two points, or three from beyond the arc; free throws count one.', 'Players must dribble while moving with the ball.', 'Matches are divided into four quarters (10 minutes in FIBA play, 12 in the NBA).', 'Tied games continue in five-minute overtime periods.'],
    'Four quarters, regular season plus playoffs in leagues; group and knockout stages in FIBA events.', 'FIBA', 'https://www.fiba.basketball', ['hoops', 'nba']],
  ['tennis', 'Tennis', 'major', 'tennis', 'Circle', 'One-on-one endurance on grass, clay and hard court.',
    'Tennis is played singly or in doubles across a net. Its year is organised around the four Grand Slams, the ATP and WTA tours and team events such as the Davis Cup and Billie Jean King Cup.',
    ['A game is won by the first player to four points with a two-point margin (0, 15, 30, 40, game).', 'A set is typically first to six games with a two-game margin, with a tiebreak at six-all in most events.', 'Men\'s Grand Slam matches are best of five sets; most other matches are best of three.', 'The ball must land inside the lines of the opponent\'s court after crossing the net.'],
    'Knockout draws of 32, 64 or 128 players; round-robin stages in some tour finals.', 'World Tennis (formerly the International Tennis Federation)', 'https://www.world.tennis', ['lawn tennis']],
  ['badminton', 'Badminton', 'major', 'generic', 'Feather', 'The fastest racket sport, measured in shuttle speed and court craft.',
    'Badminton is played with a feathered shuttlecock over a high net, in singles and doubles.',
    ['Rallies are won by landing the shuttle in the opponent\'s court or forcing a fault.', 'Matches are best of three games to 21 points, with a two-point lead needed up to a cap of 30.', 'A point is scored on every rally (rally scoring).', 'At the instant of the serve, the whole shuttle must be below 1.15 metres.'],
    'BWF World Tour events, team championships and multi-sport competitions.', 'Badminton World Federation (BWF)', 'https://bwfbadminton.com', ['shuttle']],
  ['field-hockey', 'Hockey (Field)', 'major', 'generic', 'Sword', 'Skill, speed and short corners on an artificial pitch.',
    'Field hockey is a stick-and-ball team sport of eleven a side played on a synthetic pitch. The International Hockey Federation (FIH) runs its major international tournaments.',
    ['Goals may only be scored from inside the shooting circle.', 'Players may not use their feet or raised stick to play the ball dangerously.', 'Matches consist of four 15-minute quarters.', 'Penalty corners are awarded for defensive fouls inside the circle.'],
    'Round-robin pools and knockouts in World Cups and Olympics; domestic leagues in many countries.', 'International Hockey Federation (FIH)', 'https://www.fih.hockey', ['hockey', 'field hockey']],
  ['ice-hockey', 'Hockey (Ice)', 'major', 'generic', 'Snowflake', 'Collision speed on a sheet of ice.',
    'Ice hockey is a fast contact sport played on skates between teams of six. The NHL, KHL and the Olympic Winter Games are its leading stages.',
    ['Three 20-minute periods are played; overtime rules vary by competition.', 'Players are sent to the penalty box for infractions, leaving their team short-handed.', 'Icing and offside are stoppages that keep play from stalling.', 'The puck must cross the goal line fully to count.'],
    'Regular seasons and playoffs; Olympic and IIHF world tournaments.', 'International Ice Hockey Federation (IIHF)', 'https://www.iihf.com', ['nhl']],
  ['volleyball', 'Volleyball', 'major', 'generic', 'Volleyball', 'Rally-point drama at the net.',
    'Volleyball is played by two teams of six separated by a high net, with beach volleyball played in pairs.',
    ['A team may touch the ball up to three times before returning it.', 'Matches are best of five sets; sets are played to 25 points (the fifth to 15) with a two-point margin.', 'A rally point is awarded on every ball.', 'Players rotate positions each time their team wins serve.'],
    'Pool play plus knockouts; league seasons such as the Volleyball Nations League.', 'International Volleyball Federation (FIVB)', 'https://www.fivb.com', ['beach volleyball']],
  ['rugby', 'Rugby', 'major', 'generic', 'Shield', 'Territory, contact and continuity — in union, league and sevens.',
    'Rugby covers rugby union, rugby league and rugby sevens. Union is the oldest of the international forms, with the Rugby World Cup, the Six Nations and The Rugby Championship at the top of the calendar.',
    ['The ball may be passed only sideways or backwards; it may be kicked forwards.', 'A try is worth five points in union, with a conversion adding two.', 'Union is played in two 40-minute halves between teams of fifteen.', 'Tackled players must release the ball and the tackler must release them.'],
    'Round-robin and knockout tournaments; club leagues.', 'World Rugby', 'https://www.world.rugby', ['rugby union', 'rugby league', 'sevens']],
  ['baseball', 'Baseball', 'major', 'generic', 'Dumbbell', 'A game of duels, strategy and long seasons.',
    'Baseball is played between two nine-player teams across nine innings. Major League Baseball, Nippon Professional Baseball and the World Baseball Classic are central to the sport.',
    ['The batting team tries to hit and run the bases; the fielding team tries to record three outs per half-inning.', 'A strike is recorded for a swing and miss or a pitch in the strike zone that is not swung at.', 'Nine innings decide the game, with extra innings if tied.', 'A run scores when a runner touches all four bases.'],
    '162-game MLB seasons plus postseason; international tournaments.', 'World Baseball Softball Confederation (WBSC)', 'https://www.wbsc.org', ['mlb']],
  ['softball', 'Softball', 'major', 'generic', 'CircleDashed', 'Baseball\'s faster-paced cousin with underhand pitching.',
    'Softball uses a larger ball and a smaller diamond than baseball, with underhand pitching. It is on the programme for the 2028 Olympics.',
    ['Pitches are delivered underhand.', 'Games are typically seven innings.', 'Fast-pitch is the Olympic form.', 'Pitching is underarm in both fast-pitch and slow-pitch forms.'],
    'Pool play and knockouts at world championships.', 'World Baseball Softball Confederation (WBSC)', 'https://www.wbsc.org', []],
  ['golf', 'Golf', 'major', 'generic', 'Flag', 'Lowest score wins over 72 holes of strategy.',
    'Golf is played on courses of 18 holes, with the aim of completing each in the fewest strokes. Professional golf is organised around the four men\'s majors, four women\'s majors, the Ryder and Solheim Cups and global tours.',
    ['Players count the strokes taken to put the ball in each hole.', 'Stroke-play events add scores across typically four rounds; match play is decided hole by hole.', 'Par is the expected number of strokes for a hole.', 'Penalty strokes are added for rule breaches.'],
    'Four-round stroke play with cuts after two rounds; team match-play formats such as the Ryder Cup.', 'The R&A / USGA (rules); tours govern competitions', 'https://www.randa.org', ['pga']],
  ['table-tennis', 'Table Tennis', 'major', 'generic', 'Ping', 'Millisecond reactions and spin at the table.',
    'Table tennis is a racket sport played across a small table at extreme speed.',
    ['Games are played to 11 points with a two-point margin.', 'Matches are usually best of five or seven games.', 'Service must be tossed at least 16 cm and struck behind the end line.', 'Players alternate two serves each.'],
    'Knockout draws; team events with singles and doubles rubbers.', 'International Table Tennis Federation (ITTF)', 'https://www.ittf.com', ['ping pong', 'tt']],
  ['handball', 'Handball', 'major', 'generic', 'Hand', 'Seven-a-side speed, throws and aerial finishes.',
    'Handball is a high-scoring indoor team sport in which players pass and throw a ball into a goal.',
    ['Teams have six court players and a goalkeeper.', 'Players may hold the ball for three seconds and take three steps before passing, shooting or dribbling.', 'Matches are two 30-minute halves.', 'Entering the goal area is only allowed to the goalkeeper.'],
    'Group stages followed by knockouts.', 'International Handball Federation (IHF)', 'https://www.ihf.info', []],

  // ---------------- MOTORSPORT ----------------
  ['formula-1', 'Formula 1', 'motorsport', 'motorsport', 'Gauge', 'The pinnacle of single-seater racing.',
    'Formula 1 is the FIA Formula One World Championship, contested by constructors and drivers across a global calendar of Grands Prix. The first world championship season ran in 1950.',
    ['Points are awarded to finishers in the top positions of each Grand Prix according to the current regulations.', 'Two championships are decided each year: Drivers\' and Constructors\'.', 'Race weekends include practice, qualifying and a race; some weekends add a sprint.', 'Tyre, fuel and technical regulations evolve; always consult the FIA for the current rules.'],
    'A season of Grands Prix; drivers\' and constructors\' titles.', 'FIA', 'https://www.fia.com', ['f1', 'grand prix', 'formula one']],
  ['motogp', 'MotoGP', 'motorsport', 'motorsport', 'Bike', 'Prototype motorcycles at the limits of grip.',
    'MotoGP is the premier class of motorcycle road racing, organised under the FIM, with Moto2 and Moto3 as feeder classes.',
    ['Races are run to a fixed number of laps.', 'Points are awarded to top finishers; riders\' and teams\' titles are decided.', 'Sprint races are run on Saturdays in recent seasons.', 'Rules evolve; consult the organiser for the current season.'],
    'Annual world championship of Grands Prix.', 'FIM', 'https://www.fim-moto.com', ['moto gp']],
  ['rally', 'Rally', 'motorsport', 'motorsport', 'Route', 'Time trials on gravel, tarmac and snow.',
    'Rallying is staged on closed special stages on public or private roads, with crews timed individually. The World Rally Championship is its leading series.',
    ['A driver and co-driver complete timed special stages against the clock.', 'Cumulative stage time decides the order.', 'Road sections link the stages and must be completed within time controls.', 'Notes read by the co-driver guide the crew through unseen corners.'],
    'Multi-day events combining many stages.', 'FIA', 'https://www.fia.com', ['wrc']],
  ['endurance-racing', 'Endurance Racing', 'motorsport', 'motorsport', 'Timer', 'Teams, shared drivers and races measured in hours.',
    'Endurance racing includes the 24 Hours of Le Mans and the FIA World Endurance Championship, where drivers share cars across long races.',
    ['Teams of drivers share a car over fixed durations such as 6, 12 or 24 hours.', 'The car completing the most distance in the time wins.', 'Multiple classes race simultaneously.', 'Pit stops cover fuel, tyres and driver changes.'],
    'Fixed-duration races.', 'FIA / ACO', 'https://www.fia.com', ['le mans', 'wec']],
  ['nascar', 'NASCAR', 'motorsport', 'motorsport', 'Flag', 'Stock-car racing, mostly on ovals.',
    'NASCAR is a US stock-car racing organisation whose top series runs a season of races across oval, road and street circuits.',
    ['Races are run to a set number of laps or distance.', 'Points are awarded for finishing positions in races and stages.', 'A playoff format determines the champion.', 'Cautions bunch the field and can reshape races.'],
    'Season plus playoffs.', 'NASCAR', 'https://www.nascar.com', []],

  // ---------------- COMBAT ----------------
  ['boxing', 'Boxing', 'combat', 'generic', 'Swords', 'The sweet science, judged round by round.',
    'Boxing is a combat sport of punching governed by weight classes. Professional titles are sanctioned by several organisations, while amateur boxing features at the Olympics.',
    ['Bouts are fought in rounds; professionals typically fight up to 12.', 'A bout ends by knockout, technical stoppage, disqualification or decision.', 'Judges score each round using the 10-point must system.', 'Fighters compete within weight classes.'],
    'Weight-class championships and tournaments.', 'Multiple sanctioning bodies (WBC, WBA, IBF, WBO) and World Boxing', null, []],
  ['mma', 'Mixed Martial Arts', 'combat', 'generic', 'Swords', 'Striking, grappling and the ground game combined.',
    'MMA blends striking and grappling disciplines. Promotions such as the UFC, ONE and PFL run weight-class divisions and championships.',
    ['Bouts are fought in rounds of five minutes; title fights usually run five rounds.', 'Wins come by knockout, submission, stoppage or decision.', 'Fouls such as eye pokes and groin strikes are prohibited.', 'Unified rules are widely adopted.'],
    'Promotion-based cards and rankings.', 'Promotion-based (no single global federation)', null, ['ufc', 'cage fighting']],
  ['wrestling', 'Wrestling', 'combat', 'generic', 'Swords', 'Freestyle and Greco-Roman on the mat.',
    'Olympic wrestling consists of freestyle and Greco-Roman styles, with women competing in freestyle.',
    ['Points are scored by takedowns, exposures and reversals.', 'A fall (pin) ends the bout immediately.', 'Bouts are two periods of three minutes.', 'Competitors are grouped by weight classes.'],
    'Knockout brackets with repechage.', 'United World Wrestling (UWW)', 'https://uww.org', ['kushti']],
  ['judo', 'Judo', 'combat', 'generic', 'Swords', 'Throws, holds and control.',
    'Judo is a Japanese grappling sport whose goal is to throw an opponent to the ground, immobilise them or force submission.',
    ['An ippon wins the contest outright.', 'Scores come from throws, hold-downs, chokes and armlocks.', 'Tied contests are settled by golden score.', 'Athletes compete in weight categories.'],
    'Knockout brackets with repechage.', 'International Judo Federation (IJF)', 'https://www.ijf.org', []],
  ['taekwondo', 'Taekwondo', 'combat', 'generic', 'Swords', 'Dynamic kicking with scoring electronics.',
    'Taekwondo is a Korean martial art in which Olympic competition emphasises kicks and punches scored via electronic protectors.',
    ['Points are awarded for valid strikes to the trunk and head.', 'Bouts are three two-minute rounds.', 'Athletes compete by weight category.', 'Video replay can review scoring decisions.'],
    'Knockout draws.', 'World Taekwondo', 'https://www.worldtaekwondo.org', []],
  ['karate', 'Karate', 'combat', 'generic', 'Swords', 'Kata and kumite.',
    'Karate competition has two forms: kata (judged solo forms) and kumite (sparring). It made its Olympic debut in Tokyo 2020.',
    ['Kata is scored on technical and athletic performance.', 'Kumite points are awarded for controlled strikes to valid targets.', 'Bouts have set durations.', 'Weight categories apply to kumite.'],
    'Pool and knockout structures.', 'World Karate Federation (WKF)', 'https://www.wkf.net', []],
  ['fencing', 'Fencing', 'combat', 'generic', 'Swords', 'Three weapons, precise touches.',
    'Fencing is contested with the foil, épée and sabre, each with different target areas and priority rules.',
    ['A touch is scored when the weapon hits a valid target area.', 'Bouts are first to 15 touches in direct elimination.', 'Foil and sabre use right-of-way rules.', 'Épée has no priority rule.'],
    'Pool stage then direct elimination.', 'International Fencing Federation (FIE)', 'https://fie.org', []],

  // ---------------- INDIVIDUAL ----------------
  ['athletics', 'Athletics', 'individual', 'generic', 'Footprints', 'Track, field and road: running, jumping and throwing.',
    'Athletics is the foundation sport of the Olympic Games, covering sprints, middle and long-distance running, hurdles, jumps, throws, relays and combined events.',
    ['Track events are won by the fastest time.', 'Field events are won by the greatest distance or height.', 'Combined events (decathlon, heptathlon) award points across disciplines.', 'Records are ratified only under defined conditions.'],
    'Heats, semi-finals and finals; field events with qualification.', 'World Athletics', 'https://worldathletics.org', ['track and field', 'track & field']],
  ['marathon', 'Marathon', 'individual', 'generic', 'Footprints', 'The 42.195 km test of endurance.',
    'The marathon is a road race of 42.195 kilometres. The World Marathon Majors in Tokyo, Boston, London, Berlin, Chicago, New York, Sydney and Cape Town anchor the calendar.',
    ['The distance is exactly 42.195 km.', 'The first to cross the line wins; times are chip-recorded.', 'Course certification governs record eligibility.', 'Pacemaker rules vary by event.'],
    'Mass-participation road races with an elite field.', 'World Athletics', 'https://worldathletics.org', ['42k']],
  ['swimming', 'Swimming', 'individual', 'generic', 'Waves', 'Strokes measured in hundredths of a second.',
    'Competitive swimming covers freestyle, backstroke, breaststroke, butterfly and individual medley, with relays and open water events.',
    ['Races are timed by touchpads.', 'Each stroke has defined technique rules.', 'Heats, semi-finals and finals determine medallists.', 'Pools are 25 m (short course) or 50 m (long course).'],
    'Heats to finals.', 'World Aquatics', 'https://www.worldaquatics.com', []],
  ['gymnastics', 'Gymnastics', 'individual', 'generic', 'Medal', 'Artistic, rhythmic and trampoline disciplines.',
    'Gymnastics encompasses artistic, rhythmic, trampoline, acrobatic and aerobic disciplines. Artistic gymnastics events include vault, floor, beam and bars.',
    ['Scores combine difficulty and execution.', 'Apparatus events are judged by panels.', 'All-around titles sum scores across apparatus.', 'Penalties apply for deviations.'],
    'Qualification, finals and team events.', 'World Gymnastics (formerly FIG)', 'https://www.gymnastics.sport', []],
  ['weightlifting', 'Weightlifting', 'individual', 'generic', 'Dumbbell', 'Snatch and clean & jerk.',
    'Olympic weightlifting contests the snatch and the clean and jerk; the best successful lift in each is added to give a total.',
    ['Three attempts are allowed in each lift.', 'The total is the sum of the best snatch and best clean and jerk.', 'Athletes compete in bodyweight categories.', 'The snatch is contested before the clean and jerk.'],
    'Single-session events per category.', 'International Weightlifting Federation (IWF)', 'https://iwf.sport', []],
  ['cycling', 'Cycling', 'individual', 'generic', 'Bike', 'Road, track, mountain bike and BMX.',
    'Cycling spans road racing, track, BMX and mountain biking. The Grand Tours — Tour de France, Giro d\'Italia and Vuelta a España — are the best-known road events.',
    ['Road races are won by the first rider across the line.', 'Stage races combine times across stages.', 'Track events use velodromes and points systems.', 'Equipment regulation is managed by the UCI.'],
    'One-day classics, stage races, track championships.', 'Union Cycliste Internationale (UCI)', 'https://www.uci.org', []],
  ['triathlon', 'Triathlon', 'individual', 'generic', 'Timer', 'Swim, bike, run.',
    'Triathlon combines swimming, cycling and running in a single continuous race, with distances from sprint to Ironman.',
    ['Athletes swim, cycle and run in that order.', 'Transitions count towards total time.', 'Drafting rules differ by format.', 'Olympic distance: 1.5 km swim, 40 km bike, 10 km run.'],
    'Single races and series.', 'World Triathlon', 'https://www.triathlon.org', []],
  ['rowing', 'Rowing', 'individual', 'generic', 'Waves', 'Boats, rhythm and relentless power.',
    'Rowing is contested over a 2,000 m course in sculls (two oars each) and sweep boats (one oar each).',
    ['Boats race to the line over 2,000 m.', 'Heats feed repechage, semi-finals and finals.', 'Crews may include a coxswain.', 'Lightweight events exist in some championships.'],
    'Heats and finals.', 'World Rowing', 'https://worldrowing.com', []],
  ['archery', 'Archery', 'individual', 'generic', 'Crosshair', 'Precision at 70 metres.',
    'Archery tests precision with a recurve or compound bow. Olympic competition uses recurve at 70 m.',
    ['Rankings round seeds the bracket.', 'Matches are set-based in recurve and cumulative in compound.', 'Each arrow scores up to 10 points.', 'Team and mixed team events exist.'],
    'Ranking round then elimination.', 'World Archery', 'https://worldarchery.sport', []],
  ['shooting', 'Shooting', 'individual', 'generic', 'Crosshair', 'Rifle, pistol and shotgun disciplines.',
    'Shooting sports test accuracy using rifles, pistols and shotguns. Decimal scoring decides finals in rifle and pistol events.',
    ['Qualification cuts the field to a final.', 'Final shots are scored in tenths.', 'Shotgun events score clay hits.', 'Equipment is regulated by ISSF rules.'],
    'Qualification and final rounds.', 'ISSF', 'https://www.issf-sports.org', []],
  ['diving', 'Diving', 'individual', 'generic', 'Waves', 'Springboard and platform artistry.',
    'Diving events include springboard and platform, individual and synchronised, scored by judges for execution multiplied by difficulty.',
    ['Each dive has a degree of difficulty.', 'Judges score execution out of ten.', 'Scores are totalled across dives.', 'Synchronised events judge both divers.'],
    'Preliminary, semi-final and final.', 'World Aquatics', 'https://www.worldaquatics.com', []],
  ['equestrian', 'Equestrian', 'individual', 'generic', 'Trophy', 'Dressage, eventing and jumping.',
    'Equestrian sport involves horse and rider pairs across dressage, eventing and show jumping.',
    ['Dressage is scored by judges.', 'Jumping penalises knockdowns and time faults.', 'Eventing combines three phases.', 'Men and women compete together.'],
    'Qualifying, team and individual finals.', 'FEI', 'https://www.fei.org', []],
  ['sailing', 'Sailing', 'individual', 'generic', 'Sailboat', 'Wind, tactics and boat speed.',
    'Sailing regattas are decided over multiple races by low-point scoring, in dinghy, windsurfing and foiling classes.',
    ['Points equal finishing position; lowest total wins.', 'Courses are laid relative to the wind.', 'Right-of-way rules govern encounters.'],
    'Fleet racing series.', 'World Sailing', 'https://www.sailing.org', []],
  ['skateboarding', 'Skateboarding', 'individual', 'generic', 'Zap', 'Street and park, judged on style and difficulty.',
    'Skateboarding made its Olympic debut in Tokyo 2020 in street and park disciplines.',
    ['Runs and tricks are scored by judges.', 'Street uses stairs and rails; park uses bowls.', 'Best-trick formats reward risk.', 'Qualification precedes finals.'],
    'Runs and best-trick finals.', 'World Skate', 'https://www.worldskate.org', []],
  ['surfing', 'Surfing', 'individual', 'generic', 'Waves', 'Waves ridden and judged.',
    'Surfing competition scores the best waves in a heat on commitment, difficulty, variety and speed.',
    ['Surfers catch waves within a heat window.', 'Priority governs wave selection.', 'Conditions determine schedule.'],
    'Heat-based elimination.', 'International Surfing Association (ISA) and professional tours', 'https://isasurf.org', []],
  ['skiing', 'Skiing', 'individual', 'generic', 'Snowflake', 'Alpine, Nordic and freestyle.',
    'Skiing competitions include alpine downhill, slalom, cross-country, ski jumping and freestyle.',
    ['Alpine events are timed through gates.', 'Cross-country races are timed over distance.', 'Ski jumping combines distance and style.', 'Freestyle events are judged.'],
    'World Cup circuits and championships.', 'International Ski and Snowboard Federation (FIS)', 'https://www.fis-ski.com', []],
  ['snowboarding', 'Snowboarding', 'individual', 'generic', 'Snowflake', 'Halfpipe, slopestyle and boardercross.',
    'Snowboarding includes freestyle events judged on tricks and race events such as boardercross.',
    ['Freestyle runs are scored by judges.', 'Boardercross is raced head to head.', 'Qualification precedes finals.', 'Parallel events are timed.'],
    'World Cup and Olympic formats.', 'FIS', 'https://www.fis-ski.com', []],
  ['figure-skating', 'Figure Skating', 'individual', 'generic', 'Snowflake', 'Jumps, spins and choreography on ice.',
    'Figure skating disciplines are singles, pairs, ice dance and team events, scored on technical and component elements.',
    ['A technical panel assigns base values to elements.', 'Judges score execution.', 'Components assess skating skills and presentation.', 'Short and free programs combine for the total.'],
    'Short program and free skate.', 'International Skating Union (ISU)', 'https://www.isu.org', []],

  // ---------------- REGIONAL ----------------
  ['kabaddi', 'Kabaddi', 'regional', 'generic', 'Users', 'A South Asian contact sport of raids and tackles.',
    'Kabaddi is a team contact sport originating in South Asia. A raider enters the opposing half, tags defenders and returns to their own half in a single breath while chanting. The Pro Kabaddi League began in 2014.',
    ['A raider scores points by touching defenders and returning safely.', 'Defenders score by stopping the raider.', 'Players tackled are out until teammates score.'],
    'League and playoff formats; Asian Games and world championships.', 'International Kabaddi Federation (IKF)', null, ['pro kabaddi']],
  ['kho-kho', 'Kho-Kho', 'regional', 'generic', 'Users', 'A tag game of chasers and runners.',
    'Kho-kho is a traditional Indian tag sport in which chasers pursue runners across a rectangular field.',
    ['A chasing team tries to tag runners within a time limit.', 'Chasers sit in alternating directions and must obey rules about turns.', 'Matches consist of two turns each of chasing and defending.', 'Points are awarded per dismissal.'],
    'Turn-based innings.', 'International Kho Kho Federation', null, []],
  ['esports', 'Esports', 'regional', 'generic', 'Gamepad2', 'Organised competitive video gaming.',
    'Esports covers organised competitions in video games across genres, with publisher-run leagues and international tournaments.',
    ['Rules are set by the game publisher or event organiser.', 'Matches are best-of series.', 'Tournaments often use group and bracket stages.', 'Patches change competitive balance.'],
    'League seasons and international events.', 'Publishers and event organisers (no single governing body)', null, ['gaming']],
  ['chess', 'Chess', 'regional', 'generic', 'Crown', 'Sixty-four squares, endless depth.',
    'Chess is a two-player strategy game with a deep competitive circuit, from the World Championship to Olympiads and elite tournaments.',
    ['Players alternate moves; White moves first.', 'Checkmate wins; draws arise by stalemate, repetition, agreement and other rules.', 'Time controls include classical, rapid and blitz.', 'Elo-style ratings measure strength.'],
    'Round-robin, Swiss and knockout events.', 'FIDE', 'https://www.fide.com', ['shatranj']],
  ['sepak-takraw', 'Sepak Takraw', 'regional', 'generic', 'Users', 'Kick volleyball with acrobatic finishes.',
    'Sepak takraw is a Southeast Asian sport similar to volleyball in which players use their feet, knees, chest and head to send a rattan ball over a net.',
    ['Teams of three, called regus.', 'Hands and arms may not be used.', 'Sets are played to 21 points.', 'Contested at the Asian Games.'],
    'Group and knockout stages.', 'International Sepaktakraw Federation (ISTAF)', null, []],
  ['mallakhamb', 'Mallakhamb', 'regional', 'generic', 'Users', 'Gymnastics on a vertical pole or rope.',
    'Mallakhamb is a traditional Indian sport in which athletes perform aerial yoga and gymnastics on a vertical wooden pole, hanging rope or cane.',
    ['Athletes perform poses, holds and dismounts.', 'Scoring rewards difficulty and execution.', 'Pole, rope and hanging forms exist.', 'It is a state sport of Madhya Pradesh.'],
    'Judged competitions.', 'Mallakhamb Federation', null, []],
  ['carrom', 'Carrom', 'regional', 'generic', 'Disc3', 'A tabletop flicking game popular across South Asia.',
    'Carrom is played on a square board where players flick a striker to pocket their coloured discs.',
    ['Players pocket their discs, then the queen, covered.', 'Fouls cost a disc.', 'Boards are decided by points.', 'Singles and doubles are played.'],
    'Knockout events.', 'International Carrom Federation', 'http://www.icfcarrom.com', []],

  // ---------------- ADAPTIVE ----------------
  ['para-athletics', 'Para Athletics', 'adaptive', 'generic', 'Footprints', 'Track and field with classification-based fairness.',
    'Para athletics provides track and field events for athletes with physical, vision or intellectual impairments, organised by classification.',
    ['Athletes compete within classes by impairment.', 'Events mirror athletics disciplines.', 'Prosthetics, wheelchairs and guides are regulated.', 'Results are tallied within class.'],
    'Heats and finals by class.', 'World Para Athletics (IPC)', 'https://www.paralympic.org', []],
  ['para-swimming', 'Para Swimming', 'adaptive', 'generic', 'Waves', 'Swimming with class-based categories.',
    'Para swimming offers freestyle, backstroke, breaststroke, butterfly and medley events organised by sport class.',
    ['Classes are numbered by impairment type.', 'Rules are adapted to each class.', 'Starts may be from the water or platform.', 'Heats and finals decide medals.'],
    'Heats and finals.', 'World Para Swimming (IPC)', 'https://www.paralympic.org', []],
  ['wheelchair-basketball', 'Wheelchair Basketball', 'adaptive', 'basketball', 'CircleDot', 'Basketball at wheelchair speed.',
    'Wheelchair basketball follows standard basketball rules with adaptations, including a classification point system for team balance.',
    ['Players dribble and push the chair alternately.', 'Players are given classification points from 1 to 4; a team on court may not exceed 14.', 'Contact rules are chair-specific.'],
    'Round-robin and knockouts.', 'International Wheelchair Basketball Federation (IWBF)', null, []],
  ['wheelchair-tennis', 'Wheelchair Tennis', 'adaptive', 'tennis', 'Circle', 'Tennis with a two-bounce rule.',
    'Wheelchair tennis follows standard tennis rules with the ball allowed two bounces, and is part of the Grand Slams.',
    ['The ball may bounce twice.', 'Standard court and scoring apply.', 'Quad and open divisions exist.', 'Doubles are played.'],
    'Knockout draws.', 'World Tennis (formerly the ITF)', 'https://www.world.tennis', []],
  ['goalball', 'Goalball', 'adaptive', 'generic', 'Volume2', 'A team sport played by sound.',
    'Goalball is played by athletes with a vision impairment, who wear eyeshades and track a bell-containing ball by sound.',
    ['Three players per team defend and attack.', 'The ball is rolled along the floor.', 'Silence is required during play.', 'Matches are two 12-minute halves.'],
    'Pool play and knockouts.', 'International Blind Sports Federation (IBSA)', 'http://www.ibsasport.org', []],
  ['boccia', 'Boccia', 'adaptive', 'generic', 'Circle', 'Precision ball placement from a seated position.',
    'Boccia is a Paralympic precision sport in which players throw or propel balls to land close to a target ball.',
    ['Balls are thrown, kicked or propelled via ramp.', 'Closest balls score.', 'Played over ends.', 'Open to athletes with severe impairments.'],
    'Pool play and knockouts.', 'World Boccia (formerly BISFed)', 'https://www.worldboccia.com', []],
  ['sitting-volleyball', 'Sitting Volleyball', 'adaptive', 'generic', 'Volleyball', 'Volleyball played from the floor.',
    'In sitting volleyball players must keep a part of their body in contact with the floor when playing the ball.',
    ['Six players per team.', 'A lower net and smaller court are used.', 'Rally scoring applies.', 'Blocking serves is allowed.'],
    'Pool and knockouts.', 'World ParaVolley', null, []],
  ['para-badminton', 'Para Badminton', 'adaptive', 'generic', 'Feather', 'Badminton in standing and wheelchair classes.',
    'Para badminton made its Paralympic debut at Tokyo 2020, with standing and wheelchair classes.',
    ['Classes determine court size.', 'Rally scoring to 21.', 'Classes are wheelchair, standing and short stature.', 'Doubles and mixed are played.'],
    'Knockout draws.', 'BWF', 'https://bwfbadminton.com', []],
  ['para-powerlifting', 'Para Powerlifting', 'adaptive', 'generic', 'Dumbbell', 'The bench press, judged by weight lifted.',
    'Para powerlifting is a bench-press competition for athletes with disabilities.',
    ['Three attempts to lift the greatest weight.', 'Weight classes apply.', 'Officials call the lift.'],
    'Single-session competition.', 'World Para Powerlifting (IPC)', 'https://www.paralympic.org', []],
];

const SUMMER = new Set(["cricket", "football", "basketball", "tennis", "badminton", "field-hockey", "volleyball", "rugby", "baseball", "softball", "golf", "table-tennis", "handball", "boxing", "wrestling", "judo", "taekwondo", "fencing", "athletics", "marathon", "swimming", "gymnastics", "weightlifting", "cycling", "triathlon", "rowing", "archery", "shooting", "diving", "equestrian", "sailing", "skateboarding", "surfing"]);
const WINTER = new Set(["ice-hockey", "skiing", "snowboarding", "figure-skating"]);
const PARALYMPIC = new Set(["football", "basketball", "tennis", "badminton", "ice-hockey", "volleyball", "rugby", "table-tennis", "judo", "taekwondo", "fencing", "athletics", "marathon", "swimming", "cycling", "triathlon", "rowing", "archery", "shooting", "equestrian", "skiing", "snowboarding", "para-athletics", "para-swimming", "wheelchair-basketball", "wheelchair-tennis", "goalball", "boccia", "sitting-volleyball", "para-badminton", "para-powerlifting"]);

const WIKI = {
  "cricket": {
    "label": "Wikipedia: Cricket",
    "url": "https://en.wikipedia.org/wiki/Cricket"
  },
  "football": {
    "label": "Wikipedia: Association football",
    "url": "https://en.wikipedia.org/wiki/Association_football"
  },
  "basketball": {
    "label": "Wikipedia: Basketball",
    "url": "https://en.wikipedia.org/wiki/Basketball"
  },
  "tennis": {
    "label": "Wikipedia: Tennis",
    "url": "https://en.wikipedia.org/wiki/Tennis"
  },
  "badminton": {
    "label": "Wikipedia: Badminton",
    "url": "https://en.wikipedia.org/wiki/Badminton"
  },
  "field-hockey": {
    "label": "Wikipedia: Field hockey",
    "url": "https://en.wikipedia.org/wiki/Field_hockey"
  },
  "ice-hockey": {
    "label": "Wikipedia: Ice hockey",
    "url": "https://en.wikipedia.org/wiki/Ice_hockey"
  },
  "volleyball": {
    "label": "Wikipedia: Volleyball",
    "url": "https://en.wikipedia.org/wiki/Volleyball"
  },
  "rugby": {
    "label": "Wikipedia: Rugby football",
    "url": "https://en.wikipedia.org/wiki/Rugby_football"
  },
  "baseball": {
    "label": "Wikipedia: Baseball",
    "url": "https://en.wikipedia.org/wiki/Baseball"
  },
  "softball": {
    "label": "Wikipedia: Softball",
    "url": "https://en.wikipedia.org/wiki/Softball"
  },
  "golf": {
    "label": "Wikipedia: Golf",
    "url": "https://en.wikipedia.org/wiki/Golf"
  },
  "table-tennis": {
    "label": "Wikipedia: Table tennis",
    "url": "https://en.wikipedia.org/wiki/Table_tennis"
  },
  "handball": {
    "label": "Wikipedia: Handball",
    "url": "https://en.wikipedia.org/wiki/Handball"
  },
  "formula-1": {
    "label": "Wikipedia: Formula One",
    "url": "https://en.wikipedia.org/wiki/Formula_One"
  },
  "motogp": {
    "label": "Wikipedia: Grand Prix motorcycle racing",
    "url": "https://en.wikipedia.org/wiki/Grand_Prix_motorcycle_racing"
  },
  "rally": {
    "label": "Wikipedia: Rallying",
    "url": "https://en.wikipedia.org/wiki/Rallying"
  },
  "endurance-racing": {
    "label": "Wikipedia: Endurance racing (motorsport)",
    "url": "https://en.wikipedia.org/wiki/Endurance_racing_(motorsport)"
  },
  "nascar": {
    "label": "Wikipedia: NASCAR",
    "url": "https://en.wikipedia.org/wiki/NASCAR"
  },
  "boxing": {
    "label": "Wikipedia: Boxing",
    "url": "https://en.wikipedia.org/wiki/Boxing"
  },
  "mma": {
    "label": "Wikipedia: Mixed martial arts",
    "url": "https://en.wikipedia.org/wiki/Mixed_martial_arts"
  },
  "wrestling": {
    "label": "Wikipedia: Freestyle wrestling",
    "url": "https://en.wikipedia.org/wiki/Freestyle_wrestling"
  },
  "judo": {
    "label": "Wikipedia: Judo",
    "url": "https://en.wikipedia.org/wiki/Judo"
  },
  "taekwondo": {
    "label": "Wikipedia: Taekwondo",
    "url": "https://en.wikipedia.org/wiki/Taekwondo"
  },
  "karate": {
    "label": "Wikipedia: Karate",
    "url": "https://en.wikipedia.org/wiki/Karate"
  },
  "fencing": {
    "label": "Wikipedia: Fencing",
    "url": "https://en.wikipedia.org/wiki/Fencing"
  },
  "athletics": {
    "label": "Wikipedia: Sport of athletics",
    "url": "https://en.wikipedia.org/wiki/Sport_of_athletics"
  },
  "marathon": {
    "label": "Wikipedia: Marathon",
    "url": "https://en.wikipedia.org/wiki/Marathon"
  },
  "swimming": {
    "label": "Wikipedia: Competitive swimming",
    "url": "https://en.wikipedia.org/wiki/Competitive_swimming"
  },
  "gymnastics": {
    "label": "Wikipedia: Gymnastics",
    "url": "https://en.wikipedia.org/wiki/Gymnastics"
  },
  "weightlifting": {
    "label": "Wikipedia: Olympic weightlifting",
    "url": "https://en.wikipedia.org/wiki/Olympic_weightlifting"
  },
  "cycling": {
    "label": "Wikipedia: Cycle sport",
    "url": "https://en.wikipedia.org/wiki/Cycle_sport"
  },
  "triathlon": {
    "label": "Wikipedia: Triathlon",
    "url": "https://en.wikipedia.org/wiki/Triathlon"
  },
  "rowing": {
    "label": "Wikipedia: Rowing (sport)",
    "url": "https://en.wikipedia.org/wiki/Rowing_(sport)"
  },
  "archery": {
    "label": "Wikipedia: Archery",
    "url": "https://en.wikipedia.org/wiki/Archery"
  },
  "shooting": {
    "label": "Wikipedia: International Shooting Sport Federation",
    "url": "https://en.wikipedia.org/wiki/International_Shooting_Sport_Federation"
  },
  "diving": {
    "label": "Wikipedia: Diving (sport)",
    "url": "https://en.wikipedia.org/wiki/Diving_(sport)"
  },
  "equestrian": {
    "label": "Wikipedia: Equestrianism",
    "url": "https://en.wikipedia.org/wiki/Equestrianism"
  },
  "sailing": {
    "label": "Wikipedia: Sailing (sport)",
    "url": "https://en.wikipedia.org/wiki/Sailing_(sport)"
  },
  "skateboarding": {
    "label": "Wikipedia: Skateboarding",
    "url": "https://en.wikipedia.org/wiki/Skateboarding"
  },
  "surfing": {
    "label": "Wikipedia: Surfing",
    "url": "https://en.wikipedia.org/wiki/Surfing"
  },
  "skiing": {
    "label": "Wikipedia: Skiing",
    "url": "https://en.wikipedia.org/wiki/Skiing"
  },
  "snowboarding": {
    "label": "Wikipedia: Snowboarding",
    "url": "https://en.wikipedia.org/wiki/Snowboarding"
  },
  "figure-skating": {
    "label": "Wikipedia: Figure skating",
    "url": "https://en.wikipedia.org/wiki/Figure_skating"
  },
  "kabaddi": {
    "label": "Wikipedia: Kabaddi",
    "url": "https://en.wikipedia.org/wiki/Kabaddi"
  },
  "kho-kho": {
    "label": "Wikipedia: Kho kho",
    "url": "https://en.wikipedia.org/wiki/Kho_kho"
  },
  "esports": {
    "label": "Wikipedia: Esports",
    "url": "https://en.wikipedia.org/wiki/Esports"
  },
  "chess": {
    "label": "Wikipedia: Chess",
    "url": "https://en.wikipedia.org/wiki/Chess"
  },
  "sepak-takraw": {
    "label": "Wikipedia: Sepak takraw",
    "url": "https://en.wikipedia.org/wiki/Sepak_takraw"
  },
  "mallakhamb": {
    "label": "Wikipedia: Mallakhamba",
    "url": "https://en.wikipedia.org/wiki/Mallakhamba"
  },
  "carrom": {
    "label": "Wikipedia: Carrom",
    "url": "https://en.wikipedia.org/wiki/Carrom"
  },
  "para-athletics": {
    "label": "Wikipedia: Para athletics",
    "url": "https://en.wikipedia.org/wiki/Para_athletics"
  },
  "para-swimming": {
    "label": "Wikipedia: Para swimming",
    "url": "https://en.wikipedia.org/wiki/Para_swimming"
  },
  "wheelchair-basketball": {
    "label": "Wikipedia: Wheelchair basketball",
    "url": "https://en.wikipedia.org/wiki/Wheelchair_basketball"
  },
  "wheelchair-tennis": {
    "label": "Wikipedia: Wheelchair tennis",
    "url": "https://en.wikipedia.org/wiki/Wheelchair_tennis"
  },
  "goalball": {
    "label": "Wikipedia: Goalball",
    "url": "https://en.wikipedia.org/wiki/Goalball"
  },
  "boccia": {
    "label": "Wikipedia: Boccia",
    "url": "https://en.wikipedia.org/wiki/Boccia"
  },
  "sitting-volleyball": {
    "label": "Wikipedia: Sitting volleyball",
    "url": "https://en.wikipedia.org/wiki/Sitting_volleyball"
  },
  "para-badminton": {
    "label": "Wikipedia: Para badminton",
    "url": "https://en.wikipedia.org/wiki/Para_badminton"
  },
  "para-powerlifting": {
    "label": "Wikipedia: Para powerlifting",
    "url": "https://en.wikipedia.org/wiki/Para_powerlifting"
  }
};

const GLOSSARY = {
  cricket: [
    ['Wicket', 'Both the set of three stumps and bails and the dismissal of a batter; "taking a wicket" means getting a batter out.'],
    ['Over', 'A sequence of six legal deliveries bowled by one bowler from one end.'],
    ['Maiden', 'An over in which the batting side scores no runs off the bat.'],
    ['LBW', 'Leg before wicket: a dismissal when the ball would have hit the stumps but strikes the batter\'s pad or body first, subject to conditions.'],
    ['Powerplay', 'A limited-overs phase in which fielding restrictions apply to encourage scoring.'],
    ['Net run rate', 'A tie-breaker in tournaments: the average runs per over scored minus the average conceded across the competition.'],
    ['Strike rate', 'Runs scored per 100 balls faced by a batter; or balls bowled per wicket for a bowler.'],
    ['Economy rate', 'Average runs conceded per over by a bowler.'],
    ['DLS method', 'Duckworth–Lewis–Stern: a mathematical method for setting revised targets when rain shortens a limited-overs match.'],
    ['Declaration', 'In multi-day cricket, a captain ends their side\'s innings voluntarily.'],
  ],
  football: [
    ['Offside', 'An attacking player is offside if nearer to the goal line than the ball and the second-last opponent when the ball is played to them, unless in their own half or level.'],
    ['VAR', 'Video Assistant Referee: officials who review goals, penalties, direct red cards and mistaken identity.'],
    ['Clean sheet', 'A match in which a team concedes no goals.'],
    ['Expected goals (xG)', 'A probability-based measure of shot quality; data-provider dependent.'],
    ['Set piece', 'A planned restart such as a corner, free kick or throw-in.'],
    ['Away goals', 'A former tiebreak in two-leg ties, abolished in UEFA club competitions from 2021–22.'],
    ['Hat-trick', 'Three goals by one player in a match.'],
    ['Formation', 'The tactical arrangement of outfield players, e.g. 4-3-3.'],
  ],
  basketball: [
    ['Triple-double', 'Double figures in three statistical categories in a single game, e.g. points, rebounds and assists.'],
    ['Pick and roll', 'An offensive play where a player sets a screen and then moves towards the basket.'],
    ['Shot clock', 'The time limit within which a team must attempt a shot.'],
    ['Field goal percentage', 'Made field goals divided by attempts.'],
    ['Zone defence', 'A defence in which players guard areas rather than specific opponents.'],
    ['Alley-oop', 'A pass near the rim that a teammate catches and finishes in one motion.'],
  ],
  tennis: [
    ['Ace', 'A serve that the receiver fails to touch.'],
    ['Break point', 'A point which, if won by the receiver, wins the game on the server\'s serve.'],
    ['Deuce', 'A tied game at 40–40 requiring two consecutive points to win.'],
    ['Tiebreak', 'A special game played when a set reaches six games all.'],
    ['Double fault', 'Two consecutive service faults, giving the point to the receiver.'],
    ['Grand Slam', 'One of the four major tournaments: Australian Open, French Open, Wimbledon and US Open.'],
  ],
  'formula-1': [
    ['Pole position', 'The first starting position on the grid, earned by the fastest qualifying lap.'],
    ['Undercut', 'Pitting earlier than a rival to benefit from fresh tyres and gain position.'],
    ['Parc fermé', 'Restricted conditions governing changes to cars between qualifying and the race.'],
    ['Safety car', 'A pace car deployed to slow the field during hazards.'],
    ['Constructors\' championship', 'The team title, summing points from both of a team\'s drivers.'],
    ['Slipstream', 'The reduced air resistance behind a leading car.'],
  ],
  badminton: [
    ['Smash', 'A powerful downward overhead shot.'],
    ['Drop shot', 'A soft shot that falls close to the net.'],
    ['Let', 'A replay of a rally due to an unforeseen disturbance.'],
    ['Clear', 'A high shot sending the shuttle to the back of the court.'],
    ['Rally scoring', 'A system in which every rally awards a point regardless of who served.'],
  ],
  'field-hockey': [
    ['Penalty corner', 'A set play awarded for fouls in the circle, taken from the goal line.'],
    ['Circle', 'The semi-circular shooting area in front of each goal.'],
    ['Green card', 'A warning resulting in a two-minute suspension.'],
    ['Drag flick', 'A powerful sweeping shot used in penalty corners.'],
    ['Shootout', 'A one-on-one against the goalkeeper to settle ties.'],
  ],
  kabaddi: [
    ['Raid', 'An attacking turn in which a raider enters the opponents\' half.'],
    ['Tackle', 'A defensive action that stops a raider.'],
    ['Bonus point', 'A point for crossing the bonus line under conditions.'],
    ['All-out', 'When a side loses all its players, conceding bonus points.'],
    ['Super raid', 'A raid that outs three or more defenders.'],
    ['Do-or-die raid', 'A raid after two empty raids, where the raider must score.'],
  ],
  chess: [
    ['Castling', 'A king and rook move together as a special move.'],
    ['En passant', 'A special pawn capture available immediately after a two-square advance.'],
    ['Zugzwang', 'A position where any move worsens the player\'s situation.'],
    ['Elo rating', 'A numerical measure of playing strength.'],
    ['Blitz', 'A fast time control, typically up to 10 minutes per player.'],
    ['Gambit', 'An opening in which a pawn is sacrificed for initiative.'],
  ],
  athletics: [
    ['Personal best (PB)', 'An athlete\'s fastest time or best performance.'],
    ['Wind-assisted', 'A sprint or jump aided by a tailwind exceeding the legal limit, so not eligible for records.'],
    ['Heptathlon', 'A seven-event combined competition for women.'],
    ['Decathlon', 'A ten-event combined competition for men.'],
    ['Photo finish', 'Use of imaging to determine close finishes.'],
  ],
  golf: [
    ['Par', 'The standard number of strokes expected for a hole or course.'],
    ['Birdie', 'One stroke under par on a hole.'],
    ['Eagle', 'Two strokes under par on a hole.'],
    ['Bogey', 'One stroke over par on a hole.'],
    ['Cut', 'The score threshold after which players continue to the final rounds.'],
  ],
  rugby: [
    ['Try', 'Grounding the ball in the in-goal area; five points in union.'],
    ['Scrum', 'A set piece restart involving packs of forwards.'],
    ['Ruck', 'A phase of play over a tackled player on the ground.'],
    ['Lineout', 'A restart after the ball goes into touch.'],
    ['Conversion', 'A kick at goal after a try, worth two points.'],
  ],
  volleyball: [
    ['Spike', 'An attacking hit driven downward.'],
    ['Libero', 'A defensive specialist in a contrasting jersey.'],
    ['Block', 'A defensive action at the net.'],
    ['Dig', 'A defensive pass of an attack.'],
  ],
};

const MILESTONES = {
  cricket: [
    [1877, 'The first officially recognised Test match is played in Melbourne between Australia and England.'],
    [1971, 'The first One Day International is played in Melbourne after a Test match was abandoned.'],
    [1975, 'The first Cricket World Cup is held in England and won by the West Indies.'],
    [1983, 'India win the Cricket World Cup at Lord\'s, beating the West Indies by 43 runs.'],
    [2008, 'The Indian Premier League begins, popularising franchise T20 cricket.'],
    [2011, 'India win the Cricket World Cup at home, beating Sri Lanka in Mumbai.'],
  ],
  football: [
    [1930, 'The first FIFA World Cup is held in Uruguay, won by the hosts.'],
    [1991, 'The first FIFA Women\'s World Cup is held in China.'],
    [1992, 'The UEFA Champions League is rebranded in the format later adopted widely.'],
    [2022, 'Argentina win the World Cup in Qatar, beating France on penalties after a 3–3 draw.'],
  ],
  basketball: [
    [1891, 'James Naismith invents basketball in Springfield, Massachusetts.'],
    [1946, 'The Basketball Association of America is founded; it later merges into the NBA.'],
    [1962, 'Wilt Chamberlain scores 100 points in a single NBA game.'],
  ],
  tennis: [
    [1877, 'The first Wimbledon Championships are played.'],
    [1968, 'The Open Era begins, allowing professionals at the Grand Slams.'],
  ],
  athletics: [
    [1954, 'Roger Bannister runs the first sub-four-minute mile.'],
    [2009, 'Usain Bolt sets the 100 m world record of 9.58 seconds in Berlin.'],
  ],
  'formula-1': [
    [1950, 'The first Formula One World Championship season begins at Silverstone.'],
  ],
  chess: [
    [2024, 'D. Gukesh becomes the youngest undisputed World Chess Champion at 18.'],
  ],
  'field-hockey': [
    [1928, 'India win their first Olympic hockey gold in Amsterdam.'],
  ],
};

const RELATED = {
  cricket: ['football', 'baseball', 'softball'],
  football: ['cricket', 'basketball', 'rugby'],
  basketball: ['wheelchair-basketball', 'handball', 'volleyball'],
  tennis: ['badminton', 'table-tennis', 'wheelchair-tennis'],
  badminton: ['tennis', 'table-tennis', 'para-badminton'],
  'field-hockey': ['ice-hockey', 'football', 'handball'],
  athletics: ['marathon', 'para-athletics', 'cycling'],
  'formula-1': ['motogp', 'rally', 'endurance-racing'],
  kabaddi: ['kho-kho', 'mallakhamb', 'wrestling'],
  chess: ['esports', 'carrom'],
};

const FEATURED = new Set(['cricket', 'football', 'basketball', 'tennis', 'badminton', 'field-hockey', 'athletics', 'formula-1', 'kabaddi', 'chess']);
const WOMEN = new Set(['cricket', 'football', 'basketball', 'tennis', 'badminton', 'field-hockey', 'athletics', 'volleyball', 'rugby', 'golf', 'gymnastics', 'swimming', 'boxing', 'wrestling', 'weightlifting', 'cycling', 'table-tennis', 'handball', 'softball', 'chess', 'kabaddi', 'judo', 'fencing', 'archery', 'shooting']);

export const sports = rows.map(([id, name, category, layout, icon, tagline, description, rules, format, gov, govUrl, aliases]) => ({
  id,
  name,
  category,
  layout,
  icon,
  tagline,
  description,
  rules,
  format,
  governingBody: { name: gov, url: govUrl },
  olympic: SUMMER.has(id) ? 'summer' : WINTER.has(id) ? 'winter' : false,
  paralympic: PARALYMPIC.has(id),
  aliases: [...aliases, slug(name)],
  hue: id === 'cricket' ? 158 : id === 'football' ? 148 : id === 'formula-1' ? 8 : id === 'tennis' ? 78 : id === 'basketball' ? 24 : id === 'badminton' ? 188 : id === 'athletics' ? 215 : id === 'chess' ? 275 : CAT_HUE[category],
  featured: FEATURED.has(id),
  hasWomen: WOMEN.has(id),
  related: RELATED[id] || [],
  glossary: (GLOSSARY[id] || []).map(([term, definition]) => ({ term, definition })),
  milestones: (MILESTONES[id] || []).map(([year, text]) => ({ year, text })),
  dataStatus: 'reference',
  sources: [WIKI[id], ...(govUrl ? [{ label: gov, url: govUrl }] : [])],
  lastVerified: '2026-12-23',
}));
