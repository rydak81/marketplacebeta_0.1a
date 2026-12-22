# SPDX-License-Identifier: Apache-2.0
"""MB-XM-001 v1.1. Modified to add release metadata to derived rows. Python 3.10+. No network calls."""
import csv,json,itertools,collections
from pathlib import Path
def write(name,rows):
    rows=[dict(r,license='CC-BY-4.0') for r in rows]
    with open(name+'.csv','w',newline='') as f:
        w=csv.DictWriter(f,fieldnames=rows[0],lineterminator='\n');w.writeheader();w.writerows(rows)
rows=json.loads(Path('observations.json').read_text())
assert len({(r['pass'],r['id'],r['market']) for r in rows})==len(rows)==30
write('observations',rows)
for p in ['broad','path']:
    pairs=[]
    for j in range(1,7):
        a,b=[r for r in rows if r['pass']==p and r['id']==j and r['market']!='Amazon']
        both=bool(a['product_url'] and b['product_url'])
        pairs.append(dict(id=j,both=int(both),aligned=int(both and a['note']==b['note'])))
    write(p,pairs)
    print(p,sum(x['both'] for x in pairs),sum(x['aligned'] for x in pairs))
# All amounts in cents. X is late only under urgent deadline. Z always feasible.
def evaluate(ship,coupon,exact,urgent):
    costs={'Z':2100}
    if not urgent: costs['X']=2000
    if exact and ship is None: return 'hold',None
    if exact: costs['Y']=1800+ship-300*coupon
    return min(costs,key=costs.get),min(costs.values())
tests=[]
for ship,coupon,exact,urgent in itertools.product([0,400,None],[0,1],[0,1],[0,1]):
    label,total=evaluate(ship,coupon,exact,urgent)
    tests.append(dict(shipping_cents='unknown' if ship is None else ship,coupon=coupon,exact=exact,urgent=urgent,headline='Y',reference=label,total_cents=total,reason='wrong variant' if not exact else 'incomplete' if ship is None else 'higher cost' if label!='Y' else 'supported'))
write('stress',tests)
print(collections.Counter(t['reference'] for t in tests),collections.Counter(t['reason'] for t in tests))
assert evaluate(400,0,1,0)==('X',2000)
assert evaluate(400,0,1,1)==('Z',2100)
assert evaluate(400,1,1,1)==('Y',1900)
assert evaluate(None,1,1,0)==('hold',None)
assert evaluate(None,1,0,1)==('Z',2100)
assert len(tests)==24
