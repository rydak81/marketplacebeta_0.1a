"""Independent subset check, validation checks and chart reconciliation."""
import itertools
import json
import tempfile
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path
from audit import HERE, read, audit, replay

plan = json.loads((HERE / "plan.json").read_text())
result = json.loads((HERE / "results.json").read_text())
assert replay() == result
rows = read(HERE / "sample.csv", list(plan["profiles"]))
assert len(rows) == plan["n"] == 20 and plan["budget"] == 5
assert [i for i, r in enumerate(rows, 1) if not r["correct"]] == plan["incorrect"]
for col, loss in zip(("flat", "bold", "soft"), (0.16, 0.174375, 0.146875)):
    for i, row in enumerate(rows):
        assert float(row[col]) == plan["profiles"][col][int(i >= plan["firstGroupSize"])]
    for k, out in enumerate(result["results"][col], 1):
        assert audit(rows[::-1], col, k) == out
        assert out["brier"] == loss
        # In this fixture every valid subset of k includes as many of
        # the first five rows as possible, except under flat scores.
        fixed = [] if col == "flat" or k < 5 else rows[:5]
        pool = rows if col == "flat" else rows[5:] if fixed else rows[:5]
        counts = Counter(str(k - sum(r["correct"] for r in (*fixed, *group)))
                         for group in itertools.combinations(pool, k - len(fixed)))
        assert counts == out["sets_by_errors_found"]
        assert sum(int(i) * v for i, v in counts.items()) / sum(counts.values()) == out["mean_found"]
        if k == 5:
            assert out["mean_found"] == (1 if col == "flat" else 2)
            assert sum(counts.values()) == (15504 if col == "flat" else 1)

chart = ET.parse(HERE / "chart.svg")
for label, count in result["results"]["flat"][4]["sets_by_errors_found"].items():
    group = chart.find(".//*[@id='hits-" + label + "']")
    assert group[1].text == f"{count:,}" and group[2].text == label
    assert abs(float(group[0].attrib["width"]) - count / 40) < 0.001

with tempfile.TemporaryDirectory() as d:
    f = Path(d) / "test.csv"
    for data in ["a,,0.4", "a,1,1.1", "a,1,0.3\na,0,0.2", "a,1,", "a,1,0.3"]:
        f.write_text("sku,correct,confidence\n" + data + "\n")
        try:
            test = read(f, ["confidence"])
        except ValueError:
            assert data != "a,1,0.3"
        else:
            assert data == "a,1,0.3" and audit(test, "confidence", 1)["mean_found"] == 0
print("60 distributions, score checks, row reversal, chart and CSV controls passed")
