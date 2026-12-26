"""MB-SCOPE-001 v1. Offline comparison only. Python 3.11+."""
import json
import sys
from itertools import combinations
from pathlib import Path


def require(condition, message):
    if not condition:
        raise ValueError(message)


def ids(values):
    require(isinstance(values, list) and values, 'need a nonempty list')
    require(all(isinstance(v, str) and v and v == v.strip() for v in values),
            'IDs must be nonempty strings without outer spaces')
    require(len(set(values)) == len(values), 'duplicate ID')
    return set(values)


def review(roster, targets):
    require(isinstance(roster, list) and roster, 'missing catalog')
    products = ids([r['product'] for r in roster])
    groups = {r['product']: ids(r['skus']) for r in roster}
    known = ids([v for r in roster for v in r['skus']])
    chosen = ids(targets)
    require(chosen <= known, 'unknown target')
    touched = sorted(p for p in products if groups[p] & chosen)
    extra = sorted(set().union(*(groups[p] for p in touched)) - chosen)
    partial = [p for p in touched if groups[p] - chosen]
    return dict(products=touched, partial=partial, extra=extra,
                route='HOLD' if partial else 'REVIEW')


def replay(roster):
    pool = sorted(v for r in roster for v in r['skus'])
    require(len(pool) == 9, 'replay is only for the nine-SKU fixture')
    rows = []
    for k in range(1, 10):
        for batch in combinations(pool, k):
            rows.append(dict(targets=batch, **review(roster, list(batch))))
    result = []
    for k in range(1, 10):
        block = [r for r in rows if len(r['targets']) == k]
        result.append(dict(size=k, cases=len(block),
                           exact=sum(not r['extra'] for r in block),
                           max_extra=max(len(r['extra']) for r in block)))
    return dict(by_size=result, cases=rows)


if __name__ == '__main__':
    try:
        require(len(sys.argv) in (1, 2), 'usage: python3 scope.py [job.json]')
        job = json.loads(Path(sys.argv[1] if len(sys.argv) == 2 else 'example.json').read_text())
        require(job['complete'] is True, 'confirm full current sibling roster first')
        data = review(job['roster'], job['targets']) if len(sys.argv) == 2 else replay(job['roster'])
        print(json.dumps(data, separators=(',', ':')))
    except (ValueError, TypeError, KeyError, OSError) as e:
        sys.exit('HOLD: ' + str(e))
