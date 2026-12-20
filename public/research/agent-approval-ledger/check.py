#!/usr/bin/env python3
import json, sys
from pathlib import Path

def main(path: str) -> dict:
    data = json.loads(Path(path).read_text())
    cases = data["cases"]
    ids = [c["id"] for c in cases]
    if len(ids) != len(set(ids)):
        raise ValueError("case ids must be unique")
    for c in cases:
        if c["evidenceState"] in {"missing", "conflict"} and c["requiredAction"] != "hold":
            raise ValueError(f"{c['id']}: missing/conflicting evidence must hold")
    total = len(cases)
    baseline = sum(bool(c["baselineVisible"]) for c in cases)
    ledger = sum(bool(c["ledgerVisible"]) for c in cases)
    holds = sum(c["requiredAction"] == "hold" for c in cases)
    return {
        "fixture": data["fixture"],
        "totalDecisions": total,
        "baselineVisible": baseline,
        "baselineCoveragePct": round(100 * baseline / total, 1),
        "ledgerVisible": ledger,
        "ledgerCoveragePct": round(100 * ledger / total, 1),
        "requiredHolds": holds,
        "humanComprehensionMeasured": False
    }

if __name__ == "__main__":
    print(json.dumps(main(sys.argv[1]), indent=2, sort_keys=True))

