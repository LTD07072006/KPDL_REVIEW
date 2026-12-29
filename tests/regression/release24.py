"""Release contract for the generated offline package and embedded bank."""
from collections import Counter
from hashlib import sha256
from pathlib import Path
from copy import deepcopy
from zipfile import ZipFile
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT/'dist-v23'
REPORT = ROOT/'reports/v24'
sys.path.insert(0,str(ROOT/'tools/build'))
import calibrate24
from package_v16 import PAGES

def digest(data):
    return sha256(data).hexdigest()

def validate(rows, metadata, conflicts):
    assert [q['id'] for q in rows] == list(range(1250))
    assert len(metadata) == 1250
    assert [i for i,m in enumerate(metadata) if m[2]] == list(range(600,1000))
    for q,(level,family,advanced) in zip(rows,metadata,strict=True):
        assert level in (1,2,3) and family and isinstance(advanced,bool)
        if q['id']>=1000:
            assert q.get('skill') and q['phase'] in (33,34,35,36)
        if q.get('phase')==35:
            assert q['image'].startswith('<svg') and 'aria-label=' in q['image'] and q['b']
        if q['o']:
            assert len(q['why'])==len(q['o']) and q['a']
            assert len(q['o'])>=5 if len(q['a'])>1 else len(q['o'])==4
            assert set(q['a']) < set(range(len(q['o'])))
    for u,v in conflicts:
        assert 0<=u<v<len(rows)
        assert rows[u]['o'] or rows[v]['o'] or rows[u]['g']!=rows[v]['g']

def main():
    src=(SITE/'index.html').read_text(encoding='utf8')
    def data(marker):
        return json.JSONDecoder().raw_decode(src.split(marker,1)[1])[0]
    rows=data('const [Q,T,S,files]=')[0]
    meta=data('const metadata24=')
    conflicts=data('const exclusions24=')
    validate(rows,meta,conflicts)
    audit=json.loads((REPORT/'duplicates24.json').read_text(encoding='utf8'))
    assert conflicts==audit['conflicts']
    assert digest(json.dumps(rows,ensure_ascii=False,separators=(',',':')).encode())==audit['bank_sha256']
    for i,key in [(1000,None),(1000,'skill'),(1180,'image'),(1249,'a')]:
        broken=deepcopy(rows)
        if key:
            broken[i][key]=None if key!='image' else ''
        else:
            broken.pop(i)
        try:
            validate(broken,meta,conflicts)
        except AssertionError:
            continue
        raise AssertionError(f'Uncaught mutation {i} {key}')
    for name in PAGES:
        page=(SITE/name).read_text(encoding='utf8')
        for href in re.findall(r"""(?:href|src)=['"]([^'"]+\.html)(?:#[^'"]*)?['"]""",page):
            assert href.removeprefix('./') in PAGES, href
        assert 'file:///' not in page
    if len(sys.argv)>1:
        with ZipFile(sys.argv[1]) as z:
            assert not z.testzip() and z.namelist()==PAGES
            for page in PAGES:
                assert z.read(page)==(SITE/page).read_bytes()
    votes=json.loads((REPORT/'ratings.json').read_text())
    agreement=sum(calibrate24.estimate(q)==v for q,v in zip(rows,votes,strict=True))
    print('PASS 4 mutations, 9 pages, bank',audit['bank_sha256'],'agreement',agreement,
          'levels',Counter(m[0] for m in meta),'advanced',Counter(m[0] for m in meta if m[2]))
if __name__=='__main__':
    main()
