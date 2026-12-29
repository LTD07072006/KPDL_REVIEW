const metadata24=/*META*/
Q.forEach((q,i)=>{[q.level,q.family,q.advanced24]=metadata24[i]})
const level24=q=>['','Cơ bản','Vận dụng','Suy luận'][q.level]
const advancedTopics=byTopic.map(groups=>groups.map(list=>list.filter(q=>q.advanced24)))
const exclusions24=/*EXCLUDE*/
const drawStats24={retries:0}
function preflight24(pool){
 for(const t of topics){
  const [single,multi,numeric]=pool[t]
  const fail=why=>{throw Error('Nhóm '+(t+1)+' · '+T[t]+': '+why)}
  if(!numeric.some((q,i)=>numeric.some((z,j)=>i!==j&&z.g===q.g)))fail('thiếu cặp bài số')
  if(![true,false].every(v=>multi.some(q=>long(q)===v)))fail('thiếu biến thể chọn nhiều')
  for(const omit of [null,...multi]){
   const available=single.filter(q=>q.g!==omit?.g)
   const big=available.find(long)
   const short=new Set(available.filter(q=>!long(q)).map(q=>q.g))
   if(!big||short.size<(t<13?4:1))fail('thiếu nhóm chọn một độc lập')
  }
 }
}
function valid24(a,hard){
 const ids=new Set(a.map(q=>q.id))
 if(ids.size!==55||a.length!==55||hard&&a.some(q=>!q.advanced24))return false
 if(exclusions24.some(([u,v])=>ids.has(u)&&ids.has(v)))return false
 const groups=new Map()
 for(let i=0;i<15;i++){
  const q=a[i]
  if(q.o.length||!q.g)return false
  const prev=groups.get(q.g)
  if(prev!==undefined&&prev!==i-1)return false
  groups.set(q.g,prev===undefined?i:-1)
 }
 if(groups.size!==8)return false
 const counts=topics.map(()=>0)
 for(const q of a)counts[q.t]++
 const tail=counts.slice(13)
 if(counts.slice(0,13).some(n=>n<3||n>4)||tail.some(n=>n<1||n>3)||![5,6].includes(tail.reduce((x,y)=>x+y)))return false
 const single=a.filter(q=>type(q)===0),multi=a.filter(q=>type(q)===1)
 const n=a.slice(15).filter(q=>/SAI|KHÔNG|NGOẠI TRỪ/.test(q.q)).length
 return single.length===32&&multi.length===8&&single.filter(long).length===8&&
  [2,3,4,5,6].includes(multi.filter(long).length)&&n>=9&&n<=14
}
function draw(hard=false){
 const pool=hard?advancedTopics:byTopic
 preflight24(pool)
 const last=new Set(db.last||[])
 // Prefer unused IDs and methods. Retry ties without accepting malformed papers.
 for(let attempt=0;attempt<40;attempt++){
  const a=candidate24(hard,attempt)
  if(valid24(a,hard)&&!a.some(q=>last.has(q.id))&&a.some(q=>q.level===3))return a
  drawStats24.retries++
 }
 throw Error('Không tìm được đề đủ điều kiện sau 40 lượt. Vui lòng thử lại.')
}
