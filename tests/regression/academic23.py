"""P29. Offline academic sample with independent reference calculations.

Run python -B tests/regression/academic23.py dist-v23 [--pdf].
Python, Node, and the built site are required. --pdf also needs PyMuPDF and
the original PDFs in ../Tai-lieu-KPDL. No generated files or network requests.
"""
import argparse
from collections import Counter
from hashlib import sha256
from itertools import combinations
import json
from math import isclose, log2, sqrt
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / 'tools/audit'))
from extract import extract
from validate import validate, check


def snapshot(value):
    return sha256(json.dumps(value, ensure_ascii=False, sort_keys=True,
                             separators=(',', ':')).encode()).hexdigest()


def references(bank, pdf):
    books = bank['files']
    pages = {}
    if pdf:
        import pymupdf
        paths = list((ROOT.parent/'Tai-lieu-KPDL').glob('*.pdf'))
        for name in books:
            matches = [p for p in paths if p.stem == name or
                       re.fullmatch(r'\d+-'+re.escape(name), p.stem)]
            if matches:
                check(len(matches) == 1, f'Ambiguous PDF {name}')
                with pymupdf.open(matches[0]) as doc:
                    pages[name] = len(doc)
        check(set(books)-set(pages) <= {books[0], books[4]}, 'Missing PDF files')
    absent = Counter()
    total = 0
    for q in bank['Q']:
        label = f"#{q['id']+1}"
        docs = set()
        for ref in q['ref']:
            total += 1
            name, sep, span = ref.partition('.pdf · tr. ')
            check(sep and name in books, f'{label} source {ref}')
            docs.add(books.index(name))
            if pdf and name not in pages:
                absent[name] += 1
            for part in span.split(','):
                check(re.fullmatch(r'\s*\d+(?:–\d+)?', part), ref)
                pair = list(map(int, part.split('–')))
                check(1 <= pair[0] <= pair[-1], ref)
                if name in pages:
                    check(pair[-1] <= pages[name], f'{label} {ref}')
        check(docs == set(q['docs']), label+' docs')
        if pdf:
            check(any(books[i] in pages for i in docs), label+' no available source')
    print('Source records', total, 'PDFs checked', len(pages), 'unavailable', dict(absent))


def bank_sample(rows):
    # 1-based UI numbers. One numeric, one advanced single and one advanced multi
    # from every topic. Option letters refer to source order, before shuffling.
    numeric = [361,370,379,397,388,406,415,424,433,442,451,460,469,479,487,495]
    singles = [601,626,651,676,701,726,751,776,801,826,851,876,901,928,951,976]
    multis = [618,643,668,693,718,941,990,967,993,843,868,965,940,943,968,992]
    keys = 'BC AD BC AD AC BC AD BD AC BC AC AB BC BD BC ACD'.split()
    for t in range(16):
        subset = [q for q in rows if q['t'] == t]
        check(numeric[t] == 1+min(q['id'] for q in subset if not q['o']), 'numeric sample')
        check(singles[t] == 1+min(q['id'] for q in subset if q['id'] >= 600 and
                                   q['o'] and len(q['a']) == 1), 'single sample')
        check(multis[t] == 1+max(q['id'] for q in subset if q['o'] and len(q['a']) > 1),
              'multi sample')
        for number, key in [(singles[t],'A'), (multis[t],keys[t])]:
            answer = ''.join('ABCD'[i] for i in sorted(rows[number-1]['a']))
            check(key == answer, f'#{number} {key} != {answer}')

    def line(number, row=0):
        return rows[number-1]['b'][row][1:]

    x, weights = line(361), line(361,1)
    lo, hi = min(line(379)), max(line(379))
    counts = Counter(pair for basket in line(397,1) for pair in combinations(sorted(basket),2))
    pos, neg = line(406,1)
    left = [x for x in line(442) if abs(x-1) <= abs(x-9)]
    points = line(460)
    expected = [
        sum(i*j for i,j in zip(x,weights))/sum(weights),
        sum(abs(i-j) for i,j in zip(line(370,1),line(370,2))),
        -1 + 2*(35-lo)/(hi-lo),
        sum(n >= 2 for n in counts.values()),
        line(388,1)[0]/sum(line(388,1)+line(388,2)),
        2*pos*neg/(pos+neg)**2,
        line(415,1)[0]/(line(415,1)[0]+line(415,2)[0]),
        sorted(abs(x-7) for x in line(424))[2],
        line(433,1)[0]/(line(433,1)[0]+line(433,2)[0]),
        sum(left)/len(left),
        min(line(451,1)+line(451,2)),
        sum(sum(abs(x-y) <= 1 for y in points) >= 3 for x in points),
        sum(not 6 <= x <= 38 for x in line(469)),
        (6+1)*4+(4+1)*3,
        sum(w in 'abcd' for w in 'a a x c a x b'.split()),
        line(495,1)[:5].count('R')/5
    ]
    for number, answer in zip(numeric,expected):
        check(isclose(answer, rows[number-1]['a'], abs_tol=1e-10), f'#{number} {answer}')
    print('PASS 48 bank items across 16 topics')


