"""MB-SOV-001 v1. Offline exact-share simulation and display triage."""
import json
import sys
from collections import Counter
from fractions import Fraction
from pathlib import Path


def screen(row):
    if row.get("settled") is not True:
        return {"action": "wait for complete periods"}
    if row.get("comparable") is not True:
        return {"action": "review scope"}
    values = [row.get(k) for k in ("before_pct", "after_pct")]
    if not all(type(v) in (int, float) and 0 < v <= 100 for v in values):
        return {"action": "inspect missing or ambiguous display"}
    ratio = Fraction(str(values[0])) / Fraction(str(values[1]))
    return {"action": "report share only", "flat_total_ratio_if_exact": str(ratio),
            "impression_direction": "unknown"}


def run(job):
    base, pool, pct = (job[k] for k in ("own", "total", "new_pct"))
    grid = []
    for total in range(*job["range"]):
        own = Fraction(total * pct, 100)
        if own.denominator != 1 or not 0 < own <= total:
            raise ValueError("invalid grid")
        direction = "up" if own > base else "down" if own < base else "flat"
        grid.append([total, int(own), direction])
    counts = dict(Counter(r[2] for r in grid))
    controls = [screen(job["reference"] | change) for change in job["changes"]]
    expected = {"down": 99, "flat": 1, "up": 300}
    if (Fraction(base, pool) != Fraction(1, 10) or counts != expected
            or len(grid) != 400 or len(set(r[0] for r in grid)) != 400
            or not all(5 * n == t for t, n, _ in grid)
            or [grid[i] for i in (49, 99, 199)] != [
                [250, 50, "down"], [500, 100, "flat"], [1000, 200, "up"]]
            or [c["action"] for c in controls] != [
                "report share only", "inspect missing or ambiguous display",
                "inspect missing or ambiguous display", "inspect missing or ambiguous display",
                "wait for complete periods", "review scope", "report share only"]
            or [controls[i]["flat_total_ratio_if_exact"] for i in (0, 6)] != ["1/2", "1"]):
        raise ValueError("unexpected v1 result")
    return {"id": "MB-SOV-001", "version": 1, "basis": "synthetic",
            "columns": ["total_impressions", "own_impressions", "change_from_100"],
            "counts": counts, "controls": controls, "grid": grid}


if __name__ == "__main__":
    if len(sys.argv) == 2:
        output = screen(json.loads(Path(sys.argv[1]).read_text()))
    else:
        output = run(json.loads(Path(__file__).with_name("job.json").read_text()))
    print(json.dumps(output, ensure_ascii=True, separators=(",", ":")))
