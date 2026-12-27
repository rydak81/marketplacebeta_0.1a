"""MB-RETRY-001 v1. Python 3.11+. Local synthetic replay and cost worksheet."""
import json
import sys
import re
from fractions import Fraction
from pathlib import Path


def fixture():
    for i in range(100):
        width = 100 + i
        if i < 60:
            values = [f"{width} mm"]
        elif i < 80:
            values = [f"{width} millimeters"]
        elif i < 90:
            values = []
        else:
            values = [f"{width} mm", f"{width+5} mm"]
        yield {"id": f"BIN-{i:03}", "inside_width": values,
               "key_mm": width if i < 80 else None}


def extract(values, extended):
    if len(values) != 1:
        return None
    suffix = r"(?:mm|millimeters)" if extended else "mm"
    match = re.fullmatch(r"([1-9][0-9]*) " + suffix, values[0])
    return int(match[1]) if match else None


def score(rows, mode):
    attempts = resolved = wrong = 0
    output = []
    for row in rows:
        values = row["inside_width"]
        value = extract(values, mode == "expanded")
        retry = value is None and (mode == "all" or
                                   (mode == "single" and len(values) == 1))
        if retry:
            value = extract(values, True)
        attempts += 1 + int(retry)
        wrong += int(value is not None and value != row["key_mm"])
        resolved += int(value is not None and value == row["key_mm"])
        output.append({"id": row["id"], "retry": retry, "value_mm": value})
    return dict(attempts=attempts, resolved=resolved, wrong=wrong,
                held=len(rows)-resolved-wrong, output=output)


def worksheet(job):
    keys = {"rows", "accepted", "retries", "recovered", "first_cost",
            "retry_cost", "extra_cost", "unsupported"}
    if set(job) != keys or any(type(x) is not int or x < 0 for x in job.values()):
        raise ValueError("use the exact example fields and nonnegative whole units")
    n, a, r, g = (job[k] for k in ("rows", "accepted", "retries", "recovered"))
    if not (0 < a <= n and g <= r <= n-a and job["first_cost"] > 0):
        raise ValueError("check denominators, recoveries and first cost")
    if job["unsupported"]:
        return {"decision": "STOP: unsupported output"}
    first = n * job["first_cost"]
    extra = r * job["retry_cost"] + job["extra_cost"]
    before = Fraction(first, a)
    after = Fraction(first + extra, a + g)
    return dict(before=str(before), after=str(after),
                incremental_break_even=str(before * g),
                incremental_spend=extra,
                status="lower" if after < before else "equal" if after == before else "higher")


if __name__ == "__main__":
    if len(sys.argv) == 1:
        rows = list(fixture())
        results = {m: score(rows, m) for m in ("stop", "all", "single", "expanded")}
        report = {"study": "MB-RETRY-001", "version": 1, "synthetic": True,
                  "inputs": rows, "results": results}
    elif len(sys.argv) == 2:
        report = worksheet(json.loads(Path(sys.argv[1]).read_text()))
    else:
        sys.exit("Usage: python3 retry.py [job.json]")
    print(json.dumps(report, separators=(",", ":")))
