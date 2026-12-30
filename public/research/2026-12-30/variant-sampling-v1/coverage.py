"""MB-VAR-001. Offline only. Python 3.9+ standard library."""
from pathlib import Path
import csv
import json
import sys


def simulate(plan):
    n = plan["sizes"]
    if n != plan["families"] or n != plan["checks"] or n != 12:
        raise ValueError("v1 requires a 12 by 12 grid and 12 checks")
    grid = [(f, s) for f in range(n) for s in range(n)]
    cases = {
        "size": [[p for p in grid if p[1] == k] for k in range(n)],
        "moving": [[p for p in grid if (p[1]-p[0]) % n == k] for k in range(n)],
        "family": [[p for p in grid if p[0] == k] for k in range(n)],
        "single": [[p] for p in grid],
        "clean": [[]],
    }
    raw = []
    summary = {}
    for name, slots in plan["plans"].items():
        if len(slots) != n or not all(type(s) is int and 1 <= s <= n for s in slots):
            raise ValueError("invalid schedule")
        chosen = {(f, s-1) for f, s in enumerate(slots)}
        summary[name] = {}
        for kind, scenarios in cases.items():
            hits = []
            for i, errors in enumerate(scenarios, 1):
                caught = len(chosen.intersection(errors))
                hits.append(caught)
                raw.append([name, kind, i, len(errors), caught])
            summary[name][kind] = [sum(h > 0 for h in hits), len(hits), sum(hits)]
            if sum(hits) != (0 if kind == "clean" else n):
                raise ValueError("coverage partition failed")
    return {"columns":["plan","pattern","case","bad_skus","bad_skus_checked"],
            "summary_columns":["alerts","scenarios","bad_skus_checked"],
            "summary":summary, "raw":raw}


def inspect(path):
    with open(path, encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if reader.fieldnames != ["family","sku","size","checked"]:
            raise ValueError("expected family,sku,size,checked in order")
        rows = list(reader)
    if not rows:
        raise ValueError("empty file")
    seen = set()
    for r in rows:
        if (None in r or any(not v or v != v.strip() for v in r.values())
                or r["sku"] in seen or r["checked"] not in ("0","1")):
            raise ValueError("check blanks, whitespace, duplicate SKU or checked flag")
        seen.add(r["sku"])
    reviewed = [r for r in rows if r["checked"] == "1"]
    result = {"rows":len(rows), "checks":len(reviewed)}
    for k in ("family", "size"):
        values = {r[k] for r in rows}
        covered = {r[k] for r in reviewed}
        result[k] = {"covered":len(covered), "available":len(values),
                     "missing":sorted(values-covered)}
    return result


if __name__ == "__main__":
    if len(sys.argv) == 1:
        output = simulate(json.loads(Path(__file__).with_name("plan.json").read_text()))
    elif len(sys.argv) == 2:
        output = inspect(sys.argv[1])
    else:
        sys.exit("Run python3 coverage.py [sample.csv]")
    print(json.dumps(output, separators=(",", ":")))
