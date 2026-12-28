const assert=require('node:assert/strict')
const fs=require('node:fs'), vm=require('node:vm')
const read=p=>fs.readFileSync(p,'utf8')
const page=read('dist-v18/index.html')
function bank(html){
  const line=html.split('\n').find(x=>x.startsWith('const [Q,T'))
  return JSON.parse(line.slice(line.indexOf('=')+1,line.indexOf('], $=')+1))[0]
}
const Q=bank(page), initial=JSON.stringify(Q), store=new Map()
const section=(a,b)=>page.slice(page.indexOf(a),page.indexOf(b,page.indexOf(a)))
const source=section('const esc=x=>','const shuffle=a=>')+section('const type=q=>','const isLongest=')+
  section('const num=x=>','function grade(')+read('content/fixed/sets.js')+read('content/fixed/fixed.js')
let html, accept=true, warned=false, blocked=false
function load(){
  const env={Q,letters:'ABCD',screen:(id,out)=>{assert.equal(id,11);html=out},
    $:()=>({classList:{toggle(){}},setAttribute(){}}),
    localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>{if(blocked)throw Error('quota');store.set(k,v)}},
    confirm:()=>{warned=true;return accept}}
  vm.runInNewContext(source,env)
  return env.fixed19
}
let api=load()
assert.equal(api.sets.length,10)
assert.equal(JSON.stringify(api.original),JSON.stringify(bank(read('dist-v18/dm01.html'))))
const rows=[],papers=[]
for(let n=1;n<=10;n++){
  api(n)
  const {code,items}=api.sets[n-1], a=items.map(x=>(n===1?api.original:Q)[x.id])
  assert.equal(items.length,55)
  assert.equal(new Set(items.map(x=>x.id)).size,55)
  for(const [i,q] of a.entries()){
    assert.equal(q.t,items[i].topic)
    assert.equal(q.id,items[i].id)
    assert.deepEqual([...items[i].order].sort(),Array.from(q.o.keys()))
    assert(q.ref.length && (q.o.length?q.why.length===q.o.length:q.e))
  }
  const single=a.filter(q=>q.a.length===1),multi=a.filter(q=>q.a.length>1)
  const longest=q=>Math.max(...q.a.map(i=>q.o[i].length))>Math.max(...q.o.map((v,i)=>q.a.includes(i)?0:v.length))
  const ls=single.filter(longest).length,lm=multi.filter(longest).length
  const neg=a.slice(15).filter(q=>/SAI|KHÔNG|NGOẠI TRỪ/.test(q.q)).length
  const counts=Array.from({length:16},(_,i)=>a.filter(q=>q.t===i).length)
  const tail=counts.slice(13).reduce((x,y)=>x+y)
  assert(a.slice(0,15).every(q=>!q.o.length))
  assert.equal(single.length,32);assert.equal(multi.length,8);assert(counts.every(Boolean))
  if(n>1){
    assert(counts.slice(0,13).every(x=>x===3||x===4)&&counts.slice(13).every(x=>x<=3))
    assert([5,6].includes(tail)&&ls===8&&lm>=2&&lm<=6&&neg>=9&&neg<=14)
    const pairs=new Map()
    a.slice(0,15).forEach(({g},i)=>{assert(g);pairs.set(g,[...pairs.get(g)||[],i])})
    assert.equal(pairs.size,8)
    assert.equal([...pairs.values()].filter(p=>p.length===2&&p[1]===p[0]+1).length,7)
  }
  const act=(...args)=>api.action(...args)
  assert(!html.includes('fixedWhy'))
  warned=false;accept=false;act('submit');assert(warned&&!api.state.done)
  accept=true;act('submit');assert(api.state.done&&api.score()===0)
  act('reset')
  for(const q of multi){
    const i=a.indexOf(q)
    act('go',i)
    for(const v of q.a.slice(1))act('answer',v)
    assert(!api.correct(i))
  }
  act('submit');assert.equal(api.score(),0)
  act('reset')
  for(const [i,q] of a.entries()){
    act('go',i)
    if(q.o.length)for(const v of [...q.a].reverse())act('answer',v)
    else act('answer',String(q.a).replace('.',','))
    assert(!html.includes('fixedWhy'))
    if(i===20){
      act('mark')
      const state=JSON.stringify(api.state)
      api=load();api(n)
      assert.equal(JSON.stringify(api.state),state)
      assert.equal(JSON.stringify(api.sets[n-1].items),JSON.stringify(items))
    }
  }
  act('submit');assert(api.state.done&&api.score()===70)
  assert(html.includes('fixedWhy')&&html.includes('70/70'))
  act('reset');act('practice');act('answer',String(a[0].a));act('check')
  assert(html.includes('fixedWhy')&&api.correct(0))
  act('go',1);assert(!html.includes('fixedWhy'))
  blocked=true;act('mark');api(n);assert(api.state.marked[1]);blocked=false
  const steps=n===1?'—':a.slice(0,15).reduce((x,q)=>x+q.steps.length,0)
  rows.push('| '+[code,counts.join(' '),tail,ls+'/'+lm,neg,steps,'70 / 0 / 0','PASS'].join(' | ')+' |')
  papers.push({code,ids:new Set(a.map(q=>(n===1?'DM01':'Q')+q.id)),
    groups:new Set(a.map(q=>q.g).filter(Boolean)),tables:new Set(a.filter(q=>q.b).map(q=>JSON.stringify(q.b))),
    skills:new Set(a.map(q=>q.t+'-'+(!q.o.length?'num':q.a.length===1?'one':'many')))})
}
assert.equal(JSON.stringify(Q),initial)
assert.equal(new Set(papers.map(p=>JSON.stringify([...p.ids]))).size,10)
const overlap=(a,b)=>[...a].filter(v=>b.has(v)).length
const pairs=[]
for(const [i,a] of papers.entries())for(const b of papers.slice(i+1))
  pairs.push('| '+[a.code+'–'+b.code,overlap(a.ids,b.ids),i?overlap(a.groups,b.groups):'—',
    overlap(a.tables,b.tables),overlap(a.skills,b.skills)].join(' | ')+' |')
