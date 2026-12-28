// The practice notebook is separate from assessment scores and scoped to this tab.
const focus22=(()=>{
 const sets=[...setsA22,...setsB22]
 const link=(path,text,cls='')=>`<a class="${cls}" href="#trong-tam${path}">${esc(text)}</a>`
 const lesson=(id,text)=>`<a href="#ly-thuyet/${id.replace('.','/')}">${esc(text||thBook[id.split('.')[0]][+id.split('.')[1]-1].title)} ↗</a>`
 const chapter=g=>chapters22[g-1]
 const chapterLink=g=>link('/chuong/'+g,chapter(g).title)
 const related=g=>sets.map((s,i)=>+s.lesson.split('.')[0]===g?link('/dang/'+(i+1),s.title,'pill22'):'').join('')
 const draft=new Map()
 function read(key){
   if(!draft.has(key)){
     let saved={}
     try{saved=JSON.parse(sessionStorage.getItem('int3209.focus22.'+key))||{}}catch{}
     draft.set(key,typeof saved==='object'&&!Array.isArray(saved)?saved:{})
   }
   return draft.get(key)
 }
 function store(key,value){
   draft.set(key,value)
   try{sessionStorage.setItem('int3209.focus22.'+key,JSON.stringify(value))}catch{}
 }
 const traps=read('traps')
 function score(g){
   const group=chapter(g).traps
   const answers=group.map((t,i)=>traps[g+'.'+i])
   const done=answers.filter(x=>typeof x==='boolean').length
   const right=group.filter((t,i)=>t.correct===answers[i]).length
   return done?right+'/'+group.length+' đúng · '+(group.length-done)+' chưa làm':group.length+' câu dễ nhầm'
 }
 function shell(title,section,body){
   const g=location.hash.match(/^#trong-tam\/(?:chuong|bay)\/(\d+)$/)?.[1]||1
   const tabs=[['','Bản đồ'],['/chuong/'+g,'Tóm tắt'],['/bay/'+g,'Dễ nhầm'],['/bai-tap','12 dạng bài']]
   screen(14,`<div class="focus22"><div class="bar22">${tabs.map(([path,t],i)=>i===section&&!(i===3&&location.hash!=='#trong-tam/bai-tap')?`<span aria-current="page">${t}</span>`:link(path,t)).join('')}</div>
     <h1>${esc(title)}</h1>${body}<p class="note22">Luyện riêng trong tab này · Không tính vào điểm thi. Nếu trình duyệt chặn lưu trữ, tải lại trang sẽ xóa tiến độ luyện.</p></div>`)
 }
 function map(){
   const nodes=chapters22.map(c=>{
     const prior=c.prereq.length?c.prereq.map(chapterLink).join(' · '):'Có thể bắt đầu ngay'
     return `<article class="card" id="node22-${c.g}"><small>${c.g<=9?'Chương '+c.g:'Chuyên đề '+(c.g-9)}</small>
       <h2>${chapterLink(c.g)}</h2><p>${esc(c.goal)}</p><div class="prior22">Học trước · ${prior}</div>
       <div class="row">${link('/chuong/'+c.g,'Tóm tắt','pill22')}${link('/bay/'+c.g,score(c.g))}</div></article>`
   })
   const order=[]
   function visit(g){
     if(order.includes(g))return
     chapter(g).prereq.forEach(visit)
     order.push(g)
   }
   chapters22.forEach(c=>visit(c.g))
   shell('Bản đồ kiến thức',0,`<p>Đi theo thứ tự gợi ý hoặc chọn phần bạn cần ôn. Các liên kết “Học trước” dẫn về kiến thức nền của từng chủ đề.</p>
   <div class="path22">${order.map(g=>`<a href="#trong-tam/chuong/${g}">${esc(chapter(g).title)}</a>`).join('<span aria-hidden="true">→</span>')}</div>
   <div class="grid22">${order.map(g=>nodes[g-1]).join('')}</div>`)
 }
 function picker(g,kind){
   return `<label>Chọn chủ đề <select id="pick22">${chapters22.map(c=>`<option value="${c.g}" ${c.g===g?'selected':''}>${esc(c.title)}</option>`).join('')}</select></label>
     ${link((kind==='bay'?'/chuong/':'/bay/')+g,kind==='bay'?'Xem tóm tắt':'Thử các câu dễ nhầm','pill22')}`
 }
 function topic(g,kind){
   const c=chapter(g), quiz=kind==='bay', exercises=related(g)
   const follow=chapters22.filter(v=>v.prereq.includes(g)).map(v=>chapterLink(v.g))
   shell(c.title,quiz?2:1,`<div class="row">${picker(g,kind)}</div><p class="lead22">${esc(c.goal)}</p>`+
     (quiz?`<div class="row spread"><strong id="score22"></strong><button id="retry22">Làm lại chủ đề</button></div>
     ${c.traps.map((t,i)=>`<article class="card trap22"><h2>${i+1}. ${esc(t.claim)}</h2>
       <div class="row"><button>Đúng</button><button>Sai</button></div><div role="status"></div></article>`).join('')}`:
     `<section class="card"><h2>Ý chính cần nhớ</h2><ol class="points22">${c.points.map(p=>`<li>${esc(p.text)}<br>${lesson(p.lesson)}</li>`).join('')}</ol>
       ${link('/bay/'+g,'Tự kiểm tra · '+score(g),'pill22')}</section>`)+
     (exercises?`<h2>Luyện tính theo bước</h2><div class="row">${exercises}</div>`:'')+
     (follow.length?'<p>Học tiếp · '+follow.join(' · ')+'</p>':''))
   $('pick22').onchange=e=>location.hash='#trong-tam/'+kind+'/'+e.target.value
   if(!quiz)return
   function refresh(){
     $('score22').textContent=score(g)
     app.querySelectorAll('.trap22').forEach((box,i)=>{
       const key=g+'.'+i, t=c.traps[i], choice=traps[key], done=typeof choice==='boolean'
       box.querySelectorAll('button').forEach((b,j)=>{
         b.disabled=done
         b.setAttribute('aria-pressed',String(choice===(j===0)))
         b.onclick=()=>{traps[key]=j===0; store('traps',traps);refresh();box.querySelector('a').focus({preventScroll:true})}
       })
       box.querySelector('[role=status]').innerHTML=done?`<p><b>${choice===t.correct?'Chính xác':'Cần xem lại'} · Nhận định ${t.correct?'đúng':'sai'}</b></p><p>${esc(t.why)}</p>${lesson(t.lesson)}`:''
     })
   }
   $('retry22').onclick=()=>{c.traps.forEach((_,i)=>delete traps[g+'.'+i]);store('traps',traps);refresh();app.querySelector('.trap22 button').focus()}
   refresh()
 }
 function catalog(){
   shell('12 dạng bài tập',3,`<p>Chọn theo dấu hiệu trong đề. Mỗi dạng có một bài mẫu, 20 bộ dữ kiện và hai chiều tính.</p>
   <div class="grid22">${sets.map((s,i)=>`<article class="card"><small>Dạng ${i+1}</small><h2>${link('/dang/'+(i+1),s.title)}</h2>
     <p>${esc(s.cue)}</p><div class="row">${link('/dang/'+(i+1),'Bài mẫu','pill22')}${link('/tap/'+(i+1)+'/0/1','Tự làm')}${link('/tap/'+(i+1)+'/1/1','Tính ngược')}</div></article>`).join('')}</div>`)
 }
 const fmt=x=>String(+x.toFixed(6)).replace('.',',')
 function example(id){
   const s=sets[id-1],row=s.make(0,false)
   shell(s.title,3,`<div class="row">${link('/bai-tap','← 12 dạng')}${lesson(s.lesson)}</div>
     <section class="card"><h2>Khi nào dùng?</h2><p>${esc(s.cue)}</p><p class="lead22">${esc(s.formula)}</p>
     <h2>Bài mẫu</h2><p>${esc(row.given)}</p><ol class="points22">${row.steps.map(([label,value,,why])=>`<li><strong>${esc(label)}</strong><p>${esc(why)}</p>Kết quả · ${fmt(value)}</li>`).join('')}</ol>
     <p class="warn22"><b>Dễ nhầm</b> · ${esc(s.pitfall)}</p><div class="row">${link('/tap/'+id+'/0/1','Luyện bài mới','pill22')}${link('/tap/'+id+'/1/1','Luyện tính ngược','pill22')}</div></section>`)
 }
 function practice(id,mode,n){
   const s=sets[id-1],row=s.make(n,!!mode),count=row.steps.length
   const key=[id,mode,n].join('.'), path='/tap/'+id+'/'
   const state=read(key)
   let index=0
   while(index<count && state[index]?.done)index++
   shell(s.title,3,`<div class="row">${link('/bai-tap','← 12 dạng')}${link('/dang/'+id,'Xem bài mẫu')}${link(path+(1-mode)+'/'+n,mode?'Chuyển sang tính xuôi':'Chuyển sang tính ngược')}</div>
     <section class="card"><div class="row spread"><strong>${mode?'Tính ngược':'Tính xuôi'} · Bộ ${n+1}/20</strong>
     <div class="row">${link(path+mode+'/'+((n+1)%20),'Đổi dữ kiện','pill22')}<button id="reset22">Làm lại</button></div></div>
     <p class="lead22">${esc(row.given)}</p><p>Giữ giá trị chính xác khi tính tiếp. Nhập số, phân số hoặc phần trăm (75% = 0,75). Sai số cho phép ±0,0005.</p>
     <div id="work22"></div></section>`)
   $('reset22').onclick=()=>{for(const k of Object.keys(state))delete state[k];index=0;store(key,state);draw(true)}
   function draw(focus){
     const earned=row.steps.slice(0,index).filter((_,i)=>state[i].independent).length
     const history=row.steps.slice(0,index).map(([label,value,,why],i)=>
       `<details class="past22"><summary>${i+1}. ${esc(label)} · ${fmt(value)} · ${state[i].independent?'Đúng lần đầu':state[i].revealed?'Đã xem lời giải':'Đã sửa hoặc dùng gợi ý'}</summary><p>${esc(why)}</p></details>`).join('')
     const target=$('work22')
     target.innerHTML=`<p role="status">Đã hoàn thành ${index}/${count} bước · Đúng lần đầu không gợi ý ${earned}/${count}</p>${history}`
     if(index===count){
       target.insertAdjacentHTML('beforeend',`<h2 tabindex="-1">Hoàn thành bài tập</h2><p class="warn22">${esc(s.pitfall)}</p><div class="row">${link(path+mode+'/'+((n+1)%20),'Bài tiếp theo','pill22')}${lesson(s.lesson)}</div>`)
       if(focus)target.querySelector('h2').focus()
       return
     }
     const [label,value,hint,why]=row.steps[index]
     const a=state[index]||(state[index]={})
     target.insertAdjacentHTML('beforeend',`<form id="form22"><h2><label for="value22">Bước ${index+1} · ${esc(label)}</label></h2>
       <div class="row"><input id="value22" autocomplete="off" maxlength="64" aria-describedby="feedback22" placeholder="Nhập kết quả"><button class="primary">Chấm bước</button>
       <button type="button" id="hint22">Gợi ý</button><button type="button" id="show22">Xem lời giải bước này</button></div>
       <div role="status" id="help22"></div><div role="status" id="feedback22"></div><button id="next22" type="button" hidden>Tiếp tục</button></form>`)
     const input=$('value22'),form=$('form22'),next=$('next22')
     const save=()=>store(key,state)
     input.value=a.raw||''
     input.oninput=()=>{a.raw=input.value;save();$('feedback22').textContent=''}
     function help(){
       a.hinted=true;save()
       $('help22').innerHTML='<p class="warn22">'+esc(hint)+'</p>'
     }
     if(a.hinted)help()
     $('hint22').onclick=help
     function resolve(reveal){
       if(a.done)return
       a.done=true;a.revealed=reveal;a.independent=!reveal&&!a.failed&&!a.hinted;save()
       form.querySelectorAll('input,button:not(#next22)').forEach(el=>el.disabled=true)
       $('feedback22').innerHTML=`<p class="lead22"><b>${reveal?'Lời giải':'Chính xác'} · ${fmt(value)}</b><br>${esc(why)}</p>`
       next.hidden=false;next.textContent=index+1===count?'Xem kết quả':'Bước kế tiếp'
       next.onclick=()=>{index++;draw(true)}
       next.focus()
     }
     $('show22').onclick=()=>resolve(true)
     form.onsubmit=e=>{
       e.preventDefault()
       if(a.done)return
       if(matches22(input.value,value))return resolve(false)
       const valid=number22(input.value)!==null
       if(valid){a.failed=true;save()}
       $('feedback22').textContent=valid?'Chưa đúng. '+hint:'Hãy nhập một số hợp lệ, ví dụ 0,25 hoặc 1/4.'
       input.select()
     }
     if(focus)input.focus()
   }
   draw(false)
 }
 return function(hash){
   const m=hash.match(/^#trong-tam(?:\/(?:(chuong|bay)\/([1-9]|1[01])|(bai-tap)|dang\/([1-9]|1[0-2])|tap\/([1-9]|1[0-2])\/([01])\/(1?\d)))?$/)
   if(!m)return map()
   if(m[1])return topic(+m[2],m[1])
   if(m[3])return catalog()
   if(m[4])return example(+m[4])
   if(m[5])return practice(+m[5],+m[6],+m[7])
   return map()
 }
})()
