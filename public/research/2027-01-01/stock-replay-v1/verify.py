"""Reconstruct every row from the final eligible events for each location."""
from itertools import permutations
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import xml.etree.ElementTree as ET
from replay import HERE, RULES, study, local, replay

data = json.loads((HERE / "results.json").read_text())
assert data == study()
levels = {1: 6, 2: 4, 3: 0, 4: 0}
for label, omit in zip(("complete", "omit A3", "omit B4"), (None, 3, 4)):
    case = data["cases"][label]
    rows = case["rows"]
    assert len(rows) == case["n"] == (6 if omit else 24)
    assert {tuple(r["order"]) for r in rows} == set(permutations(set(levels) - {omit}))
    assert list(case["positive"].values()) == ([6, 6, 6, 0] if omit else [18, 12, 0, 0])
    assert list(case["wrong_locations"].values()) == ([9, 6, 6, 0] if omit else [24, 12, 0, 0])
    for row in rows:
        seq = row["order"]
        records = [v for i, v in enumerate(seq) if v == max(seq[:i+1])]
        for j, choices in enumerate(({1, 3}, {2, 4})):
            last = next(v for v in reversed(seq) if v in choices)
            assert row["arrival"][j] == levels[last]
            assert row["location"][j] == levels[max(choices.intersection(seq))]
            kept = next((v for v in reversed(records) if v in choices), None)
            assert row["item"][j] == (levels[kept] if kept else [3, 2][j])
            assert row["recheck"][j] == 0

svg = ET.parse(HERE / "chart.svg")
for j, cases in enumerate([["complete"], ["omit A3", "omit B4"]]):
    for i, rule in enumerate(RULES):
        group = svg.find(f".//*[@id='c{j}-{i}']")
        expected = sum(data["cases"][k]["positive"][rule] for k in cases)
        assert int(group[-1].text) == expected
        assert len(group) - 2 == (12 if j else 24)
        assert sum(r.get("fill") == "#a83716" for r in group) == expected

assert local(HERE / "sample.csv")["item"] == {"A": 6, "B": 0}
for truth in ({"A": 0, "B": 0}, {"A": 2, "B": 5}):
    updates = [("A", 1, truth["A"]), ("B", 2, truth["B"])]
    assert all(x == truth for x in replay({"A": 3, "B": 2}, truth, updates).values())
with TemporaryDirectory() as folder:
    path = Path(folder) / "bad.csv"
    for bad in ("B,2,0,1,0", "A,3,0,,0", "A,3,1,3,0", "B,2,0,2,-1"):
        path.write_text("location,initial,truth,revision,available\nA,3,0,1,6\n" + bad)
        try:
            local(path)
        except ValueError:
            continue
        raise AssertionError(bad)
print("36 sequences, 8 chart rows, sample and controls passed")
