"""Check every external link in the built page (out/index.html).

Run after a build: py -3 tools/check_links.py [path/to/index.html]
Prints one line per link that did not answer 200. A 403 or 429 usually means the site refuses
automated clients, not that the page is gone: open those by hand. A 404 or a DNS error is a real problem.
"""
import concurrent.futures
import html
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

PAGE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..", "out", "index.html")
UA = {"User-Agent": "winter-trip-planner/1.0 (static trip page link check)", "Accept": "text/html,*/*"}
SKIP = ("google.com/maps", "forecast.weather.gov/MapClick", "openstreetmap.org", "tile.openstreetmap")
SLOW_HOSTS = ("commons.wikimedia.org",)  # checked one at a time, with a pause

with open(PAGE, encoding="utf-8") as f:
    text = f.read()
urls = sorted({html.unescape(u) for u in re.findall(r'href="(https?://[^"]+)"', text)})
urls = [u for u in urls if not any(s in u for s in SKIP)]


def quote_url(u):
    parts = urllib.parse.urlsplit(u)
    path = urllib.parse.quote(parts.path, safe="/%:@!$&'()*+,;=~-._")
    return urllib.parse.urlunsplit((parts.scheme, parts.netloc, path, parts.query, ""))


def check(u):
    req = urllib.request.Request(quote_url(u), headers=UA)
    for attempt in range(2):
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                return u, r.status, ""
        except urllib.error.HTTPError as e:
            if e.code in (429, 503) and attempt == 0:
                time.sleep(6)
                continue
            return u, e.code, ""
        except Exception as e:  # noqa: BLE001
            if attempt == 0:
                time.sleep(2)
                continue
            return u, 0, type(e).__name__ + ": " + str(e)[:80]
    return u, 0, "no answer"


fast = [u for u in urls if not any(h in u for h in SLOW_HOSTS)]
slow = [u for u in urls if any(h in u for h in SLOW_HOSTS)]
results = []
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
    results.extend(pool.map(check, fast))
for u in slow:
    results.append(check(u))
    time.sleep(1.5)

bad = [r for r in results if r[1] != 200]
print(f"{len(urls)} links checked, {len(urls) - len(bad)} answered 200")
for u, code, note in sorted(bad, key=lambda r: (r[1], r[0])):
    print(f"{code or 'ERR':>4}  {u}  {note}")
