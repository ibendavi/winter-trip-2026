"""Sun and moon tables for the trip dates, standard library only.

The numbers in `skyNights` (app/trip-data.ts) come from this script.
Low-precision formulas from the Astronomical Almanac: the Moon's position is good to about
0.3 degrees, so rise and set times are good to a few minutes. Arizona stays on UTC-7 all year.

Run: py -3 tools/sun_moon.py [out.json]
"""
import datetime as dt
import json
import math
import sys

MST = dt.timezone(dt.timedelta(hours=-7))
PLACES = {
    "Sedona": (34.8697, -111.7610),
    "Ajo": (32.3717, -112.8607),
    "Tucson": (32.2217, -110.9265),
    "Bisbee": (31.4482, -109.9284),
}
rad, deg = math.radians, math.degrees


def jd(t):  # t is an aware datetime
    u = t.astimezone(dt.timezone.utc)
    return 2451545.0 + (u - dt.datetime(2000, 1, 1, 12, tzinfo=dt.timezone.utc)).total_seconds() / 86400.0


def sun_pos(j):
    n = j - 2451545.0
    L = (280.460 + 0.9856474 * n) % 360
    g = rad((357.528 + 0.9856003 * n) % 360)
    lam = rad(L + 1.915 * math.sin(g) + 0.020 * math.sin(2 * g))
    eps = rad(23.439 - 0.0000004 * n)
    ra = math.atan2(math.cos(eps) * math.sin(lam), math.cos(lam))
    dec = math.asin(math.sin(eps) * math.sin(lam))
    return ra, dec, deg(lam) % 360


def moon_pos(j):
    T = (j - 2451545.0) / 36525.0
    s = lambda a, b: math.sin(rad(a + b * T))  # noqa: E731
    c = lambda a, b: math.cos(rad(a + b * T))  # noqa: E731
    lam = (218.32 + 481267.881 * T + 6.29 * s(135.0, 477198.87) - 1.27 * s(259.3, -413335.36)
           + 0.66 * s(235.7, 890534.22) + 0.21 * s(269.9, 954397.74) - 0.19 * s(357.5, 35999.05)
           - 0.11 * s(186.5, 966404.03))
    beta = (5.13 * s(93.3, 483202.02) + 0.28 * s(228.2, 960400.89) - 0.28 * s(318.3, 6003.15)
            - 0.17 * s(217.6, -407332.21))
    hp = (0.9508 + 0.0518 * c(135.0, 477198.87) + 0.0095 * c(259.3, -413335.36)
          + 0.0078 * c(235.7, 890534.22) + 0.0028 * c(269.9, 954397.74))
    lr, br = rad(lam), rad(beta)
    l = math.cos(br) * math.cos(lr)
    m = 0.9175 * math.cos(br) * math.sin(lr) - 0.3978 * math.sin(br)
    n = 0.3978 * math.cos(br) * math.sin(lr) + 0.9175 * math.sin(br)
    return math.atan2(m, l), math.asin(n), lam % 360, beta, hp


def altitude(j, lat, lon, ra, dec):
    gmst = (280.46061837 + 360.98564736629 * (j - 2451545.0)) % 360
    H = rad((gmst + lon) % 360) - ra
    return deg(math.asin(math.sin(rad(lat)) * math.sin(dec) + math.cos(rad(lat)) * math.cos(dec) * math.cos(H)))


def crossings(day, lat, lon, body, h0_fn):
    """Minute scan of one local day; returns (rise, set) local times or None."""
    start = dt.datetime(day.year, day.month, day.day, tzinfo=MST)
    rise = sett = None
    prev = None
    for minute in range(0, 24 * 60 + 1):
        t = start + dt.timedelta(minutes=minute)
        j = jd(t)
        if body == "sun":
            ra, dec, _ = sun_pos(j)
            h = altitude(j, lat, lon, ra, dec) - h0_fn(None)
        else:
            ra, dec, _, _, hp = moon_pos(j)
            h = altitude(j, lat, lon, ra, dec) - h0_fn(hp)
        if prev is not None:
            if prev < 0 <= h and rise is None:
                rise = t
            if prev >= 0 > h and sett is None:
                sett = t
        prev = h
    return rise, sett


def illum(j):
    _, _, lam_s = sun_pos(j)
    _, _, lam_m, beta, _ = moon_pos(j)
    psi = math.acos(math.cos(rad(beta)) * math.cos(rad(lam_m - lam_s)))
    return (1 - math.cos(psi)) / 2, (lam_m - lam_s) % 360


def hm(t):
    return t.strftime("%H:%M") if t else None


# Moon phase instants around the trip (elongation crossing 180 = full, 270 = last quarter, 0 = new).
t = dt.datetime(2026, 12, 18, tzinfo=MST)
prev = illum(jd(t))[1]
events = []
while t < dt.datetime(2027, 1, 12, tzinfo=MST):
    t2 = t + dt.timedelta(minutes=10)
    cur = illum(jd(t2))[1]
    for target, name in ((180, "Full moon"), (270, "Last quarter"), (90, "First quarter")):
        if prev < target <= cur:
            events.append((name, t2.strftime("%a %b %d %H:%M MST")))
    if prev > 300 and cur < 60:
        events.append(("New moon", t2.strftime("%a %b %d %H:%M MST")))
    prev, t = cur, t2
print("Phase events:", events)

rows = {"phase_events": events, "days": {}}
d = dt.date(2026, 12, 21)
while d <= dt.date(2027, 1, 2):
    for name, (lat, lon) in PLACES.items():
        sr, ss = crossings(d, lat, lon, "sun", lambda _: -0.833)
        _, dark = crossings(d, lat, lon, "sun", lambda _: -18.0)
        mr, ms = crossings(d, lat, lon, "moon", lambda hp: 0.7275 * hp - 0.5667)
        k, _ = illum(jd(dt.datetime(d.year, d.month, d.day, 21, tzinfo=MST)))
        rows["days"].setdefault(d.isoformat(), {})[name] = {
            "sunrise": hm(sr), "sunset": hm(ss), "astro_dark": hm(dark),
            "moonrise": hm(mr), "moonset": hm(ms), "illum_9pm": round(k, 2),
        }
        print(d.strftime("%a %b %d"), f"{name:7s}", "sun", hm(sr), hm(ss), "dark", hm(dark), "| moonrise", hm(mr), "moonset", hm(ms), "| lit", f"{k:.0%}")
    d += dt.timedelta(days=1)

if len(sys.argv) > 1:
    with open(sys.argv[1], "w", encoding="utf-8") as f:
        json.dump(rows, f, indent=1)
