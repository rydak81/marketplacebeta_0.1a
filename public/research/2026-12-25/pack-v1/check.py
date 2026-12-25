"""MB-PACK-001. Offline review candidates. Never sends an update."""
import json
import sys


def inspect(row):
    if not isinstance(row, dict):
        return "HOLD"
    sku, rev = row.get("offer"), row.get("revision")
    factory, kit = row.get("factory"), row.get("assembly")
    if not all(type(x) is str and x.strip() for x in (sku, rev)):
        return "HOLD"
    for record in (factory, kit):
        if not isinstance(record, dict) or (record.get("offer"), record.get("revision")) != (sku, rev):
            return "HOLD"
    if row.get("intact_identical") is not True:
        return "HOLD"
    total, size, count = row.get("pieces"), factory.get("pieces_per_unit"), kit.get("units")
    if any(type(x) is not int or x <= 0 for x in (total, size, count)):
        return "HOLD"
    if total < 2 or size * count != total:
        return "HOLD"
    return "OMIT" if total == size else total // size


def fixture(n, unit):
    key = dict(offer="CLIP", revision="r1")
    return dict(**key, pieces=n, intact_identical=True,
                factory=dict(**key, pieces_per_unit=unit),
                assembly=dict(**key, units=n//unit))


def run():
    rows = []
    for n in range(2,25):
        for count in range(1,n+1):
            if n % count:
                continue
            unit = n//count
            row = fixture(n, unit)
            key = count if count > 1 else "OMIT"
            variants = dict(missing=dict(row, factory={**row["factory"],"pieces_per_unit":None}),
                            conflict=dict(row, assembly={**row["assembly"],"units":count+1}),
                            other=dict(row, factory={**row["factory"],"offer":"OTHER"}),
                            stale=dict(row, assembly={**row["assembly"],"revision":"r0"}))
            checks = {name: inspect(data) for name,data in variants.items()}
            assert all(x == "HOLD" for x in checks.values())
            clean = inspect(row)
            # Swap the true arrangement for one consistent but wrong alternative.
            swapped = inspect(fixture(n, 1 if unit != 1 else n))
            assert clean == key and swapped not in ("HOLD", key)
            rows.append(dict(pieces=n, pieces_per_unit=unit, units=count, expected=key,
                             copy=n, omit="OMIT", matched=clean, damaged=checks, swapped=swapped))
    for n in range(2,25):
        keys = [x["expected"] for x in rows if x["pieces"]==n]
        assert len(set(keys)) == len(keys) >= 2
    scores = {k:sum(x[k]==x["expected"] for x in rows) for k in ("copy","omit","matched","swapped")}
    assert scores["copy"] == scores["omit"] == 23
    return dict(cases=len(rows), totals=23, correct=scores,
                holds=sum(list(x["damaged"].values()).count("HOLD") for x in rows), rows=rows)


if __name__ == "__main__":
    if len(sys.argv)==1:
        result = run()
    else:
        with open(sys.argv[1], encoding="utf8") as stream:
            data = json.load(stream)
        if not isinstance(data,list) or not data:
            raise ValueError("Supply a nonempty JSON array")
        result = [inspect(row) for row in data]
    print(json.dumps(result,indent=2))
