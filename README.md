# Sedona to Bisbee (branch `arizona2`)

The family's adjusted plan for winter break, Dec 22, 2026 to Jan 2, 2027, in and out of Phoenix: four nights in Sedona over Christmas, two in Ajo for Organ Pipe Cactus National Monument, three in Tucson, and two in Bisbee over New Year. The plan itself is in `PLAN-adjusted-20261129.md`. The site has a review of that plan (issues, opportunities, decisions), a day-by-day itinerary, a by-location guide (things to do, places to eat, events, special activities, and what each house offers), the four stays, a detailed map, normal and live weather with a moon table, the NOAA El Niño outlook, and a booking order.

- This branch: [ibendavi.github.io/winter-trip-2026/arizona2](https://ibendavi.github.io/winter-trip-2026/arizona2/)
- The earlier Phoenix to Tucson loop (branch `sonoran-roundtrip`) is still at [/arizona/](https://ibendavi.github.io/winter-trip-2026/arizona/). It is no longer the plan.
- The Utah version (Las Vegas to Salt Lake City) is on `main`, at the site root.

`main`'s `pages.yml` builds all three: the root from `main`, `/arizona/` from `sonoran-roundtrip`, and `/arizona2/` from `arizona2`. Pushing a branch does not redeploy; run `gh workflow run pages.yml --ref main` after pushing branch edits.

## Local development

```text
npm install
npm run dev
```

Build the static GitHub Pages artifact with `npm run build:pages` (set `BASE_PATH=/winter-trip-2026/arizona2` to match the live path). Lint with `npx eslint app` (`npm run lint` also walks `versions/` and `out/`). Drive times and mileage are planning estimates; use the official road and park links on the site for live conditions.

## Generated data

Run these from the project folder (Python 3 with Pillow for the image):

- `py -3 tools/build_weather.py` writes `app/weather-data.ts` (30 winters of Dec 21 to Jan 2 weather from Open-Meteo's ERA5 archive). Run it with no arguments. It is rate-limited and resumable through `tools/.cache/`. The model runs cold (about 9 F at Sedona), so the page shows NOAA station normals from `stationNormals` in `app/trip-data.ts` and uses the model only for the El Niño difference.
- `py -3 tools/build_route_geometry.py` writes `app/route-geometry.ts` (road-following map lines from the OSRM public router).
- `py -3 tools/sun_moon.py` prints the sunrise, full-dark and moonrise table behind `skyNights` and `daylight` in `app/trip-data.ts`.
- `py -3 tools/geocode_probe.py "Place, AZ" ...` looks up coordinates for pins.
- `py -3 tools/fetch_commons_photo.py "Commons file title=name.jpg" ...` downloads a credited photo into `public/photos/`.
- `py -3 tools/build_og.py` writes `public/og.png`.
- `py -3 tools/check_links.py` checks every external link in the built page (`out/index.html`).

The live forecast section calls Open-Meteo from the browser once Dec 22 is within 16 days (open the page with `?forecastTest` to preview the next 13 days). The El Niño section quotes NOAA CPC products from Nov 12, Nov 19 and Nov 27, 2026; refresh it after the Dec 10 ENSO update. Hours, closures and seat counts were checked on Nov 29, 2026, and Sedona's flood closures need a recheck around Dec 20. See `DECISIONS.md` for the choices behind the current structure.
