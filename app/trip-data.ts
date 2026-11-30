export type DayGroup = 'Grandparents' | 'All six';

export type Link = { label: string; url: string };

export type Day = {
  id: string;
  date: string;
  title: string;
  drive: string;
  stay: string;
  group: DayGroup;
  description: string;
  detail?: string;
  weather?: string; // key into placeWeather and stationNormals
  navigate?: { from: string; to: string; via?: string[] };
  links?: Link[];
};

export const revised = 'Nov 29, 2026';

// The family's adjusted plan, day by day. The skeleton (dates, stays, order) is theirs;
// what happens inside each day is the suggestion this page makes.
export const days: Day[] = [
  {
    id: 'parents',
    date: 'Sat–Tue · Dec 19–22',
    title: 'With the grandparents in Menlo Park',
    drive: 'A local rental car',
    stay: 'Menlo Park · 3 nights',
    group: 'Grandparents',
    description: 'Zahi, Romy and Shelly, and perhaps Maia, start with the grandparents. Two things to book for this leg: the Bay Area rental car, and morning flights to Phoenix on Tuesday Dec 22 that land by noon.',
  },
  {
    id: 'dec22',
    date: 'Tue · Dec 22',
    title: 'Meet in Phoenix and drive up to Sedona',
    drive: '≈ 123 mi · about 2 hr',
    stay: 'Sedona · night 1 of 4',
    group: 'All six',
    description: 'Everyone meets at Phoenix Sky Harbor. Collect the Costco rental at the Rental Car Center, which the Sky Train reaches from every terminal, and drive north on I-17, then State Route 179 into Sedona past Bell Rock. Aim to reach the house by 4: sunset is at 5:21 and the last ten miles are the scenic ones. Shop in West Sedona, five minutes from the house, and end the day in the hot tub under a moon that is 99 percent full.',
    detail: 'Book flights that land by noon. As listed on Nov 29, the nonstops from Columbus land at 8:58 am (American) and 11:55 am (Southwest), and from San Francisco at 10:10 am (United) and 11:27 am (American). The person named on the Costco booking has to be at the counter, so that flight sets the pickup time. I-17 climbs from 1,100 to over 4,000 ft and is the first road on the route to slow in a winter storm: check az511.gov before you leave the airport. Its reversible flex lanes normally run northbound on a Tuesday. Pie at Rock Springs Cafe (exit 242) costs 45 minutes. For dinner, Elote takes reservations only and released its Dec 22 tables in October, so look for a cancellation; Rascal and Picazzo’s near the house take walk-ins. A full-moon sound bath runs at The Lodge at Sedona at 5:30 pm.',
    weather: 'sedona',
    navigate: { from: 'Phoenix Sky Harbor Rental Car Center, Phoenix, AZ', to: 'West Sedona, AZ' },
    links: [
      { label: 'Phoenix Sky Harbor rental cars', url: 'https://skyharbor.com/ParkingTransportation/RentalCars' },
      { label: 'Arizona road conditions', url: 'https://www.az511.gov/' },
      { label: 'Safeway, West Sedona', url: 'https://local.safeway.com/safeway/az/sedona/2300-w-hwy-89a.html' },
    ],
  },
  {
    id: 'dec23',
    date: 'Wed · Dec 23',
    title: 'Red rocks in the sun, and a full moon from Airport Mesa',
    drive: '≈ 21 mi around Sedona',
    stay: 'Sedona · night 2 of 4',
    group: 'All six',
    description: 'Everything is open today, so do what Friday cannot offer. Start at 9:30 on the Courthouse Butte Loop or the Bell Rock Pathway, the sunniest walk in town; the strong walkers can ride the free shuttle to Cathedral Rock if the rock is dry. At midday visit the Chapel of the Holy Cross and eat at Tlaquepaque, both closed on Christmas Day. Be at Airport Mesa by 4:15: the full moon rises at about 4:59 pm and the sun sets at 5:21.',
    detail: 'Trailheads need a Red Rock Pass: buy a $5 day pass at the trailhead machine, because the ranger visitor center opens only at noon on Wednesdays. The Cathedral Rock and Soldier Pass lots are closed to cars on shuttle days (Dec 23, 24 and 26). Route 15 leaves the park and ride at 1294 State Route 179 every 15 minutes from 7:00, and the last bus out is at 4:30. Lots fill from 9 to 10 am. For the evening: dinner at Mesa Grill on the mesa; the Holiday Hoedown dinner show at Blazin’ M Ranch (gates at 5:00, which clashes with the moonrise); or Lowell Observatory in Flagstaff, open today only, 1 hour 10 minutes each way and about 15 °F colder.',
    weather: 'sedona',
    navigate: { from: 'West Sedona, AZ', to: 'West Sedona, AZ', via: ['Courthouse Vista, Sedona, AZ', 'Chapel of the Holy Cross, Sedona, AZ', 'Tlaquepaque Arts & Shopping Village, Sedona, AZ', 'Airport Mesa, Sedona, AZ'] },
    links: [
      { label: 'Sedona Shuttle: how to ride', url: 'https://sedonashuttle.com/how-to-ride/' },
      { label: 'Red Rock Pass', url: 'https://www.fs.usda.gov/r03/coconino/passes/red-rock-coconino-passes-program' },
      { label: 'Sedona flood closures', url: 'https://www.fs.usda.gov/r03/coconino/alerts/red-rock-ranger-district-affected-severe-flooding-many-closures-effect' },
      { label: 'Lowell Observatory', url: 'https://lowell.edu/visit/' },
    ],
  },
  {
    id: 'dec24',
    date: 'Thu · Dec 24',
    title: 'Christmas Eve in the Verde Valley: Montezuma Castle, Tuzigoot and Cottonwood',
    drive: '≈ 86 mi loop with Jerome · about 2¼ hr',
    stay: 'Sedona · night 3 of 4',
    group: 'All six',
    description: 'A day of short walks and indoor stops, 1,000 ft lower than Sedona. Be at Montezuma Castle at 9:00 for the cliff dwelling, see Montezuma Well, and go on to Tuzigoot, the hilltop pueblo covered by the same ticket, before lunch: the monuments say they may close early today. Eat in Old Town Cottonwood or at Page Springs Cellars on Oak Creek. The afternoon is for the Arizona Copper Art Museum in Clarkdale, open to 4:30. Shop for two days on the way back: the supermarkets closed on Dec 25 last year.',
    detail: 'Buy the America the Beautiful pass at Montezuma Castle: it covers this ticket and every federal site that follows. Jerome fits only before 2 pm, when its state historic park closes for Christmas Eve (so do Slide Rock, Dead Horse Ranch and Fort Verde), and it runs about 9 °F colder than Sedona. Out of Africa Wildlife Park in Camp Verde is the full-day alternative (9:30 to 5, $42.95). The castle’s 9:00 opening comes from one reading of the park’s data; older guides say 8:00. Reserve tonight’s dinner in the first week of December, or collect tamales from Tamaliza, listed as open to 4. If the federal government shuts down after Dec 11, expect Montezuma Castle and Tuzigoot to be closed, as in the last shutdown: do Out of Africa, Jerome and Cottonwood.',
    weather: 'cottonwood',
    navigate: { from: 'West Sedona, AZ', to: 'West Sedona, AZ', via: ['Montezuma Castle National Monument, Camp Verde, AZ', 'Tuzigoot National Monument, Clarkdale, AZ', 'Old Town Cottonwood, AZ'] },
    links: [
      { label: 'Montezuma Castle hours', url: 'https://www.nps.gov/moca/planyourvisit/hours.htm' },
      { label: 'Arizona Copper Art Museum', url: 'https://www.arizonacopperartmuseum.com/' },
      { label: 'Page Springs Cellars', url: 'https://pagespringscellars.com/' },
      { label: 'Jerome State Historic Park', url: 'https://azstateparks.com/jerome' },
    ],
  },
  {
    id: 'dec25',
    date: 'Fri · Dec 25',
    title: 'Christmas Day: empty trailheads and a jeep tour',
    drive: '≈ 12 to 30 mi around Sedona',
    stay: 'Sedona · night 4 of 4',
    group: 'All six',
    description: 'Nearly every staffed sight is closed, the shuttle does not run, and the forest trailheads are free: the best hiking day of the stay. Before 8:30 the strong walkers can drive to Cathedral Rock, whose lot is open to cars today only; everyone else walks Fay Canyon and climbs Doe Mountain at 9:30. Then take the two-hour jeep tour at 1:00, the one tour confirmed for today. Late in the day, walk to the Amitabha Stupa or along the Baldwin Trail under Cathedral Rock, then cook dinner at the house.',
    detail: 'Book the jeep tour now ($104.95 a person, ages 3 and up). The other shape for the day is the 10:30 tour followed by lunch at Page Springs Cellars, 25 minutes away and open 11 to 4 (phone ahead for six); the 1:00 tour ends too late for that lunch. Skip Cathedral Rock, Doe Mountain’s switchbacks and the Devil’s Bridge staircase if anything is wet or icy. After sunset there are about 40 minutes of dark sky, from 6:53 pm until the moon rises at 7:31. Do the laundry and pack tonight: tomorrow’s drive is the longest of the trip.',
    weather: 'sedona',
    navigate: { from: 'West Sedona, AZ', to: 'Fay Canyon Trailhead, Sedona, AZ' },
    links: [
      { label: 'A Day in the West jeep tours', url: 'https://www.adayinthewest.com/' },
      { label: 'Coconino fee-free days', url: 'https://www.fs.usda.gov/r03/coconino/passes' },
      { label: 'Page Springs Cellars holiday hours', url: 'https://pagespringscellars.com/' },
    ],
  },
  {
    id: 'dec26',
    date: 'Sat · Dec 26',
    title: 'Sedona to Ajo, with one stop: the Musical Instrument Museum',
    drive: '≈ 240 mi · 4 to 4½ hr of driving',
    stay: 'Ajo · night 1 of 2',
    group: 'All six',
    description: 'The longest drive of the trip, so leave by 8:00. Go down I-17 to Phoenix and spend the late morning at the Musical Instrument Museum, 9 miles east of the freeway: three hours, with lunch in its café. Then take Loop 101 and I-10 west to Buckeye, buy food for Ajo at the Safeway at exit 120, and turn south on State Route 85 through Gila Bend. Reach Ajo by about 4:45, in time for dusk on its Spanish-revival plaza.',
    detail: 'Be in Ajo before the 5:34 pm sunset, because State Route 85 is open range with a one-lane work zone south of Gila Bend, and before the grocery closes at 6. The alternative to the museum is Montezuma Castle at 9:10 (if you skipped it on Thursday), the 11:00 tour at Arcosanti and pie at Rock Springs, which reaches Ajo at about 5:15 and is tight; there is no room for both. The route crosses a new I-10 work zone in Buckeye, and southbound I-17 normally has no flex lanes on a Saturday: check az511.gov on Christmas evening. Fuel up in Gila Bend, the last station for 42 miles. Dinner in Ajo rests on Agave Grill (5 to 7:30) and Ajo Pie (until 8), both from listings: phone them, and carry a dinner you can eat in the room.',
    weather: 'ajo',
    navigate: { from: 'West Sedona, AZ', to: 'Sonoran Desert Inn & Conference Center, Ajo, AZ', via: ['Musical Instrument Museum, Phoenix, AZ', 'Safeway, 1535 N Verrado Way, Buckeye, AZ', 'Gila Bend, AZ'] },
    links: [
      { label: 'Musical Instrument Museum', url: 'https://mim.org/plan-your-visit/' },
      { label: 'Arizona road conditions', url: 'https://www.az511.gov/' },
      { label: 'Olsens IGA, Ajo (hours)', url: 'https://olsensiga.com/locations/ajo/' },
    ],
  },
  {
    id: 'dec27',
    date: 'Sun · Dec 27',
    title: 'Organ Pipe Cactus National Monument, then three hours of dark sky',
    drive: '≈ 34 mi each way · 45 min, plus the 21-mile Ajo Mountain Drive',
    stay: 'Ajo · night 2 of 2',
    group: 'All six',
    description: 'Leave Ajo by 8:15 with the day’s food and water. Stop at the Kris Eggle Visitor Center when it opens at 9, then drive the 21-mile Ajo Mountain Drive loop, the only place in the United States where organ pipe cactus grows wild among the saguaros: walk into Arch Canyon and picnic at Estes Canyon. Be back at the visitor center for the 2:00 ranger talk on the patio, and finish on the Desert View Trail for sunset at 5:34. The sky is fully dark by 7:02 and the moon does not rise until 10:04 pm.',
    detail: 'Entry is $25 per vehicle, cards only, or the America the Beautiful pass. South Puerto Blanco Drive, Senita Basin and an 800 ft strip along the border have been closed since Nov 18, 2026 by a park order; Ajo Mountain Drive, North Puerto Blanco Drive as far as Pinkley Peak, and Alamo Canyon are open. The loop is gravel and asphalt: the park says an ordinary car driven with care is fine, but read your rental contract’s rule on unpaved roads. There is no food in the monument. For the stars, either bring a picnic supper and stay, or drive back for dinner (Ajo’s kitchens close by 7:30 to 8) and watch from the edge of town. On Nov 29 the park posted an alert about feral dogs near Twin Peaks Campground and the visitor center, so stay together after dark. State Route 85 is open range: drive back slowly. A Border Patrol checkpoint stops northbound cars south of Why.',
    weather: 'ajo',
    navigate: { from: 'Ajo, AZ', to: 'Kris Eggle Visitor Center, Organ Pipe Cactus National Monument, AZ' },
    links: [
      { label: 'Organ Pipe alerts and closures', url: 'https://www.nps.gov/orpi/planyourvisit/conditions.htm' },
      { label: 'Ajo Mountain Drive', url: 'https://www.nps.gov/thingstodo/ajomountaindrive.htm' },
      { label: 'Ranger programs calendar', url: 'https://www.nps.gov/orpi/planyourvisit/calendar.htm' },
    ],
  },
  {
    id: 'dec28',
    date: 'Mon · Dec 28',
    title: 'Ajo to Tucson by the Desert Museum and Mission San Xavier',
    drive: '≈ 159 mi · about 3¼ hr',
    stay: 'Tucson · night 1 of 3',
    group: 'All six',
    description: 'Leave Ajo by 7:00 and drive east on State Route 86 across the Tohono O’odham Nation to the Arizona-Sonora Desert Museum, arriving by 9:45. It is a zoo, botanical garden and natural history museum in one, mostly outdoors, and its Raptor Free Flight runs once a day at 10:30, Thursday to Monday: today is the day that fits your plan. Eat lunch there, drive over Gates Pass, and stop at Mission San Xavier del Bac, the white Spanish colonial church, before it closes at 4. Then check in at the Tucson house (see Stays: the one in your plan is taken, and the suggested replacement opens at 4 pm).',
    detail: 'Breakfast is the inn’s, ordered by 8 pm on Sunday, or what you bought at Buckeye: the cafés open too late for this start. It is still twilight at 7:00 (sunrise 7:32) on open range, and a weekday work zone slows the road from Ajo toward Why to 25 mph. Fuel up the evening before and carry snacks: services on State Route 86 are thin. A Border Patrol checkpoint stops eastbound traffic before Three Points; adults carry ID, and anyone who is not a US citizen carries a passport or green card. Museum admission is $29.95 for ages 13 and up, and weather can cancel the raptor flight (520-883-2702); it also flies on Thursday, when you are at the cave. The mission’s docent tours on Mon Dec 28 are at 11:30 and 12:30 only, so you see the church without one; the 9:30 tour on Tuesday or Wednesday is the way to add it. Tonight: Arizona men’s basketball at McKale Center (tip-off probably 7 pm, not confirmed), ZooLights, or dinner at Tito & Pep or El Charro. Monday is a thin restaurant night.',
    weather: 'tucson',
    navigate: { from: 'Ajo, AZ', to: 'Tucson, AZ', via: ['Arizona-Sonora Desert Museum, Tucson, AZ', 'Mission San Xavier del Bac, Tucson, AZ'] },
    links: [
      { label: 'Arizona-Sonora Desert Museum', url: 'https://www.desertmuseum.org/visit/' },
      { label: 'Raptor Free Flight', url: 'https://www.desertmuseum.org/visit/rff_index.php' },
      { label: 'Mission San Xavier: visiting and tours', url: 'https://www.patronatosanxavier.org/visit/' },
      { label: 'Arizona basketball schedule', url: 'https://www.espn.com/mens-college-basketball/team/schedule/_/id/12' },
    ],
  },
  {
    id: 'dec29',
    date: 'Tue · Dec 29',
    title: 'South on I-19: a Titan missile silo, Tubac and Tumacácori',
    drive: '≈ 103 mi round trip · about 2 hr',
    stay: 'Tucson · night 2 of 3',
    group: 'All six',
    description: 'A day trip that stays low and warm. Start at 10:00 with the 45-minute underground tour of the Titan Missile Museum, the only preserved Titan II silo. Continue to Tubac, an art village, for lunch, the galleries and the Presidio state park, then to Tumacácori National Historical Park, a ruined Franciscan mission ten minutes farther south. Be back by 4:30. Tonight the Tucson Roadrunners play hockey at 6:30 pm.',
    detail: 'Book the Titan tour online (required, non-refundable, $19.50 for ages 13 and up, 55 stairs). Tubac Presidio is open 9 to 3, with last entry at 2. Tumacácori is $10 per adult, cards only, or the pass; its tortilla demonstration is on weekends only. Northbound I-19 has a Border Patrol checkpoint north of Tubac. For the docent tour at Mission San Xavier, stop at I-19 exit 92 at 9:30 and move the Titan tour to 11:30. Other choices tonight: LightsUp at the Botanical Gardens, ZooLights, or free trivia on the plaza at Hotel Congress at 7.',
    weather: 'tubac',
    navigate: { from: 'Tucson, AZ', to: 'Tucson, AZ', via: ['Titan Missile Museum, Green Valley, AZ', 'Tubac Presidio State Historic Park, Tubac, AZ', 'Tumacacori National Historical Park, AZ'] },
    links: [
      { label: 'Titan Missile Museum tours', url: 'https://titanmissilemuseum.org/tours/' },
      { label: 'Tubac Presidio State Historic Park', url: 'https://www.tubacpresidio.org/visit' },
      { label: 'Tumacácori hours', url: 'https://www.nps.gov/tuma/planyourvisit/hours.htm' },
      { label: 'Roadrunners schedule', url: 'https://www.tucsonroadrunners.com/news/tucson-roadrunners-announce-2026-27-regular-season-schedule' },
    ],
  },
  {
    id: 'dec30',
    date: 'Wed · Dec 30',
    title: 'A Tucson day: Sabino Canyon or the air museum, the Mercado, and a dark evening',
    drive: '≈ 30 mi around Tucson',
    stay: 'Tucson · night 3 of 3',
    group: 'All six',
    description: 'Choose the morning by the weather. Outdoors: the Sabino Canyon shuttle at 9:00, with the DeGrazia gallery afterward. Indoors: Pima Air & Space Museum. Eat lunch at the Mercado San Agustín by 12:30 and walk through Mission Garden next door before it closes at 2; from 1 pm the Tucson Jewish Museum & Holocaust Center is open in Barrio Viejo. Have dinner at The Coronet, which reopens today, then go to ZooLights or stay in with the hot tub: the moon does not rise until after midnight.',
    detail: 'Reserve the Sabino shuttle time online ($15, plus $8 parking unless you have the pass). Pima Air & Space is $22.50 for ages 13 and up; its site shows two closing times, so go in the morning. Tonight is the last ZooLights night before New Year (entry 6:00 to 7:30, timed tickets bought ahead). Pack tonight: tomorrow starts at 7:20.',
    weather: 'tucson',
    navigate: { from: 'Tucson, AZ', to: 'Mercado San Agustin, Tucson, AZ', via: ['Sabino Canyon Recreation Area, Tucson, AZ'] },
    links: [
      { label: 'Sabino Canyon Crawler', url: 'https://www.sabinocanyoncrawler.com/' },
      { label: 'Pima Air & Space Museum', url: 'https://pimaair.org/' },
      { label: 'Tucson Jewish Museum & Holocaust Center', url: 'https://www.tjmhc.org/visit' },
      { label: 'ZooLights tickets', url: 'https://reidparkzoo.org/zoolights-tickets/' },
    ],
  },
  {
    id: 'dec31',
    date: 'Thu · Dec 31',
    title: 'Kartchner Caverns, Tombstone, and New Year’s Eve in Bisbee',
    drive: '≈ 106 mi · about 2 hr',
    stay: 'Bisbee · night 1 of 2',
    group: 'All six',
    description: 'Leave Tucson by 7:20 for the 9:00 Rotunda and Throne Room tour at Kartchner Caverns, a living cave that stays at 70 °F. Drive on to Tombstone for lunch, the 1:00 gunfight at the O.K. Corral, the Courthouse museum and Boothill. Reach Bisbee, a steep old copper town, by about 3:15, park once, and walk. Eat early, then go out into the streets: last year there was a children’s ball drop at 9, a parade down Main Street at 10 and a fire show in City Park at 11:20. Finish in the hot tub; the moon does not rise until about 2:00 am.',
    detail: 'Book the cave now: on Nov 29 each Dec 31 tour had 10 to 20 seats, and the Big Room tour had no room for six. Tickets are $30 each; arrive 30 minutes early; phones, cameras and bags stay in lockers. The park’s café is closed, so eat in Tombstone. Kartchner bars clothes and shoes worn in any other cave or mine, which is why it comes before the Queen Mine. Buy O.K. Corral tickets online by Dec 30 ($10). The usual road from the cave to Tombstone (State Route 82) is reported to have a one-lane work zone at the San Pedro River bridge; going back to I-10 and down State Route 80 from Benson avoids it. No Bisbee restaurant has published a New Year’s Eve menu: phone Café Roka (520-432-5153) and Bisbee’s Table (520-432-6788) this week. This year’s street program is announced but not detailed. Midnight is near freezing.',
    weather: 'bisbee',
    navigate: { from: 'Tucson, AZ', to: 'Bisbee, AZ', via: ['Kartchner Caverns State Park, Benson, AZ', 'O.K. Corral, Tombstone, AZ'] },
    links: [
      { label: 'Kartchner Caverns tour reservations', url: 'https://azstateparks.com/reserve/kartchner/tours/' },
      { label: 'O.K. Corral tickets', url: 'https://www.okcorral.com/buy-tickets' },
      { label: 'This Week in Bisbee', url: 'https://thisweekinbisbee.com/' },
      { label: 'Arizona road conditions', url: 'https://www.az511.gov/' },
    ],
  },
  {
    id: 'jan1',
    date: 'Fri · Jan 1',
    title: 'New Year’s Day: the Queen Mine and 20,000 sandhill cranes',
    drive: '≈ 44 mi round trip to Whitewater Draw',
    stay: 'Bisbee · night 2 of 2',
    group: 'All six',
    description: 'A slow start. Eat breakfast at the Bisbee Breakfast Club, then ride the mine train into the Queen Mine at 10:30, in a hard hat and lamp. See Erie Street in Lowell, kept as it looked in the 1950s, and the Lavender Pit overlook beside it. Drive 45 minutes to Whitewater Draw, where more than 20,000 sandhill cranes spend the winter and stand in the shallows through the middle of the day. Back in town there is the mining museum until 4 and, if it runs, the ghost walk at 7. Fill the tank tonight.',
    detail: 'Reserve the mine tour ($18; arrive 30 minutes early; closed-toe shoes; it is cold underground). Tours on Jan 1 are at 9:00, 10:30, 12:00, 2:00 and 3:30. Whitewater Draw is free, with toilets and viewing platforms; the last miles are rural roads. No Bisbee venue has posted New Year’s Day hours, so the breakfast club, the ghost walk and Café Roka (Friday from 5, reservation needed) rest on their standing hours: phone on Dec 31. A blues revue plays the Bisbee Grand at 2, if you skip the cranes. Closed today: Ramsey Canyon Preserve and Slaughter Ranch, and probably the Chiricahua and Coronado visitor centers. If Kartchner’s Big Room matters to you, it had seats for six today at 11:45, 1:45 and 2:45, an hour from Bisbee; go before the mine, not after it. Tomorrow you leave at 9:00, so pack tonight.',
    weather: 'bisbee',
    navigate: { from: 'Bisbee, AZ', to: 'Whitewater Draw Wildlife Area, McNeal, AZ' },
    links: [
      { label: 'Queen Mine Tour', url: 'https://www.copperqueenmine.com/services-1' },
      { label: 'Whitewater Draw cranes this season', url: 'https://gilaherald.com/thousands-of-sandhill-cranes-flock-to-whitewater-draw/' },
      { label: 'Bisbee Mining & Historical Museum', url: 'https://bisbeemuseum.org/' },
      { label: 'Old Bisbee Ghost Tour', url: 'https://www.oldbisbeeghosttour.com/old-bisbee-ghost-tour' },
    ],
  },
  {
    id: 'jan2',
    date: 'Sat · Jan 2',
    title: 'Bisbee to Phoenix, and the flights home',
    drive: '≈ 206 mi · about 3½ hr',
    stay: 'Home',
    group: 'All six',
    description: 'Leave Bisbee at 9:00. Take State Route 80 over Mule Pass to Benson, then I-10 through Tucson and Casa Grande to the Rental Car Center at Phoenix Sky Harbor. Fill the tank in Casa Grande or Chandler, return the car, check the bags at the Rental Car Center, and ride the Sky Train to Terminal 4. This fits the late flights listed for Jan 2: 4:17 pm for Brownsville, 4:52 for Columbus and 5:13 for Boston.',
    detail: 'One car serves three flights, so the earliest departure sets the start: subtract 6 hours 10 minutes from it (3 hours 40 on the road with one stop, 30 minutes to return the car and ride the train, 2 hours at the airport). A 4:17 pm flight means leaving by 10:07, so 9:00 gives an hour in hand. Check az511.gov at breakfast: Mule Pass (6,030 ft) can ice after a wet night, and the bypass through Sierra Vista on State Routes 92 and 90 adds 25 minutes. Expect a Border Patrol checkpoint north of Tombstone, a work zone on I-10 in Tucson as Arizona Bowl traffic arrives (kickoff reported for 2:30 pm), and 55 mph across the Gila River section. The station beside the rental return charged $6.29 a gallon in October. Early Bag Check at the Rental Car Center takes bags from four hours to 90 minutes before a flight (American, Southwest, Delta, United, Alaska and Frontier; not JetBlue). American and Southwest use Terminal 4; Delta, United and JetBlue use Terminal 3.',
    weather: 'phoenix',
    navigate: { from: 'Bisbee, AZ', to: 'Phoenix Sky Harbor Rental Car Center, Phoenix, AZ' },
    links: [
      { label: 'Arizona road conditions', url: 'https://www.az511.gov/' },
      { label: 'Early Bag Check at the Rental Car Center', url: 'https://www.skyharbor.com/at-the-airport/services/early-bag-check' },
      { label: 'Phoenix Sky Harbor airport', url: 'https://www.skyharbor.com/' },
    ],
  },
];

