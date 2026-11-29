import LiveForecast from './LiveForecast';
import TripMap from './TripMap';
import {
  changes,
  daylight,
  days,
  guides,
  photos,
  revised,
  skyNights,
  stayBlocks,
  weatherKeys,
  type Day,
  type GuideItem,
  type Link,
} from './trip-data';
import { placeWeather, weatherAnalogWinters, weatherNormalWinters, type PlaceWeather } from './weather-data';

const siteBasePath = process.env.BASE_PATH ?? '/winter-trip-2026';
const versionOneUrl = 'https://ibendavi.github.io/winter-trip-2026/arizona/';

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

function elNinoNote(place: PlaceWeather) {
  const dHigh = Math.round(place.analog.high - place.normal.high);
  const dLow = Math.round(place.analog.low - place.normal.low);
  const sign = (n: number) => (n >= 0 ? '+' : '−');
  const snow = place.analog.snow - place.normal.snow;
  const snowNote = Math.abs(snow) >= 0.5 ? `, snow ${snow > 0 ? 'above' : 'below'} normal` : '';
  return `${sign(dHigh)}${Math.abs(dHigh)}° highs, ${sign(dLow)}${Math.abs(dLow)}° lows${snowNote}`;
}

const ninoStats = [
  ['Niño-3.4 index in NOAA’s Nov 12 update (it was +2.1 °C in October)', '+2.5 °C'],
  ['Chance of a strong-to-very strong El Niño through Jan–Mar 2027', '> 79%'],
  ['Chance this event beats every El Niño since 1950 (it was 70% in October)', '≈ 60%'],
  ['Odds of a wetter than normal Dec–Feb at Ajo and Organ Pipe, Nov 19 outlook', '50–60%'],
];

const ninoRows: Array<[string, string, string, string]> = [
  ['Gold Canyon, the Apache Trail, the Salt River', 'Dec 21–22', 'Rain makes the canyon road slick and the river muddy. Low risk when dry.', 'Boyce Thompson Arboretum, Goldfield, or Organ Stop Pizza and the Mesa lights.'],
  ['The Tonto loop', 'Dec 23', 'The coldest day of the first leg: Globe averaged 50 °F in the three big El Niños, and rain or a dusting of snow is possible. US-60 may also close from 9 am to 2 pm for bridge work.', 'Stay low: the Salt River, the noon Desert Belle cruise, the arboretum.'],
  ['Phoenix to Ajo', 'Dec 24', 'Low risk. Wind, dust, and two work zones on State Route 85.', 'None needed.'],
  ['Organ Pipe', 'Dec 25', 'The wettest corner of the route in NOAA’s outlook. The Ajo Mountain Drive is gravel and crosses washes.', 'Walk the Desert View and visitor center trails, or swap Dec 25 with the morning of Dec 26.'],
  ['Ajo to Tucson', 'Dec 26', 'Flooded dips on State Route 86 after heavy rain. Kitt Peak, if you add it, is 28 to 44 °F.', 'Use State Route 85, I-8 and I-10 if State Route 86 is closed.'],
  ['Tucson and I-19', 'Dec 27–28, 31', 'Cold more than wet: highs averaged 55 °F in the three big El Niños.', 'Indoors: Titan Missile Museum, Pima Air & Space hangars, Colossal Cave at 70 °F, the Flandrau planetarium, basketball or hockey.'],
  ['Tombstone and Bisbee', 'Dec 29–30', 'The high, cold stop at 4,500 to 5,500 ft: highs about 47 to 48 °F in the three big El Niños, with a little snow. Ice is possible on Mule Pass above Bisbee.', 'Cancel the Bisbee rooms and day-trip to Kartchner and Tombstone. The Tucson house is still yours that night.'],
  ['Tucson to Phoenix', 'Jan 1', 'Low risk. I-10 south of Phoenix is a 55 mph work zone.', 'Take I-10 instead of the Florence road in bad weather.'],
];

