const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync('dist-v23/index.html','utf8')
const read=k=>JSON.parse(html.split(k)[1].split('\n')[0])
assert(html.includes('const finalData26='),'Thi cuối kỳ chưa được tích hợp')
const d=read('const finalData26=')
const [Q]=JSON.parse(html.split('const [Q,T,S,files]=')[1].split(', $=x=>')[0])
const exclusions24=read('const exclusions24=')
const api=vm.runInNewContext(fs.readFileSync('content/v26/paper.js','utf8')+';paper26',{finalData26:d,Q,exclusions24})
assert.equal(new Set(d.tf.map(t=>t.text)).size,160)
for(let g=0;g<4;g++){
 const rows=d.tf.filter(t=>t.group===g)
 assert.equal(rows.length,40)
 assert.equal(rows.filter(t=>t.ok).length,20)
 assert(rows.every(t=>t.why.length>15&&t.lesson))
}
function checkPaper(rows,sizes){
 const used=new Set(rows.filter(r=>r.kind!=='tf'&&r.id>=0).map(r=>r.id))
 for(const [a,b] of exclusions24)assert(!(used.has(a)&&used.has(b)), 'conflict '+(a+1)+'/'+(b+1))
 for(const [i,kind] of ['num','one','tf'].entries()){
  const part=rows.filter(r=>r.kind===kind)
  assert.equal(part.length,sizes[i])
  assert.equal(new Set(part.map(q=>q.id)).size,sizes[i])
 }
}
checkPaper(api(3,[20,16,20]),[20,16,20])
const seen=new Set(), numbers=new Set(), singles=new Set()
for(let i=0;i<8;i++){
 const rows=api(i,d.counts)
 assert.equal(rows.length,47)
 assert.deepEqual(JSON.parse(JSON.stringify(rows)),JSON.parse(JSON.stringify(api(i,d.counts))))
 for(const [j,r] of rows.entries()){
  assert.equal(r.kind,j<11?'num':j<27?'one':'tf')
  if(r.kind==='one'){
   const q=Q[r.id]
   assert.equal(q.a.length,1)
   assert.equal(r.options[r.key],q.o[q.a[0]])
   assert.equal(r.why.includes(q.why[q.a[0]]),true)
   singles.add(r.id)
  }else if(r.kind==='num'){
   assert(Number.isFinite(r.key))
   numbers.add(r.id)
  }else{
   assert(!seen.has(r.id));seen.add(r.id)
   assert.equal(r.key,d.tf[r.id].ok?0:1)
  }
 }
 const counts=[0,0,0,0]
 for(const row of rows.slice(27))counts[d.tf[row.id].group]++
 assert.deepEqual(counts,[5,5,5,5])
 checkPaper(rows,d.counts)
 for(const sizes of [[1,1,1],[5,8,12],[3,4,5]])checkPaper(api(i,sizes),sizes)
 assert.deepEqual(Array.from(rows,q=>q.id),d.sets[i].flat())
 // True/false IDs use a separate namespace. Check every legacy pool size combination.
 for(let n=1;n<=22;n++)for(let m=1;m<=32;m++){
  const sizes=[n,m,40]
  checkPaper(api(i,sizes),sizes)
 }
}
assert.equal(seen.size,160)
assert.equal(numbers.size,88)
assert.equal(singles.size,128)
console.log('PASS 8 đề, 160 nhận định, 88 bài số, 128 chọn một và 5.632 cấu hình điền số và chọn một')
