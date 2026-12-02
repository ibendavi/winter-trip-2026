// What is booked, planned and still open, as of Dec 1, 2026.
// This page is public: no confirmation codes, street addresses, phone numbers or payment details belong here.

export const updated = 'Dec 1, 2026';

export type LedgerItem = {
  what: string;
  when: string;
  status: 'Booked' | 'Planned' | 'Open';
  detail: string;
  deadline?: string;
  url?: string;
};

export const ledger: LedgerItem[] = [
  {
    what: 'Sedona: the dome house off Jacks Canyon Road',
    when: 'Dec 22–26 · 4 nights',
    status: 'Booked',
    detail: 'Airbnb “Beautiful Unique Home with Hot Tub & Yoga Studio!” in the Village of Oak Creek: three bedrooms, three bathrooms, a private hot tub and a separate yoga dome. Check-in after 4:00 pm, checkout by 10:00 am. $2,342.50, charged on Dec 9.',
    deadline: 'Free to cancel until 4:00 pm Arizona time on Thu Dec 17 (6:00 pm in Columbus and Boston). After that the host keeps the first night and half of the other three: roughly $1,400.',
    url: 'https://www.airbnb.com/rooms/22857019',
  },
  {
    what: 'Ajo: Sonoran Desert Inn, two rooms',
    when: 'Dec 26–28 · 2 nights',
    status: 'Booked',
    detail: 'Two rooms with two queen beds each, booked through Expedia, in the old school a short walk from the plaza.',
    deadline: 'Refundable until 11:59 am Arizona time on Thu Dec 24.',
    url: 'https://www.sonorancc.com/',
  },
  {
    what: 'Tucson: “Sun & Fun in the SW”',
    when: 'Dec 28–31 · 3 nights',
    status: 'Booked',
    detail: 'An east-side house with four bedrooms, five beds, two bathrooms, a pool, a hot tub and games. Check-in after 4:00 pm, checkout by 10:00 am.',
    deadline: 'Free to cancel until 4:00 pm on Sun Dec 27.',
    url: 'https://www.airbnb.com/rooms/607993712573717253',
  },
  {
    what: 'Bisbee: “Copper Queen Retreat”',
    when: 'Dec 31–Jan 2 · 2 nights',
    status: 'Booked',
    detail: 'A 1901 house in Old Bisbee with three bedrooms, a hot tub and a grand piano, a walk from Main Street. Check-in after 4:00 pm, checkout by 11:00 am.',
    deadline: 'The free-cancellation window closed on Dec 1. A partial refund is possible until 4:00 pm on Thu Dec 24.',
    url: 'https://www.airbnb.com/rooms/835696145235202370',
  },
  {
    what: 'The car: an Enterprise Premium SUV through Costco',
    when: 'Dec 22, noon · Jan 2, noon',
    status: 'Booked',
    detail: 'A Ford Expedition Max, Jeep Wagoneer L or similar: eight seats and room for seven bags, with unlimited mileage. Pickup and return at the Phoenix Sky Harbor Rental Car Center. Pay at the counter; it can be cancelled or rebooked without a fee.',
    deadline: 'Due back at noon on Sat Jan 2. A late return can be charged as extra time, so either leave Bisbee by 8:00 or move the return time in the booking.',
  },
  {
    what: 'Flights',
    when: 'Dec 19 · Dec 22 · Jan 2',
    status: 'Planned',
    detail: 'Chosen on Dec 1 and not bought yet. Morning flights into San Francisco on Dec 19. Into Phoenix on Dec 22 between 10:04 and 11:27 am: United from Columbus and from San Francisco (Terminal 3), American from San Francisco (Terminal 4). Home on Jan 2: two Columbus flights at 3:45 pm (Southwest from Terminal 4, United from Terminal 3), Brownsville at 5:02 pm and Boston at 5:13 pm (both American, Terminal 4).',
    deadline: 'Buy them before the fares move. Every clock time on Dec 22 and Jan 2 in this itinerary hangs on these flights.',
  },
  {
    what: 'A rental car in the Bay Area',
    when: 'Dec 19–22',
    status: 'Open',
    detail: 'For the three days with the grandparents in Menlo Park. No booking shows in the family’s trip sheet yet.',
  },
  {
    what: 'A Plan B house near Phoenix',
    when: 'Dec 22–26 · a free hold',
    status: 'Open',
    detail: 'One house that stays free to cancel until Dec 21, so that choosing between Sedona and Phoenix costs nothing. Four candidates are in the Plan B section, one of them suggested.',
    deadline: 'Book the hold now and decide by 4:00 pm Arizona time on Dec 17.',
  },
];

// What is left to do, in date order.
export type TodoGroup = { when: string; items: string[] };

