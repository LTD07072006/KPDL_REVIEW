// Stable order for the question paper, answer sheet, key and explanations.
function paper26(index, counts) {
 const {sets,tf,extra}=finalData26
 const letters='ABCD'
 const selected=new Set()
 function part(k){
  const ids=[]
  for(let n=0;n<sets.length;n++){
   for(const id of sets[(index+n)%sets.length][k]){
    // True/false and supplemental numeric items are outside the legacy Q namespace.
    if(k!==2&&id>=0){
     if(exclusions24.some(([a,b])=>(a===id&&selected.has(b))||(b===id&&selected.has(a))))continue
     selected.add(id)
    }
    ids.push(id)
    if(ids.length===counts[k])return ids
   }
  }
  throw RangeError('Số câu vượt ngân hàng')
 }
 const numbers=part(0).map(id=>{
  const [text,key,why,table=null]=id<0?extra[-id-1]:[Q[id].q,Q[id].a,Q[id].e,Q[id].b]
  return {kind:'num',id,text,key,why,table}
 })
 const single=part(1).map((id,j)=>{
  const q=Q[id],order=[0,1,2,3]
  let seed=(id+13)*3931+(index+1)*431+j
  for(let i=3;i>0;i--){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   const k=Math.floor((i+1)*seed/4294967296)
   ;[order[k],order[i]]=[order[i],order[k]]
  }
  return {kind:'one',id,text:q.q,options:order.map(i=>q.o[i]),key:order.indexOf(q.a[0]),table:q.b,
   why:[q.idea,...order.map((k,i)=>letters[i]+'. '+q.why[k])].join('\n')}
 })
 const binary=part(2).map(id=>{
  const t=tf[id]
  return {kind:'tf',id,text:t.text,options:['Đúng','Sai'],key:t.ok?0:1,why:t.why,lesson:t.lesson}
 })
 return [...numbers,...single,...binary]
}
