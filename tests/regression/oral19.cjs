const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync('dist-v18/index.html','utf8')
const thBook=JSON.parse(html.split('const thBook=')[1].split(',thFigs=')[0])
const files=JSON.parse(html.split('const [Q,T,S,files]=')[1].split(', $=x=>')[0])[3]
const src=fs.readFileSync('content/oral/oral.js','utf8')
const key='int3209.oral19.v1', store=new Map([['int3209.quiz.v18','unchanged']])
const nodes={oralStatus19:{},oralWeak19:{}}
function boot(blocked=false){
 const env={thBook,files,esc:String,$:id=>nodes[id],screen:(p,h)=>{assert.equal(p,12);env.html=h},
  localStorage:{getItem:k=>store.get(k),setItem(k,v){assert.ok(k.startsWith(key+"."));if(blocked)throw Error('quota');store.set(k,v)}}}
 vm.runInNewContext(src+'\nthis.data=oral19Data',env)
 return env
}
const e=boot(),data=e.data
assert.equal(data.length,24)
assert.deepEqual([...new Set(data.map(x=>x.category))].map(g=>data.filter(x=>x.category===g).length),[6,6,6,6])
for(const field of ['title','opening','why','changedAssumption','counterexample','modelAnswer','lesson']){
 assert.equal(new Set(data.map(d=>d[field])).size,24,field)
}
for(const [i,d] of data.entries()){
 assert.equal(d.id,i+1)
 assert.ok(d.hints.length===2&&d.requiredIdeas.length===3)
 assert.ok([...d.hints,...d.requiredIdeas].every(t=>t.trim().length>4))
 const [,g,n]=d.lesson.match(/^#ly-thuyet\/(\d+)\/(\d+)$/)
 assert.equal(thBook[g][n-1],d.source)
 assert.ok(d.source.refs.length>0&&d.source.refs.every(([j,p])=>files[j]&&p))
 e.oral19(i)
 for(const s of [d.opening,d.why,d.changedAssumption,d.counterexample,...d.hints,...d.requiredIdeas,d.modelAnswer,d.lesson,d.source.title]) assert.ok(e.html.includes(s),s)
 assert.ok(e.html.includes('href="#van-dap/'+d.id+'" aria-current="page"'))
 assert.equal((e.html.match(/type="radio"/g)||[]).length,4)
 for(let v=0;v<=3;v++){
  assert.ok(e.oral19Rate(d.id,v))
  assert.equal(nodes.oralWeak19.innerHTML.includes('href="#van-dap/'+d.id+'"'),v<2)
 }
 e.oral19Rate(d.id,i%4)
}
const fresh=boot()
for(let i=0;i<24;i++){
 fresh.oral19(i)
 assert.match(fresh.html,new RegExp('value="'+i%4+'"[^>]*checked'))
}
assert.equal(store.get('int3209.quiz.v18'),'unchanged')
for(const [i,v] of [[0,0],[25,1],[1,4],[1,-1],[1,1.5],[1,null]])assert.equal(e.oral19Rate(i,v),false)
store.set(key,'{broken')
const denied=boot(true)
denied.oral19()
assert.equal(denied.oral19Rate(1,0),false)
denied.oral19()
assert.match(denied.html,/0\/3.*tab/)
assert.equal(store.get(key),'{broken')
// Independent boundary calculations for changed assumptions.
const sse=centers=>[0,4,7].reduce((sum,x)=>sum+Math.min(...centers.map(c=>(x-c)**2)),0)
assert.equal(sse([0,5.5]),4.5)
assert.equal(sse([2,7]),8)
assert.match(data[6].modelAnswer,/4,5.*8.*toàn cục/)
assert.deepEqual([0,1,2,5].map(x=>[0,1,2,5].filter(y=>Math.abs(x-y)<=1).length),[2,3,2,1])
assert.match(data[9].modelAnswer,/2, 3, 2, 1.*nhiễu/)
assert.match(data[17].modelAnswer,/không xác định.*95%.*98%/)
assert.match(data[19].modelAnswer,/−2.*0,5 lên 2/)
assert.match(data[23].modelAnswer,/0,75, 1.*0, 4/)
console.log('PASS 24 oral chains, 4 groups, lesson and PDF targets, persistence, weak links, quota, edge cases')
