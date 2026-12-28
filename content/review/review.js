// Keep answer evidence outside the strict V18 export schema. Only graded responses enter this notebook.
const notes23=(()=>{
 const prefix='int3209.review23.', memory=new Map()
 let failed=false
 function read(key){
   if(memory.has(key))return memory.get(key)
   try{return JSON.parse(localStorage.getItem(prefix+key))}catch{return null}
 }
 function save(key,data){
   try{localStorage.setItem(prefix+key,JSON.stringify(data));memory.delete(key)}
   catch{memory.set(key,data);failed=true}
 }
 function valid(q,a){
   return q.o.length?Array.isArray(a)&&a.length<=q.o.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<q.o.length):
     typeof a==='string'&&a.length<=100&&(!a.trim()||Number.isFinite(num(a)))
 }
 function capture(x){
   if(x.ok===false&&filled(x)&&valid(Q[x.id],x.ans))save('q'+x.id,{uid:x.uid18,ans:x.ans})
 }
 function fixed(state,paper){
   if(!state.done)return
   save(paper.code,{at:Date.now(),version:paper.version,answers:state.answers})
 }
 function bank(){
   const seen=new Set(), rows=[]
   for(const e of analytics18.current(study18.events)){
     if(e.mode==='self'||seen.has(e.uid)||!Number.isInteger(e.id)||!['wrong','blank','right'].includes(e.result))continue
     seen.add(e.uid)
     const q=Q[e.id]
     rows.push({id:q.id,uid:e.uid,at:e.at,independent:e.independent===true,result:e.result,
       group:!q.o.length&&q.g?'table'+q.g:'q'+q.id,q,key:'q'+q.id,source:'#'+(q.id+1)})
   }
   return rows
 }
 function papers(){
   const rows=[]
   for(const [index,paper] of fixed19.sets.entries()){
     const snapshot=read(paper.code)
     if(snapshot?.version!==paper.version||!Number.isFinite(snapshot.at)||!Array.isArray(snapshot.answers)||snapshot.answers.length!==55)continue
     paper.items.forEach(({id},i)=>{
       const q=(index?Q:fixed19.original)[id],ans=snapshot.answers[i]
       if(!valid(q,ans))return
       const d=diagnose23(q,ans,index===0)
       rows.push({q,id,ans,original:index===0,key:paper.code+'-'+i,at:snapshot.at,
         result:d.kind==='right'||d.kind==='blank'?d.kind:'wrong',source:paper.code+' · Câu '+(i+1)})
     })
   }
   return rows
 }
 function errors(rows){
   const all=new Map()
   for(const e of rows){
     if(e.result==='blank'&&all.get(e.key)?.result==='wrong'&&!all.get(e.key).corrected)continue
     if(e.result==='right'){
       if(all.has(e.key))all.get(e.key).corrected=true
       continue
     }
     const old=all.get(e.key)
     all.set(e.key,{...e,count:(old?.count||0)+(e.result==='wrong'?1:0)})
   }
   return [...all.values()].sort((a,b)=>b.at-a.at).map(e=>{
     const saved=e.uid?read('q'+e.id):null
     const ans=e.result==='blank'?(e.q.o.length?[]:''):e.uid?
       (saved?.uid===e.uid&&valid(e.q,saved.ans)?saved.ans:null):e.ans
     return {...e,ans,d:diagnose23(e.q,ans,e.original)}
   })
 }
 return {read,save,capture,fixed,bank,papers,errors,get failed(){return failed}}
})()

