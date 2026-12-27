#!/usr/bin/env python3
import json
from pathlib import Path
root=Path(__file__).resolve().parents[2]; base=root/'audits/v15/base'
manifest=json.loads((base/'manifest.json').read_text(encoding='utf8')); bank=json.loads((base/'bank.json').read_text(encoding='utf8')); batches=json.loads((base/'batches.json').read_text(encoding='utf8'))
ids=[q['id'] for q in bank['Q']]; kinds=[]
for q in bank['Q']:
 kinds.append('numeric' if not q['o'] else ('single' if len(q['a'])==1 else 'multi'))
assert len(ids)==1000 and len(set(ids))==1000 and set(ids)==set(range(1000)), 'ID coverage failure'
assert {k:kinds.count(k) for k in ('single','multi','numeric')}=={'single':560,'multi':160,'numeric':280}
assert len(batches['theory'])==12 and all(len(x['ids'])==60 for x in batches['theory'])
assert len(batches['numeric'])==14 and all(len(x['ids'])==20 for x in batches['numeric'])
allbat=[i for b in batches['theory']+batches['numeric'] for i in b['ids']]
assert allbat==[q['id'] for q in bank['Q'] if q['o']]+[q['id'] for q in bank['Q'] if not q['o']]
assert len(set(allbat))==1000
assert len(batches['advanced_ids'])==400 and set(batches['advanced_ids'])==set(range(600,1000))
assert len(batches['v10_ids'])==90
assert manifest['counts']['total']==1000
print('PASS IDs=1000 unique; types=560/160/280; theory=12x60; numeric=14x20; advanced=400; v10=90')
