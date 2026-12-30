const assert=require("node:assert/strict");
const fs=require("node:fs");
const models=Function(fs.readFileSync("content/sim/sim.js","utf8")+fs.readFileSync("content/v25/models.js","utf8")+";return sim17.models")();
function check(k,answers,regexes){
 const m=models[k];
 assert.equal(m.cases.length,3);
 m.cases.forEach((data,i)=>{
  const l=m.build(data);
  assert.equal(l.answer,answers[i]);
  assert.match(l.steps.at(-1),regexes[i]);
  for(const [,key,values] of l.controls)values.forEach((v,j)=>{
    const z=m.build(data,{[key]:j});
    assert(z.choices.includes(z.answer));
    assert.doesNotMatch(z.steps.join(""),/NaN|Infinity|undefined/);
  });
 });
 console.log("PASS",m.name,answers);
}
check(0,[2,2,2],[/SSE = 4\./,/SSE = 2\./,/SSE = 2\./]);
assert.match(models[0].build(models[0].cases[2],{b:2}).steps[1],/rỗng/);
check(1,[1,2,0],[/12<\/td><td>Nhiễu/,/6<\/td><td>Biên<\/td><td>1/,/0 cụm/]);
assert.match(models[1].build(models[1].cases[1],{order:1}).steps.at(-1),/9<\/td><td>Lõi<\/td><td>1/);
check(2,['A','B','A'],[/x = 3 \(A → B\)/,/x = 1 \(B → A\)/,/Không điểm nào/]);
for(const [i,ig,gini] of [[0,0.971,0.48],[1,0.02,0.0133],[2,0,0]]){
 const row=models[2].build(models[2].cases[i]).steps[1];
 assert(row.includes('≈ '+ig+'</p>')&&row.endsWith('≈ '+gini),row);
}
check(3,[2,1,3],[/d = 6/,/d = 2/,/d = 5/]);
for(const [method,d] of [[1,9],[2,7.5]])assert(models[3].build(models[3].cases[0],{method}).steps.at(-1).includes('d = '+d+'<'));
check(4,['A','B','B'],[/2 phiếu A/,/2 phiếu B/,/3 phiếu B/]);
check(5,[3,3,0],[/không có/,/phổ biến: ABC/,/Không còn/]);
check(6,[1,1,2],[/AUC = 1\./,/AUC = 0.875/,/AUC = 0\./]);
check(7,[0,0,5],[/lớn nhất: 0/,/lớn nhất: 0/,/lớn nhất: 5/]);
let runs=0;
for(const m of models)for(const data of m.cases){
 const controls=m.build(data).controls;
 function walk(i,p){
  if(i===controls.length){
   const z=m.build(data,p);
   assert(z.choices.includes(z.answer));
   assert.doesNotMatch(z.intro+z.steps.join(""),/NaN|Infinity|undefined/);
   runs++;
   return;
  }
  const [,key,values]=controls[i];
  values.forEach((_,j)=>walk(i+1,{...p,[key]:j}));
 }
 walk(0,{});
}
console.log("Parameter combinations",runs);

check(8,[0,0.5714,0.5714],[/≈ 0\./,/0.5714/,/0.5714/]);
check(9,[0.5,0.25,0.375],[/1.25/,/≈ 1\./,/0.75/]);
assert.equal(models[9].build(models[9].cases[0],{direction:1}).answer,0.75);
assert.equal(models[8].build(models[8].cases[0],{smooth:1}).answer,0.3453);
