"""Look up coordinates for place names (OpenStreetMap Nominatim, one request per 1.3 s).

Run: py -3 tools/geocode_probe.py "Place one, AZ" "Place two, AZ" ...
Results are approximate; check each pin on a map before relying on it.
"""
import json
import sys
import time
import urllib.parse
import urllib.request

for q in sys.argv[1:]:
    url = "https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode({"q": q, "format": "json", "limit": 1})
    req = urllib.request.Request(url, headers={"User-Agent": "winter-trip-planner/1.0 (static trip page)"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            d = json.load(r)
        if d:
            print(f"{q:<58} {float(d[0]['lat']):.4f}, {float(d[0]['lon']):.4f}  {d[0]['display_name'][:70]}")
        else:
            print(f"{q:<58} NONE")
    except Exception as e:  # noqa: BLE001
        print(q, "ERR", e)
    time.sleep(1.3)
