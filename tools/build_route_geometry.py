"""Build app/route-geometry.ts: road-following lines for the map (OSRM public router).

Run: py -3 tools/build_route_geometry.py
Geometry is simplified (Douglas-Peucker, ~0.0006 degrees) to keep the file small.
"""
import json
import math
import os
import time
import urllib.request

OUT = os.path.join(os.path.dirname(__file__), "..", "app", "route-geometry.ts")

P = {
    "phx": (33.4342, -112.0116),
    "rcc": (33.4283, -112.0443),  # PHX Rental Car Center
    "visitorcenter": (34.7572, -111.7640),  # Red Rock Ranger Visitor Center, SR 179 south of the village
    "bellrockvista": (34.7915, -111.7617),
    "well": (34.6491, -111.7523),
    "copper": (34.7710, -112.0569),
    "safewaycottonwood": (34.7274, -112.0078),
    "arena": (32.2187, -110.9744),
    "rocksprings": (34.0487, -112.1493),
    "sedona": (34.7850, -111.7450),  # Village of Oak Creek, Jacks Canyon Road: the neighborhood of the booked house, not the house
    "bellrock": (34.8056, -111.7667),
    "chapel": (34.8320, -111.7668),
    "tlaq": (34.8627, -111.7633),
    "airportmesa": (34.8558, -111.7791),
    "cathedral": (34.8252, -111.7885),
    "uptown": (34.8716, -111.7610),
    "montezuma": (34.6131, -111.8367),
    "jerome": (34.7489, -112.1138),
    "tuzigoot": (34.7734, -112.0288),
    "cottonwood": (34.7469, -112.0270),
    "mim": (33.6675, -111.9783),
    "buckeye": (33.4658, -112.5021),
    "gilabend": (32.9478, -112.7168),
    "ajo": (32.3717, -112.8607),
    "orpi": (31.9546, -112.8003),
    "desertmuseum": (32.2440, -111.1682),
    "sanxavier": (32.1073, -110.9999),
    "tucsonhouse": (32.1970, -110.7900),  # east side of Tucson: the neighborhood of the booked house, not the house
    "titan": (31.9027, -110.9992),
    "tubac": (31.6118, -111.0466),
    "tumacacori": (31.5688, -111.0522),
    "mercado": (32.2199, -110.9858),
    "sabino": (32.3101, -110.8223),
    "kartchner": (31.8366, -110.3453),
    "tombstone": (31.7133, -110.0675),
    "bisbee": (31.4418, -109.9164),
    "whitewater": (31.5607, -109.7190),
    # Plan B, near Phoenix
    "planb": (33.6320, -111.9580),  # north Scottsdale, Desert Horizon Park: the neighborhood of the suggested hold
    "heard": (33.4725, -112.0722),  # Heard Museum
    "pinnaclepeak": (33.7279, -111.8607),  # Pinnacle Peak Park trailhead
    "papago": (33.4567, -111.9453),  # Hole in the Rock, Papago Park
    "dbg": (33.4617, -111.9447),  # Desert Botanical Garden
    "lostdutchman": (33.4636, -111.4797),
    "tortillaflat": (33.5267, -111.3897),
    "taliesin": (33.6064, -111.8452),
    "oldtown": (33.4930, -111.9260),
    "princess": (33.6527, -111.9086),
    "gateway": (33.6494, -111.8583),  # McDowell Sonoran Preserve, Gateway Trailhead
}

