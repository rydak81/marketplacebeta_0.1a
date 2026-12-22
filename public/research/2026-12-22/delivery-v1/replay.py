"""MB-DELIVERY-001 v1. Stdout is the complete result."""
from itertools import product
from json import loads, dumps
from pathlib import Path

domains = loads(Path(__file__).with_name('domains.json').read_text())
def rates(rows):
    def period(p):
        h, n = p+'Hits', p+'N'
        hits = sum(r[h] for r in rows)
        total = sum(r[n] for r in rows)
        return [hits,total,hits*100/total,sum(100*r[h]/r[n] for r in rows)/len(rows)]
    b,c = map(period,['baseline','current'])
    return dict(baseline=b,current=c,pooledPP=c[2]-b[2],balancedPP=c[3]-b[3])

def classify(s):
    first = {'A':'yes','S':'yes','M':'hold','L':'late'}[s[0]]
    latest = 'late' if 'L' in s else 'hold' if set(s)=={'M'} else 'yes'
    strict = 'late' if 'L' in s else 'hold' if set(s)&{'M','S'} else 'yes'
    return [first,latest,strict]

def run(n):
    rows = {}
    totals = []
    for states in product('ALMS',repeat=n):
        s = ''.join(states)
        rows[s] = classify(s)
        assert (rows[s][2]=='yes') == (s=='A'*n)
        if set(s)<=set('AL'):
            assert (rows[s][1]=='yes') == (s=='A'*n)
    for j in range(3):
        yes = [s for s,r in rows.items() if r[j]=='yes']
        totals.append(dict(yes=len(yes),unsupported=sum(s!='A'*n for s in yes),
                           holds=sum(r[j]=='hold' for r in rows.values()),
                           late=sum(r[j]=='late' for r in rows.values())))
    return dict(carts=rows,counts=totals)

a = rates(domains)
assert a['baseline'][:2]==[24,329] and a['current'][:2]==[45,344]
print(dumps(dict(archive=a,archiveOrder=['hits','N','pooledPercent','balancedPercent'],
                 omittedByIndex=[rates(domains[:i]+domains[i+1:]) for i in range(len(domains))],
                 rules=['first','latestDisplayed','completeCurrent'],
                 pairs=run(2),triples=run(3)),indent=2))
