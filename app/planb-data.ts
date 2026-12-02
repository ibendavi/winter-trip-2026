// The at-a-glance tables, the Sedona or Plan B decision, and the Plan B days (Dec 22 to 26 near Phoenix).
import type { Day } from './days-data';

export type GlanceRow = { id: string; date: string; day: string; note?: string; drive: string; sleep: string };

export const glance: GlanceRow[] = [
  { id: 'parents', date: 'Dec 19–22', day: 'With the grandparents in Menlo Park', note: 'Morning flights into San Francisco on Sat Dec 19', drive: 'Local', sleep: 'Menlo Park' },
  { id: 'dec22', date: 'Tue Dec 22', day: 'Land at Phoenix by 11:27, car at noon, drive to Sedona', note: 'Pie at Rock Springs, the pass, groceries, and the moon rising over Bell Rock at 4:40', drive: '117 mi · 2 hr', sleep: 'Sedona 1/4' },
  { id: 'dec23', date: 'Wed Dec 23', day: 'Courthouse Butte loop, the Chapel, Tlaquepaque, and the full moon from Airport Mesa', drive: '24 mi', sleep: 'Sedona 2/4' },
  { id: 'dec24', date: 'Thu Dec 24', day: 'Verde Valley: Montezuma Castle, the Well, Tuzigoot, Cottonwood', note: 'Christmas Eve dinner needs a reservation', drive: '87 mi loop', sleep: 'Sedona 3/4' },
  { id: 'dec25', date: 'Fri Dec 25', day: 'Christmas Day: Cathedral Rock or a walk from the door, a jeep tour at 1:00, dinner at the house', drive: '30 mi', sleep: 'Sedona 4/4' },
  { id: 'dec26', date: 'Sat Dec 26', day: 'Sedona to Ajo by the Musical Instrument Museum', note: 'The longest drive: leave at 7:45', drive: '231 mi · 4 to 4½ hr', sleep: 'Ajo 1/2' },
  { id: 'dec27', date: 'Sun Dec 27', day: 'Organ Pipe Cactus National Monument, then three hours of dark sky', drive: '66 mi and the loop', sleep: 'Ajo 2/2' },
  { id: 'dec28', date: 'Mon Dec 28', day: 'Desert Museum raptor flight at 10:30, Mission San Xavier, into Tucson', note: 'Leave Ajo at 7:00', drive: '166 mi · 3¾ hr', sleep: 'Tucson 1/3' },
  { id: 'dec29', date: 'Tue Dec 29', day: 'I-19: the Titan missile silo at 10:30, Tubac, Tumacácori; hockey at 6:30', drive: '120 mi', sleep: 'Tucson 2/3' },
  { id: 'dec30', date: 'Wed Dec 30', day: 'Sabino Canyon at 9:00, the Mercado, dinner at The Coronet, ZooLights', drive: '40 mi', sleep: 'Tucson 3/3' },
  { id: 'dec31', date: 'Thu Dec 31', day: 'Kartchner Caverns at 10:00, Tombstone, New Year’s Eve in Bisbee', note: 'Leave Tucson at 8:15', drive: '100 mi · 2¼ hr', sleep: 'Bisbee 1/2' },
  { id: 'jan1', date: 'Fri Jan 1', day: 'Queen Mine at 10:30, Erie Street, the cranes at Whitewater Draw', drive: '44 mi', sleep: 'Bisbee 2/2' },
  { id: 'jan2', date: 'Sat Jan 2', day: 'Leave Bisbee at 8:00, car back by noon, flights from 3:45 pm', drive: '207 mi · 3½ hr', sleep: 'Home' },
];

