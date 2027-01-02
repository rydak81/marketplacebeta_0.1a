"""MB-CLOCK-001 | Local, read-only US sale window comparison."""
import csv
import json
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
FIELDS = "sku,approved_cents,feed_cents,approved_start,approved_end,feed_start,feed_end".split(",")
UTC = timezone.utc


def parse(s, allow_missing):
    match = re.fullmatch(r"(\d{4}-\d\d-\d\dT\d\d:\d\d)(Z|[+-]\d{4})?", s, re.ASCII)
    if not match or not (match[2] or allow_missing):
        raise ValueError("Expected a dated minute and explicit offset")
    zone = match[2] or "Z"
    if zone == "-0000" or (zone != "Z" and (int(zone[3:]) >= 60 or int(zone[1:]) > 1400)):
        raise ValueError("Unsupported offset")
    stamp = datetime.strptime(match[1] + zone, "%Y-%m-%dT%H:%M%z")
    return stamp.astimezone(UTC), match[2] is None


def compare(row):
    _, a, b, *times = row
    if not all(re.fullmatch("[1-9][0-9]*", s) for s in (a, b)):
        raise ValueError("Use positive integer USD cents")
    parsed = [parse(s, i >= 2) for i, s in enumerate(times)]
    start, end, left, right = [p[0] for p in parsed]
    missing = any(p[1] for p in parsed)
    if start >= end or left >= right:
        raise ValueError("Nonpositive interval")
    minutes = lambda d: int(d.total_seconds() // 60)
    overlap = max(0, minutes(min(end, right) - max(start, left)))
    same = (start, end) == (left, right)
    return dict(price_duration_match=a == b and end-start == right-left,
                same_window=same, missing_offset=missing,
                overlap=overlap, feed_only=minutes(right-left)-overlap,
                checkout_only=minutes(end-start)-overlap,
                decision="MATCH" if a == b and same and not missing else "HOLD")


def local(path):
    results = {}
    with open(path, newline="", encoding="utf-8-sig") as f:
        reader = csv.reader(f, strict=True)
        if next(reader, None) != FIELDS:
            raise ValueError("Check CSV header")
        for row in reader:
            if len(row) != len(FIELDS) or not row[0].strip() or row[0] != row[0].strip() or row[0] in results:
                raise ValueError("Need one row per distinct, nonempty SKU")
            results[row[0]] = compare(row)
    if not results:
        raise ValueError("Empty export")
    return results


def study():
    p = json.loads((HERE / "plan.json").read_text())
    cases, totals = [], {}
    fmt = "%Y-%m-%dT%H:%M"
    for mode in p["exports"]:
        group = []
        for z in p["offsets"]:
            start = datetime.strptime("2027-01-02T09:00" + z, fmt + "%z")
            for duration in p["minutes"]:
                stamps = [start, start + timedelta(minutes=duration)]
                approved = [x.strftime(fmt + "%z") for x in stamps]
                if mode == "offset":
                    feed = approved
                elif mode == "utc":
                    feed = [x.astimezone(UTC).strftime(fmt + "Z") for x in stamps]
                else:
                    feed = [x.strftime(fmt) + ("Z" if mode == "wrongZ" else "") for x in stamps]
                row = [f"MAT-{len(cases)+1:02}", "2400", "2400", *approved, *feed]
                out = compare(row)
                cases.append(dict(mode=mode, minutes=duration, inputs=dict(zip(FIELDS, row)), **out))
                group.append(out)
        totals[mode] = dict(n=len(group), shifted=sum(not x["same_window"] for x in group),
                            disjoint=sum(x["overlap"] == 0 for x in group),
                            holds=sum(x["decision"] == "HOLD" for x in group),
                            basic_matches=sum(x["price_duration_match"] for x in group))
    return dict(id=p["id"], version=p["version"], synthetic=True, study=p["study"],
                units="minutes", totals=totals, cases=cases)


if __name__ == "__main__":
    if len(sys.argv) > 2:
        sys.exit("python3 clockcheck.py [one_offer_per_sku.csv]")
    print(json.dumps(local(sys.argv[1]) if len(sys.argv) == 2 else study(), indent=2))