export const todo: TodoGroup[] = [
  {
    when: 'Today',
    items: [
      'Buy the flights chosen on Dec 1: in to San Francisco on the morning of Dec 19, in to Phoenix on Dec 22 by 11:27 am, and home on Jan 2 from 3:45 pm. Every clock time on Dec 22 and Jan 2 in this itinerary hangs on them.',
      'Hold a Plan B house: “Designer Vibe w/ Spa Tub and Heated Pool” in north Scottsdale ($2,193, $0 today, free to cancel before Dec 21), or the Gold Canyon house ($1,216). Both are in the Plan B section.',
      'Kartchner Caverns for Thu Dec 31: seats on the 10:00 Rotunda and Throne Room tour, $30 each. Fourteen were left on Dec 1.',
      'The Titan Missile Museum for Tue Dec 29: the 10:30 tour. The 10:00 was down to about 5 seats on Dec 1.',
      'The jeep tour on Christmas Day: A Day in the West at 1:00 (its only other tour that day is at 10:30), $104.95 a person. It is the one tour confirmed for Dec 25. It is refundable only on the operator’s terms, so if Plan B looks likely, wait until Dec 17.',
      'Settle the head count before buying seats: the houses are booked for seven guests and the flights are planned for six.',
    ],
  },
  {
    when: 'By Dec 5',
    items: [
      'Christmas Eve dinner in Sedona: phone Cucina Rustica (928-284-3010) and ShadowRock at the Hilton (928-284-4040), both in the village, and Mariposa in West Sedona (928-862-4444). Cowboy Club in Uptown is open that night. Ask Clark’s Market (928-284-1144) for its Dec 24 and 25 hours.',
      'New Year’s Eve in Bisbee: phone Café Roka (520-432-5153) and Bisbee’s Table (520-432-6788). Café Roka again for Fri Jan 1.',
      'The Bay Area rental car for Dec 19 to 22, or a ride to the airport on the morning of Dec 22.',
      'Three questions for hosts: an early check-in in Sedona on Dec 22 and how its road is after snow; where an extended SUV parks in Bisbee; whether the Tucson hot tub is kept hot.',
    ],
  },
  {
    when: 'Dec 9',
    items: ['Airbnb charges the Sedona house, $2,342.50. It stays fully refundable until Dec 17.'],
  },
  {
    when: 'Dec 11',
    items: ['Federal funding runs out. News reports on Nov 30 called another stopgap the most likely outcome. If funding lapses anyway, expect the gated park sites to close (Montezuma Castle, Tuzigoot, Tumacácori) and the Organ Pipe visitor center to shut with its roads open. The day cards say what to do instead.'],
  },
  {
    when: 'By Dec 14',
    items: [
      'Dated tickets: Tucson Roadrunners hockey (Tue Dec 29, 6:30 pm), a Sabino Canyon shuttle time (Wed Dec 30, 9:00), the Queen Mine (Fri Jan 1, 10:30; online or at 520-432-2071), the Bisbee ghost walk (7:00 pm on Dec 31 or Jan 1), and ZooLights if you want it.',
      'Tables: The Coronet for Wed Dec 30, and Mesa Grill for the moonrise on Wed Dec 23.',
      'O.K. Corral tickets are sold online only up to the day before: buy them by Dec 30.',
    ],
  },
  {
    when: 'Dec 14 to 17',
    items: ['The Sedona or Plan B decision. First look on Mon Dec 14, decide on the evening of Wed Dec 16, and if you switch, cancel the Sedona house before 4:00 pm Arizona time (6:00 pm Eastern) on Thu Dec 17.'],
  },
  {
    when: 'Dec 20',
    items: ['If Sedona is on, cancel the Plan B hold (free until Dec 21). Recheck Sedona’s closure list, the shuttle schedule and Arizona’s holiday road notice.'],
  },
  {
    when: 'Dec 24',
    items: ['The last free cancellation for the Ajo rooms (11:59 am Arizona time) and the last partial refund for Bisbee (4:00 pm). Shop for Christmas Day: the big supermarkets closed on Dec 25 last year.'],
  },
  {
    when: 'On the trip',
    items: [
      'Buy the America the Beautiful pass ($80) at the Red Rock Ranger Visitor Center on Dec 22 (open to 4:30), or at Montezuma Castle on Dec 24. It covers Sedona’s trailheads, the monuments, Organ Pipe, Tumacácori and parking at Sabino Canyon.',
      'Shop for Ajo at the Buckeye Safeway on Dec 26, and order the inn’s breakfasts by 8:00 pm the evening before (Monday’s on Sunday morning, since you are at Organ Pipe that evening).',
      'On Jan 2 the car is due at noon: leave Bisbee at 8:00.',
    ],
  },
];

