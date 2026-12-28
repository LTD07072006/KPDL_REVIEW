const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const read = name => fs.readFileSync(path.resolve(__dirname,'../..',name),'utf8')
const [Q,T] = JSON.parse(read('dist-v18/index.html').split('const [Q,T,S,files]=')[1].split(', $=x')[0])
let html, launched, due=[]
const ctx = vm.createContext({
  Q,T,lessons:['Mở đầu'],thUnits:[{id:'1.1',g:1}],lessonTitle:i=>'Bài '+(i+1),
  version18:()=> 'v', weight:q=>q.o.length ? 1 : 2,
  study18:{events:[]}, db:{log:{}}, due18:()=>due,
  start:(a,b)=>{ launched=[a,b] },
  btn:(name,fn)=>'<button onclick="'+fn+'">'+name+'</button>', esc:String,
  screen:(p,h)=>{assert.equal(p,8);html=h}
})
const api=vm.runInContext(read('content/study/stats.js')+'\nanalytics18',ctx)
let seq=0
const event=(id,result,extra={})=>({
  uid:String(++seq), at:seq, skill:Q[id].t, id, mode:'practice', version:'v',
  result, ms:1000, independent:true, viewed:false, ...extra
})
function run(events,log={},dueIds=[]) {
  due=dueIds
  ctx.study18.events=events
  ctx.db.log=log
  const before=JSON.stringify([events,log,due])
  ctx.stats18(1)
  const {items,skills}=api.propose(api.current(events),log,due)
  assert.equal(items.length,15)
  assert.equal(new Set(items.map(i=>i.q.id)).size,15)
  vm.runInContext(html.match(/onclick="(start\([^"]+)"/)[1],ctx)
  assert.equal(launched[1],false)
  assert.ok(items.every((x,i)=>x.q===launched[0][i]))
  assert.equal(JSON.stringify([events,log,due]),before)
  const s=api.summarize(api.current(events).filter(e=>e.mode==='practice'))
  return {items,skills,s}
}

// 1. New learner
const fresh=run([])
assert.equal(fresh.s.distinct,0)
assert.equal(new Set(fresh.items.map(x=>x.q.t)).size,15)
assert.match(html,/Chưa đủ dữ liệu \(0\/0\)/)
assert.ok(fresh.items.every(x=>x.label.includes('chưa gặp') || x.label==='Chưa gặp'))

// 2. One question, out of order. Two misses then ten correct repeats.
const many=[event(0,'wrong',{viewed:true}),event(0,'wrong'),
  ...Array.from({length:10},()=>event(0,'right'))].reverse()
const {s:repeat}=run(many)
assert.deepEqual([repeat.distinct,repeat.right,repeat.rate,repeat.retries,repeat.retryRight,
  repeat.repeated.join(),repeat.viewed,repeat.ms],[1,0,null,11,10,'0',1,12000])
assert.match(html,/Sai lặp · #1/)

// 3. One lesson. First five wrong and one right. Due IDs also qualify as weak.
const lesson=Array.from({length:6},(_,i)=>event(i,i===5?'right':'wrong'))
const single=run(lesson,{},[0,0,1,2,3,4])
assert.equal(single.s.rate,1/6)
assert.match(html,/Bài 2.*1\/6 điểm/)
for(const [label,n] of [['Kỹ năng yếu',7],['Cần ôn',5],['Chưa gặp',3]]) {
  assert.equal(single.items.filter(x=>x.label===label).length,n)
}
assert.ok(single.items.filter(x=>x.label==='Kỹ năng yếu').every(x=>x.q.t===0))
assert.ok(run(lesson).items.every(x=>x.q.id>=5))

// 4. A first blank stays blank even after a correct retry.
const blank=run([event(0,'blank'),event(1,'blank'),event(0,'right')])
assert.deepEqual([blank.s.sample,blank.s.errors,blank.s.blanks,blank.s.firstBlank,blank.s.rate,
  blank.s.points,blank.s.possible,blank.skills.size],[0,0,2,2,null,0,2,0])
assert.ok(blank.items.every(x=>x.q.id>=2))

// Legacy summaries, obsolete versions, mode isolation, no new items left.
const mixed=run([event(0,'right',{mode:'exam'}),event(0,'wrong',{mode:'card'}),
  event(0,'wrong',{mode:'self',version:'lesson1'}),event(2,'wrong',{version:'old'})],{0:true,1:false})
assert.equal(mixed.s.distinct,0)
assert.match(html,/1 câu chỉ có kết quả cuối/)
assert.ok(mixed.items.every(x=>x.q.id>=2))
ctx.stats18()
assert.match(html,/Chưa đủ dữ liệu \(1\/1\)/)
ctx.stats18(2)
assert.match(html,/Chưa đủ dữ liệu \(0\/1\)/)
const old=run([],Object.fromEntries(Q.map(q=>[q.id,true])))
assert.ok(old.items.every(x=>x.label==='Bù · ôn lại'))
const num=Q.find(q=>!q.o.length)
assert.equal(run([event(num.id,'right')]).s.points,2)
console.log('PASS P13 · new, repeats, one lesson, blanks, legacy, versions, modes and practice launch')
