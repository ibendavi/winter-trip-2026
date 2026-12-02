# Version manifest

## 20261201 revision (branch arizona2: the itinerary, with Plan B near Phoenix)

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/arizona2/`
- Canonical source: this project folder, branch `arizona2`
- Complete editable source: yes
- Predecessor: the 20261129b revision below (commit `afab932`), archived locally in `versions/20261201_190855/` (`source/` and rendered `site/`)
- Material differences: the page is now the day-by-day itinerary instead of a review of the plan. It is rebuilt around what the family actually booked (a dome house in the Village of Oak Creek instead of the West Sedona house, an east-side Tucson house instead of the suggested Midtown one, two rooms in Ajo, the Bisbee house, an Enterprise Premium SUV from noon Dec 22 to noon Jan 2) and around the flights chosen on Dec 1 (arrivals 10:04 to 11:27 am on Dec 22; departures from 3:45 pm on Jan 2). New sections: At a glance (one line per day, plus the five Plan B days); What is booked (a ledger with every cancellation deadline); Sedona or Plan B (dated steps, a rule, what each choice costs, four refundable houses near Phoenix read on Dec 1); a timetable, a "Book" line and a watch point in every day card; a Plan B block of five day cards from north Scottsdale; a dated to-do list. Removed: the review (14 issues, 13 opportunities, 6 decisions), the booking-order list, the stay alternatives that the bookings made moot, the fallback airport hotel. Changed: Sedona days re-based on the Village of Oak Creek; Tucson days re-based on the east side; Kartchner moved from 9:00 to 10:00; Jan 2 start moved from 9:00 to 8:00; map geometry regenerated (12 legs plus 5 Plan B legs in blue, a Plan B layer and day buttons); a Plan B guide block; the forecast section updated to the products in hand on Dec 1; source split into six data modules behind `app/trip-data.ts`

## 20261129b revision (branch arizona2: Sedona to Bisbee, the family's adjusted plan)

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/arizona2/`
- Canonical source: this project folder, branch `arizona2`
- Complete editable source: yes
- Predecessor: the first /arizona2/ build of the same day ("warm desert loop, version 2", commits `409b3a1` and `124e194`), archived locally in `versions/20261129_174846/` (`source/` and rendered `site/`). It reviewed the wrong plan and is superseded
- Material differences: the page now presents the family's own adjusted plan (Sedona 4 nights, Ajo 2, Tucson 3, Bisbee 2, PHX both ways) in place of the Gold Canyon, Ajo, Tucson loop; "What changed" is replaced by a review of the plan (14 issues with an action each, 13 opportunities, 6 decisions); new day cards for Dec 19 to Jan 2; guide rebuilt by location (Sedona and the Verde Valley, the two long drives, Ajo and Organ Pipe, Tucson, I-19, Kartchner, Tombstone and Bisbee) with a new "At the house" list for each stay; stays show the family's four choices with the prices and availability read from the listings on Nov 29 (the Tucson house is unavailable and its replacements are listed), plus a fallback airport hotel; flight times for Dec 22 and Jan 2 as listed that day; weather table and day chips now use NOAA station normals, with the model kept for the El Niño difference; Sedona, Cottonwood and Flagstaff added to the weather data; moon and daylight tables recalculated for the new nights; new map geometry (12 legs) and pins; 7 new photos (Sedona, Montezuma Castle, Jerome, Musical Instrument Museum) and 6 removed; new title and social image; `PLAN-arizona2.md` removed from the branch (kept in the archive and in git history) and `PLAN-adjusted-20261129.md` added; `tools/check_links.py` added

## 20261129 revision (branch arizona2: warm desert loop, version 2; superseded the same day)

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/arizona2/`
- Canonical source: this project folder, branch `arizona2`
- Complete editable source: yes
- Predecessor: version 1, still live at `https://ibendavi.github.io/winter-trip-2026/arizona/` (branch `sonoran-roundtrip`, commit `5081be1`), and archived locally in `versions/20261129_161441/` (`source/` and rendered `site/`)
- Material differences: one base east of Phoenix (Gold Canyon, three nights) instead of three one-night stops; Canyon Lake removed (closed for dam work) and the Salt River horses added; the Tonto day as a loop that avoids US-60 closures; South Puerto Blanco Drive removed from Organ Pipe (closed Nov 18); the old Dec 29 split into an I-19 day trip (with the Titan Missile Museum) and a Kartchner, Tombstone, Bisbee overnight with Kartchner before the Queen Mine; San Xavier and the Desert Museum re-ordered around masses and the raptor flight; one Tucson rental house for six nights; Biosphere 2 moved to the Jan 1 drive, luminarias added; new sections "What changed" and "By location" (128 items: things to do, where to eat, events, special activities); a moon table; five stays with availability read on Nov 29; El Niño section updated for the Nov 12, Nov 19 and Nov 27 NOAA products; booking steps ordered by scarcity; 18 photos (8 new, 2 dropped); weather for three more places (Tubac, Tombstone, Kitt Peak); new map geometry; `noindex` on the page

## 20261101b revision (branch sonoran-roundtrip: warm desert loop)

- Canonical artifact: none published; this lives on branch `sonoran-roundtrip` (the live site still shows the Utah version from `main`)
- Canonical source: this project folder, branch `sonoran-roundtrip`
- Complete editable source: yes
- Predecessor: `versions/20261101_170217/` (`source/` and `site/`, the Utah site with the Oct 15 forecast refresh) and `main`
- Material differences: new Phoenix to Tucson itinerary (Superstitions, Apache Trail, Globe, Tonto, Ajo, Organ Pipe, Tucson, Tombstone, Bisbee, Kartchner), six stays, new map geometry, 12 new credited photos, new El Niño section for southern Arizona, new daylight table, partial weather data (four of seven places), crowds section removed

