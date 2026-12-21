"""Replay photo-qa-v1 with the original SQL. Writes only new output files."""
import csv
import json
import sqlite3
from collections import Counter
from math import comb
from pathlib import Path

sql = Path("hidden-detail-test-2026-12-09.sql").read_text()
assert sql.count("x BETWEEN 4 AND 5") == 1
db = sqlite3.connect(":memory:")
grid = [db.execute(sql.replace("x BETWEEN 4 AND 5", f"x BETWEEN {x} AND {x+1}")).fetchone()
        for x in (4, 2, 1)]
assert grid == [(48, 16, n, 4) for n in (0, 2, 4)]

rows = []
reviewed_marks = 0
for i in range(1, 1001):
    truth = "background" if i <= 400 else "plain" if i <= 910 else "mark"
    guess = "background" if i <= 400 else "plain"
    match = guess == truth
    ideal = "correct_release" if match else "reject"
    if i > 400 and i % 5 == 0:
        decision = "hold"
    elif match:
        decision = "correct_release"
    else:
        reviewed_marks += 1
        decision = "reject" if reviewed_marks % 4 else "wrong_release"
    rows.append((f"DEMO-{i:04}", truth, guess, int(match), decision, ideal))

counts = Counter(r[4] for r in rows)
assert counts == dict(hold=120, correct_release=808, reject=54, wrong_release=18)
assert sum(r[3] for r in rows) == 910
assert sum(r[5] == "reject" for r in rows) == 90
miss = {n: comb(910, n) / comb(1000, n) for n in (10, 32)}
assert round(miss[10]*100, 1) == 38.8
cost = (400*2 + 600*6)*45/60
assert cost == 3300
finance = []
for pp in (5, 12, 20):
    for prevention in (0.5, 1):
        avoided = 90*50*pp/100*prevention
        finance.append(dict(extra_pp=pp, prevention=prevention, expected_avoided=avoided,
                            cash_net_usd=avoided*13-cost, contribution_net_usd=avoided*29.5-cost))
assert finance[2]["contribution_net_usd"] == 4665
assert finance[3]["cash_net_usd"] == 3720
assert finance[3]["contribution_net_usd"] == 12630
with open("cases.csv","x",newline="") as f:
    w = csv.writer(f,lineterminator="\n")
    w.writerow(["synthetic_sku","truth","fill","match","partial_review","perfect_review"])
    w.writerows(rows)
with open("results.json","x") as f:
    json.dump(dict(study="photo-qa-v1", synthetic=True, grid=grid, partial=counts,
                   perfect=Counter(r[5] for r in rows), unchecked_matches=910, total=1000,
                   probability_sample_contains_no_error=miss, scenarios=finance), f, indent=2)
    f.write("\n")
