"""Run with Python 3.11 and Node, after solve.py. No external dependencies."""
import json
import subprocess
import sys
from pathlib import Path

sys.dont_write_bytecode = True
import solve as s

root = Path(__file__).resolve().parents[2]
folder = root/'audits/v15/numeric'
predictions = list(s.solve())
assert predictions == [json.loads(x) for x in (folder/'blind.jsonl').read_text(encoding='utf8').splitlines()]
bank = json.loads((root/'audits/v15/base/bank.json').read_bytes())
keys = {q['id']:q['a'] for q in bank['Q'] if not q['o']}
assert len(predictions)==len(keys)==280 and {r['id'] for r in predictions}==set(keys)

def differences(values):
    return [r['id'] for r in predictions if abs(r['independent_answer']-values[r['id']])>.000500000001]

assert not differences(keys)
for i in keys:
    assert differences({**keys,i:keys[i]+1}) == [i]
by_id = {r['id']:r for r in predictions}
records = [json.loads(line) for line in (folder/'cases.jsonl').read_text(encoding='utf8').splitlines()]
assert len(records)==280 and {r['id'] for r in records}==set(keys)
for r in records:
    run=by_id[r['id']]
    assert r['stored_answer']==keys[r['id']] and r['independent_answer']==run['independent_answer']
    assert r['test_case']==dict(formula=run['test_case'],raw=run['raw'])
    assert r['data']==run['inputs']['b'] and r['question']==run['inputs']['q']

# Hand-solvable controls for all 16 topic groups, without reading stored answers.
controls={360:7.4,369:9,378:-.5,398:2,387:.3,405:10/36,416:1/12,423:2,
          432:.875,441:3,450:2,587:3,588:3.75,591:4,490:3,494:.6}
assert {bank['Q'][i]['t'] for i in controls}==set(range(16))
for i,v in controls.items():
    assert abs(by_id[i]['raw']-v)<1e-10,(i,v,by_id[i]['raw'])
assert s.edit('ab','ba')==2 and s.G(2,2)==.5 and s.H(0,5)==0
assert s.db([0,1,2,6],1,3).core=={1} and s.post(0,1)==0
assert s.nn(1,[0,2],'AB')=='A' and s.cliques(3,'AB AC BC')==1
# Exercise the checked-in parser and grader, with a synthetic record.
js = r"""
const html=require('fs').readFileSync('index.html','utf8')
const numLine=html.match(/^const num=x=>.*$/m)[0]
const grade=html.match(/function grade\(x\)\{[^}]*\}/)[0]
const parse=new Function('Q','db',numLine+'\n'+grade+'\nreturn grade')([{o:[],a:-1}],{log:{}})
for(const [ans,ok] of [['-1',true],['-1,0',true],['-1.0005',true],['-0.9995',true],
 ['-1.000501',false],['-0.999499',false],['-100%',false],['',false],[' -1.0 ',true]]){
  const item={id:0,ans};parse(item);if(item.ok!==ok)throw Error(ans)
}
"""
subprocess.run(['node','-e',js],cwd=root,check=True)
print('PASS 280 cases, 280 mutated keys, 16 topic controls, 9 grading boundaries')