export const glanceB: GlanceRow[] = [
  { id: 'b22', date: 'Tue Dec 22', day: 'Land, car at noon, the Heard Museum, house at about 4:45', note: 'Optional evening: Christmas at the Princess, ten minutes from the house', drive: '22 mi', sleep: 'Scottsdale 1/4' },
  { id: 'b23', date: 'Wed Dec 23', day: 'The Superstition Mountains and Tortilla Flat; luminarias under the full moon', note: 'The one day everything is open', drive: '115 mi · 3 hr', sleep: 'Scottsdale 2/4' },
  { id: 'b24', date: 'Thu Dec 24', day: 'Pinnacle Peak, Taliesin West, Christmas Eve dinner', drive: '37 mi', sleep: 'Scottsdale 3/4' },
  { id: 'b25', date: 'Fri Dec 25', day: 'Christmas Day: a desert walk, the Musical Instrument Museum, dinner at the house', drive: '21 mi', sleep: 'Scottsdale 4/4' },
  { id: 'b26', date: 'Sat Dec 26', day: 'Check out at 9:45, then Buckeye, Gila Bend and Ajo by 2:15', drive: '129 mi · 2½ hr', sleep: 'Ajo 1/2' },
];

export type SwitchStep = { when: string; sub?: string; look: string; then: string };

export const switchSteps: SwitchStep[] = [
  {
    when: 'This week',
    sub: 'by Dec 5',
    look: 'Nothing to read yet: no forecast reaches Dec 22. NOAA’s week 3–4 outlook on Fri Dec 4 is the first to span the stay (Dec 19 to Jan 1), and it gives a tilt, not a forecast.',
    then: 'Book one Plan B house that is free to cancel until Dec 21 and costs nothing today. Sedona stays booked. You now hold both.',
  },
  {
    when: 'Mon Dec 14',
    sub: 'a first look',
    look: 'NOAA’s 8 to 14 day outlook, issued about 1 pm Arizona time: the first one aimed at Dec 22 to 28. The live forecast table on this page also reaches Dec 22 by now.',
    then: 'Nothing to do. If northern Arizona is shaded colder and wetter than normal, expect to use Thursday’s exit, and start reading the Sedona forecast every day.',
  },
  {
    when: 'Wed Dec 16',
    sub: 'evening: the free decision',
    look: 'NOAA’s 6 to 10 day outlook issued that afternoon, which covers Dec 22 to 26 exactly. The National Weather Service forecast for Sedona, which now reaches Dec 22. And the Flagstaff office’s forecast discussion, which says in words whether a storm is on the way and how low the snow will fall.',
    then: 'Apply test 1. It is a judgment on odds: by NOAA’s own figures a forecast seven days out is right about four times in five, and one ten days out about half the time.',
  },
  {
    when: 'Thu Dec 17',
    sub: '4:00 pm Arizona · 6:00 pm Eastern',
    look: 'The deadline. The Sedona house is free to cancel until this minute.',
    then: 'To switch, cancel Sedona before 4:00 pm Arizona time and keep the Phoenix house. To stay, do nothing, and keep the hold a few more days.',
  },
  {
    when: 'Sat Dec 19',
    sub: 'and Sun Dec 20: the real forecast',
    look: 'The 7-day forecast now covers Dec 22 to 25, and five days out it is right about nine times in ten. Count the red days (test 2), and read the Phoenix forecast for the same days.',
    then: 'Two red days or fewer: Sedona is on, so cancel the Plan B hold on Sunday (free until Dec 21). Three or four: switch, at a cost of about $1,400, unless Phoenix is also forecast cold and wet (below 50 °F with rain) on those days.',
  },
  {
    when: 'Mon Dec 21',
    sub: 'and Tue Dec 22, at the car',
    look: 'Winter weather advisories and warnings for the Oak Creek and Yavapai County zones, the snow level in the forecast discussion, and az511.gov.',
    then: 'Drive up as planned unless test 3 says wait. If it does, sleep near the airport and drive up on Wednesday after 9 am. Storms here last a single day two times in three.',
  },
];