const ninoDates = [
  ['Nov 19 (done)', 'NOAA’s winter outlook: wetter than normal favored across southern Arizona, temperature at equal chances.'],
  ['Dec 5', 'The 16-day forecast reaches Dec 21. The live forecast on this page starts filling in.'],
  ['Dec 10', 'NOAA’s next El Niño update.'],
  ['Dec 11', 'Federal funding runs out. In a shutdown, expect Tonto and Tumacácori to be shut behind their gates and Organ Pipe to stay open without staff. State parks are not affected.'],
  ['Dec 14–18', 'ADOT announces any closures of US-60 between Miami and Superior for Dec 22 to 24.'],
  ['Dec 17', 'NOAA’s December outlook, and a first look at the 8 to 14 day outlook for Dec 21 to 31. Decide whether the Bisbee night stands.'],
  ['Dec 20', 'Last look before you leave Menlo Park.'],
];

const bookingSteps: Array<[string, string]> = [
  ['Today', 'Book six seats on the 9:00 am Rotunda and Throne Room tour at Kartchner Caverns for Tue Dec 29 ($180; 13 seats were left on Nov 29). Book flights, with Shelly and Maia landing in Phoenix by about 1 pm on Dec 24. Reserve an extended-length SUV or a 12-passenger van at the Phoenix Rental Car Center on a free-cancellation rate, and name every driver.'],
  ['This week', 'Phone Ajo for Dec 24 and 25: the Mesquite Suite at the Sonoran Desert Inn, 520-373-0804. Book the Tucson house for Dec 26 to Jan 1 before more of them lose a night. Hold three rooms in Bisbee for Dec 29 (Letson Loft had exactly three left), the Gold Canyon base for Dec 21 to 23, and the airport hotel for Jan 1, all on terms you can cancel.'],
  ['By Dec 5', 'Order Christmas tamales from Carolina’s (602-252-1503). Reserve New Year’s Eve dinner. Buy the America the Beautiful pass ($80) as a digital pass on Recreation.gov: it covers Organ Pipe, four adults at Tonto and Tumacácori, Sabino Canyon parking and the Salt River sites, and pays for itself on this route.'],
  ['By Dec 14', 'Buy the dated tickets: Titan Missile Museum (Dec 27, 2:00 or 2:30 pm), Queen Mine (Dec 30, 9:00 am), Las Noches de las Luminarias (Jan 1), ZooLights, a Sabino Canyon shuttle time (Dec 31), and basketball or hockey if you want them. O.K. Corral gunfight tickets are sold online only from the day before.'],
  ['Dec 11 to 20', 'Watch four things: whether Congress extends federal funding past Dec 11; ADOT’s US-60 closure notice for Dec 22 to 24; NOAA’s Dec 17 outlook; and the live forecast on this page. Then decide whether the Bisbee night stands.'],
  ['Before each stop', 'Phone ahead wherever this page says Confirm: the Ajo Chamber about Christmas Eve, Organ Pipe about the Dec 25 evening program, Biosphere 2 about Jan 1, and any restaurant you are counting on.'],
];

