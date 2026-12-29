"""Run python reports/v24/measure.py from the repository root (no dependencies)."""
from pathlib import Path
from collections import Counter
from statistics import median
import json
import re
import unicodedata

def bank(f):
 t=Path(f+'.html').read_text('utf8')
 return json.JSONDecoder().raw_decode(t.split("const [Q,T",1)[1].split("=",1)[1].lstrip())[0][0]

def norm(s):
    return ' '.join(unicodedata.normalize('NFC', s).split())

def kind(x):
    if not x['o']:
        return 2
    return int(len(x['a']) > 1)

def assess(q):
    eligible = hits = flagged = correct = 0
    for x in q:
        if kind(x):
            continue
        lengths = [len(re.sub(r'^[A-D][.)]\s+', '', norm(s))) for s in x['o']]
        top, second = sorted(lengths, reverse=True)[:2]
        if top == second:
            continue
        eligible += 1
        win = lengths.index(top) == x['a'][0]
        hits += win
        if top >= 1.5 * second and top - second >= 15:
            flagged += 1
            correct += win
    return f'{hits}/{eligible}', f'{correct}/{flagged}' if flagged else '—'

names = ['bo-cu','bo-02','bo-03','bo-08','bo-09','bo-10','index','dist-v23/index','dm01','ly-thuyet']
banks = {f: bank(f) for f in names}
current = {norm(x['q']) for x in banks['dist-v23/index']}
all_stems = set()
lines = ['| Bộ | Tổng | Một / nhiều / số | Trung vị | Bảng / hình | Khớp V23 | Dài nhất đúng | Vượt trội đúng |',
         '|---|---:|---|---:|---|---:|---:|---:|']
for f, q in banks.items():
    counts = Counter(map(kind, q))
    stems = {norm(x['q']) for x in q}
    all_stems.update(stems)
    length = median(len(x['q'].encode('utf-16-le')) // 2 for x in q)
    media = [sum(bool(x.get(k)) for x in q) for k in ['b','image']]
    row = [f'[{f}](../../{f}.html)',len(q),' / '.join(str(counts[i]) for i in range(3)),
           length, f'{media[0]} / {media[1]}',len(stems & current),*assess(q)]
    lines.append('| ' + ' | '.join(map(str,row)) + ' |')
lines.append(f"\nTổng cộng {sum(map(len,banks.values()))} bản ghi, {len(all_stems)} thân câu phân biệt theo văn bản.")
print('\n'.join(lines))
