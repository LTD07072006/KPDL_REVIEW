const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const uuid=require('node:crypto').randomUUID
const src=fs.readFileSync('content/study/schedule.js','utf8')
const data=new Map(),key='study'
let fail
function boot(study18={events:[],stars:[]}){
 const env={study18,studyKey18:key,Q:Array.from({length:10},(_,id)=>({id,t:0})),
  version18:()=>'v14',thUnits:[{g:1,n:1}],localStorage:{
   setItem(k,v){if(k===fail)throw Error('quota');data.set(k,v)}
  }}
 vm.runInNewContext(src+'\n;Object.assign(this,{plan18,due18,cardDue18,canAdvance18,export18,merge18,preview18})',env)
 return env
}
const time=(d,h=0)=>new Date(2026,2,7+d,h).getTime()
const event=(n=0,over={})=>({uid:uuid(),mode:'exam',id:0,version:'v14',skill:0,result:'right',at:time(n,23),independent:true,viewed:false,ms:1200,...over})
for(const zone of ['Asia/Ho_Chi_Minh','America/New_York']){
 process.env.TZ=zone
 const e=boot()
 let n=0,step=0
 for(const gap of [1,3,7,14,30,30]){
  const a=event(n)
  e.study18.events.push(a,a)
  const row=e.plan18(a.at)[0]
  assert.equal(row.step,Math.min(5,++step))
  assert.equal(row.lastIndependent,a.at)
  assert.equal(e.canAdvance18('practice',0,'v14',a.at),false)
  assert.equal(e.canAdvance18('practice',0,'v14',time(n+1)),true)
  n+=gap
  assert.equal(e.due18(time(n-1,23)).length,0)
  assert.equal(e.due18(time(n))[0],0)
  assert.equal(e.due18(time(n+5))[0],0)
 }
 const a=event(n,{result:'wrong',viewed:true})
 e.study18.events.push(a,event(n,{independent:false}))
 assert.equal(e.plan18(a.at)[0].step,0)
 assert.equal(e.due18(a.at).length,0)
 assert.equal(e.canAdvance18('practice',0,'v14',a.at),false)
 for(let id=1;id<=3;id++){
  e.study18.events.push(event(n,{id}))
  assert.equal(e.due18(a.at).length,id===3?1:0)
 }
 e.study18.events.push(event(n,{mode:'card',version:'card1'}),event(n,{mode:'self',version:'lesson1'}))
 e.study18.stars.push(1)
 const json=e.export18(),fresh=boot()
 assert.equal(fresh.preview18(json).duplicates,6)
 assert.equal(fresh.study18.events.length,0)
 fresh.merge18(json)
 assert.equal(fresh.merge18(json).added,0)
 assert.equal(JSON.parse(data.get(key+'.beforeImport')).events.length,0)
 const resumed=boot(JSON.parse(data.get(key)))
 assert.equal(resumed.study18.stars[0],1)
 assert.equal(resumed.cardDue18(time(n+1))[0],0)
 assert.equal(resumed.plan18(time(n+1)).length,6)
 console.log('PASS',zone,'calendar, retries, duplicates, offline restore')
}
const e=boot(),a=event()
const file=(events,extras={})=>JSON.stringify({schema:'INT3209.study',version:1,events,stars:[],...extras})
assert.equal(e.merge18(file([event(0,{id:99}),event(0,{version:'v13'})])).old,2)
e.merge18(file([a]))
assert.equal(e.merge18(file([{...a,viewed:true}])).updated,1)
assert.equal(e.merge18(file([a])).updated,0)
const before=e.export18()
for(const bad of ['{','null','<script>',file([a],{version:2}),file([a],{stars:[45]}),file([a],{db:{}}),
 ...[{result:'wrong'},{uid:'bad'},{mode:'<script>'},{version:'alert()'},{ms:-1},{at:1.5},{extra:1},{skill:10},{viewed:'true'}].map(x=>file([event(),{...a,...x}]))]){
 assert.throws(()=>e.merge18(bad))
 assert.equal(e.export18(),before)
}
for(fail of [key+'.beforeImport',key]){
 const saved=data.get(key)
 assert.throws(()=>e.merge18(file([event()])))
 assert.equal(e.export18(),before)
 assert.equal(data.get(key),saved)
}
console.log('PASS old IDs, updated solution flags, invalid files, conflicts, quota errors')
