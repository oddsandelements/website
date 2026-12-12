"""Build public/data/cities.json for the birthplace search.

Source: the city-timezones npm package (MIT), data/cityMap.json: about 7,300 cities with time zone,
coordinates and population. Run:  npm pack city-timezones@1.3.4 && tar -xzf city-timezones-1.3.4.tgz
then:  python3 scripts/build-cities.py package/data/cityMap.json
Every time zone is checked against Python's zoneinfo, which the chart API uses.
"""
import json
import sys
from zoneinfo import ZoneInfo, available_timezones

src = json.load(open(sys.argv[1], encoding="utf-8"))
ok = available_timezones()
rows, seen, dropped = [], set(), 0
for c in sorted(src, key=lambda c: -(c.get("pop") or 0)):
    tz = c.get("timezone")
    if not tz or tz not in ok:
        dropped += 1
        continue
    ZoneInfo(tz)
    name = c["city"].strip()
    region = (c.get("province") or "").strip()
    country = {"United States of America": "United States", "Hong Kong S.A.R.": "Hong Kong", "Macau S.A.R": "Macau", "Macau S.A.R.": "Macau"}.get((c.get("country") or "").strip(), (c.get("country") or "").strip())
    key = (name, region, country)
    if key in seen:
        continue
    seen.add(key)
    # [name, region, country, time zone, longitude, population]
    rows.append([name, region if region != name else "", country, tz, round(c["lng"], 2), int(c.get("pop") or 0)])
json.dump(rows, open("public/data/cities.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(rows), "cities;", dropped, "dropped without a usable time zone")
