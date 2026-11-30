"""Download Wikimedia Commons photos into public/photos, scaled to 1600 px wide.

Run: py -3 tools/fetch_commons_photo.py "<Commons file title>=<output name>.jpg" ...
Prints the license, author and source page for each file so the credit can be copied
into app/trip-data.ts. Only use files whose license allows reuse with credit.
Commons rate-limits bursts, so the script waits between files and retries on HTTP 429.
"""
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "photos")
UA = {"User-Agent": "winter-trip-planner/1.0 (static trip page)"}


def get(url, timeout):
    for attempt in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as exc:
            if exc.code != 429:
                raise
            wait = 30 * (attempt + 1)
            print(f"  rate-limited, waiting {wait} s", flush=True)
            time.sleep(wait)
    raise RuntimeError("still rate-limited: " + url)


def info(title):
    params = {
        "action": "query", "format": "json", "titles": title,
        "prop": "imageinfo", "iiprop": "url|size|extmetadata", "iiurlwidth": "1600",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    pages = json.loads(get(url, 60))["query"]["pages"]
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
    data = get(src, 120)
    with open(dest, "wb") as f:
        f.write(data)
    print(f"{name} | {os.path.getsize(dest) // 1024} KB | {license_name} | {artist} | {ii['descriptionurl']}", flush=True)
    time.sleep(6)
