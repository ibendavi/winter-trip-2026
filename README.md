# The Warm Desert Loop, version 2 (branch `arizona2`)

A 13-day family winter road trip, Dec 21, 2026 to Jan 2, 2027, round trip from Phoenix: three nights under the Superstition Mountains (Salt River, Tonto), Christmas at Organ Pipe Cactus National Monument, six nights in a Tucson house with a night in Bisbee (Kartchner Caverns, Tombstone), and a last night in Phoenix. The site has a day-by-day itinerary, a list of what changed from version 1 and why, a by-location guide (things to do, places to eat, events, special activities), five suggested stays, a detailed map, typical and live weather with a moon table, the NOAA El Niño outlook, and a booking order.

- Version 2 (this branch): [ibendavi.github.io/winter-trip-2026/arizona2](https://ibendavi.github.io/winter-trip-2026/arizona2/)
- Version 1 (branch `sonoran-roundtrip`): [ibendavi.github.io/winter-trip-2026/arizona](https://ibendavi.github.io/winter-trip-2026/arizona/)
- The Utah version (Las Vegas to Salt Lake City) is on `main`, at the site root.

`main`'s `pages.yml` builds all three: the root from `main`, `/arizona/` from `sonoran-roundtrip`, and `/arizona2/` from `arizona2`. Pushing a branch does not redeploy; run `gh workflow run pages.yml --ref main` after pushing branch edits.

## Local development

```text
npm install
npm run dev
```

Build the static GitHub Pages artifact with `npm run build:pages` (set `BASE_PATH=/winter-trip-2026/arizona2` to match the live path). Drive times and mileage are planning estimates; use the official road and park links on the site for live conditions.

## Generated data

Run these from the project folder (Python 3 with Pillow for the image):

- `py -3 tools/build_weather.py` writes `app/weather-data.ts` (30 winters of typical Dec 21 to Jan 2 weather from Open-Meteo's ERA5 archive). It is rate-limited and resumable through `tools/.cache/`.
- `py -3 tools/build_route_geometry.py` writes `app/route-geometry.ts` (road-following map lines from the OSRM public router).
- `py -3 tools/sun_moon.py` prints the sunrise, full-dark and moonrise table behind `skyNights` in `app/trip-data.ts`.
- `py -3 tools/geocode_probe.py "Place, AZ" ...` looks up coordinates for pins.
- `py -3 tools/fetch_commons_photo.py "Commons file title=name.jpg" ...` downloads a credited photo into `public/photos/`.
- `py -3 tools/build_og.py` writes `public/og.png`.

The live forecast section calls Open-Meteo from the browser once Dec 21 is within 16 days (open the page with `?forecastTest` to preview the next 13 days). The El Niño section quotes NOAA CPC products from Nov 12, Nov 19 and Nov 27, 2026; refresh it after the Dec 10 ENSO update and the Dec 17 outlook. Hours, closures and seat counts were checked on Nov 29, 2026. See `DECISIONS.md` for the choices behind the current structure.
