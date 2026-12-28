const fs = require('node:fs'), assert = require('node:assert/strict'), vm = require('node:vm')
const read = file => fs.readFileSync('content/focus/'+file,'utf8')
const {parse, matches, sets} = vm.runInNewContext(['math.js','a.js','b.js'].map(read).join('\n;\n')+
 '\n;({parse:number22,matches:matches22,sets:[...setsA22,...setsB22]})')
for (const bad of ['', ' ', 'Infinity','1/0','1/0.0','0/0','2+3','1,2.3','0x10','1e3','12a','--3','%','1//2','9'.repeat(500)])
 assert.equal(parse(bad),null,bad)
for(const [raw,value] of [[' −1,25 ',-1.25],['1 / 4',0.25],['75%',.75],['.5',.5],['0',0],['-3/4',-.75]])
 assert.equal(parse(raw),value,raw)
assert(!matches('',0))
assert(matches('0,333',1/3))
assert(!matches('0.334',1/3))
assert(matches('0.0005',0))
assert(!matches('0.00051',0))
assert.equal(sets.length,12)
const distinct=new Set()
let total=0
for (const set of sets){
 for (const field of ['title','lesson','cue','formula','pitfall']) assert(set[field]?.trim(),field)
 for(const inverse of [false,true]) for(let n=0;n<20;n++){
  const row=set.make(n,inverse)
  assert.deepEqual(row,set.make(n,inverse))
  assert(row.given.trim() && !distinct.has(row.given),row.given)
  distinct.add(row.given)
  assert(row.steps.length>=3)
  for(const [label,value,hint,explain] of row.steps){
   assert(label.trim() && hint.trim() && explain.trim())
   assert(!/undefined|NaN|Infinity/.test([label,hint,explain,row.given].join(' ')))
   assert(Number.isFinite(value) && matches(value.toFixed(3),value),set.title+' '+value)
   assert(!matches(String(value+1),value))
   total++
  }
 }
}
console.log('PASS',distinct.size,'problems',total,'steps')

// Independently worked reference cases, n=0, forward then inverse.
const sampleKeys=[
 [[68,17,18],[90,68,22]],
 [[40,8,.2],[8,40,55]],
 [[9,16,5],[25,16,6]],
 [[24,5,5,.96],[25,24,12,3]],
 [[.06,.3,.2,1.5],[6,.2,20]],
 [[10,2,2,19,2,10],[19,8,2,3]],
 [[1,6,3.5],[14,10,6]],
 [[3,4,.25],[4,3,4]],
 [[140/289,10/36,36/121,163/561,140/289-163/561],[36/121,10/36,5/6,5]],
 [[5/11,3/55,1/22,6/11],[1/22,3/55,.4,4]],
 [[3,.8,12/17,.75],[.8,12,3,5]],
 [[1.261859507,2.761859507,9.023719014,.306066656],[9.023719014,2.761859507,1.261859507,2]]
]
for(const [j,s] of sets.entries()){
 const chapter=JSON.parse(read('chapters.json'))[Number(s.lesson.split('.')[0])-1]
 assert(chapter,s.lesson)
 for (const [m,expected] of sampleKeys[j].entries()){
  const {steps}=s.make(0,!!m)
  assert.equal(steps.length,expected.length,s.title)
  expected.forEach((x,i)=>assert(Math.abs(steps[i][1]-x)<1e-7,s.title+' '+m+' '+i))
 }
}
console.log('PASS 24 worked cases')
