import LiveForecast from './LiveForecast';
import TripMap from './TripMap';
import {
  daylight,
  days,
  glance,
  glanceB,
  guides,
  ledger,
  panorama,
  photos,
  planBDays,
  planBStay,
  skyNights,
  stationNormals,
  stayBlocks,
  switchCosts,
  switchMeaning,
  switchRule,
  switchSteps,
  todo,
  updated,
  weatherKeys,
  type Day,
  type GlanceRow,
  type GuideItem,
  type Link,
  type StayBlock,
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
  ['Chance this event beats every El Niño since 1950', '≈ 60%'],
  ['Odds of a wetter than normal Dec–Feb at Ajo and Organ Pipe, Nov 19 outlook', '50–60%'],
];

const forecastDeck =
  'Every NOAA outlook that reaches Christmas leans slightly cold and wet for Arizona, at low confidence. These are odds for a week or a month, not a forecast for your days: the Plan B section says which product to read on which date.';

const forecastNow = [
  'December: the outlook updated on Nov 30 favors a wetter than normal month across Arizona (50 to 60 percent odds at Sedona and Phoenix) and now leans colder than normal (33 to 40 percent). In mid-November the temperature odds were even.',
  'Dec 12 to 25: the week 3–4 outlook issued Nov 27 leans colder (33 to 40 percent) and wetter (40 to 50 percent). The next one, on Fri Dec 4, covers Dec 19 to Jan 1, the first to span the Sedona stay.',
  'This week: the storm of Dec 1 and 2 brings Sedona about an inch of rain under a flood watch for Oak Creek, with the snow level above 7,000 ft, and a colder system follows on Dec 4 and 5. Sedona’s forecast highs for Dec 2 to 7 run 49 to 54 °F.',
  'The winter as a whole: the Nov 19 outlook for December to February favors a wetter than normal season, 50 to 60 percent over Gila Bend, Ajo and Organ Pipe and about 50 percent at Phoenix and Tucson.',
  'One closure lifted: Red Rock Crossing (the Crescent Moon picnic site) reopened at the end of November. Red Rock State Park, Grasshopper Point, Call of the Canyon and the West Fork trail are still closed after the Nov 1 flood.',
];

const weatherHistory = [
  'A normal December day by NOAA’s station records: 66 to 67 °F at Phoenix, Tucson and Ajo, with lows in the 40s; 63 at Tumacácori; 61 at Tombstone; 60 in the Verde Valley around Cottonwood; 58 at Sedona and 56 at Bisbee, both with lows near 33; and 43/17 at Flagstaff.',
  'In the three strongest El Niño winters, this window ran 5 to 8 degrees colder everywhere on the route, with more snow at Sedona and Bisbee and almost no extra rain at the low stops. Applied to the normals, that is about 50/26 at Sedona, 49/28 at Bisbee, 60/38 at Tucson and 62/39 at Ajo. 1982–83 was the coldest of the three.',
  'Six of the eleven nights are at the two cold stops. Against a bar of daytime highs around 50 °F, Sedona and Bisbee clear it in a normal year and sit right on it in a strong El Niño year. A normal Sedona day is above 50 °F only from about 11 am to 4 pm. Plan B trades Sedona for Phoenix, where the same days run about 8 degrees warmer than Sedona’s normal.',
];