// The review of the family's plan: what the check found, and what to do about it.
export type ReviewItem = { title: string; found: string; action: string };

export const issues: ReviewItem[] = [
  {
    title: 'The Tucson house in your plan is no longer available',
    found: 'On Nov 29 the listing’s calendar showed every night from Dec 23 to Jan 2 as unavailable, and Airbnb answers “Those dates are not available” for Dec 28 to 31. The other two houses are still open for your dates: Sedona at $2,180 for the four nights and Bisbee at $670 for the two, all fees included.',
    action: 'Choose a replacement this week: 24 houses with four or more bedrooms and a hot tub were open for those three nights, and two are picked out under Stays (decision 4). Book Sedona and Bisbee before the same thing happens to them.',
  },
  {
    title: 'Jan 2 is the tightest day of the trip',
    found: 'Bisbee to the Rental Car Center at Phoenix Sky Harbor is 206 miles: about 3½ hours on a clear road, starting over Mule Pass at 6,030 ft. One car serves three flights, so the earliest flight sets the alarm for everyone. Flights for Sat Jan 2, as listed on Nov 29: Columbus has nonstops at 4:52 pm (American) and 7:15 pm (Southwest, landing at 12:50 am); Boston has one at 5:13 pm (American), then red-eyes from 10:20 pm; Brownsville has American through Dallas at 4:17 pm, landing at 10:59 pm. All of these leave from Terminal 4 and fit a 9:00 am start from Bisbee. The earlier choices do not: Delta to Boston at 12:50 pm, Southwest to Columbus at 1:55 pm, and the 1:20 and 1:35 pm departures for Brownsville all mean leaving Bisbee at about 7 am, around sunrise, when Mule Pass is most likely to be icy. Every late Brownsville itinerary ends on the last Dallas flight of the night, so a missed connection means a night in Dallas.',
    action: 'Book the late flights now, all three from Terminal 4, and leave Bisbee at 9:00. For Brownsville, compare Harlingen, 30 minutes away: Southwest leaves Phoenix at 4:10 and 5:25 pm with connections of about an hour and a half. If anyone needs an earlier flight, sleep the last night near the airport instead (decision 1).',
  },
  {
    title: 'Six of the eleven nights are high and cold',
    found: 'Sedona sits at 4,350 ft and Bisbee at 5,300. A normal December day is 58/33 °F in Sedona and 56/33 in Bisbee, and in the three strongest El Niño winters this window ran 7 to 8 degrees colder by day, with some snow at both. NOAA gives this winter’s El Niño about a 60 percent chance of becoming the strongest since 1950. Your bar for this trip was daytime highs around 50 °F: both stops clear it in a normal year and sit right on it in a strong El Niño year (about 50 and 49). Sedona is also the stop most exposed to winter storms.',
    action: 'Both houses have hot tubs. Plan the outdoor hours for 10 am to 3:30 pm, pack for freezing mornings and icy shade, and keep one indoor choice ready for each cold day (they are listed under each stop). NOAA’s 8 to 14 day outlook covers your Sedona days from Dec 14: read it before you pack.',
  },
  {
    title: 'Sedona: the flood closed the creek, and Christmas closes the rest',
    found: 'After the Nov 1 flood, Crescent Moon (Red Rock Crossing), Red Rock State Park, Grasshopper Point and Call of the Canyon are closed with no reopening dates, the West Fork Trail is closed by Forest Service order through Feb 28, 2027, and State Route 89A to Flagstaff is cut at the switchbacks, where repairs cannot start before 2027. The Verde Canyon Railroad runs no scenic train until Dec 26. On Christmas Day the state parks, Montezuma Castle, Tuzigoot, Tlaquepaque and the trailhead shuttle all shut, and on Christmas Eve several sites close at 2 pm. Another storm on Dec 1 and 2 may add to the list.',
    action: 'The day-by-day below is ordered around this: the Chapel and Tlaquepaque on Dec 23, the monuments on Dec 24, trails and a jeep tour on Dec 25. Recheck the closure list around Dec 20.',
  },
  {
    title: 'Dinner on Dec 24 and 25, and the groceries, need action in the first week of December',
    found: 'Elote and Hideaway House are closed on Dec 24 and 25, Cowboy Club and Red Rock Cafe on Dec 25. The Chamber’s Christmas Day dining list is still empty. Confirmed open on Dec 25: Page Springs Cellars (11 to 4) and the Asylum in Jerome. Every large grocery chain in Arizona closed on Christmas Day last year.',
    action: 'For Dec 24, book Cowboy Club, which is open, or phone Mariposa (928-862-4444), a few minutes from the house, whose plans are not posted. For Dec 25, either book lunch at Page Springs Cellars or cook at the house. Shop by Thursday Dec 24.',
  },
  {
    title: 'Dec 26 is the longest drive: Sedona to Ajo',
    found: 'About 240 miles and 4 to 4½ hours of driving on a holiday Saturday, with a new I-10 work zone at Buckeye. You need to reach Ajo before the 5:34 pm sunset, because State Route 85 is open range, and before the only grocery closes at 6. That leaves room for one real stop, not two.',
    action: 'Leave by 8:00. Choose the Musical Instrument Museum or Montezuma Castle with Arcosanti (decision 5), and buy Ajo’s food at the Safeway in Buckeye.',
  },
  {
    title: 'Ajo: the family suite is gone, and dinner is thin',
    found: 'The Sonoran Desert Inn takes bookings online. For Dec 26 to 28 it listed, on Nov 29: Gallery Suite 3 (sleeps four) at $200 a night, rooms with two queen beds (up to four people) at $155, a Kitchenette room with a king bed and a stovetop at $155, and one-bed rooms at $145. The Mesquite Family Suite and Gallery Suites 1 and 2 were not offered for those nights. On Saturday night and Sunday, dinner depends on two places whose hours come from listings: Agave Grill (5 to 7:30) and Ajo Pie (2 to 8).',
    action: 'Book two units now: Gallery Suite 3 with the Kitchenette room, or two rooms with two queen beds (decision 3). Phone both restaurants, and carry one dinner that needs no restaurant.',
  },
  {
    title: 'Tucson gets two full days',
    found: 'You arrive on Monday afternoon and leave on Thursday morning. That is two full days for the Desert Museum, Mission San Xavier, the I-19 missions and missile silo, Sabino Canyon, the air museum and the city itself. Monday and Tuesday are also the nights when several of the best restaurants are closed.',
    action: 'The plan puts the Desert Museum on the drive in and Kartchner Caverns on the drive out, which leaves Tuesday for the I-19 day trip and Wednesday for the city. That fits, with nothing to spare. A central house saves an hour of driving a day.',
  },
  {
    title: 'Kartchner Caverns must be booked now, and must come before the Queen Mine',
    found: 'On Nov 29 the Rotunda and Throne Room tours on Dec 31 had 10 to 20 seats each, and the Big Room tour had no room for six from Dec 27 to 31. The cave bars clothes and shoes worn in any other cave or mine.',
    action: 'Book six seats on the 9:00 tour for Thu Dec 31 today ($180). The Queen Mine follows on Jan 1.',
  },
  {
    title: 'New Year’s Eve in Bisbee: nothing is published yet',
    found: 'No restaurant has posted a New Year’s Eve menu or seatings, and Café Roka takes reservations by phone only. This year’s street program is announced but not detailed; last year it had a children’s ball drop at 9, a parade at 10 and a fire show at 11:20. Parking in Old Bisbee is scarce, your house shares its parking with the cottage next door, and last year houses near Main Street and Brewery Gulch heard the parties until 2 am. Midnight is near freezing.',
    action: 'Phone Café Roka (520-432-5153) and Bisbee’s Table (520-432-6788) this week. Ask the host where an extended SUV fits and how much of the noise reaches the house.',
  },
  {
    title: 'The Sedona house: three kings, two bathrooms, and little refund',
    found: 'Each of the three bedrooms has one king bed and a queen sofa bed, and there are two bathrooms for six. The listing gives free cancellation for 24 hours after booking and a partial refund only if you cancel before Dec 15; the host says the policy is not adjusted and recommends travel insurance. A winter storm on I-17 is the realistic way to lose a night, and any storm comes after that date.',
    action: 'Decide who shares a king, and price trip insurance for this one booking before you pay the $2,180 (decision 2).',
  },
  {
    title: 'The car: check the class, the drivers and the gravel clause',
    found: 'Six people with two weeks of winter luggage do not fit a minivan, which is rated for five bags. An extended-length SUV (8 seats, 7 bags) or a 12-passenger van does. The Ajo Mountain Drive is gravel, and many rental contracts forbid unpaved roads. The person named on the Costco booking has to be at the counter, so that flight sets the pickup time on Dec 22.',
    action: 'Check which class the Costco booking is, and change it now if it is a minivan or a standard SUV. Set its return time to about 2 pm on Jan 2: a return later than the pickup hour can be billed as an extra day. Name every driver: the two long days are 240 and 206 miles.',
  },
  {
    title: 'Dec 22: land by noon and drive up in daylight',
    found: 'Sedona is two hours up I-17, which climbs from 1,100 to over 4,000 ft and is the first road on the route to slow in a winter storm. With the rental pickup and a short stop, a noon landing reaches the house by 4, well before the 5:21 sunset. The morning nonstops exist, as listed on Nov 29: from Columbus, American lands at 8:58 am and Southwest at 11:55; from San Francisco, United lands at 10:10 and American at 11:27. San Jose showed only one-stop flights that day.',
    action: 'Book both parties onto morning flights; American and Southwest share Terminal 4. Shop in West Sedona, five minutes from the house, instead of in Phoenix.',
  },
  {
    title: 'A federal shutdown after Dec 11',
    found: 'Federal funding runs out on Dec 11. In the October 2025 shutdown the gated park sites closed outright, so expect the same at Montezuma Castle, Tuzigoot and Tumacácori, and a closed visitor center at Organ Pipe with its roads left open. In that shutdown the FAA also cut flights at Phoenix, Boston, Dallas and Houston after a few weeks.',
    action: 'Nothing to do before Dec 11. If funding lapses, swap in the state and private sights listed under each stop, and watch your Jan 2 flights.',
  },
];

