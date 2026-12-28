const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const {diagnose23,mastery23}=vm.runInNewContext(fs.readFileSync('content/review/diagnose.js','utf8')+'\n;({diagnose23,mastery23})',{numeric23:()=>null})
const q={q:'Chọn điều SAI',o:['a','b','c','d'],a:[0,2],why:['a1','b1','c1','d1']}
const d=diagnose23(q,[1,2])
assert.equal(d.extra[0],1)
assert.equal(d.missing[0],0)
assert(d.negative)
assert.equal(diagnose23(q,[]).kind,'blank')
assert.equal(diagnose23(q,[2,0]).kind,'right')
assert.equal(diagnose23(q,null).kind,'unknown')
const n={q:'Tính tỉ lệ',o:[],a:.25}
assert.equal(diagnose23(n,'25').kind,'scale')
assert.equal(diagnose23(n,'0,25').kind,'right')
assert.equal(diagnose23(n,'0.249').kind,'number')
const rows=[0,1,2,3,4,5,6].map((id,i)=>({id,uid:'x'+id,at:Date.UTC(2026,2,1+i),independent:true,result:i===0?'wrong':'right',group:i===1?'0':String(i)}))
const test=mastery23([...rows,rows[3],{...rows[3],uid:'extra',independent:false,result:'wrong'}])
assert.equal(test.sample,6)
assert.equal(test.right,5)
assert.equal(test.days,6)
assert.equal(mastery23(rows.slice(0,3)).rate,null)
assert.equal(mastery23([{...rows[0],result:'blank'}]).sample,0)
assert.equal(mastery23([{...rows[0],independent:false}]).sample,0)
console.log('PASS mistake signals and independent mastery')

const focus=['focus/math','focus/a','focus/b','review/step'].map(s=>fs.readFileSync('content/'+s+'.js','utf8')).join('\n;')
const {sets,advice}=vm.runInNewContext(focus+'\n;({sets:[...setsA22,...setsB22],advice:stepAdvice23})')
let checks=0
for(const [j,s] of sets.entries())for(const mode of [0,1])for(let n=0;n<20;n++){
 const {steps}=s.make(n,!!mode)
 steps.forEach(([name,value,hint],i)=>{
   const msg=advice(j+1,mode,steps,i,String(value+12))
   assert(msg.includes(hint)&&!/undefined|NaN|Infinity/.test(msg))
   checks++
 })
}
const case5=sets[4].make(7,false)
assert(advice(5,0,case5.steps,1,'0,08').includes('support'))
assert(advice(5,0,case5.steps,1,'0.32').includes('8/25'))
console.log('PASS',checks,'step feedback checks')
