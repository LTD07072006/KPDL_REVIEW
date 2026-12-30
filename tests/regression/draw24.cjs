// Execute the shipped picker, with fresh storage for each seed and mode.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const html=fs.readFileSync('dist-v23/index.html','utf8')
const section=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i); assert(i>=0&&j>i,a);return html.slice(i,j)}
const [Q,T]=JSON.parse(section('const [Q,T,S,files]=',', $=x=>').slice('const [Q,T,S,files]='.length))
assert.equal(Q.length,1350)
const type=q=>q.o.length===0?2:q.a.length>1?1:0
const long=q=>Math.max(...q.a.map(i=>q.o[i].length))>Math.max(...q.o.map((x,i)=>q.a.includes(i)?0:x.length))
const report=[]
const picker=section('const shuffle=a=>','let db=')+section('const topics=T.map','function room(')
const conflicts=JSON.parse(fs.readFileSync('reports/v24/duplicates24.json')).conflicts
const stats=a=>{a.sort((a,b)=>a-b);return [a[0],(a[Math.floor(a.length/2)]+a[Math.floor((a.length-1)/2)])/2,a.at(-1)]}
for(const seed of [3209,3210,3211])for(const hard of [false,true]){
 const pool=Q.filter(q=>hard?q.id>=600&&q.id<1000:q.id<1250)
 const db={usage:{},last:[]}
 const env={Q,T,db,randomSeed:seed}
 const api=vm.runInNewContext('Math.random=()=>((randomSeed=Math.imul(randomSeed,1664525)+1013904223>>>0)/4294967296);\n'+picker+';({draw,byTopic,preflight24,drawStats24})',env)
 const broken=api.byTopic.map(g=>g.map(list=>list.slice()))
 broken[1][1]=[]
 assert.throws(()=>api.preflight24(broken),/2/)
 const levels=[],negative=[],overlaps=[],families=[]
 for(let i=0;i<330;i++){
  const a=api.draw(hard), ids=new Set(a.map(q=>q.id))
  assert(a.some(q=>q.level===3))
  assert.equal(a.length,55);assert.equal(ids.size,55)
  assert(a.every(q=>pool.includes(q)))
  assert(a.slice(0,15).every(q=>type(q)===2))
  const singles=a.filter(q=>type(q)===0),multi=a.filter(q=>type(q)===1)
  assert.equal(singles.length,32);assert.equal(multi.length,8)
  assert.equal(singles.filter(long).length,8)
  assert([2,3,4,5,6].includes(multi.filter(long).length))
  const groups=new Map()
  a.slice(0,15).forEach((q,k)=>groups.set(q.g,[...(groups.get(q.g)||[]),k]))
  assert.equal(groups.size,8)
  assert.equal([...groups.values()].filter(v=>v.length===2&&v[1]===v[0]+1).length,7)
  const counts=T.map((_,t)=>a.filter(q=>q.t===t).length)
  assert(counts.slice(0,13).every(n=>n===3||n===4))
  assert(counts.slice(13).every(n=>n>=1&&n<=3)&&[5,6].includes(counts.slice(13).reduce((x,y)=>x+y)))
  const n=a.slice(15).filter(q=>/SAI|KHÔNG|NGOẠI TRỪ/.test(q.q)).length
  assert(n>=9&&n<=14);negative.push(n)
  assert(!conflicts.some(([u,v])=>ids.has(u)&&ids.has(v)))
  levels.push(a.filter(q=>q.level===3).length)
  if(i){
   overlaps.push(db.last.filter(id=>ids.has(id)).length)
   const last=new Set(db.last.map(id=>Q[id].family))
   families.push(new Set(a.map(q=>q.family).filter(f=>last.has(f))).size)
  }
  db.last=[...ids];db.round++
  for(const id of ids)db.usage[id]=(db.usage[id]||0)+1
 }
 const missing=pool.filter(q=>!db.usage[q.id]).map(q=>q.id+1)
 const row={seed,hard,missing,overlap:stats(overlaps),familyOverlap:stats(families),level3:stats(levels),
  negative:stats(negative),retries:api.drawStats24.retries,topics:T.map((_,t)=>stats(pool.filter(q=>q.t===t).map(q=>db.usage[q.id]||0)))}
 console.log(JSON.stringify({...row,topics:undefined}))
 report.push(row)
}
assert(report.every(r=>!r.missing.length&&r.overlap[2]===0))
fs.writeFileSync('reports/v25/draws.json',JSON.stringify(report,null,2)+'\n')