export const opportunities: ReviewItem[] = [
  {
    title: 'A full moon rising over the red rocks on Dec 23',
    found: 'The moon is full on Wednesday at 6:40 pm. In Sedona it rises at about 4:59 pm, 22 minutes before sunset, so from Airport Mesa you watch it come up while the rocks are still lit.',
    action: 'Be at the overlook by 4:15, then eat at Mesa Grill on the mesa.',
  },
  {
    title: 'Christmas Day is the best hiking day',
    found: 'Trailhead fees are waived on Dec 25, the shuttle does not run, and the Cathedral Rock lot is open to cars for the only day of your stay. A Day in the West runs jeep tours at 10:30 and 1:00.',
    action: 'Book the jeep tour now ($104.95 a person) and be at the trailhead before 8:30.',
  },
  {
    title: 'Trails from the door of the Sedona house',
    found: 'By the listing’s count, the Andante, Thunder Mountain and Sugarloaf trailheads and the Amitabha Stupa are two to four minutes away. That covers a sunrise or sunset walk on every day, with no shuttle and no hunt for parking.',
    action: 'Use them for the short ends of the days, and save the car for Bell Rock, Fay Canyon and the valley.',
  },
  {
    title: 'One pass for the whole route',
    found: 'The $80 America the Beautiful pass replaces the Red Rock Pass at Sedona trailheads and covers Montezuma Castle and Tuzigoot, Organ Pipe, Tumacácori and Sabino Canyon parking. Bought separately, those come to about $150.',
    action: 'Buy it at Montezuma Castle on Dec 24 and hang it in the windshield at trailheads. It covers four adults at per-person sites, so a fifth adult pays the single fee.',
  },
  {
    title: 'A museum that breaks the long drive',
    found: 'The Musical Instrument Museum in north Phoenix is 9 miles off I-17: instruments from every country, heard through headphones as you walk, and a room where you can play them. It is open 9 to 5 and takes about three hours, with a café.',
    action: 'Make it the Dec 26 stop: $24 for adults, $15 for ages 13 to 19.',
  },
  {
    title: 'Three hours of dark sky at Organ Pipe on Dec 27',
    found: 'The sun sets at 5:34 pm, the sky is fully dark by 7:02, and the moon does not rise until 10:04. The monument is far from any city. Sunday is also a ranger-talk day, at 11:00 and 2:00 on the visitor center patio.',
    action: 'Bring a picnic supper and warm layers and stay after sunset, or watch from the edge of Ajo after dinner.',
  },
  {
    title: 'The raptor flight fits the drive into Tucson',
    found: 'The Arizona-Sonora Desert Museum flies its hawks and owls once a day at 10:30, Thursday to Monday only. Monday Dec 28 is the raptor day that fits your stay (the other, Thursday, is the morning of the cave tour), and the museum is on the road in from Ajo.',
    action: 'Leave Ajo by 7:00 and reach the museum by 9:45.',
  },
  {
    title: 'Two bookings you can still undo',
    found: 'The Bisbee house gives free cancellation until 4:00 pm on Dec 1 and a partial refund until Dec 24. The east-side Tucson alternative is free to cancel until Dec 27. Sedona refunds only in part, and only before Dec 15.',
    action: 'Book Bisbee and Tucson now and keep the choice open. Treat Sedona as final once paid.',
  },
  {
    title: 'Evenings in Tucson',
    found: 'Arizona men’s basketball on Mon Dec 28 (time to confirm), Tucson Roadrunners hockey on Tue Dec 29 at 6:30 pm, ZooLights through Dec 30, and the LightsUp installations at the Botanical Gardens from Tuesday.',
    action: 'Pick one per night and buy the timed tickets ahead.',
  },
  {
    title: 'Twenty thousand sandhill cranes on New Year’s Day',
    found: 'Whitewater Draw, 45 minutes from Bisbee, holds more than 20,000 wintering cranes, and they stand in the shallows through the middle of the day. It is free, and it sits on the valley floor, 1,200 ft below town.',
    action: 'Go after the Queen Mine, between noon and 2.',
  },
  {
    title: 'A moonless New Year’s midnight',
    found: 'On New Year’s Eve the moon does not rise until about 2:00 am, and the Bisbee house has a private hot tub.',
    action: 'Come back from the street party for the countdown.',
  },
  {
    title: 'The Big Room at Kartchner has seats on Jan 1',
    found: 'The cave’s larger tour has no room for six through Dec 31 but had seats on Jan 1 at 11:45, 1:45 and 2:45, an hour from Bisbee.',
    action: 'Only if the cave is the highlight for you: it replaces the cranes, and the Queen Mine moves to 3:30.',
  },
  {
    title: 'Use the houses',
    found: 'Sedona has a hot tub, a fire pit, a full kitchen and a washer and dryer. The Tucson replacements all have a hot tub. Bisbee has a grand piano and a hot tub.',
    action: 'Do the laundry on Christmas Day, and keep one evening free at each house.',
  },
];

export type Decision = { title: string; options: string; suggest: string };

export const decisions: Decision[] = [
  {
    title: 'Where to sleep on Jan 1',
    options: 'A: keep Bisbee for both nights and leave at 9:00 on Jan 2 for the late flights from Terminal 4 (4:17 pm for Brownsville, 4:52 for Columbus, 5:13 for Boston). B: keep New Year’s Eve in Bisbee and sleep Jan 1 near the Phoenix airport, with Las Noches de las Luminarias that evening. Any flight time then works, but you give up the cranes and a slow New Year’s Day, and the Bisbee house may have a two-night minimum. C: swap the last two stops, with Bisbee on Dec 28 to 30 and Tucson on Dec 30 to Jan 2. The airport is then 1¾ hours away and New Year’s Eve is Tucson’s downtown party with fireworks at 8:30, but both houses must be free on the new dates, Dec 28 becomes a four-hour drive, and most Bisbee restaurants are shut on Monday and Tuesday.',
    suggest: 'A. The late flights exist for all three cities, so book them before the fares rise: Boston and Brownsville were already marked high on Nov 29. Choose B only if someone needs to be home earlier in the day.',
  },
  {
    title: 'Sedona at Christmas: accept the cold and the cancellation terms?',
    options: 'Four nights at a normal 58/33 °F, or about 50/26 if this winter follows the strong El Niño years, which is right on your 50 °F bar, in a house that costs $2,180 and refunds in part only before Dec 15. A storm can also slow I-17 on the way in and on the way out.',
    suggest: 'Keep Sedona. The house has a hot tub, the days are built around the sun, and Christmas there is hard to match. Price insurance for this booking before you pay.',
  },
  {
    title: 'Ajo: which two units',
    options: 'A: Gallery Suite 3 (sleeps four, $200 a night) with the Kitchenette room (king bed and a stovetop, $155), which gives four and two and somewhere to cook. B: two rooms with two queen beds each ($155 a night each), which gives three and three. The Mesquite Family Suite was not offered for your nights; a phone call to 520-373-0804 can confirm that.',
    suggest: 'A, booked online now: $710 for the two nights before tax.',
  },
  {
    title: 'Tucson: which house replaces the one that is taken',
    options: 'A: “Pool & Hot Tub | 5 BR 3 BA | Game Room | Midtown”: a bed for everyone, three bathrooms, a heated hot tub, about ten minutes from the restaurants, the arena and the zoo; $1,680 for the three nights; a partial refund only before Dec 21. B: “Sun & Fun in the SW”: four bedrooms with five beds, two bathrooms, a hot tub, on the east side 22 minutes from downtown; $1,018; free cancellation until Dec 27. C: “My Grandma’s House”, the north-central house with three kings and a double; $1,072; non-refundable after 24 hours.',
    suggest: 'A if you want the evenings easy, because hockey, dinner and the lights are all close. B if price and the right to cancel matter more.',
  },
  {
    title: 'The stop on Dec 26',
    options: 'The Musical Instrument Museum (three hours, indoors, lunch on site); or Montezuma Castle with an Arcosanti tour and pie at Rock Springs (outdoors, and tight); or no stop, and an early afternoon on the Ajo plaza.',
    suggest: 'The museum, with Montezuma Castle moved to Dec 24.',
  },
  {
    title: 'Six travelers or seven?',
    options: 'Your listing links were searched for seven adults, and this page plans for six. A seventh person rules out a minivan, uses a sofa bed in the Sedona and Bisbee houses, and adds a seat to every booking here (Kartchner, the jeep tour, the dinners). Restaurant picks also assume no dietary rules; vegetarian and vegan choices are listed for Sedona and Tucson.',
    suggest: 'Settle the head count before you book the tours and tables.',
  },
];

// By location: things to do, where to eat, events on your dates, special activities, and what the house offers.
// confirm = taken from standing hours, a listing, or last year's schedule; check before relying on it.
export type GuideItem = { name: string; text: string; url?: string; confirm?: boolean };
export type Guide = {
  id: string;
  area: string;
  dates: string;
  intro: string;
  todo: GuideItem[];
  eat: GuideItem[];
  events: GuideItem[];
  special: GuideItem[];
  house?: { title: string; items: GuideItem[] };
};

const trail = (slug: string) => `https://www.fs.usda.gov/r03/coconino/recreation/trails/${slug}`;
const visitSedonaEvents = 'https://visitsedona.com/?ACT=70&s_date=2026-12-22&e_date=2026-12-26';