const ninoRows: Array<[string, string, string, string]> = [
  ['Phoenix to the Village of Oak Creek on I-17', 'Dec 22', 'The climb from 1,100 ft to a summit of 4,718 ft is the first road on the route to slow in a winter storm. Storms usually close I-17 northbound at the Sedona exit, which backs traffic up at your turn.', 'Wait out a storm cell in Phoenix (the Musical Instrument Museum is 25 minutes from the airport) and drive up once the road is treated. The house is yours for four nights.'],
  ['Sedona', 'Dec 22–25', 'The cold stop: a normal day is 58/33 °F, and the three big El Niño winters ran about 8 °F colder, with snow that usually melts by evening. Wet or icy slickrock rules out Cathedral Rock and the Bell Rock scramble, and more flooding could close more of Oak Creek.', 'Bell Rock Pathway and the walk from the door between showers; the Chapel, Tlaquepaque, the Copper Art Museum, Tuzigoot’s museum, a jeep tour; the hot tub. For a whole week of it, Plan B.'],
  ['Sedona to Ajo', 'Dec 26', 'Snow or ice on the first miles to I-17, rain and holiday traffic through Phoenix, and a work zone at Buckeye.', 'Leave once the road is treated and shorten the museum stop.'],
  ['Ajo and Organ Pipe', 'Dec 26–27', 'The wettest corner of the route in NOAA’s outlook. The Ajo Mountain Drive is gravel and crosses washes.', 'Walk the Desert View and visitor center trails, drive North Puerto Blanco to Pinkley Peak, and go to both ranger talks.'],
  ['Ajo to Tucson', 'Dec 28', 'Flooded dips on State Route 86 after heavy rain. Rain or wind cancels the raptor flight.', 'Use State Route 85, I-8 and I-10 if State Route 86 is closed.'],
  ['Tucson and I-19', 'Dec 28–30', 'Cold more than wet: about 60/38 °F if this winter follows the three big El Niños.', 'Indoors: the Titan Missile Museum, the Pima Air & Space hangars, Colossal Cave at 70 °F, the Flandrau planetarium, hockey.'],
  ['Tombstone and Bisbee', 'Dec 31–Jan 1', 'High and cold at 4,500 to 5,300 ft: about 49/28 °F in an El Niño year, with a little snow. New Year’s Eve is outdoors.', 'Kartchner is 70 °F in any weather, the Queen Mine and the museum are under cover, and the house has a hot tub.'],
  ['Bisbee to Phoenix', 'Jan 2', 'Ice on Mule Pass after a wet night, a crash on the two-lane stretch of I-10, or a shutdown thinning the flights.', 'The Sierra Vista bypass adds about 18 minutes. Leave at 7:30 instead of 8:00 if anything is forecast.'],
];

const planCards: Array<{ title: string; items: string[] }> = [
  {
    title: 'The car and the driving',
    items: [
      'Booked: an Enterprise Premium SUV (Ford Expedition Max, Jeep Wagoneer L or similar) through Costco, from noon on Dec 22 to noon on Jan 2 at the Phoenix Rental Car Center. The renter shows the Costco card at the counter, and any second driver has to be there at pickup.',
      'Rental contracts often forbid unpaved roads. The exposure here is the Ajo Mountain Drive: read the “prohibited use” clause at the counter.',
      'The two long days are Dec 26 (about 231 miles from the Sedona house, 129 from the Plan B house) and Jan 2 (207 miles). Share the driving.',
      'Fuel up in the village on Christmas evening, at Gila Bend, at Ajo or Why before State Route 86, in Bisbee on Jan 1, and at Elliot Road (I-10 exit 157) before the airport. Download offline maps: coverage drops at Organ Pipe and on State Route 86.',
      'State Routes 85 and 86 are open range. Avoid them after dark, or drive slowly.',
      'Work zones: I-10 at Buckeye, State Route 85 near Gila Bend and Ajo, the San Pedro bridge on State Route 82, I-10 in Tucson, and I-10 south of Phoenix at 55 mph. Check az511.gov each morning.',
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
      'Sedona and Bisbee are winter (25 to 35 °F mornings, 50s by afternoon); Ajo and Tucson are spring (40s to mid 60s). Plan B near Phoenix is spring too.',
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
      'The Arizona Bowl is in Tucson on Jan 2: you pass the city on I-10 at about 9:45 am, hours before the 2:30 pm kickoff.',
      'Stay out of washes when rain is forecast upstream, and never drive into running water.',
    ],
  },
];

const sources: Array<[string, string]> = [
  ['NWS forecast for the Village of Oak Creek', 'https://forecast.weather.gov/MapClick.php?lat=34.787&lon=-111.737'],
  ['NWS Flagstaff forecast discussion (covers Sedona)', 'https://forecast.weather.gov/product.php?site=FGZ&issuedby=FGZ&product=AFD'],
  ['NOAA 6 to 10 day outlook', 'https://www.cpc.ncep.noaa.gov/products/predictions/610day/'],
  ['NOAA 8 to 14 day outlook', 'https://www.cpc.ncep.noaa.gov/products/predictions/814day/'],
  ['NOAA week 3–4 outlook', 'https://www.cpc.ncep.noaa.gov/products/predictions/WK34/'],
  ['NOAA El Niño discussion', 'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml'],
  ['NWS Phoenix forecast', 'https://www.weather.gov/psr/'],
  ['NWS Tucson forecast', 'https://www.weather.gov/twc/'],
  ['Arizona road conditions (511)', 'https://www.az511.gov/'],
  ['Sedona flood closures, Coconino National Forest', 'https://www.fs.usda.gov/r03/coconino/alerts/red-rock-ranger-district-affected-severe-flooding-many-closures-effect'],
  ['Sedona Shuttle holiday schedule', 'https://sedonashuttle.com/2026/11/19/2026-holiday-service-schedule/'],
  ['Organ Pipe alerts and closures', 'https://www.nps.gov/orpi/planyourvisit/conditions.htm'],
  ['Kartchner Caverns tour reservations', 'https://azstateparks.com/reserve/kartchner/tours/'],
  ['Phoenix Sky Harbor: Early Bag Check', 'https://www.skyharbor.com/at-the-airport/services/early-bag-check'],
  ['America the Beautiful pass', 'https://www.nps.gov/planyourvisit/passes.htm'],
];

