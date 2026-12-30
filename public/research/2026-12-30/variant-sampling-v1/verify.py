"""Run from this folder with python3 verify.py."""
from pathlib import Path
from tempfile import TemporaryDirectory
from xml.etree import ElementTree
import json
from coverage import inspect, simulate

plan = json.loads(Path("plan.json").read_text())
out = json.loads(Path("results.json").read_text())
assert out == simulate(plan)
assert len(out["raw"]) == 543
for name, slots in plan["plans"].items():
    counts = [len(set(slots)), len({(s-i-1) % 12 for i,s in enumerate(slots)}),12,12,0]
    assert [x[0] for x in out["summary"][name].values()] == counts
    assert sum(x[4] for x in out["raw"] if x[0] == name) == 48
assert [x[-1] for x in out["raw"] if x[1:3]==["size",6]] == [0,1,1]
dots = list(ElementTree.parse("chart.svg").getroot().iter("{http://www.w3.org/2000/svg}circle"))[1:]
assert len(dots)==24
for j,c in enumerate(dots):
    i,k = divmod(j,12)
    assert int(c.get("cx")) == 25+290*i+20*plan["plans"][["fixed","rotate"][i]][k]
    assert int(c.get("cy")) == 222+20*k
sample = inspect("sample.csv")
assert (sample["rows"],sample["checks"],sample["family"]["covered"],sample["size"]["covered"]) == (144,12,12,1)
with TemporaryDirectory() as d:
    f = Path(d)/"trial.csv"
    lines = Path("sample.csv").read_text().splitlines()
    f.write_text(lines[0]+"\n"+"".join(l[:-1]+str(int(i%12==i//12))+"\n" for i,l in enumerate(lines[1:])))
    assert inspect(f)["size"]["covered"] == 12
    for bad in [lines[:2]+lines[1:2], [lines[0],"a,b,c,2"], [lines[0],"a,,c,0"]]:
        f.write_text("\n".join(bad))
        try:
            inspect(f)
        except ValueError:
            continue
        raise AssertionError("invalid input accepted")
print("OK: 543 outcomes, both plotted schedules, fixed and rotated CSVs, invalid records")