export const guides: Guide[] = [
  {
    id: 'guide-sedona',
    area: 'Sedona and the Verde Valley',
    dates: 'Dec 22–26 · four nights',
    intro: 'A house in West Sedona at 4,350 ft. You have been to Sedona before; what is different this time is the flood, the week and the full moon. The Nov 1 flood closed the creek-side sites and Christmas closes almost every staffed sight on Friday, so the order of the days matters. Trailheads need a Red Rock Pass ($5 a day, $15 a week) or the America the Beautiful pass, except on Dec 25, when they are free.',
    todo: [
      { name: 'Bell Rock Pathway and Courthouse Butte Loop', text: 'The best walk for a cold day: open, sunny and quick to dry. The loop is 3.8 miles with 300 ft of climb; the pathway can be cut to any length. Park at Courthouse Vista or Bell Rock on State Route 179.', url: trail('courthouse-butte-loop-trail-no-135') },
      { name: 'Cathedral Rock', text: 'Short and steep: about 1.2 miles round trip with 670 ft of climb, “more of a rock climb than a hike” in the Forest Service’s words. Only when the rock is dry. On Dec 23, 24 and 26 the lot is closed and you ride the free Route 15 shuttle from 1294 State Route 179 (every 15 minutes, 7:00 to 5:30). On Dec 25 there is no shuttle and the lot is open to cars: be there before 8:30.', url: 'https://sedonashuttle.com/routes/route-15/' },
      { name: 'Fay Canyon and Doe Mountain', text: 'Two short walks 15 minutes west of the house on paved Boynton Pass Road. Fay Canyon is flat, 2.1 miles round trip. Doe Mountain climbs 540 ft in 0.7 miles to a mesa with a view in every direction; its north-side switchbacks hold ice after a storm.', url: trail('fay-canyon-trail-no-53-red-rock') },
      { name: 'Devil’s Bridge', text: 'The natural arch everyone photographs: 4 miles round trip from the Mescal trailhead. The last rock staircase is shaded and ices over, so go on a dry day and start early.', url: trail('devils-bridge-trail-no-120') },
      { name: 'Airport Mesa', text: 'The classic sunset view over West Sedona, about ten minutes from the house. The overlook lot is small and a fee of about $3 is reported; the full loop trail is 3.5 miles with no shade.', url: trail('airport-loop-trails-trail-no-210'), confirm: true },
      { name: 'Chapel of the Holy Cross', text: 'A chapel built into the red rock in 1956. Open daily 9 to 5, with the last car admitted at 4:30; free. Listings say it closes on Christmas Day, and hours for Dec 24 are not posted: call 928-282-4069.', url: 'https://visitsedona.com/sedona-secret-7/spiritual/chapel-of-the-holy-cross/', confirm: true },
      { name: 'Tlaquepaque', text: 'An arts and crafts village built like a Mexican plaza, with galleries and several restaurants. Monday to Thursday 10 to 5, Friday to Sunday 10 to 6; closed on Christmas Day.', url: 'https://tlaq.com/hours' },
      { name: 'Baldwin Trail', text: 'An easy 1.6 miles each way under Cathedral Rock from the lowest trailhead in town, mostly in sun. It stands in for Red Rock Crossing, which is closed.', url: trail('baldwin-trail-no-191') },
      { name: 'Montezuma Castle and Montezuma Well', text: 'A five-story cliff dwelling above Beaver Creek, seen from a short paved loop, 35 minutes south; the Well is a sinkhole lake 11 miles away, free. 9:00 to 4:45, closed Dec 25; the park says it may close early on Dec 24. $10 per adult, good for seven days and also valid at Tuzigoot.', url: 'https://www.nps.gov/moca/planyourvisit/hours.htm' },
      { name: 'Tuzigoot National Monument', text: 'A hilltop pueblo with a small museum above the Verde River at Clarkdale. 9:00 to 4:45, closed Dec 25, and it may close early on Dec 24: go before lunch. The Montezuma Castle ticket covers it.', url: 'https://www.nps.gov/tuzi/planyourvisit/hours.htm' },
      { name: 'Jerome', text: 'A copper town stacked on a steep hillside at 5,000 ft, 45 minutes away and about 9 °F colder than Sedona. The state historic park in the Douglas Mansion is $10 (9:00 to 4:30; 10 to 2 on Dec 24; closed Dec 25). The Gold King Mine ghost town is listed Wednesday to Monday 10 to 5, $12.', url: 'https://azstateparks.com/jerome', confirm: true },
      { name: 'Old Town Cottonwood and the Arizona Copper Art Museum', text: 'Tasting rooms and shops on one street. The copper museum in Clarkdale is the best indoor hour in the valley: daily 10 to 4:30, $11, closed on Christmas Day and New Year’s Day.', url: 'https://www.arizonacopperartmuseum.com/' },
      { name: 'Slide Rock State Park', text: 'The one creek-side park still open: red-rock chutes on Oak Creek, to look at in December, not to swim in. 9 to 5, closing at 2 on Dec 24, closed Dec 25; $30 for a car of six. State Route 89A is closed farther up the canyon, from milepost 387.', url: 'https://azstateparks.com/slide-rock' },
      { name: 'Out of Africa Wildlife Park', text: 'A safari tour and predator shows at Camp Verde, 35 minutes south. 9:30 to 5, with admissions closing at 4; $42.95 for ages 13 and up. Closed only on Thanksgiving and Christmas Day.', url: 'https://outofafricapark.com/visit/' },
      { name: 'Closed this winter', text: 'Crescent Moon (Red Rock Crossing), Red Rock State Park, Grasshopper Point and Call of the Canyon, all after the Nov 1 flood and with no reopening dates. The West Fork Trail is closed by Forest Service order through Feb 28, 2027. State Route 89A to Flagstaff is cut at the switchbacks. The Verde Canyon Railroad runs only its one-hour Santa train until Dec 24; its first scenic trains are on Dec 26 at 9:30 and 3:30.', url: 'https://www.fs.usda.gov/r03/coconino/alerts/red-rock-ranger-district-affected-severe-flooding-many-closures-effect' },
    ],
    eat: [
      { name: 'Christmas Eve dinner', text: 'Open on Dec 24 with ordinary evening service, as far as posted: Cowboy Club, Mesa Grill, Creekside, René and Picazzo’s (walk-in only). Mariposa and Cucina Rustica opened on Dec 24 and 25 in an earlier season; their 2026 plans are not posted. Book in the first week of December.', url: 'https://visitsedona.com/dining-drinks/holiday-dining/', confirm: true },
      { name: 'Christmas Day', text: 'Confirmed open: Page Springs Cellars in Cornville, 25 minutes away, 11 to 4 (phone for a table of six), and the Asylum in Jerome. Cress on Oak Creek advertises a Christmas dinner with no date or price yet ($225 a person in 2023). Closed: Elote, Hideaway House, Cowboy Club and Red Rock Cafe. The sure plan is to cook.', url: 'https://pagespringscellars.com/' },
      { name: 'Elote Cafe', text: 'Sedona’s best-known table: modern Mexican, dinner only, reservations required and released 60 days ahead. Closed Sunday, Monday, Dec 24 and Dec 25, so your nights are Dec 22 and 23. Look for a cancellation on OpenTable, or phone for takeout from 3 pm at 928-203-0105.', url: 'https://elotecafe.com/reservations' },
      { name: 'Mariposa', text: 'A Latin grill with a wall of windows, a few minutes from the house in West Sedona. Lunch 11 to 2 and dinner from 4:30, by a listing; reservations suggested at 928-862-4444.', confirm: true },
      { name: 'Mesa Grill', text: 'At the airport on the mesa, with runway and red-rock views: breakfast, lunch and dinner, daily from 7:30 am. Reserve on OpenTable. It pairs with the Dec 23 moonrise.', url: 'https://mesagrillsedona.com/' },
      { name: 'The Hudson and Hideaway House', text: 'Both on State Route 179 with deck views. The Hudson: American, daily 11:30 to 9. Hideaway House: pizza and pasta, from 11, closed Dec 24 and 25.', url: 'https://www.thehudsonsedona.com/' },
      { name: 'Cowboy Club', text: 'Steaks, bison, elk and cactus fries in Uptown. Daily 11 to 9, closed only on Dec 25. Mostly walk-in; phone 928-282-4200 for the 5:00 or 6:30 slots.', url: 'https://www.cowboyclub.com/' },
      { name: 'Breakfast and bakeries', text: 'Coffee Pot (West Sedona, 101 omelettes, daily 6 to 2, waitlist only), Rascal (a modern diner, daily 7 am to 10 pm), Creekside (daily from 7:30), Miley’s Cafe in the Village of Oak Creek (6:30 to 3), and Layla’s Bakery for pastries and December stollen (Tuesday to Saturday 8 to 3).', url: 'https://www.coffeepotsedona.com/' },
      { name: 'Indian Gardens Cafe & Market', text: 'In lower Oak Creek Canyon on the way to Slide Rock, with a garden: breakfast and lunch plates daily 8 to 4, kitchen to 3.', url: 'https://www.indiangardens.com/' },
      { name: 'Vegetarian and vegan', text: 'ChocolaTree (organic vegetarian; asks parties of six to reserve; closes at 4 on Tuesday and Wednesday), Local Juicery (bowls and juices, daily 8 to 5) and Picazzo’s (pizza and pasta with vegan and gluten-free menus; no reservations).', url: 'https://chocolatree.com/' },
      { name: 'Tamales and casual Mexican', text: 'Tamaliza sells tamales by the plate or the dozen, Tuesday to Sunday 9 to 4: an Arizona Christmas Eve dinner that needs no booking. Tortas de Fuego is the quick taco stop, daily 8 am to 9 pm. Hours for both come from listings.', confirm: true },
      { name: 'In the Verde Valley', text: 'Page Springs Cellars (a winery bistro on Oak Creek: Sunday to Wednesday 11 to 6, Thursday to Saturday 11 to 8), Merkin Hilltop Trattoria in Cottonwood, and the Asylum and the Haunted Hamburger in Jerome.', url: 'https://asylumrestaurant.com/' },
      { name: 'Groceries, three to five minutes from the house', text: 'Safeway (6 am to 10 pm), Whole Foods (7 am to 9 pm), Natural Grocers and Bashas’, all on the West Sedona strip. Shop by Thursday Dec 24: every large chain closed on Christmas Day last year.', url: 'https://local.safeway.com/safeway/az/sedona/2300-w-hwy-89a.html' },
    ],
    events: [
      { name: 'Full moon', text: 'Wed Dec 23. The moon rises at about 4:59 pm and the sun sets at 5:21, so from Airport Mesa you see it come up as the rocks turn red. Be there by 4:15: the lot is small.' },
      { name: 'Christmas Day: free trailheads, no shuttle', text: 'Fri Dec 25 is a fee-free day at every Coconino National Forest trailhead, and the Cathedral Rock lot opens to cars because the shuttle does not run.', url: 'https://www.fs.usda.gov/r03/coconino/passes' },
      { name: 'Holiday Hoedown, Blazin’ M Ranch', text: 'A chuck-wagon dinner and western stage show in Cottonwood, 30 minutes away, on Dec 22, 23 and 26 only. Gates at 5:00, dinner at 6:30, show 7:30 to 8:30. Book online or at 928-634-0334.', url: 'https://www.blazinm.com/' },
      { name: 'Lowell Observatory, Flagstaff', text: 'Open on Wed Dec 23 only during your stay: noon to 10 pm, $35, ages 6 to 17 $20, with telescopes from about 4:30. It is 1 hour 10 minutes each way by I-17, Flagstaff averages 43/17 °F, and the full moon washes out faint objects that night.', url: 'https://lowell.edu/visit/' },
      { name: 'Full-moon meditation and sound bath', text: 'Tue Dec 22, 5:30 to 6:30 pm, at The Lodge at Sedona. No price listed; hello@meditatesedona.com.', url: visitSedonaEvents },
      { name: 'Christmas Day at the Amitabha Stupa', text: 'A guided meditation at the stupa, two minutes from the house, 3:30 to 5:00 pm on Dec 25. Preregister by email through the Visit Sedona listing.', url: visitSedonaEvents },
      { name: 'Magical Christmas Journey', text: 'The Verde Canyon Railroad’s one-hour Santa train from Clarkdale, evenings through Dec 24: $60, ages 2 to 10 $40 ($70 and $50 on Dec 24). It is aimed at small children.', url: 'https://verdecanyonrr.com/magical-christmas-journey/' },
      { name: 'Tlaquepaque lights', text: 'The tree was lit on Dec 4 and the luminaria evening is on Dec 19, before you arrive. How long the lights stay up is not stated.', url: 'https://tlaq.com/events/holiday-magic-2026/', confirm: true },
    ],
    special: [
      { name: 'Jeep tour on Christmas Day', text: 'A Day in the West runs two-hour tours on Dec 25 at 10:30 and 1:00, and at 8:00, 10:30, 1:00 and 3:30 on the other days. $104.95 a person, ages 3 and up. Book now: it is the one tour confirmed for Friday.', url: 'https://www.adayinthewest.com/' },
      { name: 'Pink Jeep: Broken Arrow', text: 'The famous slickrock route. Resellers quote about $97; its Christmas schedule and age limits could not be read from its site, so phone.', url: 'https://www.pinkadventuretours.com/', confirm: true },
      { name: 'Stargazing with telescopes', text: 'Evening Sky Tours in the Village of Oak Creek, at 7:30 and 9:00 pm: $117, ages 12 and under $76, refunded if clouds win. The operator advises against the nights just before a full moon, which rules out Dec 22 and 23, and the moon is still bright on Dec 24 and 25. For stars, wait for Organ Pipe.', url: 'https://eveningskytours.com/' },
      { name: 'Hot-air balloon at sunrise', text: 'Red Rock Balloons flies daily, weather permitting: three to four hours in all, $375 a person, minimum height 48 inches. It is cold at dawn.', url: 'https://www.redrockballoons.com/balloon-rides/' },
      { name: 'Horseback', text: 'Horsin’ Around Adventures in Cornville: 1½-hour group rides from $129, ages 7 and up; private rides from $249. Holiday dates are not stated: (800) 403-1690.', url: 'https://www.horsinaroundadventures.com/', confirm: true },
      { name: 'Wine in the Verde Valley', text: 'Page Springs Cellars and D.A. Ranch in Cornville, with live music at D.A. Ranch on Wed Dec 23 from 2 to 5 pm. Tasting is for ages 21 and over; ask each room about younger guests at the table.', url: 'https://pagespringscellars.com/tasting-room/', confirm: true },
      { name: 'Palatki Heritage Site', text: 'A cliff dwelling and rock art on a 75-minute guided visit. Reservation required on Recreation.gov: daily 9:30 to 3 (to noon on Wed Dec 23), closed Dec 25. The last miles are rough gravel that closes after rain or snow, and a rental contract may not allow them.', url: 'https://www.recreation.gov/ticket/facility/10089352' },
      { name: 'Spa, sound healing, glassblowing', text: 'For a wet afternoon: Sedona’s New Day Spa, sound-healing sessions at Down Dog Sedona on Dec 23 and 24 at 4 pm, and a glassblowing class at The Melting Point (about $100). None could be confirmed for your dates.', url: visitSedonaEvents, confirm: true },
      { name: 'Airbnb Experiences', text: 'Airbnb counts about 40 experiences in Sedona, from $30 a guest, but the individual listings did not load for this page. Browse them with your dates before you settle on a jeep tour.', url: 'https://www.airbnb.com/s/Sedona--AZ/experiences', confirm: true },
    ],
    house: {
      title: 'At the house',
      items: [
        { name: 'Hot tub and fire pit', text: 'A six-person hot tub and a fire pit on a fenced patio. The moon is nearly full on all four nights: already up at sunset on Dec 22 and 23, rising at 6:14 pm on Dec 24 and at 7:31 pm on Dec 25. Ask the host whether firewood is supplied and whether a burn restriction applies.' },
        { name: 'Trails from the door', text: 'By the listing’s count the Andante, Thunder Mountain and Sugarloaf trailheads and the Amitabha Stupa are two to four minutes away: a sunrise or sunset walk with no shuttle and no parking space to find.' },
        { name: 'The kitchen on the closed days', text: 'A full kitchen, with four supermarkets five minutes away. Tamales from Tamaliza on Dec 24 and a cooked dinner on Dec 25 need no reservation at all.' },
        { name: 'Laundry', text: 'A washer and dryer. Wash on Dec 25, before two nights at an inn in Ajo.' },
        { name: 'Beds', text: 'Three bedrooms, each with a king bed and a queen sofa bed, and two bathrooms. For six, either two people share a king or someone takes a sofa bed.' },
      ],
    },
  },
  {
    id: 'guide-road',
    area: 'The two long drives',
    dates: 'Tue Dec 22 and Sat Dec 26',
    intro: 'Phoenix to Sedona is two hours up I-17. Sedona to Ajo is the longest day of the trip, about 240 miles and 4 to 4½ hours of driving, with room for one real stop.',
    todo: [
      { name: 'Musical Instrument Museum, Phoenix', text: 'Instruments from every country, heard through headphones as you walk, plus a room where you can play them. Daily 9 to 5; $24, ages 13 to 19 $15, ages 4 to 12 $10; parking free. Allow three hours. It is 9 miles east of I-17 on Loop 101, and busiest from 11 to 2.', url: 'https://mim.org/plan-your-visit/' },
      { name: 'Montezuma Castle', text: 'At I-17 exit 289, 35 minutes into the Dec 26 drive, if you did not see it on Dec 24. It opens at 9:00, and 45 minutes is enough.', url: 'https://www.nps.gov/moca/planyourvisit/hours.htm' },
      { name: 'Arcosanti', text: 'Paolo Soleri’s experimental desert town at exit 263. Tours run Thursday to Monday at 9, 11 and 2 ($25; ages 13 to 17 $13), so there are none on Tue Dec 22, and Dec 26 is not confirmed. Its café is closed.', url: 'https://arcosanti.org/visit/tours/', confirm: true },
      { name: 'I-17', text: 'The widening is finished. Two reversible flex lanes normally run northbound Monday to Saturday, which helps on Dec 22, and southbound on Sundays, so on Sat Dec 26 southbound traffic has two regular lanes for 8 miles below Sunset Point. Flex-lane traffic cannot exit at the Sunset Point rest area. Winter storms have closed I-17 north of the Sedona exit; no closure south of it was found.', url: 'https://www.az511.gov/' },
      { name: 'Gila Bend and State Route 85', text: 'Gila Bend has the last fuel before Ajo, 42 miles on. South of it the road has a one-lane work zone with alternating traffic and is open range: be in Ajo before the 5:34 pm sunset.' },
    ],
    eat: [
      { name: 'Rock Springs Cafe', text: 'A roadhouse at I-17 exit 242 known for its pies. Open 7 am to 8 pm, seven days a week; holiday hours are not posted.', url: 'https://www.rockspringscafe.com/', confirm: true },
      { name: 'Costco, North Phoenix', text: 'Beside I-17 at Union Hills, 20 minutes north of the airport: Monday to Friday 10 to 8:30. An option on Dec 22 for four days of groceries, though shopping in West Sedona keeps the drive in daylight.', url: 'https://www.costco.com/w/-/az/n-phoenix/490' },
      { name: 'Lunch at the museum', text: 'The Musical Instrument Museum’s café serves lunch from 11 to 3, which is why the museum works as the single stop.', url: 'https://mim.org/plan-your-visit/' },
      { name: 'Safeway, Buckeye', text: 'At I-10 exit 120, open 6 am to 10 pm. Buy Saturday’s dinner backup, Sunday’s picnic, two breakfasts, snacks, ice and six gallons of water for Ajo.', url: 'https://local.safeway.com/safeway/az/buckeye.html' },
      { name: 'Space Age Restaurant, Gila Bend', text: 'A flying-saucer themed diner on the main street, listed as open daily 6 am to 8 pm.', confirm: true },
    ],
    events: [
      { name: 'Road notices to check', text: 'ADOT has not published its Christmas travel notice; last season it scheduled no closures from Dec 19 to Jan 5. A new I-10 work zone in Buckeye (Verrado Way to Citrus Road) lies on the Dec 26 route and ran full weekend closures in November. Check az511.gov on Dec 21 and on Dec 25.', url: 'https://www.az511.gov/' },
    ],
    special: [
      { name: 'Dec 26 with the museum', text: 'Leave Sedona at 8:00. Museum 10:00 to 1:15 with lunch. Loop 101 and I-10 to the Buckeye Safeway by 2:15. Gila Bend at 3:45. Ajo at 4:45.' },
      { name: 'Dec 26 with the monuments', text: 'Leave at 8:30. Montezuma Castle 9:10 to 9:50. Arcosanti’s 11:00 tour. Rock Springs at 1:00. Buckeye at 3:00. Ajo at 5:15, which is tight: drop one stop for margin.' },
      { name: 'Dec 22, the simple way', text: 'Land by noon, car by 12:45, pie at Rock Springs, Sedona by 4, then Safeway (open to 10 pm) or Whole Foods (to 9 pm) after you have seen the house.' },
    ],
  },
  {
    id: 'guide-ajo',
    area: 'Ajo and Organ Pipe',
    dates: 'Dec 26–28 · two nights',
    intro: 'A quiet copper town and the emptiest national park site on the route. You arrive on Saturday evening and spend Sunday in the monument, when the visitor center is open and rangers give two talks. Bring most of your food with you.',
    todo: [
      { name: 'Kris Eggle Visitor Center', text: 'Open 9 to 5 every day except Thanksgiving and Christmas. Entry is $25 per vehicle, cards only, or the America the Beautiful pass. Fill your water bottles here: there is none on the loop drive.', url: 'https://www.nps.gov/orpi/planyourvisit/hours.htm' },
      { name: 'Ajo Mountain Drive', text: 'A 21-mile one-way loop of gravel and asphalt: two hours of driving, four with stops. The park says a passenger car driven with caution is fine; check your rental contract’s rule on unpaved roads.', url: 'https://www.nps.gov/thingstodo/ajomountaindrive.htm' },
      { name: 'Arch Canyon', text: '1.2 miles round trip and easy, under a double arch you can see from the trailhead, at about mile 9 of the drive.', url: 'https://www.nps.gov/orpi/planyourvisit/hiking.htm' },
      { name: 'Desert View Trail', text: 'A 1.2-mile loop by Twin Peaks Campground, with benches. It is the park’s own pick for sunset.', url: 'https://www.nps.gov/orpi/planyourvisit/hiking.htm' },
      { name: 'Estes Canyon and Bull Pasture', text: 'About 3 miles with a steep 500 ft climb, for the strong walkers. The picnic area at the trailhead has a ramada and vault toilets.', url: 'https://www.nps.gov/orpi/planyourvisit/hiking.htm' },
      { name: 'North Puerto Blanco Drive to Pinkley Peak', text: '10 miles round trip on a two-way road any car can drive, with a picnic area. Stop there: beyond it the road is 4WD and its usual exit is closed. It fills the hour between the 2:00 talk and sunset.', url: 'https://www.nps.gov/orpi/planyourvisit/driving-and-biking.htm' },
      { name: 'What is closed', text: 'South Puerto Blanco Drive, Senita Basin and an 800 ft strip along the border, by a park order effective Nov 18, 2026, for border construction.', url: 'https://www.nps.gov/orpi/planyourvisit/conditions.htm' },
      { name: 'Ajo on foot', text: 'The Spanish Colonial Revival plaza and its arcades, the Curley School (now artists’ housing), and the murals of Artists Alley. An easy hour at dusk on Saturday.', url: 'https://ajoplaza.com/ajo-plaza-businesses', confirm: true },
      { name: 'Alamo Canyon', text: '1.8 miles round trip to an old ranch house, at the end of 3 miles of graded dirt off State Route 85 (unsigned turn at milepost 65.5). Only if you skip the raptor flight on Monday morning.', url: 'https://www.nps.gov/orpi/planyourvisit/alamo-canyon.htm' },
    ],
    eat: [
      { name: 'Bring from Buckeye', text: 'A Saturday dinner that needs no restaurant, Sunday’s picnic lunch (there is no food inside the monument), a backup Sunday dinner, two breakfasts, snacks, ice, and at least six gallons of water.' },
      { name: 'Olsens Marketplace IGA', text: 'The only full grocery: Monday to Saturday 7 am to 6 pm, Sunday 8 to 5. You can top up on Saturday before 6 or on Sunday.', url: 'https://olsensiga.com/locations/ajo/' },
      { name: 'Olsens Patio Cafe', text: 'Breakfast and burgers inside the grocery: Monday to Saturday 7 to 5:30, Sunday 8 to 4, grill from 10. The safe breakfast on Sunday; on Monday you leave as it opens.', url: 'https://olsensiga.com/patio-cafe/' },
      { name: 'Agave Grill', text: 'The sit-down dinner in town, listed daily 5 to 7:30 pm. Phone 520-387-4235 for a table of six on both nights.', confirm: true },
      { name: 'Ajo Pie', text: 'Pizza, listed Friday to Sunday 2 to 8 pm, which fits both of your evenings. One listing marks it temporarily closed, so phone first: 520-251-9520.', confirm: true },
      { name: 'Granny’s Kitchen, Why', text: 'Eleven miles south, on the way to the monument: listed Sunday 7 to 2, closed Saturday. It also opens at 7 on Monday, but a sit-down stop then costs you the raptor flight.', confirm: true },
      { name: 'Coffee', text: 'Curley Coffee Roasters, Wednesday to Sunday 7 to 2 by an old page of its own, is the Sunday choice. Oasis Coffee on the Plaza is listed as closed on Sunday and opens on Monday after you leave.', url: 'https://www.curleycoffee.com/pages/menu', confirm: true },
      { name: 'Sonoran Desert Inn kitchen', text: 'The inn sells house-made frozen meals and makes breakfast if you order by 8:00 pm the evening before. Ask at check-in.', url: 'https://www.sonorancc.com/kitchen' },
    ],
    events: [
      { name: 'Ranger Patio Talks', text: 'Sun Dec 27 at 11:00 and at 2:00 on the visitor center patio: free, no sign-up, 45 minutes to an hour, and the topic changes each day. Programs can be cancelled for staffing or weather: 520-387-6849.', url: 'https://www.nps.gov/orpi/planyourvisit/calendar.htm' },
      { name: 'Dark sky on Dec 27', text: 'Sunset at 5:34 pm, full dark at 7:02, and a 77 percent moon that does not rise until 10:04. On Sat Dec 26 the sky is dark from 7:02 until moonrise at 8:55.' },
      { name: 'Ranger evening program', text: 'Twin Peaks Campground amphitheater, Thursday to Saturday at 6 pm. One is listed for Sat Dec 26, but you reach Ajo at about 4:45 and the monument is 45 minutes farther. There is none on Sunday.', url: 'https://www.nps.gov/orpi/planyourvisit/calendar.htm' },
      { name: 'Saturday market on the Plaza', text: 'Saturdays 9 to noon from October to March. You arrive too late for it on Dec 26.', confirm: true },
    ],
    special: [
      { name: 'Stargazing', text: 'Stay at the Desert View Trail or the campground picnic area after sunset on Dec 27, with a red light and warm layers, or walk to the edge of Ajo after dinner. The park’s Nov 29 alert reports feral dogs near the campground and the visitor center: keep the group together. Drive back slowly: State Route 85 is open range.', url: 'https://www.nps.gov/orpi/planyourvisit/conditions.htm' },
      { name: 'Kitt Peak National Observatory', text: 'Twelve miles off State Route 86 on Dec 28. Telescope tours at 10:00, 11:30 and 1:30 ($24.95; ages 8 to 16 $17.95). The summit is about 28 to 44 °F, and the stop takes the place of the raptor flight: choose one. Book online or call 520-318-8739.', url: 'https://kpno.noirlab.edu/tours-programs/daytime-tours/', confirm: true },
      { name: 'The New Cornelia mine lookout', text: 'A view into the open pit at any hour, a short drive from the plaza. The Historical Society Museum near it is listed as open Thursday to Sunday 12 to 4, hours when you are on the road or in the monument.', url: 'https://www.ajomuseum.com/visitors', confirm: true },
    ],
    house: {
      title: 'At the inn',
      items: [
        { name: 'Sonoran Desert Inn', text: 'A former school on the Curley campus, a short walk from the plaza: 22 rooms and no TVs. Bring cards or a game for Saturday night.' },
        { name: 'Which rooms', text: 'Listed for Dec 26 to 28 on Nov 29: Gallery Suite 3 (sleeps four, $200 a night), rooms with two queen beds ($155), a Kitchenette room with a king bed and a stovetop ($155), and one-bed rooms ($145). The Mesquite Family Suite and Gallery Suites 1 and 2 were not offered. Book online, or phone 520-373-0804.', url: 'https://54e4fbf3ea057.sirvoy.me/' },
        { name: 'Breakfast and frozen meals', text: 'Order breakfast by 8:00 pm the evening before. The Deluxe and Kitchenette rooms have a refrigerator and a microwave, so the inn’s house-made frozen meals are a real dinner backup.' },
      ],
    },
  },
  {
    id: 'guide-tucson',
    area: 'Tucson',
    dates: 'Dec 28–31 · three nights',
    intro: 'Three nights and two full days. The house in your plan is taken for these dates, so the replacement decides how far you drive each evening (see Stays). The Desert Museum fits the drive in on Monday and Kartchner fits the drive out on Thursday, which leaves Tuesday and Wednesday. Restaurant hours are each place’s standing weekly hours; Monday and Tuesday are thin nights (The Coronet, BATA, Penca and Mi Nidito close on both).',
    todo: [
      { name: 'Arizona-Sonora Desert Museum', text: 'Open every day, 8:30 to 5; $29.95 for ages 13 and up. Raptor Free Flight at 10:30, Thursday to Monday, weather permitting: Mon Dec 28 is your day. Allow 3 to 4 hours. Reconfirm the flight at 520-883-2702.', url: 'https://www.desertmuseum.org/visit/', confirm: true },
      { name: 'Mission San Xavier del Bac', text: 'Church and museum open 9 to 4 daily, free. Docent tours of the grounds: Mon Dec 28 at 11:30 and 12:30; Dec 29 to 31 at 9:30, 10:30, 11:30 and 12:30.', url: 'https://www.patronatosanxavier.org/visit/' },
      { name: 'Sabino Canyon Crawler', text: 'An open-air shuttle up the canyon, hourly 9 to 4. $15, ages 3 to 12 $8, plus $8 parking (normally covered by the America the Beautiful pass). Reserve a time online.', url: 'https://www.sabinocanyoncrawler.com/' },
      { name: 'Pima Air & Space Museum', text: 'A very large aircraft collection with indoor hangars for a cold day, on the southeast side near I-10. $22.50 for ages 13 and up; tram $10. Its site shows two closing times (5 and 3), so go in the morning.', url: 'https://pimaair.org/' },
      { name: 'Gates Pass', text: 'The classic overlook in the Tucson Mountains, on the road from the Desert Museum toward town.' },
      { name: 'DeGrazia Gallery in the Sun', text: 'An adobe gallery and chapel in the foothills, 10 to 4, $10. It pairs with Sabino Canyon.', url: 'https://degrazia.org/visit/' },
      { name: 'Mission Garden and the Mercado', text: 'Heritage orchards at the foot of A Mountain (listed Wednesday to Sunday 8 to 2, free), next to the Mercado San Agustín courtyard and its food stalls.', url: 'https://www.missiongarden.org/visit', confirm: true },
      { name: 'Tucson Jewish Museum & Holocaust Center', text: 'In the first synagogue building in Arizona, in Barrio Viejo. Wednesday to Sunday 1 to 5, free: Wed Dec 30 fits.', url: 'https://www.tjmhc.org/visit' },
      { name: 'Colossal Cave', text: 'A dry cave at 70 °F near I-10, southeast of town. The 40-minute Classic tour is $24; the 1½-hour Ladder Tour is $60, for ages 12 and up. Reserve online.', url: 'https://colossalcave.com/tours/' },
      { name: 'Flandrau Science Center and Planetarium', text: 'Shows at 11:00, 12:30, 2:00 and 3:30, Tuesday to Sunday. $27, ages 3 to 15 $19.', url: 'https://flandrau.org/explore/planetarium-shows-times' },
      { name: 'Not worth planning around', text: 'Old Tucson no longer sells daytime admission. The Gaslight Theatre is sold out online for every show from Dec 26 to Jan 3 (box office 520-886-9428 for returns). Mount Lemmon usually runs 25 to 30 °F colder than town.' },
    ],
    eat: [
      { name: 'Tito & Pep', text: 'Mesquite-fired modern Tucson cooking with good vegetable plates, daily 5 to 9. Books on OpenTable. A sound choice for Monday, when much else is shut.', url: 'https://www.titoandpep.com/' },
      { name: 'El Charro Café, downtown', text: 'The Sonoran institution: carne seca, chimichangas, tamales. Daily 11 to 9; reserve through its site.', url: 'https://www.elcharrocafe.com/downtown/' },
      { name: 'The Coronet', text: 'Seasonal cooking on a patio in Barrio Viejo. Closed Sunday to Tuesday, so Wed Dec 30 is your night. Resy seats up to 12.', url: 'https://www.coronettucson.com/' },
      { name: 'BATA', text: 'Live-fire, vegetable-centered shared plates downtown, 5 to 9. Closed Monday and Tuesday, so also a Wednesday choice.', url: 'https://www.batatucson.com/info' },
      { name: 'Kingfisher', text: 'A seafood institution, closed on Sundays, open on all three of your nights.', url: 'https://www.kingfishertucson.com/' },
      { name: 'Sonoran hot dogs', text: 'El Güero Canelo (5201 S 12th Ave) and BK Carne Asada & Hot Dogs across the street: bacon-wrapped dogs in soft buns, at the counter, about ten minutes from Mission San Xavier. El Güero Canelo was listed for sale in October and still appears open.', url: 'https://www.elguerocanelo.com', confirm: true },
      { name: 'Tacos', text: 'BOCA by Maria Mazon on 4th Avenue (daily), Tacos Apson for mesquite-grilled ribs, Taqueria Pico de Gallo for fish tacos, and Seis Kitchen at the Mercado.', url: 'https://www.bocatacos.com/' },
      { name: 'Mi Nidito', text: 'South Tucson’s best-known Sonoran plates. No reservations, expect a wait; closed Monday and Tuesday. Holiday hours unknown: 520-622-5081.', confirm: true },
      { name: 'Tohono O’odham cooking', text: 'Café Santa Rosa (red chile fry-bread tacos; closed Mondays) and La Indita (closed Tuesdays).', url: 'https://www.cafesantarosa.net/' },
      { name: 'Tumerico', text: 'Vegetarian and vegan Latin cooking from a daily board. Closed Mondays.', url: 'https://www.tumerico.com/' },
      { name: 'Breakfast and brunch', text: 'Prep & Pastry (7 to 3), Baja Café, and Teresa’s Mosaic (7 to 9 daily, takes reservations of any size, near I-10). 5 Points is closed on Tuesday and Wednesday, your two mornings.', url: 'https://www.prepandpastry.com/locations' },
      { name: 'Bread, coffee, and tamales for the house', text: 'Barrio Bread (heritage-grain loaves, 9 to 1), Exo Roast Co. (mesquite latte), and La Mesa Tortillas for tamales and tortillas (closed Sunday and Monday, so Dec 29 and 30).', url: 'https://www.lamesatortillas.com/tamales-and-masa' },
    ],
    events: [
      { name: 'Arizona men’s basketball', text: 'Mon Dec 28 at McKale Center against Incarnate Word. The tip-off looks like 7 pm; confirm on the team site.', url: 'https://www.espn.com/mens-college-basketball/team/schedule/_/id/12', confirm: true },
      { name: 'Tucson Roadrunners hockey', text: 'Tucson Arena, Tue Dec 29 at 6:30 pm, against Colorado.', url: 'https://www.tucsonroadrunners.com/news/tucson-roadrunners-announce-2026-27-regular-season-schedule' },
      { name: 'ZooLights Encore Nights, Reid Park Zoo', text: 'Dec 26 to 30, so all three of your nights. Entry 6:00 to 7:30. $15, ages 2 to 14 $10. Timed tickets must be bought ahead.', url: 'https://reidparkzoo.org/zoolights-tickets/' },
      { name: 'LightsUp, Tucson Botanical Gardens', text: 'Light installations, Tuesday to Sunday 6 to 9:30 pm (closed Mon Dec 28). Prices vary by night and it does sell out.', url: 'https://tucsonbotanical.org/lightsup/' },
      { name: 'Hotel Congress', text: 'Tue Dec 29: “The Office” trivia on the plaza at 7 pm, free, all ages. Wed Dec 30: jazz in the Century Room at 6:30 and 8:30, for ages 16 and up.', url: 'https://hotelcongress.com/events/' },
      { name: 'Arizona Bowl', text: 'Sat Jan 2 at the university stadium. You are in Bisbee by then, but you drive past Tucson on I-10 that morning as the crowd arrives.', url: 'https://www.thearizonabowl.com/events' },
    ],
    special: [
      { name: 'Stargazing', text: 'Dec 29 and 30 are moonless evenings. Low and warm: a private telescope session at the house from the Tucson astronomy club, or Tanque Verde Ranch’s astronomy night ($20). High and cold: Kitt Peak ($89) and Mount Lemmon SkyCenter ($85).', url: 'https://tucsonastronomy.org/community-services/tucson-stargazing-adventures/', confirm: true },
      { name: 'A resort pool for a day', text: 'House pools in Tucson are unheated in December unless you pay for heat. ResortPass sells day passes at the JW Marriott Starr Pass (about $40, with a lazy river and slide), the Westin La Paloma ($35, waterslide) and Loews Ventana Canyon ($40). Ask whether the pools are heated in December.', url: 'https://www.resortpass.com/hotel-day-passes/Tucson-41', confirm: true },
      { name: 'Horseback', text: 'Tanque Verde Ranch takes non-guests on rides ($80 to $105; ages 12 and up, or 7 and up at sunset; 520-296-6275). Houston’s runs 2-hour rides into Saguaro East ($120, Monday to Saturday). Boomerang at Colossal Cave has 1-hour rides ($55, ages 6 and up).', url: 'https://www.tucsonhorsebackriding.com/trail-rides', confirm: true },
      { name: 'Food tours', text: 'Tucson Food Tours runs its downtown tour on Wednesdays 11 to 3 (about $90), which fits Dec 30. Secret Food Tours leaves the Mercado daily ($75.99). Groups cap at 10 to 12, so book six seats early.', url: 'https://www.tucsonfoodtours.com/sonoranflavorsfoodtour' },
      { name: 'Airbnb Experiences', text: 'Listed for Tucson: the Tucson Origins walking tour ($50, rated 4.99 from 196 reviews), an agave tasting at Sonora Moonshine ($65, adults), painting a desert postcard ($90), and a true-crime history walk ($28). Dates were not checked.', url: 'https://www.airbnb.com/s/Tucson--AZ/experiences', confirm: true },
      { name: 'Hot-air balloon', text: 'Hot Air Expeditions flies at dawn from Marana, daily and weather permitting: $319 a person plus tax, ages 5 and up. It is cold at that hour.', url: 'https://hotairexpeditions.com/pricing/' },
      { name: 'Cooking class', text: 'Flying Aprons has no public class from Dec 26 to 31. Ask about a private tamale or tortilla class: 520-261-1996.', url: 'https://flyingapronstucson.com/events/month/2026-12/' },
    ],
    house: {
      title: 'At the house',
      items: [
        { name: 'The house in your plan', text: '“Spacious Home with Pool & Bike Access” is unavailable from Dec 23 to Jan 2. What it offered: five bedrooms, three bathrooms, a pool table, ping-pong, a piano and a fire pit, with an unheated pool and no hot tub.' },
        { name: 'If you take the Midtown house', text: 'A heated private hot tub, an unheated pool, foosball and shuffleboard, and a bed for everyone: a king, three queens and a double in five bedrooms, with three bathrooms. Dinner, hockey and ZooLights are about ten minutes away.' },
        { name: 'If you take the east-side house', text: 'A private hot tub, a pool, a patio and games, with five beds in four bedrooms and two bathrooms. Its listing puts Saguaro National Park’s east district 10 minutes away and downtown 22.' },
        { name: 'A dark evening', text: 'Dec 29 and 30 are moonless until after midnight: the hot-tub nights of the Tucson stay.' },
      ],
    },
  },
  {
    id: 'guide-i19',
    area: 'South on I-19',
    dates: 'Tue Dec 29 · day trip',
    intro: 'A missile silo, an art village and a mission along one freeway, all below 3,500 ft. I-19 is signed in kilometers, the only interstate in the country that is.',
    todo: [
      { name: 'Titan Missile Museum', text: 'The only preserved Titan II silo: a 45-minute tour down to the launch control room and the missile itself. Tours every half hour from 10 to 4 on Dec 26 to 30; $19.50 for ages 13 and up, $15 for ages 5 to 12. Reserve online.', url: 'https://titanmissilemuseum.org/tours/' },
      { name: 'Tubac Presidio State Historic Park', text: 'The site of a 1752 Spanish fort, Arizona’s first state park. Tuesday to Sunday 9 to 3, last entry at 2; $10 for ages 14 and up.', url: 'https://www.tubacpresidio.org/visit' },
      { name: 'Tubac village', text: 'Galleries and shops, typically open about 10 to 5, and the Tubac Center of the Arts.', url: 'https://www.tubacarts.org/', confirm: true },
      { name: 'Tumacácori National Historical Park', text: 'A ruined mission church, its orchard and a small museum. 9 to 5; $10 per person aged 16 and up, cards only, or the pass. The tortilla-making demonstration runs on weekends, so not on your Tuesday.', url: 'https://www.nps.gov/tuma/planyourvisit/hours.htm' },
    ],
    eat: [
      { name: 'Lunch in Tubac', text: 'Long-standing choices are Elvira’s (Mexican, known for its moles), Shelby’s Bistro and the Tubac Deli. These were not checked for 2026, so look them up that morning.', confirm: true },
      { name: 'Wisdom’s Café, Tumacácori', text: 'A roadside institution known for fruit burritos. It has traditionally closed on Sundays, so a Tuesday should work; not checked for 2026.', confirm: true },
    ],
    events: [
      { name: 'Nothing dated for your day', text: 'Tubac’s Luminaria Nights was Dec 4 and 5. The arts center’s exhibitions run to Jan 3.', url: 'https://www.tubacpresidio.org/' },
    ],
    special: [
      { name: 'Start with a docent tour at San Xavier', text: 'The mission is at I-19 exit 92. Tuesday tours are at 9:30, 10:30, 11:30 and 12:30 and last an hour or more; take the 9:30 and book the Titan tour for 11:30.', url: 'https://www.patronatosanxavier.org/visit/' },
      { name: 'Pima Air & Space combination', text: 'The Titan Missile Museum and Pima Air & Space are sister museums. If the missile tour is the hit of the day, give the air museum Wednesday morning.', url: 'https://pimaair.org/' },
    ],
  },
  {
    id: 'guide-cochise',
    area: 'Kartchner, Tombstone and Bisbee',
    dates: 'Dec 31–Jan 2 · two nights',
    intro: 'The cave is warm and the two towns are not: Tombstone is at 4,500 ft and Bisbee at 5,300. You sleep two nights in a 1901 house in Old Bisbee, and New Year’s Eve happens in the streets around it.',
    todo: [
      { name: 'Kartchner Caverns State Park', text: 'Rotunda and Throne Room tour: 1½ hours in a living cave at 70 °F and 99 percent humidity. $30 for ages 14 and up. On Nov 29 every Dec 31 tour from 9:00 to 3:00 had 10 to 20 seats. No phones or cameras inside.', url: 'https://azstateparks.com/kartchner/cave-tours/tours' },
      { name: 'O.K. Corral', text: 'Gunfight reenactments at 11, 1 and 3; $10. Open every day except Thanksgiving and Christmas. Online tickets are sold only for the next day or later, and same-day tickets at the gate often sell out.', url: 'https://www.okcorral.com/buy-tickets' },
      { name: 'Tombstone Courthouse State Historic Park', text: 'The 1882 courthouse, now the town’s best museum. 9 to 4:30; $10 for ages 14 and up. Open on Dec 31 and Jan 1.', url: 'https://azstateparks.com/tombstone' },
      { name: 'Boothill and the Bird Cage Theatre', text: 'Boothill Graveyard is $6, 8 to 5. The Bird Cage Theatre is listed at $19, 9 to 6, with evening ghost tours.', url: 'https://discoverboothill.com/', confirm: true },
      { name: 'Queen Mine Tour, Bisbee', text: 'A mine train ride underground in a hard hat and lamp, about an hour. $18, ages 6 to 12 $9, no children under 6. On Jan 1: 9:00, 10:30, 12:00, 2:00 and 3:30. Reservation required: 520-432-2071.', url: 'https://www.copperqueenmine.com/services-1' },
      { name: 'Old Bisbee on foot', text: 'Main Street, Brewery Gulch, the staircases, and the Bisbee Mining & Historical Museum (10 to 4 every day except Thanksgiving and Christmas, $12).', url: 'https://bisbeemuseum.org/' },
      { name: 'Erie Street in Lowell and the Lavender Pit', text: 'A street kept as it looked in the 1950s, with period cars at the curb, beside the overlook of the open pit. Free, 30 minutes together.' },
      { name: 'Whitewater Draw Wildlife Area', text: 'Arizona Game and Fish expects more than 20,000 sandhill cranes this winter. They fly out at sunrise and return before noon, so 11 to 2 works. Free, with viewing platforms and toilets; 45 minutes from Bisbee.', url: 'https://gilaherald.com/thousands-of-sandhill-cranes-flock-to-whitewater-draw/' },
      { name: 'San Pedro House', text: 'Flat trails under the cottonwoods of the San Pedro River, 25 minutes from Bisbee, free. Listed as open 9:30 to 4:30 daily; the holiday is not addressed.', url: 'https://www.blm.gov/visit/san-pedro-house', confirm: true },
      { name: 'Chiricahua National Park', text: 'Arizona’s newest national park, redesignated on Oct 20, 2026: rock spires and an 8-mile scenic drive, free. It is two hours each way from Bisbee, and its visitor center is probably closed on Jan 1 while the road and trails stay open. A full clear-day trip, the day before a long drive.', url: 'https://www.nps.gov/chir/planyourvisit/conditions.htm', confirm: true },
      { name: 'Closed on Jan 1', text: 'Ramsey Canyon Preserve, and Slaughter Ranch (closed to visitors with no reopening date). Coronado National Memorial’s visitor center may be closed; the road to Montezuma Pass beyond it is unpaved.', url: 'https://www.nps.gov/coro/planyourvisit/gettingaround.htm' },
    ],
    eat: [
      { name: 'New Year’s Eve dinner', text: 'Nothing is published. Phone this week: Café Roka (Thursday 5 to 9; 520-432-5153) and Bisbee’s Table (daily 11 to 9, 95 seats; 520-432-6788). The Bisbee Royale sells dinner from its 6 pm doors (520-353-4369), and the Legion Bar & Grill serves barbecue from 4.', url: 'https://www.discoverbisbee.com/ad/cafe-roka/', confirm: true },
      { name: 'If nothing can be reserved', text: 'Eat at opening (Screaming Banshee Pizza at 4, Café Roka at 5), or make lunch the main meal in Tombstone and cook at the house: the Safeway at 101 Naco Highway is open 6 am to 10 pm on normal days.', url: 'https://local.safeway.com/safeway/az/bisbee/101-naco-hwy.html', confirm: true },
      { name: 'New Year’s Day dinner', text: 'Café Roka is open Friday 5 to 11 and wants a reservation. Bisbee’s Table, Screaming Banshee (Friday 12 to 8) and Thuy’s Noodle Shop (11 to 7) are the others.', url: 'https://www.discoverbisbee.com/ad/bisbees-table/', confirm: true },
      { name: 'Bisbee Breakfast Club', text: 'Daily 7 to 3. Its own site gives 202 Tombstone Canyon and older listings give Erie Street in Lowell, so check the map before you go.', url: 'https://www.bisbeebreakfastclub.com/', confirm: true },
      { name: 'Old Bisbee Brewing', text: 'House beers and root beer in Brewery Gulch, from noon on weekdays.', confirm: true },
      { name: 'Tombstone lunch', text: 'The Longhorn Restaurant (daily 8 to 8) and Big Nose Kate’s Saloon (live music daily, kitchen to 8).', url: 'https://www.thelonghornrestaurant.com/' },
    ],
    events: [
      { name: 'New Year’s Eve in the streets', text: 'This year’s “New Year’s Eve in BZB!” is announced without details. Last year: a party at the Jonquil Motel from 7 pm, a children’s ball drop at 9, a parade from the Iron Man statue down Main Street to City Park at 10, and a fire show in the park from 11:20. Free, outdoors, all ages. Look at This Week in Bisbee on Dec 29.', url: 'https://thisweekinbisbee.com/', confirm: true },
      { name: 'Lantern parade', text: 'The library is holding paper-lantern workshops on Dec 5, 12 and 19 for “the upcoming Winter Solstice and New Year’s Parades”. Time and route are not published.', url: 'https://www.bisbeeaz.gov/Calendar.aspx?EID=8975', confirm: true },
      { name: 'A Royale Masquerade', text: 'Bisbee Royale, 94 Main Street: doors at 6, jazz from 8:00 to 9:30, the Times Square ball drop on screen at 9:30 to 10:00, then a dance party to midnight. Masks and formal dress. The price is not shown ($55 on one listing); ask at 520-353-4369 whether minors are admitted.', url: 'https://www.eventbrite.com/e/a-royale-masquerade-swing-into-the-new-year-with-feliz-tickets-2004676182426', confirm: true },
      { name: 'Old Bisbee Ghost Tour', text: 'Nightly at 7 pm, 1¾ hours, $20, ages 6 and up. Outdoors and cold, with many stairs. Dec 31 and Jan 1 are not confirmed: 520-432-3308.', url: 'https://www.oldbisbeeghosttour.com/old-bisbee-ghost-tour', confirm: true },
      { name: 'New Year’s Day', text: 'The Bisbee Rhythm Revue plays blues at the Bisbee Grand at 2 pm ($5 suggested). Last year a costume parade left Walsh Avenue at noon; it is not announced yet. Kartchner’s guided First Day Hike is at 10 am.', url: 'https://www.bisbeegrandhotel.com/events' },
      { name: 'A moonless midnight', text: 'On Dec 31 the sun sets at 5:28, the sky is dark by 6:54, and the moon does not rise until about 2:00 am. On the night of Jan 1 it rises at about 3:00 am.' },
    ],
    special: [
      { name: 'The Big Room at Kartchner', text: 'The larger of the two cave tours has no room for six through Dec 31 but had seats on Jan 1 at 11:45, 1:45 and 2:45. It is an hour from Bisbee, and it has to come before the Queen Mine, not after it.', url: 'https://azstateparks.com/reserve/kartchner/tours/' },
      { name: 'Lavender Jeep Tours', text: 'Jeep tours of Bisbee and the pit from the Copper Queen lobby: $55 for an hour to $85 for two, by appointment at 520-432-5369. Holiday operation is not stated.', url: 'https://lavenderjeeptours.com/tour-details/', confirm: true },
      { name: 'Good Enough Mine Tour, Tombstone', text: 'A silver mine under the town, with tours from 10 to 4. Going after Kartchner, as you are, raises no problem with the cave’s clothing rule.', url: 'http://goodenoughsilvermine.com', confirm: true },
      { name: 'Airbnb Experiences', text: 'Three are listed around Bisbee: “Ride Through Old Bisbee’s Hidden Gems” ($44, 1½ hours, rated 5.0 from 17), “Explore a backyard alpaca ranch” in Hereford ($12, 1 hour, rated 4.94 from 140), and a 2½-hour horseback ride near Sierra Vista ($190). Dates were not checked.', url: 'https://www.airbnb.com/s/Bisbee--AZ/experiences', confirm: true },
    ],
    house: {
      title: 'At the house',
      items: [
        { name: 'Hot tub at midnight', text: 'A private hot tub and a barbecue patio. On New Year’s Eve the moon does not rise until about 2:00 am.' },
        { name: 'A grand piano', text: 'In a 1901 house in the Historic District, a walk from the shops and from the street party.' },
        { name: 'Beds', text: 'Three bedrooms (a king; two singles; a double) plus sofa beds, and two bathrooms. For six, two people share the double or someone takes a sofa bed.' },
        { name: 'No fire pit', text: 'The listing says fires are not permitted because of a burn ban.' },
        { name: 'Parking and noise', text: 'Parking is shared with the cottage next door. Ask the host whether an extended SUV fits, where to leave it during the parade on Dec 31, and how much of the Main Street noise reaches the house.' },
      ],
    },
  },
];