// pick = booked by the family; suggest = this page's suggested Plan B hold; tag overrides the card label.
export type StayOption = { name: string; blurb: string; url?: string; coords: [number, number]; pick?: boolean; suggest?: boolean; tag?: string; status: string };
export type StayBlock = { id: string; dates: string; nights: string; area: string; headline: string; days: string[]; note?: string; options: StayOption[] };

// The four booked stays. Facts come from the listings and from the reservation terms as of Dec 1, 2026.
export const stayBlocks: StayBlock[] = [
  {
    id: 'sedona',
    dates: 'Dec 22–26',
    nights: '4 nights',
    area: 'Village of Oak Creek, Sedona, Arizona',
    headline: 'A dome house up Jacks Canyon Road, nine minutes from Bell Rock.',
    days: ['dec22', 'dec23', 'dec24', 'dec25'],
    note: 'Booked on Nov 29: $2,342.50, charged on Dec 9. Free to cancel until 4:00 pm Arizona time on Dec 17; after that the host keeps the first night and half of the rest. Self check-in after 4:00 pm, checkout by 10:00 am. The house is in the Village of Oak Creek, about 10 miles south of Uptown Sedona: close to Bell Rock, Cathedral Rock and I-17, and 27 minutes from Airport Mesa and the West Sedona supermarkets. Ask the host two things: whether an early check-in is possible on Dec 22, and how the road to the house is after snow.',
    options: [
      {
        name: 'Airbnb: “Beautiful Unique Home with Hot Tub & Yoga Studio!”',
        blurb: 'A dome house of about 1,700 sq ft on more than an acre, set back from the road, with a wash behind it. Three bedrooms (two with a king bed, one with two singles), a sofa bed and a daybed with a trundle, three bathrooms, a private hot tub, a full kitchen, a washer and dryer, and a second dome for yoga with a large soaking tub. Rated 4.92 from 318 stays.',
        url: 'https://www.airbnb.com/rooms/22857019',
        coords: [34.785, -111.745],
        pick: true,
        status: 'Booked for Dec 22 to 26. By the listing, Bell Rock is about 2 miles away, the Hot Loop and Jacks Canyon trails start nearby, and shops and restaurants are at the bottom of Jacks Canyon Road. The pin shows the neighborhood, not the house.',
      },
    ],
  },
  {
    id: 'ajo',
    dates: 'Dec 26–28',
    nights: '2 nights',
    area: 'Ajo, Arizona',
    headline: 'The old school near the plaza: two rooms with two queen beds each.',
    days: ['dec26', 'dec27'],
    note: 'Booked through Expedia and refundable until 11:59 am Arizona time on Dec 24. You reach Ajo at about 4:30 pm on Saturday: tell the inn your arrival time, order Sunday’s breakfast that evening, and order Monday’s on Sunday morning (the deadline is 8:00 pm, when you are still at Organ Pipe).',
    options: [
      {
        name: 'Sonoran Desert Inn',
        blurb: 'A former school on the Curley campus, a short walk from the plaza: 22 rooms and no TVs. The rooms with two queen beds have a refrigerator and a microwave, so food from Buckeye and the inn’s own frozen meals are a real dinner backup.',
        url: 'https://www.sonorancc.com/',
        coords: [32.3712, -112.8666],
        pick: true,
        status: 'Booked: two rooms for Dec 26 to 28. The inn’s phone is 520-373-0804.',
      },
    ],
  },
  {
    id: 'tucson',
    dates: 'Dec 28–31',
    nights: '3 nights',
    area: 'East side of Tucson, Arizona',
    headline: 'An east-side house with a pool, a hot tub and games.',
    days: ['dec28', 'dec29', 'dec30'],
    note: 'Booked on Nov 29 and free to cancel until 4:00 pm on Dec 27. Check-in after 4:00 pm, checkout by 10:00 am. The east side is close to Sabino Canyon, Pima Air & Space and the road to Kartchner, and 20 to 25 minutes from downtown, the arena and the Mercado. Ask the host whether the hot tub is kept hot in December and whether pool heat costs extra.',
    options: [
      {
        name: 'Airbnb: “Sun & Fun in the SW - Pool, Jacuzzi, Patio & Games”',
        blurb: 'Four bedrooms with five beds (a room with two doubles, two queen rooms and a king), two bathrooms, a private hot tub, a pool, a patio and games. By its listing, 10 minutes from Saguaro National Park’s east district and 22 minutes from downtown. Rated 5.0 from 102 stays.',
        url: 'https://www.airbnb.com/rooms/607993712573717253',
        coords: [32.197, -110.79],
        pick: true,
        status: 'Booked for Dec 28 to 31. The pin shows the neighborhood, not the house.',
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
    note: 'Booked on Nov 29. The free-cancellation window closed on Dec 1; a partial refund is possible until 4:00 pm on Dec 24. Check-in after 4:00 pm on Dec 31, checkout by 11:00 am on Jan 2 (you leave at 8:00). Ask the host two things: where an extended SUV parks, and how much street noise reaches the house on New Year’s Eve.',
    options: [
      {
        name: 'Airbnb: “Copper Queen Retreat in Bisbee - With Hot Tub!”',
        blurb: 'A 1901 house in the Historic District, a walk from the shops. Three bedrooms (a king; two singles; a double) plus sofa beds, two bathrooms, a private hot tub, a barbecue patio and a grand piano. Rated 4.99 from 146 stays.',
        url: 'https://www.airbnb.com/rooms/835696145235202370',
        coords: [31.4418, -109.9164],
        pick: true,
        status: 'Booked for Dec 31 to Jan 2. Parking is shared with the cottage next door, and fires are not permitted. The pin shows the district, not the house.',
      },
    ],
  },
];

// Plan B: houses near Phoenix that were open for Dec 22 to 26 and free to cancel until Dec 21 when read on Dec 1, 2026 (seven guests).
export const planBStay: StayBlock = {
  id: 'planb',
  dates: 'Dec 22–26',
  nights: 'a free hold until Dec 21',
  area: 'North Scottsdale or Gold Canyon, near Phoenix',
  headline: 'Houses to hold, all free to cancel until Dec 21.',
  days: ['b22', 'b23', 'b24', 'b25', 'b26'],
  note: 'Read on Dec 1 for Dec 22 to 26: each was open, with nothing to pay today and free cancellation before Dec 21 (a full refund until 24 hours before check-in). Book one now, and cancel it by Sunday Dec 20 if Sedona is on. There is no shortage: searches for three or more bedrooms, a hot tub and free cancellation returned 74 houses around Gold Canyon and 139 around Scottsdale and Fountain Hills. Prices are for the four nights with all fees.',
  options: [
    {
      name: 'Airbnb: “Designer Vibe w/ Spa Tub and Heated Pool”',
      blurb: 'North Scottsdale, beside Desert Horizon Park and ten minutes from the Musical Instrument Museum. Four bedrooms with a bed for everyone (a king, two queens and two singles) plus a sofa bed, two bathrooms, a pool and a spa both heated at no extra charge, a pool table and ping-pong. Rated 4.94 from 87 stays.',
      url: 'https://www.airbnb.com/rooms/625377138577610969',
      coords: [33.632, -111.958],
      suggest: true,
      tag: 'Suggested hold',
      status: 'Open on Dec 1: $2,193, $0 today, free cancellation before Dec 21. Check-in after 4:00 pm, checkout by 10:00 am. The Plan B days on this page start from here. The pin shows the neighborhood.',
    },
    {
      name: 'Airbnb: “Beautiful Gold Canyon home with deep pool and spa”',
      blurb: 'Gold Canyon, under the Superstition Mountains, about 53 minutes (40 miles) east of the airport. Three bedrooms (a king and two queens) and two sofa beds, two bathrooms, a hot tub that is kept ready, and a pool that is not heated. Rated 5.0 from 14 stays.',
      url: 'https://www.airbnb.com/rooms/1689302352891031612',
      coords: [33.371, -111.437],
      tag: 'Cheaper, under the Superstitions',
      status: 'Open on Dec 1: $1,216, $0 today, free cancellation before Dec 21. Check-in after 3:00 pm, checkout by 11:00 am. About 25 minutes from Lost Dutchman State Park and the Apache Trail, and about an hour from the Scottsdale museums.',
    },
    {
      name: 'Airbnb: “Scottsdale Retreat: Pool • Hot Tub • Fire Pit”',
      blurb: 'Scottsdale. Three bedrooms with six beds (a king, a queen, two singles and a bunk), two bathrooms, a pool heated to 80 °F from October to April, a hot tub and a fire pit. Rated 4.85 from 104 stays.',
      url: 'https://www.airbnb.com/rooms/53927084',
      coords: [33.58, -111.91],
      tag: 'Middle price',
      status: 'Open on Dec 1: $1,573, $0 today, free cancellation before Dec 21. Check-in after 3:00 pm, checkout by 10:00 am. The pin is approximate: the listing does not name its neighborhood.',
    },
    {
      name: 'Airbnb: “HTD Pool | Hot Tub | Pool Table | Rooftop Patio”',
      blurb: 'North Scottsdale near Pinnacle Peak and Grayhawk. Five bedrooms with six beds, two and a half bathrooms, a hot tub at no extra charge, a game room and a rooftop patio; heating the pool costs $100 a night. A new listing with two reviews, from a host with 386.',
      url: 'https://www.airbnb.com/rooms/1814780571860751202',
      coords: [33.69, -111.89],
      tag: 'Most room',
      status: 'Open on Dec 1: $2,337, $0 today, free cancellation before Dec 21. Check-in after 4:00 pm, checkout by 11:00 am.',
    },
  ],
};
