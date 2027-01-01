"""MB-STOCK-001. Offline snapshots, never deltas. Python 3.9+."""
import csv
import itertools
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
RULES = ["arrival", "item", "location", "recheck"]


def replay(start, truth, events):
    if not start or start.keys() != truth.keys() or not events:
        raise ValueError("Need matching start and truth, plus events")
    state = {rule: dict(start) for rule in RULES}
    latest = {key: 0 for key in start}
    high = 0
    seen = {}
    for key, rev, qty in events:
        if key not in start or rev <= 0 or qty < 0:
            raise ValueError("Invalid snapshot")
        if rev in seen and seen[rev] != (key, qty):
            raise ValueError("Conflicting global revision. Hold and reread.")
        seen[rev] = (key, qty)
        state["arrival"][key] = qty
        if rev > high:
            state["item"][key] = qty
            high = rev
        if rev > latest[key]:
            state["location"][key] = qty
            latest[key] = rev
    # Ideal independent final read at a fixed cutoff, not a prediction.
    state["recheck"] = dict(truth)
    return state


def local(path):
    start, truth, events = {}, {}, []
    with open(path, newline="", encoding="utf-8-sig") as f:
        for i, row in enumerate(csv.reader(f, strict=True)):
            if i == 0:
                if row != ["location", "initial", "truth", "revision", "available"]:
                    raise ValueError("Wrong header")
                continue
            key, *fields = row
            if not key.strip() or key != key.strip() or any(not x.isascii() or not x.isdigit() for x in fields):
                raise ValueError("Expected location and nonnegative whole numbers")
            initial, final, rev, qty = map(int, fields)
            if start.setdefault(key, initial) != initial or truth.setdefault(key, final) != final:
                raise ValueError("Inconsistent reference counts")
            events.append((key, rev, qty))
    return replay(start, truth, events)


def study():
    plan = json.loads((HERE / "plan.json").read_text())
    data = dict(id=plan["id"], version=plan["version"], study=plan["study"],
                synthetic=True, location_order=["A", "B"], cases={})
    for label, skip in zip(plan["cases"], [None, 3, 4]):
        rows = []
        for seq in itertools.permutations(e for e in plan["updates"] if e[1] != skip):
            final = replay({"A": 3, "B": 2}, {"A": 0, "B": 0}, seq)
            rows.append(dict(order=[e[1] for e in seq],
                             **{rule: list(final[rule].values()) for rule in RULES}))
        data["cases"][label] = dict(
            n=len(rows), positive={rule: sum(sum(r[rule]) > 0 for r in rows) for rule in RULES},
            wrong_locations={rule: sum(q != 0 for r in rows for q in r[rule]) for rule in RULES},
            rows=rows)
    return data


if __name__ == "__main__":
    if len(sys.argv) > 2:
        sys.exit("python3 replay.py [one_item.csv]")
    print(json.dumps(local(sys.argv[1]) if len(sys.argv) == 2 else study(), indent=2))