// pick = the family's own choice; suggest = this page's suggested replacement; tag overrides the card label.
export type StayOption = { name: string; blurb: string; url?: string; coords: [number, number]; pick?: boolean; suggest?: boolean; tag?: string; status: string };
export type StayBlock = { id: string; dates: string; nights: string; area: string; headline: string; days: string[]; note?: string; options: StayOption[] };

// Prices and availability below were read on Nov 29, 2026 from the listings themselves, for six guests on the family's dates.
export const stayBlocks: StayBlock[] = [
  {
    id: 'sedona',
    dates: 'Dec 22–26',
    nights: '4 nights',
    area: 'West Sedona, Arizona',
    headline: 'A house under Thunder Mountain, with a hot tub and a fire pit.',
    days: ['dec22', 'dec23', 'dec24', 'dec25'],
    note: 'Available on Nov 29 at $2,180 for the four nights, all fees included (shown as reduced from $2,693). Cancellation is free for 24 hours after booking, and a partial refund is given only if you cancel before Dec 15. Before you pay: decide who shares a king bed, price trip insurance, and ask whether firewood is supplied.',
    options: [
      {
        name: 'Airbnb: “Red Rock Retreat w/ Hot Tub & Firepit”',
        blurb: 'An entire house in West Sedona. Three bedrooms, each with a king bed and a queen sofa bed; two bathrooms; a six-person hot tub, a fire pit, a fenced patio, a full kitchen, and a washer and dryer. Rated 5.0 from 81 stays.',
        url: 'https://www.airbnb.com/rooms/1533269834566959727',
        coords: [34.873, -111.808],
        pick: true,
        status: 'Available: $2,180 for Dec 22 to 26. Trailheads, the Amitabha Stupa and the supermarkets are two to five minutes away by the listing’s count; Uptown is seven. The pin shows the neighborhood, not the house.',
      },
    ],
  },
  {
    id: 'ajo',
    dates: 'Dec 26–28',
    nights: '2 nights',
    area: 'Ajo, Arizona',
    headline: 'The old school near the plaza: two units, booked online.',
    days: ['dec26', 'dec27'],
    note: 'The inn’s booking page listed these for Dec 26 to 28 on Nov 29: Gallery Suite 3 (sleeps four) at $200 a night, rooms with two queen beds (up to four) at $155, a Kitchenette room with a king bed and a stovetop at $155, and one-bed rooms at $145. The Mesquite Family Suite and Gallery Suites 1 and 2 were not offered. For six, take Gallery Suite 3 with the Kitchenette room ($710 for both nights before tax), or two rooms with two queen beds ($620). If Ajo fills, the fallback is Gila Bend, 42 miles north.',
    options: [
      {
        name: 'Sonoran Desert Inn',
        blurb: 'A former school on the Curley campus, a short walk from the plaza: 22 rooms, no TVs. The Deluxe and Kitchenette rooms have a refrigerator and a microwave; the Kitchenette room adds a stovetop and cookware.',
        url: 'https://54e4fbf3ea057.sirvoy.me/',
        coords: [32.3712, -112.8666],
        pick: true,
        status: 'Available: book two units on the inn’s own booking page, or call 520-373-0804.',
      },
      {
        name: 'The Farmers Inn at the Guesthouse',
        blurb: 'The old mining-company guest house, now a four-room bed and breakfast. Take three rooms.',
        url: 'https://www.farmersinnajo.com/rooms',
        coords: [32.3694, -112.8697],
        status: '$150 to $180 a room. Phone bookings only: 480-516-5445. Not checked for Dec 26 and 27.',
      },
      {
        name: 'A whole house in Ajo (Vrbo 3117405)',
        blurb: 'A remodeled two-bedroom house in the center of town that sleeps eight, a 15-minute walk from the plaza.',
        url: 'https://www.vrbo.com/3117405',
        coords: [32.3725, -112.862],
        status: 'Seen in search results only. Dates and price not checked.',
      },
    ],
  },
  {
    id: 'tucson',
    dates: 'Dec 28–31',
    nights: '3 nights',
    area: 'Tucson, Arizona',
    headline: 'The house in your plan is taken. Four that are open, each with a hot tub.',
    days: ['dec28', 'dec29', 'dec30'],
    note: 'On Nov 29 the listing in your plan showed every night from Dec 23 to Jan 2 as unavailable. A search for Dec 28 to 31, six guests, four or more bedrooms and a hot tub returned 24 houses in and around Tucson; these are the ones that fit best. Prices are for the three nights with all fees. Pins show the neighborhood, not the house.',
    options: [
      {
        name: 'Airbnb: “Spacious Home with Pool & Bike Access”',
        blurb: 'A 2,900 sq ft two-story house near trails in southeast Tucson. Five bedrooms (a king, three queens and two singles), three bathrooms, a pool table, ping-pong, a piano, a wood fire pit, an unheated pool and no hot tub. Rated 4.98 from 126 stays.',
        url: 'https://www.airbnb.com/rooms/1077496178704719261',
        coords: [32.12, -110.8],
        tag: 'Your choice · not available',
        status: 'Not available: the calendar is blocked from Dec 23 to Jan 2. Its next open check-in is Jan 3.',
      },
      {
        name: 'Airbnb: “Pool & Hot Tub | 5 BR 3 BA | Game Room | Midtown”',
        blurb: 'Five bedrooms (a king, three queens and a double), three bathrooms, a heated private hot tub, an unheated pool, foosball and shuffleboard, and a fenced yard. Central Tucson, just north of the university’s track and soccer fields near Broadway. Rated 4.91 from 89 stays.',
        url: 'https://www.airbnb.com/rooms/766966076550501865',
        coords: [32.221, -110.933],
        suggest: true,
        tag: 'Suggested replacement',
        status: 'Available: $1,680 (shown as reduced from $2,013). Check-in from 4 pm, checkout by 10 am. Free cancellation for 24 hours, then a partial refund if you cancel before Dec 21. A $90.95 damage waiver or a refundable $2,000 deposit is added after booking.',
      },
      {
        name: 'Airbnb: “Sun & Fun in the SW - Pool, Jacuzzi, Patio & Games”',
        blurb: 'Four bedrooms with five beds (a room with two doubles, two queen rooms and a king), two bathrooms, a private hot tub, a pool and games. East side: by its listing 10 minutes from Saguaro National Park’s east district and 22 minutes from downtown. Rated 5.0 from 102 stays.',
        url: 'https://www.airbnb.com/rooms/607993712573717253',
        coords: [32.197, -110.79],
        status: 'Available: $1,018, nothing to pay today, free cancellation before Dec 27. The value choice, and the one you can still undo.',
      },
      {
        name: 'Airbnb: “My Grandma’s House”',
        blurb: 'Four bedrooms (three kings and a double), two bathrooms, a pool and a hot tub in north-central Tucson, near Limberlost Family Park. Rated 4.97 from 76 stays.',
        url: 'https://www.airbnb.com/rooms/1555834433553432847',
        coords: [32.2836, -110.9665],
        status: 'Available: $1,072. Heat for the hot tub or pool is by request for an extra fee. Non-refundable after the first 24 hours.',
      },
      {
        name: 'Airbnb: “Private HOT TUB! Stylish home in Casas Adobes!”',
        blurb: 'Four bedrooms (a king and three queens) plus two single beds in the living room, three bathrooms, a pool and a private hot tub. Northwest side, 20 minutes from the university by its listing. Rated 4.99 from 152 stays.',
        url: 'https://www.airbnb.com/rooms/694838673362535754',
        coords: [32.335, -110.992],
        status: 'Available: $2,591. Free cancellation for 24 hours, then a partial refund if you cancel before Dec 21.',
      },
    ],
  },
  {
    id: 'bisbee',
    dates: 'Dec 31–Jan 2',
    nights: '2 nights',
    area: 'Old Bisbee, Arizona',
    headline: 'A 1901 house with a hot tub, in the middle of New Year’s Eve.',
    days: ['dec31', 'jan1'],
    note: 'Available on Nov 29 at $670 for the two nights, all fees included (shown as reduced from $900). Cancellation is free until 4:00 pm on Dec 1, then a partial refund until Dec 24, so you can book it now and still change the last night after you see the flights (issue 2). Ask the host two things: where an extended SUV parks, and how much street noise reaches the house on Dec 31. The hotels listed after it were not checked for these dates.',
    options: [
      {
        name: 'Airbnb: “Copper Queen Retreat in Bisbee - With Hot Tub!”',
        blurb: 'A 1901 house in the Historic District, a walk from the shops. Three bedrooms (a king; two singles; a double) plus sofa beds, two bathrooms, a private hot tub, a barbecue patio and a grand piano. Rated 4.99 from 146 stays.',
        url: 'https://www.airbnb.com/rooms/835696145235202370',
        coords: [31.4418, -109.9164],
        pick: true,
        status: 'Available: $670 for Dec 31 to Jan 2. Parking is shared with the cottage next door, and fires are not permitted. The pin shows the district, not the house.',
      },
      {
        name: 'Copper Queen Hotel',
        blurb: 'The 1902 grand hotel beside the mining museum. Three rooms needed.',
        url: 'https://copperqueen.com/rooms/',
        coords: [31.4423, -109.9143],
        status: 'Rates were not readable online. Call 520-432-2216.',
      },
      {
        name: 'Letson Loft Hotel',
        blurb: 'An eight-room boutique hotel upstairs on Main Street, with king rooms and a suite with a sofa bed. No elevator; street parking.',
        url: 'https://secure.thinkreservations.com/letsonlofthotel/reservations',
        coords: [31.4416, -109.916],
        status: 'Rooms were $205 to $225 on Dec 29. On Main Street, so expect New Year’s Eve noise.',
      },
    ],
  },
  {
    id: 'phoenix-airport',
    dates: 'Jan 1–2',
    nights: 'only if you move the last night',
    area: 'Near Phoenix Sky Harbor',
    headline: 'The fallback: ten minutes from the luminarias and the airport.',
    days: [],
    note: 'This is option B of decision 1, for the case where one of the Jan 2 flights leaves before about 3:30 pm. Las Noches de las Luminarias at the Desert Botanical Garden runs on Jan 1 from 5 to 9:30 pm (adults $39.95 to $44.95, ages 2 to 17 $18.95, dated tickets).',
    options: [
      {
        name: 'Drury Inn & Suites Phoenix Airport',
        blurb: 'Three miles from the terminals with a free 24-hour shuttle, a heated outdoor pool and whirlpool, free breakfast and a free hot evening buffet. A suite holds six, or take two rooms.',
        url: 'https://www.druryhotels.com/locations/phoenix-az/drury-inn-and-suites-phoenix-airport',
        coords: [33.4133, -112.0091],
        status: 'Rate not shown. Book with free cancellation.',
      },
    ],
  },
];