// The rule. Thresholds follow the family's own bar (daytime highs around 50 °F) and the station record below.
export const switchRule: string[] = [
  'Test 1, the evening of Wed Dec 16, free. Switch if NOAA’s 6 to 10 day outlook puts northern Arizona at 50 percent or more for colder than normal and also wetter than normal, or if the Sedona forecast (which reaches Dec 22 that day) or the Flagstaff discussion shows a winter storm for Dec 22 or 23. These are odds a week out, so this test catches only a clearly bad outlook. Otherwise keep Sedona.',
  'Test 2, Sat Dec 19 and Sun Dec 20, at a cost of about $1,400. Count the red days among Dec 22 to 25 in the Sedona forecast. A day is red with a high of 44 °F or lower, with snow, or with rain likely and a quarter inch or more. Three or four red days: switch. Two or fewer: go, and give the red ones to the indoor plan.',
  'Test 3, Mon Dec 21 and Tue Dec 22, at a cost of one night. Wait a day near Phoenix if a winter advisory or warning covers the route, if the snow level is at or below 5,000 ft with precipitation likely that afternoon, or if az511.gov shows I-17 restricted.',
  'Your own bar, highs around 50 °F, is stricter than red. If on Dec 19 all four days show 49 °F or lower, or rain, that is a week like 1982 (one wet day, then highs of 49, 46 and 48): usable, and colder than you asked for. Such weeks came in about one Christmas in eight. Whether trading it for Phoenix is worth $1,400 is yours to call.',
];

// What the rule rests on: the daily record of the Sedona weather station (1950 to 2025, gaps filled from the airport and volunteer gauges), and Phoenix on the same dates. Details in research/20261201.
export const switchMeaning: string[] = [
  'A normal Christmas week in Sedona is fine. The median high for Dec 22 to 26 is 55 °F, one day in ten has rain or snow, and about two Christmases in three had no day that was stormy or below 45 °F.',
  'Against a bar of 50 °F it is closer. One day in four has a high below 50, and one Christmas in three had three or more days that were below 50 or wet.',
  'El Niño Christmases are wetter: wet days rise by about two thirds, and three or more days below 50 °F or wet came in 6 of 13 El Niño years against 13 of 44 others. Temperatures shift little across El Niño years as a whole, but the three strongest (1982, 1997 and 2015) ran cold: 13 of their 15 days were below 50 °F or wet, and in 1997 the highs were 44, 34, 40, 35 and 40. This winter is forecast to be among the strongest. Three winters are a hint, not a rate.',
  'Three or four red days out of four happened in 3 of 55 Christmases on record: 1997, 2016 and 2019.',
  'Plan B fixes cold, not rain. On Sedona’s bad days Phoenix was about 13 °F warmer and reached 50 °F nine times in ten, but it rained there on about four of those days in ten.',
  'The Verde Valley is not an escape: on those days Tuzigoot ran only about 3 °F warmer than Sedona.',
  'Snow rarely lasts: an inch or more was still on the ground the next afternoon about one time in four. The cold outlasts it, with a median high of 46 °F the day after.',
  'The road: the high point of the drive is on I-17 before Camp Verde, at 4,718 ft, higher than the house. When Arizona closes I-17 for snow, it usually closes it northbound at your own exit, so the way into Sedona stays open. Closures south of that exit are rarer: two were found since 2018.',
];

export const switchCosts: string[] = [
  'Keep Sedona and the weather is fine: nothing extra. Cancel the Plan B hold by Sunday Dec 20.',
  'Switch by 4:00 pm Arizona time on Dec 17: nothing is lost. Sedona refunds in full, and the suggested Plan B house is $2,193 against Sedona’s $2,342.50 (the Gold Canyon house is $1,216).',
  'Switch on Dec 19 or 20: the Sedona host keeps the first night and half of the other three, about $1,400, on top of the Plan B house.',
  'Keep Sedona and a storm comes: one or two indoor days out of four, the hot tub in the cold, and red rocks under snow the morning after.',
  'Wait out a storm on the arrival day: one night in airport hotel rooms booked that afternoon, and three nights in Sedona instead of four.',
  'One question worth sending the Sedona host now: whether he would refund in full for a cancellation up to Dec 20 if a winter storm warning is out. A host may agree to that; nothing obliges him to.',
];

