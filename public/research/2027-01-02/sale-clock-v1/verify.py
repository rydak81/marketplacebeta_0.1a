"""Run beside original files with Python 3.9+ without -O."""
import json
from pathlib import Path
import xml.etree.ElementTree as ET
import clockcheck as cc

if not __debug__:
    raise RuntimeError("Enable assertions")

root = Path(__file__).resolve().parent
out = json.loads((root / "results.json").read_text())
assert out == cc.study()
assert len(out["cases"]) == 48
cells, keys = [], set()
for case in out["cases"]:
    mode, m = case["mode"], case["minutes"]
    row = case["inputs"]
    zone = row["approved_start"][-5:]
    delta = {"-0800": 480, "-0500": 300, "+0000": 0, "+0530": 330}[zone]
    keys.add((mode, zone, m))
    assert m in (240, 480, 1440)
    loss = 0 if mode in ("offset", "utc") else min(m, delta)
    assert case["feed_only"] == case["checkout_only"] == loss
    assert case["overlap"] == m - loss
    assert case["price_duration_match"] and case["same_window"] == (loss == 0)
    assert case["decision"] == ("HOLD" if loss or mode == "missing" else "MATCH")
    if mode == "wrongZ":
        cells.append(m - loss)
assert len(keys) == 48
chart = ET.parse(root / "chart.svg")
assert cells == [int(x.text) for x in chart.iter() if "data-minute" in x.attrib]
for name, n in dict(offset=0, utc=0, missing=12, wrongZ=9).items():
    shifted = name in ("missing", "wrongZ")
    assert out["totals"][name] == dict(n=12, basic_matches=12, holds=n,
                                       disjoint=4 if shifted else 0, shifted=9 if shifted else 0)
sample = cc.local(root / "sample.csv")
assert sample["MAT-A"]["decision"] == "HOLD" and sample["MAT-A"]["overlap"] == 0
assert sample["MAT-B"]["decision"] == "MATCH" and sample["MAT-B"]["overlap"] == 240
base = list(out["cases"][0]["inputs"].values())
for row in (base[:-1], base[:-2] + base[-2:][::-1], base[:3] + [""] + base[4:]):
    try:
        cc.compare(row)
    except ValueError:
        continue
    raise AssertionError(row)
for row in (base[:2] + ["2499"] + base[3:], base[:-1] + ["2027-01-02T13:01-0800"]):
    assert cc.compare(row)["decision"] == "HOLD"
print("PASS: 48 windows, 12 chart cells, 2 sample rows and 5 negative controls")