console.log('PASS 10 papers, correct 70, blank 0, partial 0, reload, quota and practice')
console.log(rows.join('\n'))
if(process.argv.includes('--report')) fs.writeFileSync('reports/v20/fixed.md',`# P16 · Đề cố định

**PASS** · Base SHA \`455a207201841088566d03d61f51042d395b6021\`

Chạy \`node tools/build/fixed19.cjs\` rồi \`node tests/regression/fixed19.cjs --report\` tại thư mục gốc. Bộ sinh dùng draw P09 trong dist-v18, seed 1916 và 120 ứng viên mỗi đề mới. Hàm chi phí ưu tiên giảm trùng ID, sau đó giảm lặp nhóm g, đưa tổng số bước giải bài số gần 45 và số câu ID từ 600 gần 22. Số bước là chỉ báo độ khó, chưa có dữ liệu thi thực tế.

Bài kiểm thử Node chạy mã giao diện trong VM với màn hình, xác nhận và localStorage giả lập. Tạo VM mới ở câu 21 để kiểm tra phục hồi trạng thái và thứ tự. Có kiểm tra cảnh báo bỏ trống, chấm từng câu, ẩn lời giải, duy trì đánh dấu khi hết dung lượng và đối chiếu Q trước sau. Mỗi đề có 55 ID riêng trong đề, 15 số, 32 chọn một, 8 chọn nhiều. DM02–DM10 đều có 7 cặp số liền nhau và 1 câu lẻ.

DM01 giữ nguyên trang gốc và nội dung 55 câu. Trang gốc xáo lựa chọn mỗi lần, bản trong bộ đề lưu một hoán vị cố định. DM01 không có mã nhóm g hay trường steps, không áp các ngưỡng P09 mới cho đề gốc.

| Đề | Số câu theo nhóm 1–16 | Ba nhóm cuối | Đúng dài nhất đơn/đa | Phủ định | Bước số | Đúng hết / trống / chọn thiếu | Tải lại |
|---|---|---|---|---|---|---|---|
${rows.join('\n')}

## Độ trùng từng cặp

Đếm giao của các tập giá trị phân biệt. ID của DM01 thuộc ngân hàng riêng. Cột g dùng mã cụm của Q, cột bảng so sánh dữ kiện bảng giống hệt. Kỹ năng được ước lượng bằng chủ đề kết hợp dạng câu, không đo trùng ý nghĩa.

| Cặp | ID | g | Bảng | Kỹ năng |
|---|---|---|---|---|
${pairs.join('\n')}
`)
