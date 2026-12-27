"""Compute from manually transcribed blind data only. Use trusted local formulas."""
import sys
import json
from pathlib import Path
from collections import Counter
from itertools import combinations
from statistics import mean, median, pvariance, stdev, correlation, covariance
from math import comb, ceil, log2, sqrt, exp, log, prod, floor, dist
from decimal import Decimal, ROUND_HALF_UP

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from audit.blind import rows
from advanced import db, plane, rnn, swap


def edit(a, b, cost=1):
    prev = list(range(len(b)+1))
    for i, x in enumerate(a,1):
        cur = [i]
        for j, y in enumerate(b,1):
            cur.append(min(cur[-1]+1, prev[j]+1, prev[j-1]+cost*(x!=y)))
        prev = cur
    return prev[-1]


def subseq(s):
    return {''.join(t) for k in range(len(s)+1) for t in combinations(s,k)}


def cliques(k, pairs):
    return sum(all(''.join(p) in pairs.split() for p in combinations(t,2))
               for t in combinations('ABCDE',k))


def frequent(**baskets):
    out = {}
    for k in range(1,5):
        for t in combinations('ABCD',k):
            n = sum(v for b,v in baskets.items() if set(t)<=set(b))
            if n>=3:
                out[frozenset(t)] = n
    return out


def maximal(f):
    return sum(not any(x<y for y in f) for x in f)


def closed(f):
    return sum(not any(x<y and f[x]==f[y] for y in f) for x in f)


def G(*ns):
    return 1-sum((n/sum(ns))**2 for n in ns)


def H(*ns):
    return -sum(n/sum(ns)*log2(n/sum(ns)) for n in ns if n)


def post(a,b):
    return a/(a+b)


def nn(x, xs, labels, k=1, exclude=False):
    ranked = sorted((abs(x-t),t,y) for t,y in zip(xs,labels) if not exclude or t!=x)
    return Counter(y for _,_,y in ranked[:k]).most_common(1)[0][0]


def pam(a,b):
    return sum(min(abs(x-a),abs(x-b)) for x in [0,1,4,8,10])


def solve():
    formulas = dict(line.split(' ',1) for line in
                    (HERE/'formulas.txt').read_text(encoding='utf-8-sig').splitlines() if line)
    for batch in range(1,15):
        for r in rows('numeric',batch):
            i = r.pop('id')
            formula = formulas.pop(str(i),None)
            raw = eval(formula,dict(globals(),t=r["b"])) if formula else None
            rounded = float(Decimal(str(raw)).quantize(Decimal('.001'),rounding=ROUND_HALF_UP)) if formula else None
            yield dict(id=i, display_id=i+1, bank_version='v14', kind='numeric', batch=batch,
                       sources=r.pop('ref'), inputs=r, test_case=formula, raw=raw,
                       independent_answer=rounded, reviewer='P02')
    assert not formulas


if __name__=='__main__':
    out = HERE.parents[1]/'audits/v15/numeric/blind.jsonl'
    records = list(solve())
    out.write_text(''.join(json.dumps(r,ensure_ascii=False)+'\n' for r in records),encoding='utf8')
    print(sum(r['raw'] is not None for r in records),len(records))
