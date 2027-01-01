"""Offline backtest. Python 3.9+, standard library only."""
import csv
import json
import sys
from fractions import Fraction
from math import comb
from pathlib import Path

HERE = Path(__file__).resolve().parent


def read(path, columns):
    with open(path, encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != ["sku", "correct", *columns]:
            raise ValueError("Use the documented CSV header")
        rows = list(reader)
    seen = set()
    for row in rows:
        key = (row["sku"] or "").strip()
        if None in row or not key or key in seen or row["correct"] not in ("0", "1"):
            raise ValueError("Invalid row, duplicate SKU or missing label")
        seen.add(key)
        for col in columns:
            value = (row[col] or "").strip()
            if not value or not value.replace(".", "", 1).isdigit():
                raise ValueError("Expected decimal confidence")
            row[col] = Fraction(value)
            if not 0 <= row[col] <= 1:
                raise ValueError("Confidence outside 0 to 1")
        row["correct"] = int(row["correct"])
    return rows


def audit(rows, col, budget):
    n = len(rows)
    if not 1 <= budget <= n:
        raise ValueError("Budget must be 1 to row count")
    cut = sorted(r[col] for r in rows)[budget - 1]
    early = [r for r in rows if r[col] < cut]
    tied = [r for r in rows if r[col] == cut]
    errors = lambda rs: sum(1 - r["correct"] for r in rs)
    need = budget - len(early)
    bad = errors(tied)
    good = len(tied) - bad
    base = errors(early)
    counts = {str(base + hits): comb(bad, hits) * comb(good, need - hits)
              for hits in range(max(0, need - good), min(need, bad) + 1)}
    loss = sum((r[col] - r["correct"]) ** 2 for r in rows) / n
    return dict(n=n, errors=errors(rows), checks=budget, brier=float(loss),
                cutoff=float(cut), tied=len(tied), seats=need,
                mean_found=float(base + Fraction(need * bad, len(tied))),
                random_mean=errors(rows) * budget / n, sets_by_errors_found=counts)


def replay():
    plan = json.loads((HERE / "plan.json").read_text())
    rows = read(HERE / "sample.csv", list(plan["profiles"]))
    return dict(id=plan["id"], version=plan["version"], study=plan["study"],
                synthetic=True, primary_checks=plan["budget"],
                results={col: [audit(rows, col, k) for k in range(1, len(rows) + 1)]
                         for col in plan["profiles"]})


if __name__ == "__main__":
    if len(sys.argv) == 1:
        report = replay()
    elif len(sys.argv) == 3:
        report = audit(read(sys.argv[1], ["confidence"]), "confidence", int(sys.argv[2]))
    else:
        sys.exit("python3 audit.py [local.csv checks]")
    print(json.dumps(report, indent=2))
