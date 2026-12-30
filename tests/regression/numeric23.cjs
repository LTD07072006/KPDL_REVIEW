// Run from the repository root using the full current question bank.
const assert=require('node:assert/strict')
const fs=require('node:fs'), vm=require('node:vm')
const site=process.argv[2]||'dist-v23'
const line=fs.readFileSync(site+'/index.html','utf8').split('\n').find(x=>x.startsWith('const [Q,T'))
const bank=JSON.parse(line.slice(line.indexOf('=')+1,line.indexOf('], $=')+1))[0]
const items=bank.filter(q=>!q.o.length).sort((a,b)=>a.id-b.id)
assert.equal(items.length,450)
const code=fs.readFileSync('content/review/numeric.js','utf8')
const predict=vm.runInNewContext(code+'\nnumeric23',{Q:bank})
const probes=vm.runInNewContext(code.replace('return function numeric23','return probes; return function numeric23')+'\nnumeric23',{Q:bank})
assert.deepEqual(Object.keys(probes).map(Number),items.map(q=>q.id))
let checked=0
for(const q of items){
  for(const v of [q.a,Number(q.a.toFixed(3)),q.a+0.000499,q.a-0.000499,NaN,Infinity,-Infinity,null,undefined,'',-999999]){
    assert.equal(predict(q,v),null,q.id+' input '+v)
  }
  const rule=probes[q.id]
  for(const [wrong,text,fix] of [rule,...rule.slice(3)]){
    assert(Number.isFinite(wrong))
    assert(Math.abs(q.a-wrong)>0.001,q.id+' probe too near answer')
    for(const v of [wrong,Number(wrong.toFixed(3))]){
      const match=predict(q,v)
      assert(match?.cause.startsWith('Có thể '),q.id+' input '+v)
      assert.equal(match.evidence,text+'.')
      assert.equal(match.fix,fix)
    }
    checked++
  }
}
for(const q of bank.filter(q=>q.o.length))assert.equal(predict(q,0),null)
// Hand-derived examples independent of the diagnostic table.
const examples=[
  [360,(4+6+8+20)/4,'sinh viên'],[365,Math.sqrt(20/4),'n−1'],
  [370,3**2+4**2+2**2,'căn'],[378,(35-20)/60,'−1'],
  [387,6/12,'giỏ'],[396,1,'ngưỡng'],[405,(25+1)/36,'trừ'],
  [415,.4*.75*.5,'chia'],[431,1/2,'trọng số'],[432,14/20,'dự báo'],
  [433,(14/16+14/20)/2,'điều hòa'],[442,4+0+4,'cụm'],
  [451,Math.max(2,6,4,8),'trung bình'],[459,0,'chính'],
  [470,2/5,'mật độ'],[478,6*4+4*3,'bias'],[486,3,'tần số'],
  [495,4/7,'món'],[821,10/16,'hòa'],[998,9,'trung bình']
]
for(const [id,input,term] of examples){
  assert(predict(bank[id],input)?.fix.toLowerCase().includes(term),id+' independent check')
}
console.log('PASS',items.length,'numeric IDs,',checked,'probes,',examples.length,'hand-derived cases')