export type Pin = { id: string; kind: 'airport' | 'sight'; name: string; coords: [number, number]; days: string[]; text: string; url?: string };

export const pins: Pin[] = [
  { id: 'phx', kind: 'airport', name: 'Phoenix Sky Harbor (PHX)', coords: [33.4342, -112.0116], days: ['dec22', 'jan2'], text: 'Meet here on Dec 22 and collect the Costco rental. Return it and fly home on Jan 2.', url: 'https://www.skyharbor.com/' },
  { id: 'rocksprings', kind: 'sight', name: 'Rock Springs Cafe', coords: [34.0487, -112.1493], days: ['dec22'], text: 'Pie stop at I-17 exit 242. Open 7 am to 8 pm.', url: 'https://www.rockspringscafe.com/' },
  { id: 'bellrock', kind: 'sight', name: 'Bell Rock and Courthouse Butte', coords: [34.8056, -111.7667], days: ['dec23'], text: 'The sunny walk for a cold morning: a 3.8-mile loop, or any shorter length of the pathway.', url: trail('courthouse-butte-loop-trail-no-135') },
  { id: 'chapel', kind: 'sight', name: 'Chapel of the Holy Cross', coords: [34.832, -111.7668], days: ['dec23'], text: 'Open 9 to 5, last car at 4:30. Listed as closed on Christmas Day.', url: 'https://visitsedona.com/sedona-secret-7/spiritual/chapel-of-the-holy-cross/' },
  { id: 'tlaq', kind: 'sight', name: 'Tlaquepaque', coords: [34.8627, -111.7633], days: ['dec23'], text: 'Arts village with galleries and restaurants. Closed on Christmas Day. Pin is approximate.', url: 'https://tlaq.com/hours' },
  { id: 'airportmesa', kind: 'sight', name: 'Airport Mesa viewpoint', coords: [34.8558, -111.7791], days: ['dec23'], text: 'Full moon rises at about 4:59 pm on Dec 23; sunset is at 5:21. Be here by 4:15.' },
  { id: 'cathedral', kind: 'sight', name: 'Cathedral Rock trailhead', coords: [34.8252, -111.7885], days: ['dec25'], text: 'Shuttle only on Dec 23, 24 and 26; open to cars on Dec 25. Steep, and only when dry. Pin is approximate.', url: 'https://sedonashuttle.com/routes/route-15/' },
  { id: 'fay', kind: 'sight', name: 'Fay Canyon and Doe Mountain trailheads', coords: [34.9018, -111.8577], days: ['dec25'], text: 'Two short walks on paved Boynton Pass Road, 15 minutes from the house. Pin is approximate.', url: trail('fay-canyon-trail-no-53-red-rock') },
  { id: 'stupa', kind: 'sight', name: 'Amitabha Stupa', coords: [34.8756, -111.8083], days: ['dec25'], text: 'A Buddhist stupa and peace park under Thunder Mountain, two minutes from the house. Meditation at 3:30 pm on Dec 25.' },
  { id: 'sliderock', kind: 'sight', name: 'Slide Rock State Park (optional)', coords: [34.9438, -111.7532], days: [], text: 'The one creek-side park still open. State Route 89A is closed farther up the canyon, from milepost 387.', url: 'https://azstateparks.com/slide-rock' },
  { id: 'montezuma', kind: 'sight', name: 'Montezuma Castle', coords: [34.6131, -111.8367], days: ['dec24'], text: 'Cliff dwelling on a short paved loop. 9:00 to 4:45, closed Dec 25; it may close early on Dec 24. Buy the America the Beautiful pass here.', url: 'https://www.nps.gov/moca/planyourvisit/hours.htm' },
  { id: 'well', kind: 'sight', name: 'Montezuma Well', coords: [34.6491, -111.7523], days: ['dec24'], text: 'A sinkhole lake with cliff rooms on its rim. Free. Pin is approximate.', url: 'https://www.nps.gov/moca/planyourvisit/hours.htm' },
  { id: 'cottonwood', kind: 'sight', name: 'Old Town Cottonwood', coords: [34.7469, -112.027], days: ['dec24'], text: 'Lunch, tasting rooms and shops on one street.' },
  { id: 'tuzigoot', kind: 'sight', name: 'Tuzigoot National Monument', coords: [34.7734, -112.0288], days: ['dec24'], text: 'Hilltop pueblo and museum. 9:00 to 4:45, closed Dec 25; it may close early on Dec 24, so go before lunch. Same ticket as Montezuma Castle.', url: 'https://www.nps.gov/tuzi/planyourvisit/hours.htm' },
  { id: 'copper', kind: 'sight', name: 'Arizona Copper Art Museum', coords: [34.771, -112.0569], days: ['dec24'], text: 'The indoor hour in the valley. Daily 10 to 4:30, $11.', url: 'https://www.arizonacopperartmuseum.com/' },
  { id: 'jerome', kind: 'sight', name: 'Jerome (before 2 pm on Dec 24)', coords: [34.7489, -112.1138], days: ['dec24'], text: 'A copper town on a steep hillside, about 9 °F colder than Sedona. Its state historic park closes at 2 on Christmas Eve.', url: 'https://azstateparks.com/jerome' },
  { id: 'pagesprings', kind: 'sight', name: 'Page Springs Cellars', coords: [34.7659, -111.8935], days: ['dec24', 'dec25'], text: 'Winery bistro on Oak Creek. Open Dec 24 from 11 to 5 and Dec 25 from 11 to 4. Pin is approximate.', url: 'https://pagespringscellars.com/' },
  { id: 'outofafrica', kind: 'sight', name: 'Out of Africa Wildlife Park (alternative)', coords: [34.6112, -111.9242], days: [], text: 'The full-day alternative on Dec 24. 9:30 to 5, $42.95.', url: 'https://outofafricapark.com/visit/' },
  { id: 'arcosanti', kind: 'sight', name: 'Arcosanti (alternative stop)', coords: [34.3428, -112.1006], days: [], text: 'Tours Thursday to Monday at 9, 11 and 2. Part of the Dec 26 alternative.', url: 'https://arcosanti.org/visit/tours/' },
  { id: 'mim', kind: 'sight', name: 'Musical Instrument Museum', coords: [33.6675, -111.9783], days: ['dec26'], text: 'The one stop on the long drive: three hours with lunch. Daily 9 to 5.', url: 'https://mim.org/plan-your-visit/' },
  { id: 'buckeye', kind: 'sight', name: 'Safeway, Buckeye', coords: [33.4658, -112.5021], days: ['dec26'], text: 'I-10 exit 120. Buy the food and water for Ajo here.', url: 'https://local.safeway.com/safeway/az/buckeye.html' },
  { id: 'gilabend', kind: 'sight', name: 'Gila Bend', coords: [32.9478, -112.7168], days: ['dec26'], text: 'Last fuel before Ajo, 42 miles on.' },
  { id: 'ajoplaza', kind: 'sight', name: 'Ajo Plaza', coords: [32.3716, -112.8606], days: ['dec26'], text: 'A Spanish-revival plaza in a small copper town. Dusk on Dec 26.', url: 'https://ajoplaza.com/ajo-plaza-businesses' },
  { id: 'orpi', kind: 'sight', name: 'Kris Eggle Visitor Center, Organ Pipe', coords: [31.9546, -112.8003], days: ['dec27'], text: 'Open 9 to 5. Ranger talks on the patio at 11:00 and 2:00 on Sunday.', url: 'https://www.nps.gov/orpi/planyourvisit/conditions.htm' },
  { id: 'ajomtn', kind: 'sight', name: 'Ajo Mountain Drive: Arch Canyon and Estes Canyon', coords: [32.02, -112.703], days: ['dec27'], text: 'The 21-mile loop: Arch Canyon walk, picnic area with toilets at Estes Canyon. Pin is approximate.', url: 'https://www.nps.gov/thingstodo/ajomountaindrive.htm' },
  { id: 'desertview', kind: 'sight', name: 'Desert View Trail', coords: [31.9406, -112.8109], days: ['dec27'], text: 'Sunset loop of 1.2 miles by the campground, then the stars: dark from 7:02 pm, moonrise at 10:04.', url: 'https://www.nps.gov/orpi/planyourvisit/hiking.htm' },
  { id: 'kittpeak', kind: 'sight', name: 'Kitt Peak National Observatory (optional, cold)', coords: [31.9597, -111.599], days: [], text: 'Twelve miles off State Route 86. It takes the place of the raptor flight on Dec 28.', url: 'https://kpno.noirlab.edu/tours-programs/daytime-tours/' },
  { id: 'desertmuseum', kind: 'sight', name: 'Arizona-Sonora Desert Museum', coords: [32.244, -111.1682], days: ['dec28'], text: 'Zoo and botanical garden in the desert. Raptor Free Flight at 10:30 on Mon Dec 28.', url: 'https://www.desertmuseum.org/visit/' },
  { id: 'gatespass', kind: 'sight', name: 'Gates Pass overlook', coords: [32.2231, -111.1009], days: ['dec28'], text: 'Viewpoint in the Tucson Mountains on the way into town.' },
  { id: 'sanxavier', kind: 'sight', name: 'Mission San Xavier del Bac', coords: [32.1073, -110.9999], days: ['dec28'], text: 'A white Spanish colonial church. Open 9 to 4; docent tours on Tuesday and Wednesday from 9:30.', url: 'https://www.patronatosanxavier.org/visit/' },
  { id: 'mckale', kind: 'sight', name: 'McKale Center', coords: [32.2304, -110.946], days: ['dec28'], text: 'Arizona men’s basketball on Mon Dec 28; confirm the time.', url: 'https://www.espn.com/mens-college-basketball/team/schedule/_/id/12' },
  { id: 'titan', kind: 'sight', name: 'Titan Missile Museum', coords: [31.9027, -110.9992], days: ['dec29'], text: 'Underground tour of the only preserved Titan II silo. Reserve online.', url: 'https://titanmissilemuseum.org/tours/' },
  { id: 'tubac', kind: 'sight', name: 'Tubac and its Presidio', coords: [31.6118, -111.0466], days: ['dec29'], text: 'Art village and the 1752 fort site. Presidio open Tuesday to Sunday 9 to 3.', url: 'https://www.tubacpresidio.org/visit' },
  { id: 'tumacacori', kind: 'sight', name: 'Tumacácori National Historical Park', coords: [31.5688, -111.0522], days: ['dec29'], text: 'A ruined Franciscan mission. 9 to 5.', url: 'https://www.nps.gov/tuma/planyourvisit/hours.htm' },
  { id: 'arena', kind: 'sight', name: 'Tucson Arena', coords: [32.2187, -110.9744], days: ['dec29'], text: 'Roadrunners hockey on Tue Dec 29 at 6:30 pm.', url: 'https://www.tucsonroadrunners.com/news/tucson-roadrunners-announce-2026-27-regular-season-schedule' },
  { id: 'sabino', kind: 'sight', name: 'Sabino Canyon', coords: [32.3101, -110.8223], days: ['dec30'], text: 'Canyon shuttle hourly 9 to 4; reserve a time.', url: 'https://www.sabinocanyoncrawler.com/' },
  { id: 'pima', kind: 'sight', name: 'Pima Air & Space Museum', coords: [32.1397, -110.8686], days: ['dec30'], text: 'A very large aircraft collection with indoor hangars. Go in the morning.', url: 'https://pimaair.org/' },
  { id: 'mercado', kind: 'sight', name: 'Mercado San Agustín and Mission Garden', coords: [32.2199, -110.9858], days: ['dec30'], text: 'Lunch in the courtyard, then the heritage orchards next door.', url: 'https://www.missiongarden.org/visit' },
  { id: 'zoo', kind: 'sight', name: 'Reid Park Zoo (ZooLights)', coords: [32.2088, -110.9202], days: ['dec30'], text: 'ZooLights Encore Nights through Dec 30, entry 6:00 to 7:30. Timed tickets.', url: 'https://reidparkzoo.org/zoolights-tickets/' },
  { id: 'kartchner', kind: 'sight', name: 'Kartchner Caverns State Park', coords: [31.8366, -110.3453], days: ['dec31'], text: 'A living limestone cave at 70 °F. 9:00 Rotunda and Throne Room tour on Dec 31; book now.', url: 'https://azstateparks.com/reserve/kartchner/tours/' },
  { id: 'tombstone', kind: 'sight', name: 'O.K. Corral, Tombstone', coords: [31.7133, -110.0675], days: ['dec31'], text: 'Gunfights at 11, 1 and 3. Buy tickets online by the day before.', url: 'https://www.okcorral.com/buy-tickets' },
  { id: 'queenmine', kind: 'sight', name: 'Queen Mine Tour, Bisbee', coords: [31.4399, -109.9117], days: ['jan1'], text: 'Mine train ride underground; cold inside. Reservation required. Pin is approximate.', url: 'https://www.copperqueenmine.com/services-1' },
  { id: 'lowell', kind: 'sight', name: 'Erie Street, Lowell, and the Lavender Pit', coords: [31.4303, -109.894], days: ['jan1'], text: 'A street kept as it looked in the 1950s, next to the overlook of the open pit.' },
  { id: 'whitewater', kind: 'sight', name: 'Whitewater Draw Wildlife Area', coords: [31.5607, -109.719], days: ['jan1'], text: 'More than 20,000 sandhill cranes, on the ground through the middle of the day. Free. Pin is approximate.', url: 'https://gilaherald.com/thousands-of-sandhill-cranes-flock-to-whitewater-draw/' },
];

