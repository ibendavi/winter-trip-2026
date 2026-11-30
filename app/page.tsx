import LiveForecast from './LiveForecast';
import TripMap from './TripMap';
import {
  daylight,
  days,
  decisions,
  guides,
  issues,
  opportunities,
  panorama,
  photos,
  revised,
  skyNights,
  stationNormals,
  stayBlocks,
  weatherKeys,
  type Day,
  type Decision,
  type GuideItem,
  type Link,
  type ReviewItem,
} from './trip-data';
import { placeWeather, weatherAnalogWinters, weatherNormalWinters, type PlaceWeather } from './weather-data';

const siteBasePath = process.env.BASE_PATH ?? '/winter-trip-2026';

function mapsUrl(nav: NonNullable<Day['navigate']>) {
  const params = new URLSearchParams({ api: '1', origin: nav.from, destination: nav.to, travelmode: 'driving' });
  if (nav.via?.length) params.set('waypoints', nav.via.join('|'));
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function degrees(value: number) {
  return `${Math.round(value)}°`;
}

function inches(value: number) {
  return value < 0.5 ? '< 1″' : `${Math.round(value)}″`;
}

// How the three big El Niño winters differed from the model's own normal, applied to the station normal where one exists.
function elNinoNote(place: PlaceWeather, key: string) {
  const dHigh = Math.round(place.analog.high - place.normal.high);
  const dLow = Math.round(place.analog.low - place.normal.low);
  const signed = (n: number) => `${n >= 0 ? '+' : '−'}${Math.abs(n)}°`;
  const change = `${signed(dHigh)} highs, ${signed(dLow)} lows`;
  const station = stationNormals[key];
  return station ? `${change}: about ${station.high + dHigh}° / ${station.low + dLow}°` : change;
}

const ninoStats = [
  ['Niño-3.4 index in NOAA’s Nov 12 update (it was +2.1 °C in October)', '+2.5 °C'],
  ['Chance of a strong-to-very strong El Niño through Jan–Mar 2027', '> 79%'],
  ['Chance this event beats every El Niño since 1950 (it was 70% in October)', '≈ 60%'],
  ['Odds of a wetter than normal Dec–Feb at Ajo and Organ Pipe, Nov 19 outlook', '50–60%'],
];

const ninoRows: Array<[string, string, string, string]> = [
  ['Phoenix to Sedona on I-17', 'Dec 22', 'The climb from 1,100 to over 4,000 ft is the first road on the route to slow in a winter storm. Storms close I-17 north of the Sedona exit and back traffic up at it.', 'Leave the airport without a long stop, or wait out a storm cell in Phoenix: the house is yours for four nights.'],
  ['Sedona', 'Dec 22–25', 'The cold stop: a normal day is 58/33 °F, and the three big El Niño winters ran about 8 °F colder, with snow that usually melts by evening. Wet or icy slickrock rules out Cathedral Rock, Doe Mountain and Devil’s Bridge, and more flooding could close more of Oak Creek.', 'Bell Rock Pathway and the Baldwin Trail between showers; the Chapel, Tlaquepaque, the Copper Art Museum, Tuzigoot’s museum, a jeep tour; the hot tub.'],
  ['Sedona to Ajo', 'Dec 26', 'Snow or ice on the first 20 miles to I-17, rain and holiday traffic through Phoenix, and a work zone at Buckeye.', 'Leave once the road is treated and drop the museum stop.'],
  ['Ajo and Organ Pipe', 'Dec 26–27', 'The wettest corner of the route in NOAA’s outlook. The Ajo Mountain Drive is gravel and crosses washes.', 'Walk the Desert View and visitor center trails, drive North Puerto Blanco to Pinkley Peak, and go to both ranger talks.'],
  ['Ajo to Tucson', 'Dec 28', 'Flooded dips on State Route 86 after heavy rain. Rain or wind cancels the raptor flight.', 'Use State Route 85, I-8 and I-10 if State Route 86 is closed.'],
  ['Tucson and I-19', 'Dec 28–30', 'Cold more than wet: about 60/38 °F if this winter follows the three big El Niños.', 'Indoors: the Titan Missile Museum, the Pima Air & Space hangars, Colossal Cave at 70 °F, the Flandrau planetarium, hockey.'],
  ['Tombstone and Bisbee', 'Dec 31–Jan 1', 'High and cold at 4,500 to 5,300 ft: about 49/28 °F in an El Niño year, with a little snow. New Year’s Eve is outdoors.', 'Kartchner is 70 °F in any weather, the Queen Mine and the museum are under cover, and the house has a hot tub.'],
  ['Bisbee to Phoenix', 'Jan 2', 'Ice on Mule Pass after a wet night, a crash on a two-lane stretch, or a shutdown thinning the flights.', 'The Sierra Vista bypass adds 25 minutes. Leave at 8:30 instead of 9:00 if anything is forecast.'],
];

const ninoDates = [
  ['Nov 19 (done)', 'NOAA’s winter outlook: wetter than normal favored across southern Arizona, temperature at equal chances.'],
  ['Dec 1–2', 'A winter storm crosses Arizona, with more flooding rain possible below the Mogollon Rim. Afterward, recheck Sedona’s closure list.'],
  ['Dec 7', 'The 16-day forecast reaches Dec 22. The live forecast on this page starts filling in.'],
  ['Dec 10', 'NOAA’s next El Niño update.'],
  ['Dec 11', 'Federal funding runs out. In the last shutdown the gated park sites closed, so expect that at Montezuma Castle, Tuzigoot and Tumacácori, with Organ Pipe’s visitor center closed and its roads open; after a few weeks flights were cut too.'],
  ['Dec 14', 'NOAA’s 8 to 14 day outlook covers Dec 22 to 28 for the first time: your Sedona days and the drive to Ajo.'],
  ['Dec 17', 'NOAA’s updated outlooks for January and for the rest of the winter.'],
  ['Dec 20', 'Recheck every Sedona closure, the shuttle schedule and ADOT’s Christmas travel notice. Last look before the flights.'],
];

const bookingSteps: Array<[string, string]> = [
  ['Today', 'Stays, flights and the two tours that run out. Stays, because one house has already been taken: Sedona ($2,180), a Tucson replacement (the Midtown house or the east-side one), Bisbee ($670, free to cancel until 4 pm on Dec 1), and two units at the inn in Ajo. Flights on Jan 2 from Terminal 4: 4:17 pm to Brownsville (or Southwest’s 4:10 pm to Harlingen), 4:52 pm to Columbus and 5:13 pm to Boston (issue 2). Tours: six seats at 9:00 am on Thu Dec 31 for the Rotunda and Throne Room at Kartchner Caverns ($180), and a jeep tour on Christmas Day.'],
  ['This week', 'Book the Dec 22 morning flights into Phoenix and the Bay Area rental car. Check that the Costco vehicle is an extended-length SUV or a 12-passenger van, set its return time to about 2 pm on Jan 2, and name every driver.'],
  ['By Dec 5', 'Reserve the dinners that run out: Dec 24 in Sedona (Cowboy Club is open; ask Mariposa at 928-862-4444 whether it is), lunch on Dec 25 at Page Springs Cellars if you want one, New Year’s Eve at Café Roka (520-432-5153) or Bisbee’s Table (520-432-6788), and Café Roka again for Jan 1. Look for a cancellation at Elote for Dec 22 or 23. Phone Agave Grill in Ajo (520-387-4235) for both nights.'],
  ['By Dec 14', 'Buy the dated tickets: the Titan Missile Museum (Dec 29, 10:00), the Queen Mine (Jan 1), a Sabino Canyon shuttle time (Dec 30, 9:00), ZooLights, hockey or basketball, and the Blazin’ M show if you choose it. O.K. Corral tickets are sold online only up to the day before: buy them by Dec 30.'],
  ['Dec 11 to 20', 'Watch four things: whether Congress extends federal funding past Dec 11; the Sedona closure list after the Dec 1 to 2 storm; NOAA’s 8 to 14 day outlook from Dec 14; and the live forecast on this page. On Dec 20, recheck the shuttle schedule and ADOT’s holiday notice.'],
  ['On the trip', 'Buy the America the Beautiful pass ($80) at Montezuma Castle on Dec 24 and hang it in the windshield at trailheads; to have it from the first day, order it from the USGS store now. Shop for Dec 25 by Dec 24, and for Ajo at Buckeye on Dec 26. Phone ahead wherever this page says Confirm.'],
];

const planCards: Array<{ title: string; items: string[] }> = [
  {
    title: 'Vehicle and driving',
    items: [
      'Six people with two weeks of winter luggage need an extended-length SUV (8 seats, 7 bags) or a 12-passenger van. A minivan is rated for 5 bags. Check what class the Costco booking is.',
      'Rental contracts often forbid unpaved roads. The exposure here is the Ajo Mountain Drive, and the road to Palatki if you book it: read the “prohibited use” clause.',
      'The two long days are Dec 26 (about 240 miles) and Jan 2 (206 miles). Share the driving, and name every driver on the contract.',
      'Fuel up at Gila Bend, at Ajo or Why before State Route 86, and in Casa Grande before the airport. Download offline maps: coverage drops at Organ Pipe and on State Route 86.',
      'State Routes 85 and 86 are open range. Avoid them after dark, or drive slowly.',
      'Work zones reported in late November: I-10 at Buckeye, State Route 85 near Gila Bend and Ajo, the San Pedro bridge on State Route 82, I-10 in Tucson, and I-10 south of Phoenix at 55 mph. Check az511.gov each morning.',
    ],
  },
  {
    title: 'Border Patrol checkpoints',
    items: [
      'They stop traffic heading away from the border: State Route 85 north of the monument, State Route 86 before Three Points, I-19 north of Tubac, State Route 90 south of Benson, and State Route 80 north of Tombstone.',
      'It is usually a short stop. Adults carry a driver’s license. Anyone who is not a US citizen must carry a green card, or a passport with their entry record.',
    ],
  },
  {
    title: 'Pack for two climates',
    items: [
      'Sedona and Bisbee are winter (25 to 35 °F mornings, 50s by afternoon); Ajo and Tucson are spring (40s to mid 60s).',
      'A warm jacket, hat and gloves for Sedona mornings, the moonrise, the dark-sky evening and midnight in Bisbee. Swimsuits for the hot tubs.',
      'Shoes with grip for slickrock, and closed-toe shoes for the Queen Mine.',
      'Whatever you wear into Kartchner must not have been in another cave or mine.',
      'A headlamp each: the sun sets by 5:35 pm.',
      'Sun protection, six gallons of water for Organ Pipe, and a cooler for the food you carry to Ajo.',
      'Something bright on trails outside the parks: winter is usually hunting season on forest and state land.',
    ],
  },
  {
    title: 'Rules and risks',
    items: [
      'Kartchner: no phones, cameras, bags or water in the cave.',
      'Sedona: stay out of Oak Creek (the Chamber warns of sewage contamination after the flood) and off wet or icy slickrock.',
      'Organ Pipe’s own advice: a gallon of water per person, no hitchhikers, and if you meet people in distress, keep your distance and report the place to 911.',
      'National park sites take cards only.',
      'A federal shutdown after Dec 11 is likely to close the gated park sites (Montezuma Castle, Tuzigoot, Tumacácori) and the Organ Pipe visitor center, as the last one did. State parks, the Sedona trailheads and the towns are not affected.',
      'The Arizona Bowl is in Tucson on Jan 2: you pass the city on I-10 that morning.',
      'Stay out of washes when rain is forecast upstream, and never drive into running water.',
    ],
  },
];

const sources: Array<[string, string]> = [
  ['NOAA El Niño discussion, Nov 12 2026', 'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml'],
  ['NOAA seasonal outlook discussion, Nov 19 2026', 'https://www.cpc.ncep.noaa.gov/products/predictions/long_range/fxus05.html'],
  ['NOAA week 3–4 outlook', 'https://www.cpc.ncep.noaa.gov/products/predictions/WK34/'],
  ['NOAA 8 to 14 day outlook', 'https://www.cpc.ncep.noaa.gov/products/predictions/814day/'],
  ['NWS Flagstaff forecast (covers Sedona)', 'https://www.weather.gov/fgz/'],
  ['NWS Phoenix forecast', 'https://www.weather.gov/psr/'],
  ['NWS Tucson forecast', 'https://www.weather.gov/twc/'],
  ['Sedona flood closures, Coconino National Forest', 'https://www.fs.usda.gov/r03/coconino/alerts/red-rock-ranger-district-affected-severe-flooding-many-closures-effect'],
  ['Sedona Shuttle holiday schedule', 'https://sedonashuttle.com/2026/11/19/2026-holiday-service-schedule/'],
  ['Red Rock Ranger visitor center hours', 'https://www.fs.usda.gov/r03/coconino/offices/red-rock-ranger-visitor-center'],
  ['Organ Pipe alerts and closures', 'https://www.nps.gov/orpi/planyourvisit/conditions.htm'],
  ['Kartchner Caverns tour reservations', 'https://azstateparks.com/reserve/kartchner/tours/'],
  ['Arizona road conditions (511)', 'https://www.az511.gov/'],
  ['Phoenix Sky Harbor: Early Bag Check', 'https://www.skyharbor.com/at-the-airport/services/early-bag-check'],
  ['America the Beautiful pass', 'https://www.nps.gov/planyourvisit/passes.htm'],
];

function DayCard({ day, index }: { day: Day; index: number }) {
  const place = day.weather ? placeWeather[day.weather] : undefined;
  const station = day.weather ? stationNormals[day.weather] : undefined;
  const links: Link[] = day.links ?? [];
  return (
    <li className="day-card" id={day.id}>
      <div className="day-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
      <div className="day-date">{day.date}</div>
      <div className="day-main">
        <div className="day-heading">
          <h3>{day.title}</h3>
          <span className={`group-pill ${day.group === 'All six' ? 'all-six' : ''}`}>{day.group}</span>
        </div>
        <p>{day.description}</p>
        {day.detail && <p className="day-detail">Watch point: {day.detail}</p>}
        {((place && station) || links.length > 0 || day.navigate) && (
          <div className="day-extras">
            {place && station && (
              <span className="weather-chip" title="NOAA 1991–2020 December normal at the nearest station">
                Normal December day at {place.label}: {station.high}° / {station.low}°
              </span>
            )}
            {day.navigate && (
              <a href={mapsUrl(day.navigate)} target="_blank" rel="noreferrer">Directions ↗</a>
            )}
            {links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>
            ))}
          </div>
        )}
      </div>
      <dl className="day-logistics">
        <div>
          <dt>Drive</dt>
          <dd>{day.drive}</dd>
        </div>
        <div>
          <dt>Sleep</dt>
          <dd>{day.stay}</dd>
        </div>
      </dl>
    </li>
  );
}