## 20261101 revision (forecast refresh)

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/` (after push; not yet published when written)
- Canonical source: this project folder
- Complete editable source: yes
- Predecessor: `versions/20261101_143224/` (`source/` and `site/`) and commit `711c37c`
- Material differences: El Niño section updated for the Oct 15 NOAA outlook and late-October Utah rainfall records; one stat replaced; Nov 19 outlook date added; sources and footer dated Oct 8 and Oct 15. Itinerary unchanged

## 20261011d revision (single-trip site: West Rim to Red Rock)

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/`
- Canonical source: this project folder
- Complete editable source: yes
- Predecessor: the published three-option site (Yellowstone, Central Oregon, Hualapai + Utah) with crowds section, archived in `versions/20261011_160511/` (`source/` and rendered `site/`) and in git at commit `173a4ba`
- Material differences: scrapped the multi-option comparison and rebuilt the site around the Las Vegas to Salt Lake City trip: day-by-day itinerary with directions and links, seven suggested stays with alternatives, a detailed interactive map (road geometry, stays, sights, airports, day zoom), typical weather for each stop with El Niño-winter comparison and a live forecast, daylight and time zones, stop-by-stop El Niño risks, crowds for the Utah parks, booking steps and trip notes, twelve credited photos, a new social preview image, and generation scripts in `tools/`

## 20261011c revision (crowds)

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/`
- Canonical source: this project folder
- Complete editable source: yes
- Predecessor: the published 20261011b revision, archived in `versions/20261011_152410/` (`source/` and `site/`) and in git at commit `8307c43`
- Material differences: added a "How busy it will be" section with December 2024 NPS visitation by park, a Crowds row in the comparison table, a nav link, two sources, and a rental-car reservation note in the checklist

## 20261011b revision (El Niño dry-side routes)

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/` (after branch `dates-dec21-elnino` is merged; not yet published when written)
- Canonical source: this project folder
- Complete editable source: yes
- Predecessor: the 20261011 revision below, commit `37be21d` on the same branch
- Material differences: the three routes are replaced because Death Valley and Joshua Tree were already visited and El Niño is the main concern: 01 Yellowstone in winter (Bozeman round trip), 02 Central Oregon (Redmond to Portland), 03 Utah red rock (Las Vegas to Salt Lake City, Zion start). All coast and Southern California content and photos removed; new Yellowstone and Oregon photos added; El Niño table, comparison, checklist, sources, and map rewritten

## 20261011 revision (12/21 meet-up, three routes from western airports)

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/` (after branch `dates-dec21-elnino` is merged; not yet published when written)
- Canonical source: this project folder
- Complete editable source: yes
- Predecessor: the 20261010 revision below, commit `fa56ff4` on the same branch (not archived separately; the original published site is in `versions/20261010_222909/` and commit `1b56e9f`)
- Material differences: the user visits the grandparents Dec 18 to 20 and meets Ayelet and Tal at a western airport on Dec 21, so routes are no longer tied to SFO; the four SFO-start options are replaced by three: Las Vegas to Salt Lake City (Death Valley and Utah), Portland to Menlo Park, San Diego to Menlo Park; map, El Niño table, comparison, checklist, and photos updated to match

## 20261010 revision (dates, El Niño, two added routes)

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/` (after the branch `dates-dec21-elnino` is merged to `main`; not yet published when written)
- Canonical source: this project folder
- Complete editable source: yes
- Predecessor: archived locally in `versions/20261010_222909/` (`source/` and rendered `site/`; `versions/` is gitignored), and in git at commit `1b56e9f`
- Material differences: trip window moved from Dec 18 to Jan 1 to Dec 21 to Jan 2; Utah route now flies the core four SFO to SLC on Dec 24 (Reno, Elko, and Salt Flats days removed; Zion night and Valley of Fire option added); coast route loses the Monterey, Pinnacles, and Big Sur loop and gains Cannon Beach; added a NOAA El Niño forecast section with per-route exposure; added options 03 (southern coast and desert) and 04 (Sequoia, Death Valley, Zion); map shows four routes; comparison table widened to four routes; mileage and drive times re-estimated; five off-route photos removed and four added

## 20260823_223056

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/`
- Canonical source: this project folder
- Complete editable source: yes
- Predecessor: previous publication archived in `versions/20260823_222349/`
- Material differences: added 15 licensed, route-sequenced photographs for a total of 21; introduced responsive visual-itinerary galleries with stop labels, captions, source credits, and lazy loading; itinerary content and social branding are unchanged

## 20260823_221142

- Canonical artifact: `https://ibendavi.github.io/winter-trip-2026/`
- Canonical source: this project folder
- Complete editable source: yes
- Predecessor: root-domain publication archived in `versions/20260823_221142/`
- Material differences: moved the deployment to the dedicated `/winter-trip-2026` project path and updated all page, image, and social-preview URLs; itinerary content is unchanged

## 20260823_220044

- Canonical artifact: `https://ibendavi.github.io/`
- Canonical source: this project folder
- Complete editable source: yes
- Predecessor: none, this is the initial publication
- Material contents: two complete day-by-day itineraries, interactive route map, locally hosted credited photography, route comparison, weather fallbacks, booking checklist, and official planning links
