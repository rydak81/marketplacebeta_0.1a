"""MB-REPEAT-001. Local arithmetic only. No network or writes."""
import csv
import json
import sys
from collections import Counter
from itertools import combinations
from math import comb
from pathlib import Path

def recover(n, passes, any_pass, all_pass):
    candidates = []
    for once in range(n+1):
        twice = any_pass-all_pass-once
        if twice >= 0 and once+2*twice+3*all_pass == passes:
            candidates.append([n-any_pass,once,twice,all_pass])
    assert len(candidates)==1 and min(candidates[0])>=0
    return candidates[0]

def sweep(weights, k):
    sums = Counter(sum(weights[c] for c in group)
                   for group in combinations(weights,k))
    order = sorted(weights,key=weights.get)
    assert sums.total()==comb(len(order),k)
    assert min(sums)==sum(sorted(weights.values())[:k])
    assert max(sums)==sum(sorted(weights.values())[-k:])
    return dict(subsets=sums.total(),low=min(sums),high=max(sums),
                lowCases=order[:k],highCases=order[-k:],counts=dict(sorted(sums.items())))

def study():
    data = json.loads(Path(__file__).with_name("inputs.json").read_text())
    w = data["syntheticWeeklyTickets"]
    assert len(w)==15 and sum(w.values())==1000
    return dict(passes0to3={name:recover(*r) for name,r in data["reported"].items()},
                equal={k:sweep(dict.fromkeys(w,1),k) for k in (8,9)},
                uneven={k:sweep(w,k) for k in (8,9)})

def score(filename):
    cases, candidates, hard, incomplete = {}, [], [], []
    with open(filename,encoding="utf-8-sig",newline="") as stream:
        reader = csv.reader(stream)
        if next(reader,None)!=['case','tickets','run1','run2','run3']:
            raise ValueError("Check header")
        for name,count,a,b,c in reader:
            key = name.strip().casefold()
            if not key or key in cases or not count.isdecimal():
                raise ValueError("Use distinct IDs and whole nonnegative ticket counts")
            attempts = [a,b,c]
            if not set(attempts)<={'P','F','H','?'}:
                raise ValueError("Use P, F, H or ?")
            cases[key] = int(count)
            if 'H' in attempts:
                hard.append(key)
            if '?' in attempts:
                incomplete.append(key)
            if attempts==['P']*3:
                candidates.append(key)
    if not sum(cases.values()):
        raise ValueError("No ticket volume")
    return dict(classes=len(cases),tickets=sum(cases.values()),candidateClasses=len(candidates),
                candidateTickets=sum(cases[k] for k in candidates),hardStops=hard,
                incomplete=incomplete,review="STOP" if hard or incomplete else "MANUAL REVIEW")

if __name__=="__main__":
    print(json.dumps(study() if len(sys.argv)==1 else score(sys.argv[1]),indent=2))