def focus_sample(html):
    chapters = json.JSONDecoder().raw_decode(html.split('const chapters22=',1)[1])[0]
    keys = ['0101','1001','1010','0110','0011','1100','0101','1010','0101','1010','0110']
    actual = [''.join(str(int(t['correct'])) for t in c['traps']) for c in chapters]
    check(actual == keys, 'Trap key disagreement')
    check(snapshot(chapters) == '8c830694f36c8566df985f7101aa27a3950e576d24ea896f57e48baba100ae66',
          'Chapter text changed since review. Re-audit traps.')

    # Verify that the tested functions are the ones shipped in the HTML.
    sources = [(ROOT/f'content/focus/{name}.js').read_text(encoding='utf8') for name in 'ab']
    check(all(s in html for s in sources), 'Build differs from exercise sources')
    js = '\n;\n'.join(sources) + """
    ;console.log(JSON.stringify([...setsA22,...setsB22].map((s,i)=>
        s.make(11, i%2 === 1).steps.map(step=>step[1]))))
    """
    values = json.loads(subprocess.check_output(['node','-'],input=js.encode()))
    after = (7*(20/49) + 13*(72/169))/20
    ideal = 6+4/log2(3)+3/2
    expected = [
        [112,112/4,155/5], [50-26,24/.4,26+60], [24**2,7**2,sqrt(625)],
        [75,.28*75,21+27,48/12], [7/100,7/20,40/100,35/40], [32,32,32,12+sqrt(64)],
        [3,11,(6+11+3+8)/4], [8,4,2*4-3], [99/200,20/49,72/169,after,99/200-after],
        [1/9,7/72,7/12,7], [6,23/29,23/33,46/62], [ideal,1+1/log2(3),1/log2(3),1]
    ]
    check(len(values) == len(expected), 'Wrong exercise count')
    for i, (row,key) in enumerate(zip(values,expected),1):
        check(len(row)==len(key) and all(isclose(a,b,abs_tol=1e-9) for a,b in zip(row,key)),
              f'Exercise {i} {row} != {key}')
    print('PASS 44 traps and 12 exercise cases,',sum(map(len,expected)),'steps')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('site',nargs='?',default='dist-v23')
    parser.add_argument('--pdf',action='store_true')
    args = parser.parse_args()
    index = ROOT/args.site/'index.html'
    bank = extract(index)
    validate(bank,json.loads((ROOT/'audits/v15/base/batches.json').read_bytes()))
    rows = bank['Q']
    check(len({q['q'].strip() for q in rows}) == 1000, 'Duplicate stems')
    for q in rows:
        label = f"#{q['id']+1}"
        if q['o']:
            check(len(set(q['o'])) == 4 and q['idea'].strip(), label+' options')
            texts = q['o']+q['why']
        else:
            check(q['steps'] and q['formula'].strip(), label+' steps')
            texts = [q['e']]+q['steps']
        check(all(t.strip() for t in texts), label+' empty text')
        if q['b']:
            check(len({len(row) for row in q['b']}) == 1, label+' ragged table')
    references(bank, args.pdf)
    bank_sample(rows)
    check(snapshot(rows) == '87ca2f23108e5aca2e254f0981eaabfab3885fdce040ee2a1412dbd84774e3ad',
          'Bank changed since review. Re-audit changed rows.')
    focus_sample(index.read_text(encoding='utf8'))
    print('PASS 1000 structural checks, 560 single, 160 multi, 280 numeric')


if __name__=='__main__':
    main()
