const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync('dist-v23/index.html','utf8')
const read=k=>JSON.parse(html.split(k)[1].split('\n')[0])
assert(html.includes('const finalData26='),'Thi cuối kỳ chưa được tích hợp')
const d=read('const finalData26=')
const [Q]=JSON.parse(html.split('const [Q,T,S,files]=')[1].split(', $=x=>')[0])
const exclusions24=read('const exclusions24=')
const api=vm.runInNewContext(fs.readFileSync('content/v26/paper.js','utf8')+';paper26',{finalData26:d,Q,exclusions24})

assert.deepEqual(d.counts,[11,19,24])
assert.equal(d.tf.length,192)
assert.equal(new Set(d.tf.map(t=>t.text)).size,192)
for(let g=0;g<4;g++){
 const rows=d.tf.filter(t=>t.group===g)
 assert.equal(rows.length,40)
 assert.equal(rows.filter(t=>t.ok).length,20)
 assert(rows.every(t=>t.why.length>15&&t.lesson))
}
const ext=d.tf.filter(t=>t.group===4)
assert.equal(ext.length,32)
assert.equal(ext.filter(t=>t.ok).length,16)
for(let s=0;s<4;s++){
 const block=ext.slice(s*8,(s+1)*8)
 assert.equal(block.filter(t=>t.ok).length,4,'extended sub-block '+s)
 assert(block.every(t=>t.why.length>15&&t.lesson&&!/[<>`]/.test(t.text)&&!/[<>`]/.test(t.why)))
}

assert.equal(d.extra.length,24)
for(let idx=0;idx<d.extra.length;idx++){
 const item=d.extra[idx]
 assert(item.length===3||item.length===4)
 assert(item[0].length>15&&Number.isFinite(item[1])&&item[2].length>15)
 const id=-(idx+1)
 if([-18,-19,-20,-23,-24].includes(id)){
  assert(Array.isArray(item[3])&&item[3].length>=3,'missing table for '+id)
  assert(item[3].every(r=>Array.isArray(r)&&r.length===item[3][0].length))
 }
}

// Ensure final.js never writes to or references legacy storage/globals.
const finalJs=fs.readFileSync('content/v26/final.js','utf8')
for(const forbidden of ['int3209.quiz.','int3209.fixed19.','int3209.study.','int3209.focus22.','int3209.review23.','int3209.sprint.','db.log','db.history','db.session','study18.events','fixed19']){
 assert(!finalJs.includes(forbidden),'forbidden reference in final.js: '+forbidden)
}

function checkPaper(rows,sizes,checkGroup=false){
 const used=new Set(rows.filter(r=>r.kind!=='tf'&&r.id>=0).map(r=>r.id))
 for(const [a,b] of exclusions24)assert(!(used.has(a)&&used.has(b)),'conflict '+(a+1)+'/'+(b+1))
 if(checkGroup){
  const gs=rows.filter(r=>r.kind!=='tf'&&r.id>=0).map(r=>Q[r.id].g)
  assert.equal(new Set(gs).size,gs.length,'duplicate g inside paper')
 }
 for(const [i,kind] of ['num','one','tf'].entries()){
  const part=rows.filter(r=>r.kind===kind)
  assert.equal(part.length,sizes[i])
  assert.equal(new Set(part.map(q=>q.id)).size,sizes[i])
 }
}

checkPaper(api(3,[20,19,24]),[20,19,24])
const seen=new Set(), numbers=new Set(), singles=new Set(), newExtra=new Set()
for(let i=0;i<8;i++){
 const rows=api(i,d.counts)
 assert.equal(rows.length,54)
 assert.deepEqual(JSON.parse(JSON.stringify(rows)),JSON.parse(JSON.stringify(api(i,d.counts))))
 let paperNewExtra=0
 for(const [j,r] of rows.entries()){
  assert.equal(r.kind,j<11?'num':j<30?'one':'tf')
  if(r.kind==='one'){
   const q=Q[r.id]
   assert.equal(q.a.length,1)
   assert.equal(q.o.length,4)
   assert(!q.image)
   assert.equal(r.options[r.key],q.o[q.a[0]])
   assert.equal(r.why.includes(q.why[q.a[0]]),true)
   singles.add(r.id)
  }else if(r.kind==='num'){
   assert(Number.isFinite(r.key))
   if([-18,-19,-20,-23,-24].includes(r.id))assert(Array.isArray(r.table)&&r.table.length>=3)
   if(r.id<=-9&&r.id>=-24){newExtra.add(r.id);paperNewExtra++}
   numbers.add(r.id)
  }else{
   assert(!seen.has(r.id));seen.add(r.id)
   assert.equal(r.key,d.tf[r.id].ok?0:1)
  }
 }
 assert.equal(paperNewExtra,2,'paper '+(i+1)+' should have 2 new EXTRA items')
 const gCounts=[0,0,0,0,0]
 const subBlocks=new Set()
 for(const row of rows.slice(30)){
  gCounts[d.tf[row.id].group]++
  if(row.id>=160)subBlocks.add(Math.floor((row.id-160)/8))
 }
 assert.deepEqual(gCounts,[5,5,5,5,4])
 assert.equal(subBlocks.size,4,'paper '+(i+1)+' missing extended T/F sub-block')
 checkPaper(rows,d.counts,true)
 for(const sizes of [[1,1,1],[5,8,12],[3,4,5],[22,38,48]])checkPaper(api(i,sizes),sizes)
 assert.deepEqual(Array.from(rows,q=>q.id),d.sets[i].flat())
 // Check every legacy pool size combination across [1..22] x [1..38].
 for(let n=1;n<=22;n++)for(let m=1;m<=38;m++){
  const sizes=[n,m,48]
  checkPaper(api(i,sizes),sizes)
 }
}
assert.equal(seen.size,192)
assert.equal(numbers.size,88)
assert.equal(singles.size,152)
assert.equal(newExtra.size,16)
console.log('PASS 8 đề, 192 nhận định (5 nhóm), 88 bài số (24 EXTRA), 152 chọn một và 6.688 cấu hình tùy chỉnh')