// Which map legs belong to which day.
export const legDays: Record<string, string> = {
  l1: 'dec22',
  s1: 'dec23',
  s2: 'dec24',
  s3: 'dec25',
  l2: 'dec26',
  s4: 'dec27',
  l3: 'dec28',
  s5: 'dec29',
  s6: 'dec30',
  l4: 'dec31',
  s7: 'jan1',
  l5: 'jan2',
};

export type Photo = { src: string; stop: string; title: string; alt: string; note: string; credit: string; license: string; source: string };

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

// The panorama above the itinerary.
export const panorama = {
  src: 'az-west-sedona.jpg',
  alt: 'West Sedona at sunset from Airport Mesa, with Thunder Mountain and Coffee Pot Rock glowing orange above the town',
  caption: 'West Sedona from Airport Mesa, with Thunder Mountain on the left and Coffee Pot Rock on the right. The house is under these rocks.',
  credit: 'Eddiewexler',
  license: 'CC0',
  source: commons('West_Sedona,_Capitol_Butte(Thunder_Mountain),_%26_Coffee_Pot_Rock_seen_from_Sedona%E2%80%99s_Airport_Mesa_Scenic_Outlook_at_sunset.jpg'),
};

export const photos: Photo[] = [
  {
    src: 'az-cathedral-rock.jpg',
    stop: 'Dec 22–26 · Sedona',
    title: 'Cathedral Rock',
    alt: 'The red spires of Cathedral Rock reflected in a pool of Oak Creek at dusk',
    note: 'Taken at Red Rock Crossing, which is closed after the flood. The Baldwin Trail on the south bank has the same rock above it.',
    credit: 'Adam Baker',
    license: 'CC BY 2.0',
    source: commons('Cathedral_Rock_at_Red_Rock_Crossing.jpg'),
  },
  {
    src: 'az-bell-rock.jpg',
    stop: 'Dec 23 · Bell Rock',
    title: 'The sunny side of Sedona',
    alt: 'A view from the slickrock of Bell Rock across juniper forest and State Route 179 to red cliffs and distant buttes',
    note: 'The view north from Bell Rock. The pathway and the Courthouse Butte Loop start from the lots beside the road.',
    credit: 'dconvertini',
    license: 'CC BY-SA 2.0',
    source: commons('Sedona,_Bell_Rock,_Arizona,_USA_2024-5_9.jpg'),
  },
  {
    src: 'az-chapel.jpg',
    stop: 'Dec 23 · Chapel of the Holy Cross',
    title: 'A chapel in the rock',
    alt: 'The tall concrete Chapel of the Holy Cross with its cross-shaped window, rising from red sandstone',
    note: 'Open 9 to 5. See it on Wednesday: listings say it closes on Christmas Day.',
    credit: 'Matthew P. Del Buono',
    license: 'CC BY-SA 3.0',
    source: commons('Chapel_of_the_Holy_Cross,_Sedona,_AZ.jpg'),
  },
  {
    src: 'az-montezuma-castle.jpg',
    stop: 'Dec 24 · Montezuma Castle',
    title: 'Five stories in a cliff',
    alt: 'The adobe rooms of Montezuma Castle set in an alcove high in a pale limestone cliff, framed by sycamore leaves',
    note: 'A short paved loop below the dwelling. Be there at 9:00.',
    credit: 'Roman Tokman',
    license: 'CC BY-SA 4.0',
    source: commons('Montezuma_Castle_National_Monument_Wide.jpg'),
  },
  {
    src: 'az-jerome.jpg',
    stop: 'Dec 24 · Jerome',
    title: 'The Gold King Mine ghost town',
    alt: 'Weathered wooden sheds and rusting 1920s trucks at the Gold King Mine ghost town in Jerome',
    note: 'Above Jerome, listed Wednesday to Monday 10 to 5. On Christmas Eve, be out of Jerome by early afternoon.',
    credit: 'dconvertini',
    license: 'CC BY-SA 2.0',
    source: commons('Jerome_Ghost_Town,_Arizona,_USA_-_2024_19.jpg'),
  },
  {
    src: 'az-mim.jpg',
    stop: 'Dec 26 · Musical Instrument Museum',
    title: 'The stop on the long drive',
    alt: 'The sandstone-clad entrance of the Musical Instrument Museum in Phoenix, behind palo verde trees',
    note: 'Three hours with lunch, 9 miles off I-17.',
    credit: 'PamMcP',
    license: 'CC BY-SA 4.0',
    source: commons('Musical_Instrument_Museum,_Phoenix_AZ.JPG'),
  },
  {
    src: 'az-ajo-plaza.jpg',
    stop: 'Dec 26 · Ajo',
    title: 'A plaza in a copper town',
    alt: 'The white Spanish-revival arcade and domed tower of the Ajo plaza among palm trees',
    note: 'Dusk on Saturday, after the longest drive.',
    credit: 'Tillman (English Wikipedia)',
    license: 'CC BY 2.0',
    source: commons('Ajo_Plaza.jpg'),
  },
  {
    src: 'az-organ-pipe.jpg',
    stop: 'Dec 27 · Organ Pipe Cactus National Monument',
    title: 'Where organ pipe cactus grows wild',
    alt: 'An organ pipe cactus with yellow brittlebush flowers in front of a rocky hillside',
    note: 'A Sunday with the visitor center open and two ranger talks.',
    credit: 'National Park Service Digital Image Archives',
    license: 'Public domain',
    source: commons('Organ_Pipe_Cactus_National_Monument_ORPI4653.jpg'),
  },
  {
    src: 'az-ajo-mountain-drive.jpg',
    stop: 'Dec 27 · Ajo Mountain Drive',
    title: 'The 21-mile loop',
    alt: 'Saguaros, cholla and ocotillo in front of a banded desert mountain on the Ajo Mountain Drive',
    note: 'Gravel and asphalt, two hours of driving, four with the Arch Canyon walk and a picnic.',
    credit: 'ksblack99',
    license: 'Public domain',
    source: commons('Mountain_View_from_Ajo_Mountain_Drive_(12597403925).jpg'),
  },
  {
    src: 'az-desert-museum-hawk.jpg',
    stop: 'Dec 28 · Arizona-Sonora Desert Museum',
    title: 'Raptor Free Flight',
    alt: 'A Harris’s hawk spreading its wings at the Arizona-Sonora Desert Museum',
    note: 'Harris’s hawks hunt in family groups and fly low over the audience. Once a day, at 10:30.',
    credit: 'Julie Feinstein',
    license: 'CC BY 2.0',
    source: commons('Parabuteo_unicinctus_-Arizona-Sonora_Desert_Museum,_Tuscon,_USA-8c.jpg'),
  },
  {
    src: 'az-san-xavier.jpg',
    stop: 'Dec 28 · Mission San Xavier del Bac',
    title: 'The white dove of the desert',
    alt: 'The white facade and towers of Mission San Xavier del Bac under a blue sky',
    note: 'A working church, so dress and behave accordingly. Open to 4 pm.',
    credit: 'Cullen328',
    license: 'CC BY-SA 4.0',
    source: commons('Mission_San_Xavier_del_Bac_2024.jpg'),
  },
  {
    src: 'az-titan-missile.jpg',
    stop: 'Dec 29 · Titan Missile Museum',
    title: 'A Titan II in its silo',
    alt: 'Looking up the length of a Titan II missile standing inside its underground silo',
    note: 'The only one left. The tour also visits the launch control room.',
    credit: 'Steve Jurvetson',
    license: 'CC BY 2.0',
    source: commons('Titan_II_missile_in_silo_(7155006607).jpg'),
  },
  {
    src: 'az-tumacacori.jpg',
    stop: 'Dec 29 · Tumacácori',
    title: 'A mission in ruins',
    alt: 'The adobe church of Tumacacori mission under a blue sky',
    note: 'Ten minutes south of Tubac, and the turning point of the I-19 day.',
    credit: 'James Keefe',
    license: 'CC BY-SA 4.0',
    source: commons('Tumacacori_Mission,_Tumacacori_National_Park,_Arizona_01.jpg'),
  },
  {
    src: 'az-kartchner.jpg',
    stop: 'Dec 31 · Kartchner Caverns',
    title: 'A living cave at 70 °F',
    alt: 'Flowstone and stalactites lit inside Kartchner Caverns',
    note: 'This is the Big Room, full for a party of six through Dec 31. Your tour is the Rotunda and Throne Room next door.',
    credit: 'Mike Lewis',
    license: 'CC BY-SA 4.0',
    source: commons('Kartchner_Big_Room.jpg'),
  },
  {
    src: 'az-tombstone.jpg',
    stop: 'Dec 31 · Tombstone',
    title: 'A Wild West main street',
    alt: 'The covered wooden sidewalk of a historic street in Tombstone, with a woman walking',
    note: 'Touristy and fun for a lunch stop. The gunfights are at 11, 1 and 3.',
    credit: 'Ken Thomas',
    license: 'Public domain',
    source: commons('Tombstone_Arizona-27527-2.jpg'),
  },
  {
    src: 'az-bisbee.jpg',
    stop: 'Dec 31 · Bisbee',
    title: 'A town built into the hills',
    alt: 'Brick buildings in downtown Bisbee below green hills',
    note: 'Steep streets, a street party, and a moonless midnight.',
    credit: 'Nicholas Hartmann',
    license: 'CC BY-SA 4.0',
    source: commons('Bisbee_town_1.jpg'),
  },
  {
    src: 'az-lowell-erie-street.jpg',
    stop: 'Jan 1 · Lowell',
    title: 'Erie Street, stopped in the 1950s',
    alt: 'Three vintage cars parked in front of old brick storefronts on Erie Street in Lowell, Arizona',
    note: 'Ten minutes from Old Bisbee, beside the Lavender Pit overlook.',
    credit: 'Al_HikesAZ',
    license: 'CC BY-SA 4.0',
    source: commons('Classic_Automobiles_-_Erie_Street_-_Lowell_AZ.jpg'),
  },
  {
    src: 'az-whitewater-cranes.jpg',
    stop: 'Jan 1 · Whitewater Draw',
    title: 'Sandhill cranes by the thousand',
    alt: 'Hundreds of grey sandhill cranes standing in shallow water at Whitewater Draw',
    note: 'They fly out at sunrise and are back on the water before noon.',
    credit: 'Barbara Ann Spengler',
    license: 'CC BY 2.0',
    source: commons('365.01.08-_Sandhill_Cranes_at_Whitewater_Draw.jpg'),
  },
];

