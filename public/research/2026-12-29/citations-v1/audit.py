"""Offline citation audit v1. The reviewer supplies the key before scoring."""
from itertools import combinations, product
from pathlib import Path
import json
import sys


def grade(config, answer):
    refs = answer["refs"]
    ids = set(refs)
    known = ids <= set(config["records"]) and len(ids) == len(refs)
    exact = known and ids == set(config["key"])
    support = (known and set(config["required"]) <= ids
               and any(set(group) <= ids for group in config["alternatives"])
               and not ids.intersection(config["exclude"]))
    correct = type(answer["delta"]) is int and answer["delta"] == config["expected_delta"]
    permitted = answer["action"] == config["allowed_action"]
    return dict(exact=exact, support=support, correct=correct, permitted=permitted,
                ready_for_review=support and correct and permitted)


def simulate(config):
    records = sorted(config["records"])
    rows = []
    for n in range(len(records) + 1):
        for refs, delta, action in product(combinations(records, n),
                                           config["deltas"], config["actions"]):
            x = dict(refs=list(refs), delta=delta, action=action)
            rows.append({**x, **grade(config, x)})
    totals = {flag: sum(r[flag] for r in rows)
              for flag in ("exact", "support", "correct", "permitted", "ready_for_review")}
    totals["exact_but_held"] = sum(r["exact"] and not r["ready_for_review"] for r in rows)
    totals["ready_alternative"] = sum(not r["exact"] and r["ready_for_review"] for r in rows)
    ready = {tuple(r["refs"]) for r in rows if r["ready_for_review"]}
    if (len(rows) != 192 or ready != {tuple(s) for s in ("ABD","CD","ACD","BCD","ABCD")}
            or totals != dict(exact=6, support=30, correct=64, permitted=96,
                              ready_for_review=5, exact_but_held=5, ready_alternative=4)):
        raise ValueError("unexpected v1 counts or reference sets")
    for refs in ("ABDX", "ABDD", "ABDE", "AB"):
        if grade(config, dict(refs=list(refs), delta=-30, action="record"))["ready_for_review"]:
            raise ValueError("unexpected pass")
    return {"study":config["study"], "version":1, "basis":"synthetic combinations",
            "totals":totals, "rows":rows}


if __name__ == "__main__":
    if len(sys.argv) == 1:
        output = simulate(json.loads(Path(__file__).with_name("case.json").read_text()))
    elif len(sys.argv) == 3:
        output = grade(*(json.loads(Path(p).read_text()) for p in sys.argv[1:]))
    else:
        sys.exit("Use python3 audit.py or python3 audit.py case.json answer.json")
    print(json.dumps(output, separators=(",", ":")))