const skillTitle23=key=>({
 '2.4':'Tần số, histogram và trung bình có trọng số',
 '2.3':'Vị trí, độ phân tán và biểu đồ hộp',
 '6.8':'Ma trận nhầm lẫn và các độ đo phân lớp',
 '6.3':'Độ hỗn tạp và lựa chọn phép chia',
 '9.2':'Lọc cộng tác và dự báo điểm'
})[key]||thUnits.find(u=>u.id===key).unit.title
const skillIndex23=new Map()
for(const q of Q){
 const key=target17(q).L
 if(!skillIndex23.has(key))skillIndex23.set(key,{key,title:skillTitle23(key),ids:[]})
 skillIndex23.get(key).ids.push(q.id)
}
function skills23(rows=notes23.bank(),papers=notes23.papers()){
 const lists=new Map()
 for(const e of rows){
   const key=target17(e.q).L
   if(!lists.has(key))lists.set(key,[])
   lists.get(key).push(e)
 }
 const last=new Map()
 for(const e of [...rows,...papers].sort((a,b)=>a.at-b.at))if(!e.original&&e.result!=='blank')last.set(e.id,e)
 return [...skillIndex23.values()].map(skill=>{
   const history=lists.get(skill.key)||[]
   const wrong=skill.ids.filter(id=>last.get(id)?.result==='wrong')
   return {...skill,...mastery23(history),wrong,attempts:history.length}
 }).sort((a,b)=>b.wrong.length-a.wrong.length||(a.rate??2)-(b.rate??2)||b.sample-a.sample)
}
function practice23(ids){
 const list=[...new Set(ids)].filter(i=>Number.isInteger(i)&&Q[i])
 if(list.length)start(list.map(i=>Q[i]),false)
}
function train23(key,except=-1){
 const skill=skillIndex23.get(key)
 if(!skill)return
 const seen=new Set(notes23.bank().map(e=>e.id))
 const pool=skill.ids.filter(id=>id!==except&&(!Q[except]?.g||Q[except].g!==Q[id].g))
 const choices=pool.length?pool:skill.ids.filter(id=>id!==except)
 practice23(choices.sort((a,b)=>Number(seen.has(a))-Number(seen.has(b))).slice(0,3))
}
const causes23=['Chưa xác định','Nhầm khái niệm','Đọc sót điều kiện','Chọn sai công thức','Nhầm mẫu số hoặc đơn vị','Tính toán hoặc làm tròn','Thiếu thời gian','Đoán đáp án']
function label23(key){
 const index=notes23.read('cause.'+key)
 return Number.isInteger(index)&&causes23[index]?index:0
}
function tag23(select,key){
 notes23.save('cause.'+key,select.selectedIndex)
 select.parentElement.nextElementSibling.textContent=notes23.failed?'Chỉ giữ tạm trong tab này.':'Đã cập nhật. '+advice23[select.selectedIndex]
}
const advice23=[
 'Hãy thử giải lại trước khi kết luận.',
 'Viết một ví dụ thỏa định nghĩa và một phản ví dụ chỉ khác một điều kiện.',
 'Khoanh từ phủ định, dấu bằng và phạm vi dữ liệu trước khi chọn.',
 'Viết đại lượng cần tìm rồi so với vế trái công thức.',
 'Ghi rõ tập được dùng làm mẫu số và đơn vị của kết quả.',
 'Giữ phân số đến bước cuối, thay kết quả ngược vào dữ kiện.',
 'Thử làm lại không bấm giờ rồi đo thời gian ở câu tương tự.',
 'Giải thích vì sao loại từng phương án trước khi chọn lại.'
]
function feedback23(q,ans,key,original=false,d=diagnose23(q,ans,original)){
 if(d.kind==='right')return ''
 const {L,M}=target17(q),idx=label23(key)
 const points=(arr,title)=>arr?.length?`<p><b>${title}</b></p><ul>${arr.map(i=>`<li><strong>${esc(q.o[i])}</strong><br>${esc(q.why?.[i]||'')}</li>`).join('')}</ul>`:''
 const more=skillIndex23.get(L)?.ids.some(id=>original||id!==q.id)
 const step=!original&&[360,361,476].includes(q.id)?0:[...setsA22,...setsB22].findIndex(s=>s.lesson===L)
 return `<section class="why23"><small>Phân tích câu trả lời</small><h3>${esc(d.title)}</h3>
 ${d.evidence?'<p>'+esc(d.evidence)+'</p>':''}
 ${d.kind==='formula'?'<p>Bạn nhập '+esc(ans)+' · Đáp án '+esc(q.a)+'. Đây là một cách có thể dẫn đến cùng kết quả.</p>':''}
 ${points(d.extra,q.a.length===1?'Bạn đã chọn':'Chọn thừa')}${points(d.missing,q.a.length===1?'Phương án cần chọn':'Bỏ sót')}
 <p><b>Thử sửa</b> · ${esc(d.fix)}</p>
 <label>Nguyên nhân theo bạn <select onchange="tag23(this,'${key}')">${causes23.map((name,i)=>'<option '+(i===idx?'selected':'')+'>'+name+'</option>').join('')}</select></label>
 <p role="status">${idx?advice23[idx]:''}</p>
 <div class="row"><a href="#ly-thuyet/${L.replace('.','/')}">Ôn mục ${L}</a>
 ${M?'<a href="#huong-dan/'+M.replace('.','/')+'">Ví dụ tính</a>':''}
 ${step<0?'':'<a href="#trong-tam/tap/'+(step+1)+'/0/1">Luyện từng bước</a>'}
 ${more?btn('Luyện câu khác',`train23('${L}',${original?-1:q.id})`):''}
 <a href="#loi-sai">Sổ lỗi sai</a></div></section>`
}
function summary23(items,original=false){
 const counts=new Map()
 let blanks=0
 for(const {q,ans} of items){
   const d=diagnose23(q,ans,original)
   if(d.kind==='right')continue
   if(d.kind==='blank'){blanks++;continue}
   const k=target17(q).L
   counts.set(k,(counts.get(k)||0)+weight(q))
 }
 const top=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,3)
 return `<div class="brief23">${top.length?'<b>Kỹ năng mất nhiều điểm nhất do trả lời sai</b>'+top.map(([k,n])=>`<p><a href="#ly-thuyet/${k.replace('.','/')}">${esc(skillTitle23(k))}</a> · ${n} điểm</p>`).join(''):''}
 ${blanks?'<p>'+blanks+' câu trống được tách riêng.</p>':''}<a href="#loi-sai">Phân tích lỗi sai</a> · <a href="#ky-nang">Kỹ năng</a></div>`
}
function journal23(){
 return `<p>Mỗi câu giữ lỗi gần nhất. Chọn nguyên nhân theo cách bạn đã làm. Các giả thuyết dựa trên đáp án có thể chưa phản ánh đúng suy nghĩ của bạn.</p>
 <div class="row"><label>Trạng thái <select id="state23"><option value="open">Cần sửa</option><option value="repeat">Sai lặp</option><option value="fixed">Đã trả lời đúng sau đó</option><option value="blank">Bỏ trống</option><option value="all">Tất cả</option></select></label>
 <label>Nguồn <select id="source23"><option value="">Tất cả</option><option value="bank">Ngân hàng</option>${fixed19.sets.map(p=>'<option>'+p.code+'</option>').join('')}</select></label>
 <label>Nguyên nhân tự ghi <select id="cause23"><option value="">Tất cả</option>${causes23.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')}</select></label>
 <button onclick="list23()">Cập nhật</button></div><div id="errors23"></div>
 <p class="muted">Ngân hàng dùng lịch sử thi và luyện. Mỗi đề cố định giữ lần nộp gần nhất từ V23, tách khỏi ngân hàng. Nhãn tự ghi gắn với câu theo nguồn. Chi tiết đáp án và nhãn chỉ lưu trên thiết bị, ngoài tệp sao lưu lịch ôn.</p>`
}
document.addEventListener('toggle',e=>{
 const el=e.target
 if(el.open&&el.matches?.('.item23')&&el.dataset.bank){
   const q=Q[+el.dataset.bank]
   if(q){seen18(q.id,version18(q),true);save()}
 }
},true)
function list23(page=0){
 const filter=$('state23').value,source=$('source23').value,label=$('cause23').value
 const rows=notes23.errors([...notes23.bank(),...notes23.papers()])
 const subset=rows.filter(e=>!source||(source==='bank'?!!e.uid:e.key.startsWith(source+'-')))
 const pending=e=>!e.corrected&&e.result==='wrong'
 const filtered=subset.filter(e=>(label===''||label23(e.key)===+label)&&
   ({open:pending(e),repeat:e.count>1,fixed:e.corrected,blank:e.result==='blank',all:true})[filter])
 const tally=new Map()
 for(const e of filtered){
   const name=label23(e.key)?'Tự ghi · '+causes23[label23(e.key)]:e.d.title
   tally.set(name,(tally.get(name)||0)+1)
 }
 const group=[...tally].sort((a,b)=>b[1]-a[1]).slice(0,4)
 const ids=filtered.filter(e=>!e.original&&pending(e)).slice(0,10).map(e=>e.id)
 const cards=filtered.slice(page*10,page*10+10).map(e=>{
   const q=e.q
   return `<details class="card item23" data-bank="${e.original?'':e.id}"><summary>${esc(e.source)} · ${esc(e.d.title)}${e.corrected?' · Đã sửa':''}${e.count>1?' · Sai '+e.count+' lần':''}<br>${esc(q.q)}</summary>
     ${q.image||''}${manualTable(q.b)}
     ${feedback23(q,e.ans,e.key,e.original,e.d)}
     <details><summary>Lời giải và nguồn</summary><p>${esc(q.idea||q.e||'')}</p>
     ${q.o.length?q.a.map(i=>'<p>'+esc(q.o[i])+' · '+esc(q.why[i])+'</p>').join(''):'<p>Đáp án · '+esc(q.a)+'</p>'}
     <small>${q.ref.map(esc).join(' · ')}</small></details></details>`
 }).join('')
 $('errors23').innerHTML=`<div class="card"><p role="status"><b>${filtered.length} câu theo bộ lọc</b> · Nguồn đã chọn có ${subset.filter(pending).length} câu cần sửa và ${subset.filter(e=>e.result==='blank'&&!e.corrected).length} câu bỏ trống chưa sửa.</p>
 ${group.map(([title,n])=>'<span class="chip">'+esc(title)+' · '+n+'</span> ').join('')}
 ${ids.length?'<p>'+btn('Làm lại '+new Set(ids).size+' câu',`practice23([${ids}])`,'primary')+'</p>':''}</div>
 ${cards||'<p>Không có câu phù hợp. Thử chọn Tất cả hoặc <a href="#cap-toc">bắt đầu ôn cấp tốc</a>.</p>'}
 <div class="row">${page?btn('Trang trước','list23('+(page-1)+')'):''}${(page+1)*10<filtered.length?btn('Trang sau','list23('+(page+1)+')'):''}</div>`
}
function skillView23(){
 const all=skills23()
 return `<p>Ưu tiên kỹ năng còn nhiều câu sai. Mỗi kỹ năng được ghép với mục lý thuyết gần nhất trong ngân hàng.</p>
 <details class="card"><summary>Cách tính mức độ thành thạo</summary>
 <p>Tính lần trả lời độc lập đầu tiên có đáp án trong ngân hàng thi và luyện. Trong cùng kỹ năng, các câu số chung nhóm dữ kiện chỉ tính một lần. Loại lượt trống, lượt đã được đánh dấu có hỗ trợ và phiên bản cũ. Đề cố định chỉ giúp chọn câu cần ôn.</p>
 <p>Dưới 3 mẫu chưa xếp mức. Dưới 60% cần củng cố, từ 60% đến dưới 80% đang tiến bộ, từ 80% cần ít nhất 5 mẫu trên 2 ngày khác nhau mới ghi nhận vững theo mẫu. Các mức này là gợi ý ôn tập, không dự đoán điểm thi. Kỹ năng ít câu có thể không đủ mẫu.</p></details>
 <div class="skills23">${all.map(v=>`<section class="card"><small>${v.key} · ${v.ids.length} câu</small><h2>${esc(v.title)}</h2>
 <strong>${v.level}${v.rate===null?'':' · '+Math.round(v.rate*100)+'%'}</strong>
 <p>${v.right}/${v.sample} mẫu đúng · ${v.days} ngày · ${v.wrong.length} câu còn sai</p>
 <div class="row"><a href="#ly-thuyet/${v.key.replace('.','/')}">Đọc bài</a>${btn('Luyện kỹ năng',`train23('${v.key}')`)}</div></section>`).join('')}</div>`
}
function redraw23(top=false){
 const hash=location.hash
 const tabs=[['#loi-sai','Sổ lỗi sai'],['#ky-nang','Kỹ năng'],['#cap-toc','Ôn cấp tốc']]
 const i=tabs.findIndex(([path])=>path===hash)
 if(i<0)return
 const body=i===0?journal23():i===1?skillView23():sprint23(skills23())
 screen(15,`<section class="review23"><div class="bar22">${tabs.map(([path,name],j)=>i===j?'<span aria-current="page">'+name+'</span>':'<a href="'+path+'">'+name+'</a>').join('')}</div>
 <h1>${tabs[i][1]}</h1>${notes23.failed?'<p role="alert">Chi tiết mới chỉ được giữ trong tab này.</p>':''}${body}</section>`,top)
 if(!i){
   for(const k of ['state23','source23','cause23'])$(k).onchange=()=>list23()
   list23()
 }
}