function DayCard({ day, label }: { day: Day; label: string }) {
  const place = day.weather ? placeWeather[day.weather] : undefined;
  const station = day.weather ? stationNormals[day.weather] : undefined;
  const links: Link[] = day.links ?? [];
  const pillClass = day.plan === 'A' ? 'plan-a' : day.plan === 'B' ? 'plan-b' : '';
  return (
    <li className="day-card" id={day.id}>
      <div className="day-index" aria-hidden="true">{label}</div>
      <div className="day-date">{day.date}</div>
      <div className="day-main">
        <div className="day-heading">
          <h3>{day.title}</h3>
          {day.tag && <span className={`group-pill ${pillClass}`}>{day.tag}</span>}
        </div>
        {day.schedule && (
          <ol className="day-schedule" aria-label={`Timetable for ${day.date}`}>
            {day.schedule.map(([time, what]) => (
              <li key={`${time}-${what}`}>
                <span>{time}</span>
                <p>{what}</p>
              </li>
            ))}
          </ol>
        )}
        <p>{day.description}</p>
        {day.book && <p className="day-book"><strong>Book</strong>{day.book}</p>}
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

function GlanceTable({ rows, label, planB }: { rows: GlanceRow[]; label: string; planB?: boolean }) {
  return (
    <div className={`glance-table ${planB ? 'glance-b' : ''}`} role="table" aria-label={label}>
      <div className="glance-row glance-head" role="row">
        <div role="columnheader">Date</div>
        <div role="columnheader">The day</div>
        <div role="columnheader">Drive</div>
        <div role="columnheader">Sleep</div>
      </div>
      {rows.map((row) => (
        <div className="glance-row" role="row" key={row.id}>
          <div role="rowheader">{row.date}</div>
          <div role="cell">
            <a href={`#${row.id}`}>{row.day}</a>
            {row.note && <small>{row.note}</small>}
          </div>
          <div role="cell">{row.drive}</div>
          <div role="cell">{row.sleep}</div>
        </div>
      ))}
    </div>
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

function StayBlockView({ block }: { block: StayBlock }) {
  return (
    <div className="stay-block">
      <div className="stay-head">
        <p className="kicker">{block.dates} · {block.nights}</p>
        <h3>{block.headline}</h3>
        <p className="stay-area">{block.area}</p>
        {block.note && <p className="stay-note">{block.note}</p>}
      </div>
      <div className="stay-options">
        {block.options.map((option) => (
          <article className={`stay-card ${option.pick || option.suggest ? 'stay-pick' : ''}`} key={option.name}>
            <p className="stay-tag">{option.tag ?? (option.pick ? 'Booked' : 'Alternative')}</p>
            <h4>{option.name}</h4>
            <p>{option.blurb}</p>
            <p className="stay-status">{option.status}</p>
            {option.url && (
              <a href={option.url} target="_blank" rel="noreferrer">Listing ↗</a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const weatherPlaces = weatherKeys.filter((key) => placeWeather[key]).map((key) => ({ key, ...placeWeather[key] }));
  const firstA = days.findIndex((day) => day.plan === 'A');
  const lastA = days.reduce((last, day, index) => (day.plan === 'A' ? index : last), -1);
  const before = days.slice(0, firstA);
  const planA = days.slice(firstA, lastA + 1);
  const after = days.slice(lastA + 1);
  const dayNumber = (index: number) => String(index + 1).padStart(2, '0');

  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to the trip</a>

      <p className="version-strip">
        <span>The itinerary · updated {updated}</span>
        <span>Four stays and the car are booked · flights not bought yet</span>
      </p>
      <p className="open-strip">
        <strong>Still open</strong>
        Buy the flights. Hold a free Plan B house. Book Kartchner at 10:00 on Dec 31 and Titan at 10:30 on Dec 29.
        Settle the head count: the stays are booked for seven, the flights planned for six. Sedona or Plan B is
        decided by 4:00 pm Arizona time on Thu Dec 17. <a href="#todo">The full list</a>
      </p>

      <section className="hero">
        <nav className="topline" aria-label="Trip navigation">
          <a href="#top" className="wordmark">Ben-David winter break</a>
          <div className="nav-links">
            <a href="#itinerary">Days</a>
            <a href="#planb">Plan B</a>
            <a href="#glance">Glance</a>
            <a href="#booked">Booked</a>
            <a href="#map">Map</a>
            <a href="#guide">Guide</a>
            <a href="#weather">Weather</a>
            <a href="#todo">To do</a>
          </div>
          <span>Dec 22, 2026 · Jan 2, 2027</span>
        </nav>

        <div className="hero-copy" id="top">
          <p className="kicker">Winter break 2026 · Arizona · the itinerary</p>
          <h1>Sedona<br />to Bisbee.</h1>
          <p className="lede">
            Eleven nights in Arizona, day by day: Christmas among the red rocks of Sedona, or near Phoenix if the weather
            turns; the cactus forest of Organ Pipe; Tucson; and New Year’s Eve in the copper town of Bisbee.
          </p>
        </div>

        <div className="hero-facts" aria-label="Trip at a glance">
          <div><strong>11</strong><span>nights on the road</span></div>
          <div><strong>≈ 1,300</strong><span>miles of driving</span></div>
          <div><strong>4 of 4</strong><span>stays booked</span></div>
          <div><strong>Dec 17</strong><span>last free day to switch to Plan B</span></div>
        </div>
      </section>

      <div id="main-content">
        <section className="glance-section" id="glance" aria-labelledby="glance-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">At a glance</p>
              <p className="kicker">Dec 19 · Jan 2</p>
            </div>
            <h2 id="glance-heading">The whole trip on one screen.</h2>
            <p className="route-deck">
              One line per day. Each line links to the full day further down, with a timetable, what to book, and the
              things to watch.
            </p>
          </header>
          <GlanceTable rows={glance} label="The trip, one line per day" />

          <h3 className="glance-sub">If you switch: Dec 22 to 26 near Phoenix</h3>
          <p>
            The same five days under Plan B. Everything from Ajo onward stays as it is. How and when to choose is in
            the <a href="#planb">Plan B section</a>.
          </p>
          <GlanceTable rows={glanceB} label="Plan B, one line per day" planB />
        </section>

        <section className="booked-section" id="booked" aria-labelledby="booked-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">What is booked</p>
              <p className="kicker">Stays · car · flights</p>
            </div>
            <h2 id="booked-heading">Booked, planned, and still open.</h2>
            <p className="route-deck">
              As of {updated}. The dates that matter are the cancellation deadlines: each one is the last moment a
              plan can change for free. Times are Arizona time, which is two hours behind Columbus and Boston.
            </p>
          </header>
          <div className="ledger">
            {ledger.map((item) => (
              <article className="ledger-card" key={item.what}>
                <span className={`status-pill status-${item.status.toLowerCase()}`}>{item.status}</span>
                <p className="ledger-when">{item.when}</p>
                <h3>{item.what}</h3>
                <p>{item.detail}</p>
                {item.deadline && <p className="ledger-deadline">{item.deadline}</p>}
                {item.url && <a href={item.url} target="_blank" rel="noreferrer">Listing ↗</a>}
              </article>
            ))}
          </div>
        </section>

        <section className="switch-section" id="planb" aria-labelledby="planb-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">Sedona or Plan B</p>
              <p className="kicker">Dec 22 · 26 · how to choose</p>
            </div>
            <h2 id="planb-heading">Sedona, unless the forecast says Phoenix.</h2>
            <p className="route-deck">
              The Sedona house can be cancelled for free until 4:00 pm Arizona time on Thursday Dec 17. Hold a second
              house near Phoenix that stays free to cancel until Dec 21, and you can choose with a real forecast in
              hand at no cost.
            </p>
          </header>

          <ol className="switch-steps">
            {switchSteps.map((step) => (
              <li key={step.when}>
                <span>{step.when}{step.sub && <small>{step.sub}</small>}</span>
                <p><strong>Look at</strong>{step.look}</p>
                <p><strong>Then</strong>{step.then}</p>
              </li>
            ))}
          </ol>

          <div className="switch-rule">
            <p className="kicker">The rule</p>
            {switchRule.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="switch-grid">
            <div>
              <p className="kicker">What the weather record says</p>
              <ul className="switch-facts">
                {switchMeaning.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="kicker">What each choice costs</p>
              <ul className="switch-facts">
                {switchCosts.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>

          <StayBlockView block={planBStay} />
        </section>

        <section className="route-section utah-section" id="itinerary" aria-labelledby="itinerary-heading">
          <header className="route-header">
            <div>
              <p className="route-number">Day by day</p>
              <p className="kicker">Dec 19 · Jan 2</p>
            </div>
            <h2 id="itinerary-heading">The itinerary.</h2>
            <p className="route-deck">
              Each day has a timetable, what to book for it, and a watch point. Times are a plan, not a promise: drive
              times assume a clear road, and the weather chip is a 30-year December average, not a forecast.
            </p>
          </header>

          <div className="route-stats" aria-label="Route statistics">
            <div><span>Planning distance</span><strong>≈ 1,300 mi</strong></div>
            <div><span>Longest driving day</span><strong>≈ 231 mi, Dec 26</strong></div>
            <div><span>Stays</span><strong>Sedona · Ajo · Tucson · Bisbee</strong></div>
            <div><span>Airport</span><strong>PHX, both ways</strong></div>
          </div>

          <figure className="panorama panorama-utah">
            <img src={`${siteBasePath}/photos/${panorama.src}`} alt={panorama.alt} />
            <figcaption>{panorama.caption} Photo: {panorama.credit}, {panorama.license}. <a href={panorama.source} target="_blank" rel="noreferrer">Source ↗</a></figcaption>
          </figure>

          <ol className="timeline timeline-utah">
            {before.map((day, index) => (
              <DayCard key={day.id} day={day} label={dayNumber(index)} />
            ))}
          </ol>

          <div className="plan-block-head" id="plan-a">
            <p className="kicker">Plan A · booked · Dec 22 to 26</p>
            <div>
              <h3>Christmas in Sedona.</h3>
              <p>Four nights in the dome house off Jacks Canyon Road in the Village of Oak Creek, nine minutes from Bell Rock. This is the plan unless the Dec 17 check says otherwise.</p>
            </div>
          </div>
          <ol className="timeline timeline-utah timeline-block">
            {planA.map((day, index) => (
              <DayCard key={day.id} day={day} label={dayNumber(before.length + index)} />
            ))}
          </ol>

          <div className="plan-block-head" id="plan-b">
            <p className="kicker">Plan B · only if you switch · Dec 22 to 26</p>
            <div>
              <h3>Christmas in the Sonoran Desert.</h3>
              <p>The same five days from a house in north Scottsdale: about 8 °F warmer than Sedona on a normal day and about 13 °F warmer on Sedona’s bad days, with more to do under a roof. From Dec 26 the two plans are the same trip again.</p>
            </div>
          </div>
          <ol className="timeline timeline-utah timeline-block timeline-b">
            {planBDays.map((day, index) => (
              <DayCard key={day.id} day={day} label={`B${index + 1}`} />
            ))}
          </ol>

          <div className="plan-block-head" id="plan-rest">
            <p className="kicker">Both plans · Dec 27 to Jan 2</p>
            <div>
              <h3>Organ Pipe, Tucson, Bisbee, and home.</h3>
              <p>Booked and the same whichever way Christmas goes.</p>
            </div>
          </div>
          <ol className="timeline timeline-utah timeline-block">
            {after.map((day, index) => (
              <DayCard key={day.id} day={day} label={dayNumber(before.length + planA.length + index)} />
            ))}
          </ol>
        </section>

        <section className="plan-section" id="todo" aria-labelledby="todo-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">To do</p>
              <p className="kicker">Bookings and checks · in date order</p>
            </div>
            <h2 id="todo-heading">What is left, and by when.</h2>
            <p className="route-deck">
              The stays and the car are done. What remains is the flights, one free hold for Plan B, and the tours and
              tables that sell out. Confirm hours and prices with the official sites linked throughout.
            </p>
          </header>

          <ol className="booking-steps">
            {todo.map((group) => (
              <li key={group.when}>
                <span>{group.when}</span>
                <div className="todo-items">
                  {group.items.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="map-section map-section-wide" id="map" aria-labelledby="map-heading">
          <div className="section-intro light">
            <p className="kicker">The detailed map</p>
            <h2 id="map-heading">Every leg, stay, and stop.</h2>
            <p>Switch layers on and off, or zoom to a single day. Plan B is drawn in blue. Tap any pin for the details and a link. Scroll-wheel zoom stays off so the page remains easy to navigate; use the map controls to zoom.</p>
          </div>
          <TripMap />
        </section>

        <section className="guide-section" id="guide" aria-labelledby="guide-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">By location</p>
              <p className="kicker">Do · eat · events · extras · the house</p>
            </div>
            <h2 id="guide-heading">What to do, eat, and catch at each stop.</h2>
            <p className="route-deck">
              More than fits in the days, so you can swap things in. Items marked Confirm come from standing hours, a
              listing or last year’s schedule: check them before you rely on them. The rest was read from the venue or
              agency for your dates on Nov 29 or {updated}.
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
              <p className="kicker">Four stays · all booked</p>
            </div>
            <h2 id="stays-heading">The four places you booked.</h2>
            <p className="route-deck">
              What each listing says about the place, and the terms on your reservation. Pins on the map show the
              neighborhood, not the house. The Plan B houses are in the <a href="#planb">Plan B section</a>.
            </p>
          </header>

          {stayBlocks.map((block) => (
            <StayBlockView block={block} key={block.id} />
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
              for each stop and how the three strongest El Niño winters differed. The live forecast loads below once it exists,
              with Sedona and Phoenix side by side for the Plan B decision.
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
                {weatherHistory.map((line) => (
                  <li key={line}>{line}</li>
                ))}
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
            differences as hints, not predictions. The model runs cold, by about 9 °F at Sedona, so its snow totals there are too high.
            Wet days have at least 0.04 inches of precipitation. Sun and moon times are calculated for each place in Arizona time and are
            good to a few minutes. The Sedona day counts in the Plan B section come from the daily records of the Sedona weather station.
          </p>
        </section>

        <section className="nino-section" id="elnino" aria-labelledby="nino-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">The forecast</p>
              <p className="kicker">NOAA Climate Prediction Center · as of {updated}</p>
            </div>
            <h2 id="nino-heading">A strong El Niño winter, read stop by stop.</h2>
            <p className="route-deck">{forecastDeck}</p>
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
                {forecastNow.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="kicker">How to use it</p>
              <div className="prose-stack">
                <p>A strong El Niño tilts the storm track south. It does not schedule storms, and most winter rain arrives in a few large systems with dry stretches between them.</p>
                <p>The plan is exposed in four places: the two days on I-17 (Dec 22 and 26), the walking days in Sedona, New Year’s Eve outdoors in Bisbee, and the long drive on Jan 2. Each has a fallback in the table that follows, and Sedona has a whole Plan B.</p>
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
        </section>

        <section className="plan-section" id="plan" aria-labelledby="plan-heading">
          <header className="nino-header">
            <div>
              <p className="route-number">Practical notes</p>
              <p className="kicker">Car · checkpoints · packing · rules</p>
            </div>
            <h2 id="plan-heading">The things that apply every day.</h2>
            <p className="route-deck">
              The car, the checkpoints, what to pack for two climates, and the rules that catch visitors out.
            </p>
          </header>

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
            <p>Mileage and drive times are rounded estimates for a clear road, without weather or holiday traffic. This page is the family’s itinerary for Dec 22, 2026 to Jan 2, 2027, as updated on {updated}. Hours, closures, prices and seat counts were read from official and venue sites on Nov 29 and {updated} and will change; items marked Confirm were not verified for your exact dates. Flight times are the ones the family planned to buy on {updated}; airlines retime flights, so check them when you book. The Plan B houses were open and free to cancel when read on {updated}; that can change within hours. This page asks search engines not to list it, but anyone with the link can read it.</p>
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
          <p className="kicker">Sedona to Bisbee · the itinerary</p>
          <p>A working family plan for winter break 2026.</p>
        </div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