// Plan B days, from the suggested house in north Scottsdale. Hours were read from each venue on Dec 1, 2026 unless the card says otherwise.
export const planBDays: Day[] = [
  {
    id: 'b22',
    date: 'Tue · Dec 22',
    title: 'Meet in Phoenix: the Heard Museum, then a house with a warm pool',
    tag: 'Plan B',
    plan: 'B',
    drive: '≈ 22 mi · 45 min in all',
    stay: 'North Scottsdale · night 1 of 4',
    schedule: [
      ['10:04', 'First flight lands; the last lands at 11:27. Meet at the Rental Car Center.'],
      ['12:00', 'Collect the SUV.'],
      ['1:00', 'Heard Museum, 15 minutes from the airport: lunch at or near the museum, then two hours with one of the country’s great collections of Native American art. Open until 4:00.'],
      ['3:45', 'Drive north, 35 minutes, with a supermarket stop near the house.'],
      ['4:45', 'Check in (from 4:00). Pool and spa, both heated.'],
      ['6:30', 'If there is energy left: Christmas at the Princess, ten minutes away, open until 11:00. Tuesday is likely the quietest of your four nights.'],
    ],
    description: 'No mountain road and no long drive. The first stop is indoors and on the way, which suits a day that starts before dawn in Columbus and may be wet in Phoenix. The moon, 99 percent full, is up before the 5:25 sunset.',
    book: 'Nothing for the museum. Christmas at the Princess needs dated tickets bought online (from $35 a person, parking $35 if bought ahead), and it sells out.',
    detail: 'On a dry afternoon, swap the museum for Papago Park, ten minutes from the airport: the short climb to Hole in the Rock, and the Desert Botanical Garden next door (its daytime closing on luminaria nights is probably 3:30; call 480-941-1225).',
    weather: 'phoenix',
    navigate: { from: 'Phoenix Sky Harbor Rental Car Center, Phoenix, AZ', to: 'Desert Horizon Park, Scottsdale, AZ', via: ['Heard Museum, Phoenix, AZ'] },
    links: [
      { label: 'Heard Museum', url: 'https://heard.org/visit/' },
      { label: 'Christmas at the Princess', url: 'https://www.christmasattheprincess.com/' },
    ],
  },
  {
    id: 'b23',
    date: 'Wed · Dec 23',
    title: 'The Superstition Mountains, Tortilla Flat, and luminarias under a full moon',
    tag: 'Plan B',
    plan: 'B',
    drive: '≈ 115 mi · about 3 hr',
    stay: 'North Scottsdale · night 2 of 4',
    schedule: [
      ['8:15', 'Leave for Lost Dutchman State Park, an hour east.'],
      ['9:20', 'Walk under the Superstitions: the Treasure Loop (2.4 miles, 500 ft of climb) or the flat Native Plant and Discovery trails.'],
      ['11:15', 'The Apache Trail (State Route 88), a winding paved road, to Tortilla Flat, 35 minutes.'],
      ['12:00', 'Lunch at the Superstition Saloon.'],
      ['1:30', 'Back down the Apache Trail. Goldfield Ghost Town’s mine tour and train if there is time.'],
      ['4:15', 'Papago Park: Hole in the Rock for the last sun.'],
      ['5:00', 'Las Noches de las Luminarias at the Desert Botanical Garden next door. The full moon rises at 5:05 and the sun sets at 5:26.'],
      ['8:00', 'Home, 30 minutes.'],
    ],
    description: 'The one day when everything is open, so it takes the two things Christmas closes: the state park and canyon road east of Phoenix, and the garden’s luminaria night, which does not run on Dec 24 or 25. It is also the full moon. This is the long day of Plan B, about three hours in the car.',
    book: 'Dated luminaria tickets for Dec 23 (adults $39.95 to $44.95, ages 2 to 17 $18.95; 5:00 to 9:30 pm). Read the rain-out policy when you buy. For dinner in the garden, Gertrude’s takes reservations on OpenTable.',
    detail: 'Lost Dutchman is $20 per vehicle for up to four people (ask the rate for a larger party), cash or swipe card. Canyon Lake is closed for dam work until Feb 28, 2027 and its steamboat is not sailing; the road and Tortilla Flat (open 10 to 6) are not affected. The pavement ends a few miles past Tortilla Flat: turn around there. For a shorter day, stay in Scottsdale: Pinnacle Peak in the morning, Taliesin West at 12:30, and the same evening. In rain, drop the outdoors for the Musical Instrument Museum or the aquarium, and take the Phoenix Suns at 7:00 or The Nutcracker at 7:30 as the evening.',
    weather: 'phoenix',
    navigate: { from: 'Desert Horizon Park, Scottsdale, AZ', to: 'Desert Botanical Garden, Phoenix, AZ', via: ['Lost Dutchman State Park, Apache Junction, AZ', 'Tortilla Flat, AZ', 'Hole in the Rock, Papago Park, Phoenix, AZ'] },
    links: [
      { label: 'Lost Dutchman State Park', url: 'https://azstateparks.com/lost-dutchman' },
      { label: 'Tortilla Flat', url: 'https://tortillaflataz.com/restaurant-saloon' },
      { label: 'Las Noches de las Luminarias', url: 'https://dbg.org/events/las-noches-de-las-luminarias/' },
      { label: 'Goldfield Ghost Town', url: 'https://goldfieldghosttown.com/attractions/' },
    ],
  },
  {
    id: 'b24',
    date: 'Thu · Dec 24',
    title: 'Christmas Eve: Taliesin West, a desert peak, and dinner',
    tag: 'Plan B',
    plan: 'B',
    drive: '≈ 37 mi around Scottsdale',
    stay: 'North Scottsdale · night 3 of 4',
    schedule: [
      ['8:30', 'Pinnacle Peak Park, 25 minutes north: an out-and-back trail of up to 2 miles each way. Turn around wherever you like. It is closed tomorrow.'],
      ['11:30', 'Taliesin West, Frank Lloyd Wright’s winter home and studio: the audio tour, 60 to 75 minutes. Also closed tomorrow.'],
      ['1:15', 'Lunch, then shop for two days: the supermarkets close early today and are shut tomorrow.'],
      ['3:00', 'Home: pool, spa, the pool table.'],
      ['5:30', 'Christmas Eve dinner, at the house or at a booked table.'],
      ['7:30', 'Christmas at the Princess, if you did not go on Tuesday.'],
    ],
    description: 'Things close early today, so the day stays within 25 minutes of the house and uses the two sights that are shut on Christmas Day.',
    book: 'Taliesin West ($44, ages 6 to 17 $22; advance reservations strongly recommended). For a restaurant tonight, the posted Christmas Eve dinners are at resort restaurants: LON’s at the Hermosa Inn (4 to 8 pm, $135 a person) and Prado at the Omni Montelucia (2 to 7 pm). They sell out.',
    detail: 'Christmas Eve closings last year: Costco at 5, Trader Joe’s at 5 or 6, AJ’s at 7, Fry’s at 8. Taliesin West is partly outdoors and closes in storms. In rain: the Heard Museum if you skipped it on Tuesday (10 to 4), The Nutcracker’s 1:00 matinee at Symphony Hall, or Old Town Scottsdale’s galleries.',
    weather: 'phoenix',
    navigate: { from: 'Desert Horizon Park, Scottsdale, AZ', to: 'Desert Horizon Park, Scottsdale, AZ', via: ['Pinnacle Peak Park, Scottsdale, AZ', 'Taliesin West, Scottsdale, AZ'] },
    links: [
      { label: 'Taliesin West tickets', url: 'https://franklloydwright.org/taliesin-west/tickets-tours/' },
      { label: 'Pinnacle Peak Park', url: 'https://www.scottsdaleaz.gov/parks/pinnacle-peak-park' },
      { label: 'Christmas dinners in Scottsdale', url: 'https://www.experiencescottsdale.com/stories/post/christmas-dinners/' },
    ],
  },
  {
    id: 'b25',
    date: 'Fri · Dec 25',
    title: 'Christmas Day: a desert walk and the Musical Instrument Museum',
    tag: 'Plan B',
    plan: 'B',
    drive: '≈ 21 mi',
    stay: 'North Scottsdale · night 4 of 4',
    schedule: [
      ['8:30', 'Gateway Trailhead in the McDowell Sonoran Preserve, 15 minutes from the house: the Gateway Loop (4.5 miles, about 650 ft of climb) or the short Bajada nature trail. Free, and open every day of the year.'],
      ['11:30', 'Musical Instrument Museum, ten minutes from the house and open today from 10 to 5: three hours, with lunch in its café if it is serving.'],
      ['3:00', 'Home: pool and spa.'],
      ['5:30', 'Christmas dinner, cooked at the house.'],
      ['7:35', 'Moonrise. For an evening out, ZooLights at the Phoenix Zoo is open tonight, 5:30 to 10:30.'],
    ],
    description: 'Nearly everything staffed is closed today, with one large exception around the corner: the museum. A normal Christmas Day here is in the mid 60s.',
    book: 'Nothing has to be booked. ZooLights is $35 and the ticket is good on any night. A restaurant Christmas dinner means a resort: La Fogata at The Scottsdale Resort (4 to 9 pm, $79) is the least expensive one posted.',
    detail: 'No horseback or jeep operator checked on Dec 1 had Christmas Day slots that could be booked (one balloon company says it flies every day; ask), so the day is a walk, the museum and the house. In rain the museum simply gets longer; the aquarium and Butterfly Wonderland are listed as open today by the tourism bureau, hours not posted.',
    weather: 'phoenix',
    navigate: { from: 'Desert Horizon Park, Scottsdale, AZ', to: 'Musical Instrument Museum, Phoenix, AZ', via: ['Gateway Trailhead, McDowell Sonoran Preserve, Scottsdale, AZ'] },
    links: [
      { label: 'McDowell Sonoran Preserve', url: 'https://www.scottsdaleaz.gov/preserve' },
      { label: 'Musical Instrument Museum', url: 'https://mim.org/plan-your-visit/' },
      { label: 'ZooLights', url: 'https://www.phoenixzoo.org/events/zoolights/' },
    ],
  },
  {
    id: 'b26',
    date: 'Sat · Dec 26',
    title: 'North Scottsdale to Ajo',
    tag: 'Plan B',
    plan: 'B',
    drive: '≈ 129 mi · about 2½ hr of driving',
    stay: 'Ajo · night 1 of 2',
    schedule: [
      ['9:45', 'Check out (by 10:00). Loop 101 around the north and west of Phoenix, then I-10 west.'],
      ['10:45', 'Safeway at Buckeye, exit 120: food and water for Ajo and for Sunday in the monument.'],
      ['11:30', 'South on State Route 85.'],
      ['12:25', 'Gila Bend: lunch and fuel, the last for 42 miles.'],
      ['2:15', 'Ajo. The mine lookout and the Historical Society Museum (listed as open to 4:00), then the plaza at dusk (sunset 5:34).'],
      ['5:30', 'Dinner: Agave Grill or Ajo Pie, phoned ahead.'],
    ],
    description: 'Two hours less driving than the same day from Sedona, and no museum stop, because you saw it yesterday. You reach Ajo with the afternoon still ahead. From here on the two plans are one trip.',
    detail: 'If you skipped the museum on Christmas Day, do it this morning from 9:00 to noon and reach Ajo at about 4:00. Phone both Ajo restaurants first; their hours come from listings.',
    weather: 'ajo',
    navigate: { from: 'Desert Horizon Park, Scottsdale, AZ', to: 'Sonoran Desert Inn & Conference Center, Ajo, AZ', via: ['Safeway, 1535 N Verrado Way, Buckeye, AZ', 'Gila Bend, AZ'] },
    links: [
      { label: 'Arizona road conditions', url: 'https://www.az511.gov/' },
      { label: 'Ajo Historical Society Museum', url: 'https://www.ajomuseum.com/visitors' },
    ],
  },
];
