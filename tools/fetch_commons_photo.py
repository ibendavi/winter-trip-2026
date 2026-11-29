"""Download Wikimedia Commons photos into public/photos, scaled to 1600 px wide.

Run: py -3 tools/fetch_commons_photo.py "<Commons file title>=<output name>.jpg" ...
Prints the license, author and source page for each file so the credit can be copied
into app/trip-data.ts. Only use files whose license allows reuse with credit.
"""
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "photos")
UA = {"User-Agent": "winter-trip-planner/1.0 (family project)"}


def info(title):
    params = {
        "action": "query", "format": "json", "titles": title,
        "prop": "imageinfo", "iiprop": "url|size|extmetadata", "iiurlwidth": "1600",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        pages = json.load(r)["query"]["pages"]
    page = next(iter(pages.values()))
    return page["imageinfo"][0]


for arg in sys.argv[1:]:
    title, name = arg.rsplit("=", 1)
    if not title.startswith("File:"):
        title = "File:" + title
    ii = info(title)
    meta = ii["extmetadata"]
    license_name = meta.get("LicenseShortName", {}).get("value", "?")
    artist = re.sub("<[^>]+>", "", meta.get("Artist", {}).get("value", "?")).strip()
    src = ii.get("thumburl") or ii["url"]
    dest = os.path.join(OUT_DIR, name)
    with urllib.request.urlopen(urllib.request.Request(src, headers=UA), timeout=120) as r, open(dest, "wb") as f:
        f.write(r.read())
    print(f"{name} | {os.path.getsize(dest) // 1024} KB | {license_name} | {artist} | {ii['descriptionurl']}")
    time.sleep(1)