const planCards: Array<{ title: string; items: string[] }> = [
  {
    title: 'Vehicle and driving',
    items: [
      'Six people with 13 days of luggage need an extended-length SUV (8 seats, 7 bags) or a 12-passenger van. A minivan is rated for 5 bags.',
      'Rental contracts often forbid unpaved roads. The exposure here is the Ajo Mountain Drive: read the “prohibited use” clause.',
      'Fuel up at Gila Bend, at Ajo or Why before State Route 86, and before the Tonto loop. Download offline maps: coverage drops at Organ Pipe, on State Route 86 and around Roosevelt Lake.',
      'State Routes 85 and 86 are open range. Avoid them after dark, or drive slowly.',
      'Work zones reported in late November: State Route 85 near Gila Bend and Ajo, the San Pedro bridge on State Route 82, I-10 in Tucson, and I-10 south of Phoenix at 55 mph. Check az511.gov each morning.',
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
    title: 'Pack for the desert',
    items: [
      'Layers from 30 °F nights to 55–65 °F days, and a warm jacket, hat and gloves for Bisbee, the Queen Mine and any night under the stars.',
      'A full change of clothes and shoes for the Queen Mine, separate from what you wear into Kartchner the day before.',
      'Closed-toe shoes for the mine and the trails, and a headlamp each: the sun sets by 5:30 pm.',
      'Sun protection, six gallons of water for Organ Pipe, and a cooler for the Christmas food.',
      'Something bright on trails outside the parks: it is hunting season on forest and state land.',
    ],
  },
  {
    title: 'Rules and risks',
    items: [
      'Kartchner: no phones, cameras, bags or water in the cave, and nothing worn in another cave or mine.',
      'Organ Pipe’s own advice: a gallon of water per person, no hitchhikers, and if you meet people in distress, keep your distance and report the place to 911.',
      'National park sites take cards only. Lost Dutchman takes cash or a swiped card.',
      'A federal shutdown after Dec 11 closes the gated park sites (Tonto, Tumacácori). State parks, Biosphere 2 and the towns are not affected.',
      'The Arizona Bowl on Jan 2 tightens Tucson rooms and downtown parking from Dec 31.',
      'Stay out of washes when rain is forecast upstream, and never drive into running water.',
    ],
  },
];

const sources: Array<[string, string]> = [
  ['NOAA El Niño discussion, Nov 12 2026', 'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml'],
  ['NOAA seasonal outlook discussion, Nov 19 2026', 'https://www.cpc.ncep.noaa.gov/products/predictions/long_range/fxus05.html'],
  ['NOAA week 3–4 outlook', 'https://www.cpc.ncep.noaa.gov/products/predictions/WK34/'],
  ['NOAA 8 to 14 day outlook', 'https://www.cpc.ncep.noaa.gov/products/predictions/814day/'],
  ['NWS Phoenix forecast', 'https://www.weather.gov/psr/'],
  ['NWS Tucson forecast', 'https://www.weather.gov/twc/'],
  ['Organ Pipe alerts and closures', 'https://www.nps.gov/orpi/planyourvisit/conditions.htm'],
  ['Canyon Lake closure, Tonto National Forest', 'https://www.fs.usda.gov/r03/tonto/alerts/canyon-lake-drawdown-public-safety-closure'],
  ['Tonto National Monument hours', 'https://www.nps.gov/tont/planyourvisit/hours.htm'],
  ['Kartchner Caverns tour reservations', 'https://azstateparks.com/reserve/kartchner/tours/'],
  ['Arizona State Parks First Day Hikes', 'https://azstateparks.com/fdh'],
  ['Arizona road conditions (511)', 'https://www.az511.gov/'],
  ['ADOT US-60 bridge project', 'https://azdot.gov/US60QueenCreekBridgeProject'],
  ['Phoenix Sky Harbor airport', 'https://www.skyharbor.com/'],
  ['America the Beautiful pass', 'https://www.nps.gov/planyourvisit/passes.htm'],
  ['Version 1 of this plan', versionOneUrl],
];

function DayCard({ day, index }: { day: Day; index: number }) {
  const place = day.weather ? placeWeather[day.weather] : undefined;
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
        {(place || links.length > 0 || day.navigate) && (
          <div className="day-extras">
            {place && (
              <span className="weather-chip" title={`Typical weather at ${place.label} for Dec 21 to Jan 2`}>
                Typical at {place.label}: {degrees(place.normal.high)} / {degrees(place.normal.low)}
                {place.normal.snow >= 0.5 ? `, ${inches(place.normal.snow)} snow over 13 days` : ''}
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

function GuideList({ title, items }: { title: string; items: GuideItem[] }) {
  return (
    <div className="guide-col">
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
        <span>Version 2 · revised {revised}</span>
        <a href={versionOneUrl}>Compare with version 1 ↗</a>
      </p>

      <section className="hero">
        <nav className="topline" aria-label="Trip navigation">
          <a href="#top" className="wordmark">Ben-David winter break</a>
          <div className="nav-links">
            <a href="#map">Map</a>
            <a href="#itinerary">Itinerary</a>
            <a href="#changes">Changes</a>
            <a href="#guide">Do and eat</a>
            <a href="#stays">Stays</a>
            <a href="#weather">Weather</a>
            <a href="#elnino">El Niño</a>
            <a href="#plan">Plan</a>
          </div>
          <span>Dec 21, 2026 · Jan 2, 2027</span>
        </nav>

        <div className="hero-copy" id="top">
          <p className="kicker">Winter break 2026 · Phoenix to Tucson · version 2</p>
          <h1>The warm<br />desert loop.</h1>
          <p className="lede">
            Thirteen days in the Arizona low desert: three nights under the Superstition Mountains, Christmas at Organ Pipe
            Cactus National Monument, six nights in a Tucson house with a night out in Bisbee, and luminarias in Phoenix on
            the last evening. Six travelers from Dec 24, one rental, one airport.
          </p>
        </div>

        <div className="hero-facts" aria-label="Trip at a glance">
          <div><strong>12</strong><span>nights on the road</span></div>
          <div><strong>≈ 1,250</strong><span>miles of driving</span></div>
          <div><strong>5</strong><span>check-ins, down from 8</span></div>
          <div><strong>PHX ↔ PHX</strong><span>fly in, fly out</span></div>
        </div>
      </section>

      <div id="main-content">
        <section className="brief-section" aria-labelledby="brief-heading">
          <div className="section-label">The shape of it</div>
          <div className="brief-copy">
            <h2 id="brief-heading">The same loop, checked against the real December.</h2>
            <p>
              This is version 2 of the Arizona plan. On {revised} every stop was checked against its hours, closures and
              ticket availability for your dates. The route is still a loop from Phoenix, but the days are regrouped: one base
              east of Phoenix instead of three one-night stops, the overloaded Dec 29 split in two, and several stops replaced
              because they are closed this winter. You fly from SFO on Dec 21 and meet Ayelet and Tal in Phoenix. Shelly and
              Maia land on Dec 24 (Romy’s flight is not set on this page yet), and all six drive to Ajo for Christmas. Everyone
              flies home from Phoenix on Jan 2.
            </p>
          </div>
          <div className="constraint-grid">
            <div><strong>6</strong><span>travelers after Dec 24</span></div>
            <div><strong>5</strong><span>check-ins, down from 8</span></div>
            <div><strong>3¼h</strong><span>longest transfer day</span></div>
            <div><strong>2</strong><span>free or swappable days</span></div>
          </div>
        </section>

        <section className="changes-section" id="changes" aria-labelledby="changes-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">What changed</p>
              <p className="kicker">Version 1 → version 2</p>
            </div>
            <h2 id="changes-heading">Fourteen changes, each with its reason.</h2>
            <p className="route-deck">
              Nothing is booked yet, so the plan was free to move. Each change below comes from something checked
              on {revised}: a closure, a schedule, a sold-out tour, or the clock.
            </p>
          </header>
          <ol className="change-list">
            {changes.map((change) => (
              <li className="change-item" key={change.title}>
                <h3>{change.title}</h3>
                <div className="change-body">
                  <p><strong>Before</strong>{change.before}</p>
                  <p><strong>Now</strong>{change.now}</p>
                  <p><strong>Why</strong>{change.why}</p>
                </div>
              </li>
            ))}
          </ol>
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
              <p className="kicker">Dec 18 · Jan 2</p>
            </div>
            <h2 id="itinerary-heading">The itinerary.</h2>
            <p className="route-deck">
              Each day lists the drive, the night’s stay, typical weather, and the official links. Typical weather is a 30-year
              average, not a forecast: the live forecast fills in from Dec 5. Drive times are free-flow estimates, rounded up.
            </p>
          </header>

          <div className="route-stats" aria-label="Route statistics">
            <div><span>Planning distance</span><strong>≈ 1,250 mi</strong></div>
            <div><span>Longest driving day</span><strong>190 mi loop, Dec 23</strong></div>
            <div><span>Bases</span><strong>Gold Canyon · Ajo · Tucson</strong></div>
            <div><span>Airports</span><strong>SFO · PHX</strong></div>
          </div>

          <figure className="panorama panorama-utah">
            <img src={`${siteBasePath}/photos/az-superstitions.jpg`} alt="The jagged cliffs of the Superstition Mountains above the desert at Lost Dutchman State Park" />
            <figcaption>The Superstition Mountains. Photo: Beyond My Ken, CC BY-SA 4.0. <a href="https://commons.wikimedia.org/wiki/File:2021_Superstition_Mountains_from_Lost_Dutchman_State_Park_1.jpg" target="_blank" rel="noreferrer">Source ↗</a></figcaption>
          </figure>

          <ol className="timeline timeline-utah">
            {days.map((day, index) => (
              <DayCard key={day.id} day={day} index={index} />
            ))}
          </ol>

          <aside className="compressed-plan">
            <div>
              <p className="kicker">If a storm is forecast for Dec 29</p>
              <h3>Keep the house, skip Bisbee.</h3>
            </div>
            <p>Bisbee is the one high, cold stop. If rain or snow is forecast, cancel the Bisbee rooms and do Kartchner and Tombstone as a day trip from Tucson: the cave is 70 °F in any weather. Dec 28 and Dec 31 are the flexible days, so a bad-weather day can move without losing a stop.</p>
          </aside>
        </section>

        <section className="guide-section" id="guide" aria-labelledby="guide-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">By location</p>
              <p className="kicker">Do · eat · events · extras</p>
            </div>
            <h2 id="guide-heading">What to do, eat, and catch at each stop.</h2>
            <p className="route-deck">
              More than fits in the days, so you can choose. Items marked Confirm come from standing hours, a listing or
              last year’s schedule: check them before you rely on them. Everything else was confirmed for your dates
              on {revised}.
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
              </div>
            </div>
          ))}
        </section>

        <section className="stays-section" id="stays" aria-labelledby="stays-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">Where to sleep</p>
              <p className="kicker">Five stays · top pick and alternatives</p>
            </div>
            <h2 id="stays-heading">Places to spend the night.</h2>
            <p className="route-deck">
              A top pick for each stop, with alternatives if it is full. Availability and prices are what could be read
              on {revised}; where a booking site hid its rates, the card says so. Book with free cancellation.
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
                  <article className={`stay-card ${option.pick ? 'stay-pick' : ''}`} key={option.name}>
                    <p className="stay-tag">{option.pick ? 'Top pick' : 'Alternative'}</p>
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
              <p className="kicker">Typical conditions · Dec 21 to Jan 2</p>
            </div>
            <h2 id="weather-heading">What to expect at each stop.</h2>
            <p className="route-deck">
              No forecast reaches Dec 21 yet. Until the 16-day forecast opens on Dec 5, these are the typical conditions for the
              trip dates over the last 30 winters, and how the three strongest El Niño winters compared.
              The live forecast loads below once it exists.
            </p>
          </header>

          <div className="weather-group">
            <div className="weather-table" role="table" aria-label="Typical weather by stop">
              <div className="comparison-row comparison-head" role="row">
                <div role="columnheader">Stop</div>
                <div role="columnheader">Typical high / low</div>
                <div role="columnheader">Coldest night</div>
                <div role="columnheader">Snow, 13 days</div>
                <div role="columnheader">Wet days of 13</div>
                <div role="columnheader">In the big El Niños</div>
                <div role="columnheader">Forecast</div>
              </div>
              {weatherPlaces.map((place) => (
                <div className="comparison-row" role="row" key={place.key}>
                  <div role="rowheader">{place.label}<small>{place.elevationFt.toLocaleString('en-US')} ft</small></div>
                  <div role="cell">{degrees(place.normal.high)} / {degrees(place.normal.low)}</div>
                  <div role="cell">{degrees(place.normal.coldest)}</div>
                  <div role="cell">{inches(place.normal.snow)}</div>
                  <div role="cell">{Math.round(place.normal.wetDays)}</div>
                  <div role="cell">{elNinoNote(place)}</div>
                  <div role="cell">
                    <a href={`https://forecast.weather.gov/MapClick.php?lat=${place.lat}&lon=${place.lon}`} target="_blank" rel="noreferrer">NWS ↗</a>
                  </div>
                </div>
              ))}
            </div>
            <LiveForecast
              places={weatherPlaces.map((place) => ({ key: place.key, label: place.label, lat: place.lat, lon: place.lon, elevationFt: place.elevationFt }))}
            />
          </div>

          <div className="nino-grid">
            <div>
              <p className="kicker">What the history says</p>
              <ul className="nino-list">
                <li>Typical days are mild: highs near 61 to 63 °F at Phoenix, Gold Canyon, Ajo, Tucson and Tubac, with lows in the upper 30s to low 40s. The higher stops run cooler: Kartchner Caverns about 58 °F, Globe and Tombstone about 56, Bisbee about 54, and the Kitt Peak summit about 47.</li>
                <li>Over this exact window in the three biggest El Niño winters, highs ran 5 to 8 degrees below normal (Phoenix and Ajo 58 °F, Gold Canyon 56, Tucson and Tubac 55, Kartchner and Globe 50, Tombstone 48, Bisbee 47, Kitt Peak 41), with almost no extra rain at the low stops. 1982–83 was the coldest of the three. The low desert stays above the 50 °F target; Tombstone, Bisbee and Globe sit at it, and Kitt Peak is well below.</li>
                <li>This model runs a few degrees cold. Station normals for December are 66 to 67 °F at Phoenix, Tucson and Ajo, 61 at Tombstone, 56 at Bisbee and 50 on Kitt Peak.</li>
              </ul>
            </div>
            <div>
              <p className="kicker">Daylight (sunrise – sunset)</p>
              <div className="daylight-table" role="table" aria-label="Sunrise and sunset">
                <div className="daylight-row daylight-head" role="row">
                  <div role="columnheader">Place</div>
                  <div role="columnheader">Dec 21</div>
                  <div role="columnheader">Jan 2</div>
                </div>
                {daylight.map((row) => (
                  <div className="daylight-row" role="row" key={row.place}>
                    <div role="rowheader">{row.place}{row.note ? <small>{row.note}</small> : null}</div>
                    <div role="cell">{row.dec21}</div>
                    <div role="cell">{row.jan2}</div>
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
            Typical means the average of the Dec 21 to Jan 2 windows in {weatherNormalWinters}. The big El Niños are {weatherAnalogWinters.join(', ')}, the
            three events NOAA compares this one with; with only three winters, treat the differences as hints, not predictions.
            Numbers come from ERA5-based reanalysis (a model of past weather on a grid about 10 to 25 km wide, adjusted to each stop’s
            elevation), not station records, so canyon bottoms and summits are approximate. Wet days have at least 0.04 inches of
            precipitation, and snow is a model estimate. Sun and moon times are calculated for each place in Arizona time and are
            good to a few minutes.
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
              December to February on your whole route. These are odds for three months, not a forecast for 13 days.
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
                <li>The Nov 19 outlook for December to February favors a wetter than normal winter: 50 to 60 percent odds over Gila Bend, Ajo and Organ Pipe, about 50 percent at Phoenix and Tucson, and 40 to 50 percent at Globe, Tombstone and Bisbee. Temperature is at equal chances across Arizona.</li>
                <li>The nearer outlook is cooler. The week 3–4 outlook issued Nov 27, for Dec 12 to 25, leans colder than normal (33 to 50 percent odds) and wetter across Arizona, and a winter storm crosses the state on Dec 1 and 2.</li>
                <li>The autumn has already been wet. An atmospheric river on Oct 30 to Nov 1 set moisture records for the date, with 1 to 2 inches of rain in the low deserts and 3 to 6 inches in higher terrain.</li>
                <li>In the three big El Niño winters, this exact window was 5 to 8 degrees colder than normal here, with almost no extra rain at the low stops. Pack for cold first, rain second.</li>
              </ul>
            </div>
            <div>
              <p className="kicker">How to use it</p>
              <div className="prose-stack">
                <p>A strong El Niño tilts the storm track south. It does not schedule storms, and most winter rain arrives in a few large systems with dry stretches between them.</p>
                <p>So the plan is built to lose little when a storm lands: one high stop (Bisbee) for a single cancellable night, a Tucson house that is yours for all six nights, two flexible days (Dec 28 and Dec 31), and a warm indoor option within an hour of every base.</p>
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
              Nothing is booked yet and Christmas week is three weeks away, so the scarce things come first. Confirm hours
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
              <h3 id="photos-heading">From the Superstitions to Biosphere 2.</h3>
              <p>Eighteen views follow the road in order. All are licensed photographs with credits and source links.</p>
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
            <p>Mileage and drive times are rounded free-flow estimates without weather or holiday traffic. This is version 2 of the Phoenix to Tucson itinerary, revised on {revised} for travel from Dec 21, 2026 to Jan 2, 2027. Hours, closures, prices and seat counts were read from official and venue sites on that date and will change; items marked Confirm were not verified for your exact dates. The forecast section reflects NOAA products issued Nov 12, Nov 19 and Nov 27, 2026. This page asks search engines not to list it, but anyone with the link can read it.</p>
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
          <p className="kicker">The warm desert loop · version 2</p>
          <p>A working family plan for winter break 2026.</p>
        </div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