function ReviewList({ items }: { items: ReviewItem[] }) {
  return (
    <ol className="change-list review-list">
      {items.map((item) => (
        <li className="change-item" key={item.title}>
          <h4>{item.title}</h4>
          <div className="change-body">
            <p><strong>Found</strong>{item.found}</p>
            <p><strong>Do</strong>{item.action}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function DecisionList({ items }: { items: Decision[] }) {
  return (
    <ol className="change-list review-list">
      {items.map((item) => (
        <li className="change-item" key={item.title}>
          <h4>{item.title}</h4>
          <div className="change-body">
            <p><strong>Options</strong>{item.options}</p>
            <p><strong>Suggest</strong>{item.suggest}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function GuideList({ title, items, wide }: { title: string; items: GuideItem[]; wide?: boolean }) {
  return (
    <div className={`guide-col ${wide ? 'guide-col-wide' : ''}`}>
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item.name}>
            <strong>
              {item.url ? (
                <a href={item.url} target="_blank" rel="noreferrer">{item.name} ↗</a>
              ) : (
                item.name
              )}
              {item.confirm && <span className="guide-tag">Confirm</span>}
            </strong>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  const weatherPlaces = weatherKeys.filter((key) => placeWeather[key]).map((key) => ({ key, ...placeWeather[key] }));

  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to the trip</a>

      <p className="version-strip">
        <span>The adjusted plan · reviewed {revised}</span>
        <span>Nothing is booked yet except the car</span>
      </p>

      <section className="hero">
        <nav className="topline" aria-label="Trip navigation">
          <a href="#top" className="wordmark">Ben-David winter break</a>
          <div className="nav-links">
            <a href="#review">Review</a>
            <a href="#itinerary">Days</a>
            <a href="#map">Map</a>
            <a href="#guide">Guide</a>
            <a href="#stays">Stays</a>
            <a href="#weather">Weather</a>
            <a href="#elnino">El Niño</a>
            <a href="#plan">Book</a>
          </div>
          <span>Dec 22, 2026 · Jan 2, 2027</span>
        </nav>

        <div className="hero-copy" id="top">
          <p className="kicker">Winter break 2026 · Arizona · the adjusted plan</p>
          <h1>Sedona<br />to Bisbee.</h1>
          <p className="lede">
            Eleven nights in Arizona: Christmas among the red rocks of Sedona, the cactus forest of Organ Pipe, Tucson, and
            New Year’s Eve in the copper town of Bisbee. Six travelers, one rental car, in and out of Phoenix.
          </p>
        </div>

        <div className="hero-facts" aria-label="Trip at a glance">
          <div><strong>11</strong><span>nights on the road</span></div>
          <div><strong>≈ 1,250</strong><span>miles of driving</span></div>
          <div><strong>4</strong><span>stays</span></div>
          <div><strong>PHX</strong><span>fly in, fly out</span></div>
        </div>
      </section>

      <div id="main-content">
        <section className="brief-section" aria-labelledby="brief-heading">
          <div className="section-label">The shape of it</div>
          <div className="brief-copy">
            <h2 id="brief-heading">Your plan, checked against the real December.</h2>
            <p>
              This page takes the adjusted plan as you wrote it: three days with the grandparents, then Phoenix to Sedona for
              four nights over Christmas, two nights in Ajo for Organ Pipe, three in Tucson, and two in Bisbee over New Year,
              with afternoon flights home from Phoenix on Jan 2. On {revised} each stop was checked against its hours, closures
              and ticket availability for your dates. The review that follows lists what the check found: {issues.length} issues
              with an action for each, {opportunities.length} things worth adding, and {decisions.length} decisions that are
              yours. Then come the days, a guide to each stop, the stays, and the weather.
            </p>
          </div>
          <div className="constraint-grid">
            <div><strong>6</strong><span>travelers from Dec 22</span></div>
            <div><strong>6 of 11</strong><span>nights above 4,000 ft</span></div>
            <div><strong>4¼h</strong><span>longest drive, Dec 26</span></div>
            <div><strong>3½h</strong><span>drive before the flights, Jan 2</span></div>
          </div>
        </section>

        <section className="changes-section" id="review" aria-labelledby="review-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">The review</p>
              <p className="kicker">Issues · opportunities · decisions</p>
            </div>
            <h2 id="review-heading">The route works. One house needs replacing.</h2>
            <p className="route-deck">
              The order of the stops is sound and the late flights home exist for all three cities. The Tucson house in
              the plan has been taken, so that stay needs a new choice. Only the car is booked, so every item here can
              still be acted on. Each one comes from something checked on {revised}: a closure, a schedule, a seat
              count, a listing, or the clock.
            </p>
          </header>

          <h3 className="review-subhead">{issues.length} issues, most important first</h3>
          <ReviewList items={issues} />

          <h3 className="review-subhead">{opportunities.length} opportunities</h3>
          <ReviewList items={opportunities} />

          <h3 className="review-subhead" id="decisions">{decisions.length} decisions that are yours</h3>
          <DecisionList items={decisions} />
        </section>

        <section className="map-section map-section-wide" id="map" aria-labelledby="map-heading">
          <div className="section-intro light">
            <p className="kicker">The detailed map</p>
            <h2 id="map-heading">Every leg, stay, and stop.</h2>
            <p>Switch layers on and off, or zoom to a single day. Tap any pin for the details and a link. Scroll-wheel zoom stays off so the page remains easy to navigate; use the map controls to zoom.</p>
          </div>
          <TripMap />
        </section>

        <section className="route-section utah-section" id="itinerary" aria-labelledby="itinerary-heading">
          <header className="route-header">
            <div>
              <p className="route-number">Day by day</p>
              <p className="kicker">Dec 19 · Jan 2</p>
            </div>
            <h2 id="itinerary-heading">The itinerary.</h2>
            <p className="route-deck">
              Your dates and stays, with a suggested shape for each day. Each card lists the drive, the night’s stay, a normal
              December day at that stop, and the official links. Normal is a 30-year station average, not a forecast: the live
              forecast fills in from about Dec 7. Drive times are estimates for a clear road.
            </p>
          </header>

          <div className="route-stats" aria-label="Route statistics">
            <div><span>Planning distance</span><strong>≈ 1,250 mi</strong></div>
            <div><span>Longest driving day</span><strong>240 mi, Dec 26</strong></div>
            <div><span>Stays</span><strong>Sedona · Ajo · Tucson · Bisbee</strong></div>
            <div><span>Airport</span><strong>PHX, both ways</strong></div>
          </div>

          <figure className="panorama panorama-utah">
            <img src={`${siteBasePath}/photos/${panorama.src}`} alt={panorama.alt} />
            <figcaption>{panorama.caption} Photo: {panorama.credit}, {panorama.license}. <a href={panorama.source} target="_blank" rel="noreferrer">Source ↗</a></figcaption>
          </figure>

          <ol className="timeline timeline-utah">
            {days.map((day, index) => (
              <DayCard key={day.id} day={day} index={index} />
            ))}
          </ol>

          <aside className="compressed-plan">
            <div>
              <p className="kicker">If someone needs an earlier flight on Jan 2</p>
              <h3>Sleep the last night near the airport.</h3>
            </div>
            <p>The late flights make your plan work as written. If any traveler has to leave Phoenix before about 3:30 pm, keep New Year’s Eve in Bisbee and move the last night to Phoenix. On Jan 1, either ride the Queen Mine at 9:00 and drive north through Tombstone, or skip the mine and take the 11:45 Big Room tour at Kartchner on the way (not both: the cave bars clothes worn in a mine). Spend the evening at Las Noches de las Luminarias in the Desert Botanical Garden. You give up the cranes and a slow New Year’s Day; you gain a 15-minute drive on flight day and any flight time you like.</p>
          </aside>
        </section>

        <section className="guide-section" id="guide" aria-labelledby="guide-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">By location</p>
              <p className="kicker">Do · eat · events · extras · the house</p>
            </div>
            <h2 id="guide-heading">What to do, eat, and catch at each stop.</h2>
            <p className="route-deck">
              More than fits in the days, so you can choose. Items marked Confirm come from standing hours, a listing or
              last year’s schedule: check them before you rely on them. Everything else was read from the venue or agency
              for your dates on {revised}.
            </p>
          </header>

          <nav className="guide-jump" aria-label="Jump to a location">
            {guides.map((guide) => (
              <a key={guide.id} href={`#${guide.id}`}>{guide.area}</a>
            ))}
          </nav>

          {guides.map((guide) => (
            <div className="guide-block" id={guide.id} key={guide.id}>
              <div className="guide-head">
                <div>
                  <p className="kicker">{guide.dates}</p>
                  <h3>{guide.area}</h3>
                </div>
                <p>{guide.intro}</p>
              </div>
              <div className="guide-columns">
                <GuideList title="Things to do" items={guide.todo} />
                <GuideList title="Where to eat" items={guide.eat} />
                <GuideList title="Events on your dates" items={guide.events} />
                <GuideList title="Special activities" items={guide.special} />
                {guide.house && <GuideList title={guide.house.title} items={guide.house.items} wide />}
              </div>
            </div>
          ))}
        </section>

        <section className="stays-section" id="stays" aria-labelledby="stays-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">Where you sleep</p>
              <p className="kicker">Four stays · your choices and the alternatives</p>
            </div>
            <h2 id="stays-heading">The four places in your plan.</h2>
            <p className="route-deck">
              What each listing says, with the price and availability read on {revised} for six guests on your dates.
              Three of your four choices are open. The Tucson house is not, and its replacements are listed with it.
              At these prices the eleven nights come to about $5,250 with the Midtown house or $4,600 with the
              east-side one, before tax in Ajo.
            </p>
          </header>

          {stayBlocks.map((block) => (
            <div className="stay-block" key={block.id}>
              <div className="stay-head">
                <p className="kicker">{block.dates} · {block.nights}</p>
                <h3>{block.headline}</h3>
                <p className="stay-area">{block.area}</p>
                {block.note && <p className="stay-note">{block.note}</p>}
              </div>
              <div className="stay-options">
                {block.options.map((option) => (
                  <article className={`stay-card ${option.pick || option.suggest ? 'stay-pick' : ''}`} key={option.name}>
                    <p className="stay-tag">{option.tag ?? (option.pick ? 'Your choice' : 'Alternative')}</p>
                    <h4>{option.name}</h4>
                    <p>{option.blurb}</p>
                    <p className="stay-status">{option.status}</p>
                    {option.url && (
                      <a href={option.url} target="_blank" rel="noreferrer">Website ↗</a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="weather-section" id="weather" aria-labelledby="weather-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">Weather</p>
              <p className="kicker">Normal conditions · late December</p>
            </div>
            <h2 id="weather-heading">What to expect at each stop.</h2>
            <p className="route-deck">
              No forecast reaches Dec 22 yet. Until the 16-day forecast opens around Dec 7, these are NOAA’s December normals
              for each stop and how the three strongest El Niño winters differed. The live forecast loads below once it exists.
            </p>
          </header>

          <div className="weather-group">
            <div className="weather-table" role="table" aria-label="Normal weather by stop">
              <div className="comparison-row comparison-head" role="row">
                <div role="columnheader">Stop</div>
                <div role="columnheader">Normal December high / low</div>
                <div role="columnheader">In the big El Niños</div>
                <div role="columnheader">Wet days of 13: normal → El Niño</div>
                <div role="columnheader">Model snow in 13 days: normal → El Niño</div>
                <div role="columnheader">Forecast</div>
              </div>
              {weatherPlaces.map((place) => {
                const station = stationNormals[place.key];
                return (
                  <div className="comparison-row" role="row" key={place.key}>
                    <div role="rowheader">{place.label}<small>{place.elevationFt.toLocaleString('en-US')} ft</small></div>
                    <div role="cell">
                      {station ? `${station.high}° / ${station.low}°` : `${degrees(place.normal.high)} / ${degrees(place.normal.low)} (model)`}
                    </div>
                    <div role="cell">{elNinoNote(place, place.key)}</div>
                    <div role="cell">{Math.round(place.normal.wetDays)} → {Math.round(place.analog.wetDays)}</div>
                    <div role="cell">{inches(place.normal.snow)} → {inches(place.analog.snow)}</div>
                    <div role="cell">
                      <a href={`https://forecast.weather.gov/MapClick.php?lat=${place.lat}&lon=${place.lon}`} target="_blank" rel="noreferrer">NWS ↗</a>
                    </div>
                  </div>
                );
              })}
            </div>
            <LiveForecast
              places={weatherPlaces.map((place) => ({ key: place.key, label: place.label, lat: place.lat, lon: place.lon, elevationFt: place.elevationFt }))}
            />
          </div>

          <div className="nino-grid">
            <div>
              <p className="kicker">What the history says</p>
              <ul className="nino-list">
                <li>A normal December day by NOAA’s station records: 66 to 67 °F at Phoenix, Tucson and Ajo, with lows in the 40s; 63 at Tumacácori; 61 at Tombstone; 60 in the Verde Valley around Cottonwood; 58 at Sedona and 56 at Bisbee, both with lows near 33; and 43/17 at Flagstaff.</li>
                <li>In the three strongest El Niño winters, this window ran 5 to 8 degrees colder everywhere on the route, with more snow at Sedona and Bisbee and almost no extra rain at the low stops. Applied to the normals, that is about 50/26 at Sedona, 49/28 at Bisbee, 60/38 at Tucson and 62/39 at Ajo. 1982–83 was the coldest of the three.</li>
                <li>Six of your eleven nights are at the two cold stops. Against your bar of daytime highs around 50 °F, Sedona and Bisbee clear it in a normal year and sit right on it in a strong El Niño year. A normal Sedona day is above 50 °F only from about 11 am to 4 pm.</li>
              </ul>
            </div>
            <div>
              <p className="kicker">Daylight (sunrise – sunset)</p>
              <div className="daylight-table" role="table" aria-label="Sunrise and sunset">
                <div className="daylight-row daylight-head" role="row">
                  <div role="columnheader">Place</div>
                  <div role="columnheader">First day</div>
                  <div role="columnheader">Last day</div>
                </div>
                {daylight.map((row) => (
                  <div className="daylight-row" role="row" key={row.place}>
                    <div role="rowheader">{row.place}{row.note ? <small>{row.note}</small> : null}</div>
                    <div role="cell">{row.first}</div>
                    <div role="cell">{row.last}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sky-block">
            <p className="kicker">Moon and dark sky, night by night</p>
            <div className="sky-table" role="table" aria-label="Moonrise and dark sky by night">
              <div className="sky-row sky-head" role="row">
                <div role="columnheader">Night</div>
                <div role="columnheader">Where you are</div>
                <div role="columnheader">Fully dark by</div>
                <div role="columnheader">Moonrise</div>
                <div role="columnheader">Moon lit</div>
                <div role="columnheader">What it means</div>
              </div>
              {skyNights.map((night) => (
                <div className="sky-row" role="row" key={night.date}>
                  <div role="rowheader">{night.date}</div>
                  <div role="cell">{night.place}</div>
                  <div role="cell">{night.dark}</div>
                  <div role="cell">{night.moonrise}</div>
                  <div role="cell">{night.lit}</div>
                  <div role="cell">{night.note}</div>
                </div>
              ))}
            </div>
          </div>

          <p className="weather-method">
            Normal highs and lows are NOAA’s 1991–2020 December normals for the nearest station; Kartchner has no station, so its row
            shows the model. The El Niño comparison uses ERA5-based reanalysis (a model of past weather on a grid about 10 to 25 km
            wide, adjusted to each stop’s elevation): it is the difference between the Dec 21 to Jan 2 windows of {weatherAnalogWinters.join(', ')},
            the three strongest El Niño winters since 1950, and the average of {weatherNormalWinters}. With only three winters, treat the
            differences as hints, not predictions. The model runs cold, by about 9 °F at Sedona, so its snow totals there are too high;
            NOAA publishes no snowfall normal for the Sedona station. Wet days have at least 0.04 inches of precipitation. Sun and moon
            times are calculated for each place in Arizona time and are good to a few minutes.
          </p>
        </section>

        <section className="nino-section" id="elnino" aria-labelledby="nino-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">The forecast</p>
              <p className="kicker">NOAA Climate Prediction Center · Nov 12, Nov 19 and Nov 27, 2026</p>
            </div>
            <h2 id="nino-heading">El Niño kept strengthening. The outlook now tilts southern Arizona wet.</h2>
            <p className="route-deck">
              NOAA’s November update puts the event at +2.5 °C and still growing. Its winter outlook favors a wetter than normal
              December to February across southern Arizona. These are odds for three months, not a forecast for 12 days.
            </p>
          </header>

          <div className="route-stats nino-stats" aria-label="El Niño forecast figures">
            {ninoStats.map(([label, value]) => (
              <div key={label}><span>{label}</span><strong>{value}</strong></div>
            ))}
          </div>

          <div className="nino-grid">
            <div>
              <p className="kicker">What NOAA says now</p>
              <ul className="nino-list">
                <li>The Nov 19 outlook for December to February favors a wetter than normal winter: 50 to 60 percent odds over Gila Bend, Ajo and Organ Pipe, about 50 percent at Phoenix and Tucson, and 40 to 50 percent at Tombstone and Bisbee. Temperature is at equal chances across Arizona.</li>
                <li>The nearer outlook is cooler. The week 3–4 outlook issued Nov 27, for Dec 12 to 25, leans colder than normal (33 to 50 percent odds) and wetter across Arizona. That window ends on your last day in Sedona.</li>
                <li>The autumn has already been wet. The storm of Oct 30 to Nov 1 flooded Oak Creek and closed Sedona’s creek-side parks, and another storm crosses the state on Dec 1 and 2.</li>
                <li>In the three big El Niño winters, this window was 5 to 8 degrees colder than normal here, with almost no extra rain at the low stops. Pack for cold first, rain second.</li>
              </ul>
            </div>
            <div>
              <p className="kicker">How to use it</p>
              <div className="prose-stack">
                <p>A strong El Niño tilts the storm track south. It does not schedule storms, and most winter rain arrives in a few large systems with dry stretches between them.</p>
                <p>Your plan is exposed in four places: the two days on I-17 (Dec 22 and 26), the walking days in Sedona, New Year’s Eve outdoors in Bisbee, and the long drive on Jan 2. Each has a fallback in the table that follows.</p>
              </div>
            </div>
          </div>

          <div className="nino-table" role="table" aria-label="Weather risk by stop">
            <div className="comparison-row comparison-head" role="row">
              <div role="columnheader">Stop</div>
              <div role="columnheader">Dates</div>
              <div role="columnheader">What can go wrong</div>
              <div role="columnheader">Fallback</div>
            </div>
            {ninoRows.map(([stop, dates, risk, fallback]) => (
              <div className="comparison-row" role="row" key={stop}>
                <div role="rowheader">{stop}</div>
                <div role="cell">{dates}</div>
                <div role="cell">{risk}</div>
                <div role="cell">{fallback}</div>
              </div>
            ))}
          </div>

          <div className="nino-dates">
            <p className="kicker">When to look again</p>
            <ol>
              {ninoDates.map(([date, text]) => (
                <li key={date}><span>{date}</span><p>{text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="plan-section" id="plan" aria-labelledby="plan-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">The plan</p>
              <p className="kicker">Bookings · rules · packing</p>
            </div>
            <h2 id="plan-heading">What to book, in the order it runs out.</h2>
            <p className="route-deck">
              Only the car is booked and Christmas week is three weeks away, so the scarce things come first. Confirm hours
              and prices with the official sites linked throughout.
            </p>
          </header>

          <ol className="booking-steps">
            {bookingSteps.map(([when, text]) => (
              <li key={when}><span>{when}</span><p>{text}</p></li>
            ))}
          </ol>

          <div className="plan-grid">
            {planCards.map((card) => (
              <article className="plan-card" key={card.title}>
                <h3>{card.title}</h3>
                <ul>
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="photo-section" id="photos" aria-labelledby="photos-heading">
          <div className="photo-atlas photo-atlas-utah">
            <header className="atlas-header">
              <p className="kicker">The route in pictures</p>
              <h3 id="photos-heading">From Cathedral Rock to the cranes of Whitewater Draw.</h3>
              <p>The road in order, in {photos.length} views. All are licensed photographs with credits and source links.</p>
            </header>
            <div className="atlas-grid">
              {photos.map((photo) => (
                <figure className="atlas-photo" key={photo.src}>
                  <div className="atlas-image">
                    <img src={`${siteBasePath}/photos/${photo.src}`} alt={photo.alt} loading="lazy" decoding="async" />
                    <span>{photo.stop}</span>
                  </div>
                  <figcaption>
                    <strong>{photo.title}</strong>
                    <span>{photo.note}</span>
                    <small>
                      Photo: {photo.credit}, {photo.license}.{' '}
                      <a href={photo.source} target="_blank" rel="noreferrer">Source ↗</a>
                    </small>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="sources-section" aria-labelledby="sources-heading">
          <div>
            <p className="kicker">Planning sources</p>
            <h2 id="sources-heading">Use live official conditions, not this page, on travel day.</h2>
            <p>Mileage and drive times are rounded estimates for a clear road, without weather or holiday traffic. This page reviews the family’s adjusted plan for Dec 22, 2026 to Jan 2, 2027, as checked on {revised}. Hours, closures, prices and seat counts were read from official and venue sites on that date and will change; items marked Confirm were not verified for your exact dates. Flight times are those listed by Google Flights on that date for Dec 22 and Jan 2; airlines retime flights, so confirm when you book. Lodging prices and availability were read from the listings on that date, for six guests, and can change within hours. The forecast section reflects NOAA products issued Nov 12, Nov 19 and Nov 27, 2026. This page asks search engines not to list it, but anyone with the link can read it.</p>
          </div>
          <div className="source-links">
            {sources.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">{label}<span aria-hidden="true">↗</span></a>
            ))}
          </div>
        </section>
      </div>

      <footer>
        <div>
          <p className="kicker">Sedona to Bisbee · the adjusted plan</p>
          <p>A working family plan for winter break 2026.</p>
        </div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