LEGS = [
    # id, day label, kind, waypoints
    ("l1", "Dec 22 · Phoenix airport to the Village of Oak Creek", "main", ["rcc", "rocksprings", "visitorcenter", "bellrockvista", "sedona"]),
    ("s1", "Dec 23 · Bell Rock, the Chapel, Tlaquepaque and Airport Mesa", "spur", ["sedona", "bellrockvista", "chapel", "tlaq", "airportmesa", "sedona"]),
    ("s2", "Dec 24 · Montezuma Castle, the Well, Tuzigoot, Cottonwood and Clarkdale", "spur", ["sedona", "montezuma", "well", "tuzigoot", "cottonwood", "copper", "safewaycottonwood", "sedona"]),
    ("s3", "Dec 25 · Cathedral Rock, then the jeep tour in Uptown", "spur", ["sedona", "cathedral", "sedona", "uptown", "sedona"]),
    ("l2", "Dec 26 · Sedona to Ajo by the Musical Instrument Museum", "main", ["sedona", "mim", "buckeye", "gilabend", "ajo"]),
    ("s4", "Dec 27 · Ajo to Organ Pipe Cactus National Monument", "spur", ["ajo", "orpi"]),
    ("l3", "Dec 28 · Ajo to Tucson by the Desert Museum and San Xavier", "main", ["ajo", "desertmuseum", "sanxavier", "tucsonhouse"]),
    ("s5", "Dec 29 · Titan Missile Museum, Tubac, Tumacácori and the arena", "spur", ["tucsonhouse", "titan", "tubac", "tumacacori", "arena", "tucsonhouse"]),
    ("s6", "Dec 30 · Sabino Canyon and the Mercado", "spur", ["tucsonhouse", "sabino", "mercado", "tucsonhouse"]),
    ("l4", "Dec 31 · Tucson to Bisbee by Kartchner Caverns and Tombstone", "main", ["tucsonhouse", "kartchner", "tombstone", "bisbee"]),
    ("s7", "Jan 1 · Bisbee to Whitewater Draw", "spur", ["bisbee", "whitewater"]),
    ("l5", "Jan 2 · Bisbee to Phoenix airport", "main", ["bisbee", "rcc"]),
    ("b1", "Plan B · Dec 22 · Airport to north Scottsdale by the Heard Museum", "alt", ["rcc", "heard", "planb"]),
    ("b2", "Plan B · Dec 23 · The Superstitions, Tortilla Flat and the Desert Botanical Garden", "alt", ["planb", "lostdutchman", "tortillaflat", "dbg", "planb"]),
    ("b3", "Plan B · Dec 24 · Pinnacle Peak and Taliesin West", "alt", ["planb", "pinnaclepeak", "taliesin", "planb"]),
    ("b4", "Plan B · Dec 25 · The Gateway trailhead and the Musical Instrument Museum", "alt", ["planb", "gateway", "mim", "planb"]),
    ("b5", "Plan B · Dec 26 · North Scottsdale to Ajo", "alt", ["planb", "buckeye", "gilabend", "ajo"]),
]


def simplify(points, tol):
    if len(points) < 3:
        return points
    (x1, y1), (x2, y2) = points[0], points[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy)
    idx, dmax = 0, 0.0
    for i in range(1, len(points) - 1):
        x0, y0 = points[i]
        if norm < 1e-9:  # a loop that returns to its start: measure from the shared end point
            d = math.hypot(x0 - x1, y0 - y1)
        else:
            d = abs(dy * x0 - dx * y0 + x2 * y1 - y2 * x1) / norm
        if d > dmax:
            idx, dmax = i, d
    if dmax > tol:
        left = simplify(points[: idx + 1], tol)
        right = simplify(points[idx:], tol)
        return left[:-1] + right
    return [points[0], points[-1]]


out = []
for leg_id, label, kind, way in LEGS:
    coords = ";".join(f"{P[k][1]},{P[k][0]}" for k in way)
    url = f"https://router.project-osrm.org/route/v1/driving/{coords}?overview=full&geometries=geojson"
    for attempt in range(4):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                route = json.load(r)["routes"][0]
            break
        except Exception as exc:  # noqa: BLE001
            print("retry", leg_id, exc)
            time.sleep(5)
    pts = [(lat, lon) for lon, lat in route["geometry"]["coordinates"]]
    simple = simplify(pts, 0.0006)
    miles = route["distance"] / 1609.344
    print(f"{leg_id}: {len(pts)} -> {len(simple)} pts, {miles:.0f} mi, {route['duration']/3600:.2f} hr (free-flow)")
    out.append({
        "id": leg_id,
        "label": label,
        "kind": kind,
        "miles": round(miles),
        "hours": round(route["duration"] / 3600, 2),
        "coords": [[round(a, 4), round(b, 4)] for a, b in simple],
    })
    time.sleep(1)

ts = (
    "// Generated by tools/build_route_geometry.py. Do not edit by hand.\n"
    "export type RouteLeg = { id: string; label: string; kind: 'main' | 'spur' | 'alt'; miles: number; hours: number; coords: Array<[number, number]> };\n"
    "export const routeLegs: RouteLeg[] = " + json.dumps(out) + ";\n"
)
with open(OUT, "w", encoding="utf-8") as f:
    f.write(ts)
print("wrote", OUT, len(ts), "bytes")
