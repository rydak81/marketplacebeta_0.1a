"""MB-MIX-001 v1. Local aggregates only. No network or file writes."""
import csv
import json
import sys
from fractions import Fraction as F


def measure(rows):
    if len(rows) < 2 or any(v <= 0 or w <= 0 or c < 0 or d < 0 for v,c,w,d in rows):
        raise ValueError("Need matched groups, positive views and nonnegative cents")
    old_views = sum(v for v,c,w,d in rows)
    new_views = sum(w for v,c,w,d in rows)
    old = F(10 * sum(c for v,c,w,d in rows), old_views)
    new = F(10 * sum(d for v,c,w,d in rows), new_views)
    fixed = sum(F(v,old_views)*F(10*d,w) for v,c,w,d in rows)
    assert new-old == (fixed-old)+(new-fixed)
    return dict(before=old, after=new, fixed=fixed, within=fixed-old, mix=new-fixed)


def load_csv(name):
    groups = {}
    with open(name, encoding='utf-8-sig', newline='') as f:
        reader = csv.reader(f)
        if next(reader, None) != 'group,views_before,usd_cents_before,views_after,usd_cents_after'.split(','):
            raise ValueError("Use sample header")
        for label, v, c, w, d in reader:
            key = label.strip().casefold()
            if not key or key in groups or not all(x.isdecimal() for x in (v,c,w,d)):
                raise ValueError("Missing or duplicate group or invalid count")
            groups[key] = tuple(map(int,(v,c,w,d)))
    return measure(list(groups.values()))


def grid():
    out = []
    for a in range(10,91,5):
        for b in range(10,91,5):
            def pair(lift):
                return measure([(100*a,1000*a,100*b,(100+lift)*10*b),
                                (100*(100-a),200*(100-a),100*(100-b),(20+lift)*10*(100-b))])
            x, control = pair(10), pair(0)
            assert x['within']==10 and control['within']==0 and x['mix']==control['mix']
            assert (x['after'] < x['before']) == (80*(a-b)>1000)
            out.append([a,b,x['before'],x['after'],x['fixed'],control['after']])
    return dict(columns=['A_before_pct','A_after_pct','before','after','fixed','after_no_lift'],
                pairs=len(out), declines=sum(r[3]<r[2] for r in out),
                control_declines=sum(r[5]<r[2] for r in out),
                same_mix=sum(r[0]==r[1] for r in out), rows=out)


if __name__ == '__main__':
    result = load_csv(sys.argv[1]) if len(sys.argv)==2 else grid()
    print(json.dumps(result,default=lambda x: round(float(x),6)))
