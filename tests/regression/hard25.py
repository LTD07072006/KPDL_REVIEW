"""Recalculate P43 in source order using direct definitions and integer searches."""
import json
from math import isclose, log2
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[2]


def first(predicate):
    return next(x for x in range(1001) if predicate(x))


def expected(k):
    m = 10+2*k
    d = k+2
    v = 8+2*k
    a = 10*k
    u = k+3
    points = [0, 1, u, 2*u, 2*u+1]
    tp = 20+5*k
    fn = 20+k
    return [
        first(lambda x: m*(m-3)+x*(m+2)-m == m*(m+x-1)),
        first(lambda x: (x+2*k)/(10*k+8) > .5),
        first(lambda x: (x-5*k)/(10+2*k) == 6),
        first(lambda x: (10+k+x)/(80+10*k+2*x) >= .2),
        first(lambda x: (12+k)*(200+20*k+x) > 4800),
        first(lambda x: 2*(tp+x)/(2*(tp+x)+10+fn-x) >= .8),
        first(lambda x: x > 20 and isclose(
            sum((p-(60+x)/4)**2 for p in [20-d, 20, 20+d, x]), 5*d*d)),
        first(lambda x: x >= 10+k and
              (2+k+sum(i % 3 == 0 for i in range(x-10-k)))/(10+2*k) >= .5),
        first(lambda x: isclose(.2*v+.8*x, v+4*k)),
        first(lambda x: isclose(sum((i-3)*(3*j-5) for i, j in
                                    zip([1, 3, 5], [k, 7, x]))/3, 6*k+4)),
        first(lambda x: x > 2 and 6*((x-2)**2+(2-x)**2) == 12*k*k),
        max(x for x in range(30) if (5+k)**2+x*x <= (5+k)**2+(k+3)**2+1),
        first(lambda x: 2*x+8*k < 4*(x+k)),
        max(x for x in range(100) if (x-40-3*k)/(k+3) < 1),
        first(lambda x: x % 10 == 0 and x*.3 >= 4*k+3),
        2*(2*(12+k)+(8+k)-(12+k+8+k)),
        first(lambda x: (20+k)/(30+2*k-x) > .8),
        first(lambda x: isclose(2*x/(12*k)*(1-x/(12*k)), .5-1/18)),
        first(lambda x: 2*x/(2*x+k) > .8),
        first(lambda x: (k+x+1)/(20+5*k+x+4) >= 1/3),
        first(lambda x: (k+(k+2)/2+x/4)/1.75 > k+2),
        first(lambda x: sum((p > n)+.5*(p == n) for p in [a+9, x]
                            for n in [a+1, a+4, a+7])/6 >= .75),
        ((k+7)*(k+4)-2*(k+2)-3*(2*k+8))/(k+2),
        first(lambda x: all(sum(abs(i-j) <= x for j in points) >= 3 for i in points)),
        first(lambda x: 3*log2((40*k+x)/(4*k+x)) < 6),
    ]


def main():
    site = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT/'dist-v23'
    page = (site/'index.html').read_text(encoding='utf8')
    bank = json.JSONDecoder().raw_decode(page.split('const [Q,T,S,files]=', 1)[1])[0][0]
    if len(bank) == 1250:
        sys.path.insert(0, str(ROOT/'tools/build'))
        from hard25 import questions
        rows = questions(bank)
        source = 'source generator against V24'
    else:
        rows = bank[1250:1350]
        source = 'built HTML'
    assert len(rows) == len({q['q'] for q in rows}) == 100
    assert len({q['g'] for q in rows}) == 25
    answers = [x for k in range(1, 5) for x in expected(k)]
    for i, (q, answer) in enumerate(zip(rows, answers, strict=True), 1250):
        assert q['id'] == i and q['phase'] == 43 and not q['o'], i
        assert q['ref'] and q['skill'] and q['formula'] and len(q['steps']) >= 3, i
        assert isclose(q['a'], answer, rel_tol=0, abs_tol=1e-9), (i, q['a'], answer)
        assert abs(q['probe'][0]-answer) > .001, i
    print(f'PASS P43 IDs 1250–1349: 100 answers in order, 25 families, {source}')


if __name__ == '__main__':
    main()
