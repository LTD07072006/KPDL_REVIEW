// Node and a synthetic bank. No writes to real browser profiles.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const src = fs.readFileSync(__dirname + '/../../content/review/sprint.js', 'utf8')
const Q = Array.from({length:240}, (_,id) => ({id,t:Math.floor(id/20),g:'g'+Math.floor(id/2),o:id%4?[1,2,3,4]:[]}))
const cold = Array.from({length:12}, (_,n) => ({
  key:(n+1)+'.1', title:'Kỹ năng '+n,
  ids:Q.filter(q=>q.t===n).map(q=>q.id),wrong:[],rate:null,sample:0
}))
const weak = cold.map((s,i)=>({...s,sample:10,rate:i===8?.2:.9,wrong:i===10?[203,206]:[]}))
function fixture(skills,storage=new Map(),block=false){
  let html,launched
  const ctx = vm.createContext({Q,esc:String,
    localStorage:{
      getItem(k){if(block)throw Error('denied'); return storage.get(k)??null},
      setItem(k,v){if(block)throw Error('denied');storage.set(k,v)}
    },
    redraw23(){html=api.render(skills)},
    practice23(ids){launched=[...ids]}
  })
  const api=vm.runInContext(src+'\n;({render:sprint23,action:sprint23Action})',ctx)
  ctx.redraw23()
  return {
    act(...a){api.action(...a)},
    html:()=>html,
    launch(index){api.action('run',index);return launched}
  }
}
for(const skills of [cold,weak]){
  const before=JSON.stringify(skills)
  const store=new Map()
  const app=fixture(skills,store)
  for(const duration of [1,3,7]){
    app.act('length',duration)
    const seen=new Set()
    const size=duration===1?9:duration===3?8:6
    const first=app.launch(0)
    for(let i=0;i<duration;i++){
      app.act('day',i)
      const a=app.launch(0),b=app.launch(1)
      assert.equal(a.length,size)
      assert.equal(b.length,size)
      const ids=a.concat(b)
      assert.equal(new Set(ids).size,ids.length)
      assert(ids.every(id=>Number.isInteger(id)&&Q[id]))
      if(i>0)assert(b.some(id=>seen.has(id)),'no spaced repeats')
      if(i===0 && skills===weak){
        assert(a.includes(203))
        assert(a.some(id=>Q[id].t===8))
      }
      if(i===0 && skills===cold)assert(new Set(ids.map(id=>Q[id].t)).size>=5)
      ids.forEach(id=>seen.add(id))
    }
    app.act('day',0)
    app.act('mark',0)
    assert.match(app.html(),/aria-pressed="true"[^>]*>✓/)
    const reopened=fixture(skills===weak?cold:weak,store)
    assert.deepEqual(reopened.launch(0),first)
    assert.match(reopened.html(),/aria-pressed="true"[^>]*>✓/)
    reopened.act('reset')
    assert.deepEqual(reopened.launch(0),first)
    reopened.act('confirm')
    assert.doesNotMatch(reopened.html(),/aria-pressed="true"[^>]*>✓/)
    assert.notDeepEqual(reopened.launch(0),first)
  }
  assert.equal(JSON.stringify(skills),before)
}
for(const raw of ['{','null','false','{"duration":999}','{"duration":3,"plans":{"3":{"days":[[123]]}}}']){
  const invalid=fixture(cold,new Map([['int3209.sprint.v23',raw]]))
  assert(invalid.launch(0).every(id=>!!Q[id]))
}
for(const n of [1,3,7]){
  const sample=fixture(cold.map((s,i)=>({...s,ids:s.ids.slice(0,2),sample:2})))
  sample.act('length',n)
  for(let day=0;day<n;day++){
    sample.act('day',day)
    const ids=sample.launch(0).concat(sample.launch(1))
    assert.equal(new Set(ids).size,ids.length)
    assert.doesNotMatch(sample.html(),/kỹ năng cần củng cố/)
  }
}
for(const [rate,expected] of [[.6,false],[.599,true],[null,false]]){
  const example=fixture(cold.map(s=>({...s,rate,sample:5})))
  assert.equal(example.html().includes('kỹ năng cần củng cố'),expected)
}
const detached=fixture(weak,new Map(),true)
detached.act('length',7)
detached.act('day',2)
assert.match(detached.html(),/tab này/)
assert.equal(detached.launch(1).length,6)
const tiny=fixture([{...cold[0],ids:[0,1,2]}])
assert.deepEqual(tiny.launch(0).sort(),[0,1,2])
assert.match(fixture([]).html(),/Chưa có/)
console.log('PASS sprint 1/3/7 days × cold/weak, repeats, priorities, persistence, reset, malformed storage, blocked storage, small bank')