export const weatherKeys = ['phoenix', 'sedona', 'cottonwood', 'flagstaff', 'ajo', 'tucson', 'tubac', 'kartchner', 'tombstone', 'bisbee'];

// NOAA 1991–2020 monthly normals for December at the nearest station (°F), rounded.
// The reanalysis model in weather-data.ts runs cold (about 9 °F at Sedona), so the page leads with these.
export const stationNormals: Record<string, { high: number; low: number }> = {
  phoenix: { high: 66, low: 45 },
  sedona: { high: 58, low: 33 },
  cottonwood: { high: 60, low: 29 },
  flagstaff: { high: 43, low: 17 },
  ajo: { high: 67, low: 43 },
  tucson: { high: 66, low: 41 },
  tubac: { high: 63, low: 32 },
  tombstone: { high: 61, low: 38 },
  bisbee: { high: 56, low: 33 },
};

export const daylight: Array<{ place: string; first: string; last: string; note?: string }> = [
  { place: 'Sedona', first: 'Dec 22 · 7:32 am – 5:21 pm', last: 'Dec 26 · 7:34 am – 5:23 pm', note: 'Arizona does not observe daylight saving time.' },
  { place: 'Ajo and Organ Pipe', first: 'Dec 26 · 7:32 am – 5:34 pm', last: 'Dec 28 · 7:32 am – 5:35 pm' },
  { place: 'Tucson', first: 'Dec 28 · 7:24 am – 5:28 pm', last: 'Dec 31 · 7:25 am – 5:30 pm' },
  { place: 'Bisbee and Tombstone', first: 'Dec 31 · 7:19 am – 5:28 pm', last: 'Jan 2 · 7:20 am – 5:29 pm' },
];

// Moon and dark-sky table, calculated by tools/sun_moon.py for each night's location (Arizona time, good to a few minutes).
export const skyNights: Array<{ date: string; place: string; dark: string; moonrise: string; lit: string; note: string }> = [
  { date: 'Tue Dec 22', place: 'Sedona', dark: '6:51 pm', moonrise: 'Up since 3:52 pm', lit: '99%', note: 'Bright all night.' },
  { date: 'Wed Dec 23', place: 'Sedona', dark: '6:52 pm', moonrise: '4:59 pm', lit: 'Full', note: 'The full moon rises 22 minutes before sunset. Airport Mesa.' },
  { date: 'Thu Dec 24', place: 'Sedona', dark: '6:52 pm', moonrise: '6:14 pm', lit: '98%', note: 'Moonrise during Christmas Eve dinner.' },
  { date: 'Fri Dec 25', place: 'Sedona', dark: '6:53 pm', moonrise: '7:31 pm', lit: '93%', note: 'About 40 dark minutes, then the moon over the rocks.' },
  { date: 'Sat Dec 26', place: 'Ajo', dark: '7:02 pm', moonrise: '8:55 pm', lit: '86%', note: 'Two dark hours from the inn.' },
  { date: 'Sun Dec 27', place: 'Organ Pipe', dark: '7:02 pm', moonrise: '10:04 pm', lit: '77%', note: 'Three dark hours: the stargazing night.' },
  { date: 'Mon Dec 28', place: 'Tucson', dark: '6:55 pm', moonrise: '11:01 pm', lit: '67%', note: 'A dark evening.' },
  { date: 'Tue Dec 29', place: 'Tucson', dark: '6:56 pm', moonrise: 'After midnight', lit: '57%', note: 'Dark all evening.' },
  { date: 'Wed Dec 30', place: 'Tucson', dark: '6:56 pm', moonrise: 'After midnight', lit: '46%', note: 'Last quarter. Dark all evening.' },
  { date: 'Thu Dec 31', place: 'Bisbee', dark: '6:54 pm', moonrise: 'About 2:00 am', lit: '36%', note: 'A moonless midnight.' },
  { date: 'Fri Jan 1', place: 'Bisbee', dark: '6:55 pm', moonrise: 'About 3:00 am', lit: '27%', note: 'Dark all evening. New moon is Jan 7.' },
];
