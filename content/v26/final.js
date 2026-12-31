// Keep final-paper practice separate from the legacy sessions and their grading history.
const FINAL27_HIST='int3209.final27.history'
const FINAL27_WRONG='int3209.final27.wrong'
let final27Timer=null, final27Mins=60
function stopFinal27Timer(){
 if(final27Timer!==null){clearInterval(final27Timer);final27Timer=null}
}
if(typeof window!=='undefined'&&typeof window.addEventListener==='function'){
 window.addEventListener('hashchange',()=>{
  if(!location.hash.startsWith('#cuoi-ky/lam/'))stopFinal27Timer()
 })
}
function f27Read(storageKey){
 try{
  const raw=localStorage.getItem(storageKey)
  if(!raw)return []
  const data=JSON.parse(raw)
  return Array.isArray(data)?data:[]
 }catch{return []}
}
function f27Write(storageKey,value){
 try{localStorage.setItem(storageKey,JSON.stringify(value))}catch{}
}
function f27Remove(storageKey){
 try{localStorage.removeItem(storageKey)}catch{}
}
function f27Clock(sec){
 const s=Math.max(0,Math.floor(sec))
 const m=Math.floor(s/60), r=s%60
 return String(m).padStart(2,'0')+':'+String(r).padStart(2,'0')
}
function f27BuildWrongRows(){
 const letters='ABCD'
 const {tf,extra}=finalData26
 const rows=[]
 for(const entry of f27Read(FINAL27_WRONG)){
  if(!entry||typeof entry.k!=='string'||typeof entry.id!=='number')continue
  if(entry.k==='num'){
   if(entry.id<0){
    const item=extra[-entry.id-1]
    if(item){const [text,key,why,table=null]=item;rows.push({kind:'num',id:entry.id,text,key,why,table})}
   }else if(Q[entry.id]){
    const q=Q[entry.id]
    rows.push({kind:'num',id:entry.id,text:q.q,key:q.a,why:q.e,table:q.b})
   }
  }else if(entry.k==='one'&&Q[entry.id]){
   const q=Q[entry.id], order=[0,1,2,3]
   let seed=(entry.id+13)*3931
   for(let i=3;i>0;i--){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    const k=Math.floor((i+1)*seed/4294967296)
    ;[order[k],order[i]]=[order[i],order[k]]
   }
   rows.push({kind:'one',id:entry.id,text:q.q,options:order.map(i=>q.o[i]),key:order.indexOf(q.a[0]),table:q.b,
    why:[q.idea,...order.map((k,i)=>letters[i]+'. '+q.why[k])].join('\n')})
  }else if(entry.k==='tf'&&tf[entry.id]){
   const t=tf[entry.id]
   rows.push({kind:'tf',id:entry.id,text:t.text,options:['Đúng','Sai'],key:t.ok?0:1,why:t.why,lesson:t.lesson})
  }
 }
 return rows
}
function f27SaveResult(meta,rows,ok){
 const hist=f27Read(FINAL27_HIST)
 hist.unshift(meta)
 f27Write(FINAL27_HIST,hist.slice(0,30))
 const map=new Map()
 for(const item of f27Read(FINAL27_WRONG)){
  if(item&&typeof item.k==='string'&&typeof item.id==='number')map.set(item.k+':'+item.id,item)
 }
 rows.forEach((r,j)=>{
  const fk=r.kind+':'+r.id
  if(ok[j])map.delete(fk)
  else map.set(fk,{k:r.kind,id:r.id,at:meta.at,code:meta.code})
 })
 const list=[...map.values()].sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,200)
 f27Write(FINAL27_WRONG,list)
}
function final26(hash){
 stopFinal27Timer()
 const groups=['Kiến thức chung','Hiểu và tiền xử lý dữ liệu','Phân cụm','Phân lớp','Học sâu, NLP, Hệ gợi ý & Mở rộng']
 const titles={num:'I. Điền kết quả',one:'II. Chọn một đáp án đúng',tf:'III. Đúng hoặc Sai'}
 const shortTitles={num:'Phần I',one:'Phần II',tf:'Phần III'}
 const {tf,sets,counts}=finalData26
 const link=(path,label,cls='')=>`<a class="${cls}" href="#cuoi-ky${path}">${label}</a>`
 const back=link('','← Thi cuối kỳ')
 const screen26=html=>screen(19,'<div id="final26">'+html+'</div>')
 const codes=sets.map((_,i)=>'CK0'+(i+1))
 const choosePaper=(current=0)=>`<label>Mã đề <select name="code">${codes.map((c,i)=>`<option value="${i+1}" ${current===i?'selected':''}>${c}</option>`).join('')}</select></label>`
 const limits=[22,38,48]
 const mode=hash.split('/')[1]
 const match=hash.match(/^#cuoi-ky\/(de|phieu|dap-an|loi-giai|cap-toc|lam)\/([1-8])(?:\/(\d{1,2})-(\d{1,2})-(\d{1,2}))?$/)
 const drill=hash.match(/^#cuoi-ky\/dung-sai\/([1-5])\/([1-4])$/)
 const wrongMode=hash==='#cuoi-ky/on-sai'
 const quick=mode==='cap-toc'
 const online=mode==='lam'
 if(!match&&!drill&&!wrongMode){
  const hist=f27Read(FINAL27_HIST)
  const wrongList=f27Read(FINAL27_WRONG)
  const histRows=list=>`<div class="f26table"><table><thead><tr><th scope="col">Mã đề</th><th scope="col">Cấu hình</th><th scope="col">Điểm</th><th scope="col">I / II / III</th><th scope="col">Thời gian</th></tr></thead><tbody>${list.map(h=>{
   const parts=Array.isArray(h.parts)?h.parts.join(' / '):'—'
   const sizes=Array.isArray(h.sizes)?h.sizes.join('–'):'—'
   const note=h.auto?' · Hết giờ':''
   return `<tr><td>${esc(h.code||'CK')}</td><td>${esc(sizes)}</td><td><strong>${esc(h.score)}/${esc(h.total)}</strong></td><td>${esc(parts)}</td><td>${f27Clock(h.elapsedSec||0)}${note}</td></tr>`
  }).join('')}</tbody></table></div>`
  const histSection=`<section class="card" id="history26"><h2>Lịch sử làm đề CK &amp; ôn lại câu sai</h2>
   <div class="row f26histActions">
    ${wrongList.length?`<a class="f26cta" id="retryWrong26" href="#cuoi-ky/on-sai">Ôn lại ${wrongList.length} câu sai</a>`:'<span class="muted">Chưa có câu sai nào được lưu.</span>'}
    ${wrongList.length?'<button type="button" id="clearWrong26">Xóa câu sai</button>':''}
    ${hist.length?'<button type="button" id="clearHist26">Xóa lịch sử</button>':''}
   </div>
   ${hist.length?histRows(hist.slice(0,5))+(hist.length>5?`<details class="f26moreHist"><summary>Xem thêm ${hist.length-5} lượt gần đây</summary>${histRows(hist.slice(5))}</details>`:''):'<p class="muted">Chưa có lượt làm trực tuyến nào được lưu.</p>'}
   <p class="muted f26iso">Lưu riêng trên thiết bị (tối đa 30 lượt), không ảnh hưởng bộ đề DM01–DM10.</p></section>`
  const durations=[[60,'60 phút'],[75,'75 phút'],[90,'90 phút'],[0,'Không giới hạn']]
  screen26(`<h1>Thi cuối kỳ</h1>
   <p>Thi trên giấy, không dùng tài liệu. Luyện theo thông báo cho ngày 09/01/2027. Số câu và cách chấm dưới đây dùng để tự ôn, chưa có ma trận chính thức.</p>
   <div class="grid"><section class="card"><h2>Đề thi CK01–CK08</h2>
   <p>8 mã đề. Mặc định mỗi đề gồm 54 câu (11 điền số, 19 chọn một, 24 Đúng/Sai), đủ 11 nhóm tính toán và mở rộng Học sâu, NLP, Hệ gợi ý.</p>
   <form id="config26"><div class="row">${choosePaper()}
    ${['Điền số','Chọn một','Đúng/Sai'].map((name,i)=>`<label>${name} <input name="size" type="number" min="1" max="${limits[i]}" value="${counts[i]}" required></label>`).join('')}
    <label>Thời lượng <select name="mins">${durations.map(([v,lbl])=>`<option value="${v}" ${final27Mins===v?'selected':''}>${lbl}</option>`).join('')}</select></label></div>
    <p class="muted">Thời lượng tự luyện, chưa phải quy định thi chính thức. Khi tăng số câu, các mã có thể dùng chung bài.</p>
    <div class="row"><button class="primary" id="startOnline26" type="submit" value="lam">Làm trực tuyến trọn đề</button><button id="openPrint26" type="submit" value="de">Mở đề và in A4</button><button type="reset">Mặc định</button></div></form></section>
   <section class="card"><h2>Ôn cấp tốc · 12 câu</h2>
    <p>Mỗi lượt gồm 3 bài số, 4 câu chọn một và 5 nhận định. Nộp để xem kết quả từng phần và giải thích.</p>
    <div class="f26links">${codes.map((c,i)=>link('/cap-toc/'+(i+1),'Lượt '+(i+1))).join('')}</div>
   </section></div>
   ${histSection}
   <h2>192 nhận định Đúng/Sai</h2><p>Nhóm 1–4 gồm 4 bộ × 10 câu; nhóm 5 mở rộng gồm 4 bộ × 8 câu. Khi làm xong, xem điều kiện quyết định đáp án và đọc lại phần lý thuyết liên quan.</p>
   <div class="grid">${groups.map((name,g)=>`<section class="card"><h3>${name}</h3><div class="f26links">${[1,2,3,4].map(k=>link('/dung-sai/'+(g+1)+'/'+k,'Bộ '+k)).join('')}</div></section>`).join('')}</div>`)
  $('config26').onsubmit=e=>{
   e.preventDefault()
   const form=new FormData(e.currentTarget)
   const act=e.submitter&&e.submitter.value==='de'?'de':'lam'
   const code=form.get('code')
   const sizeStr=form.getAll('size').map(Number).join('-')
   if(act==='lam'){
    const mins=Number(form.get('mins'))
    final27Mins=[0,60,75,90].includes(mins)?mins:60
    location.hash='#cuoi-ky/lam/'+code+'/'+sizeStr
   }else{
    location.hash='#cuoi-ky/de/'+code+'/'+sizeStr
   }
  }
  const cw=$('clearWrong26'), ch=$('clearHist26')
  if(cw)cw.onclick=()=>{f27Remove(FINAL27_WRONG);final26('#cuoi-ky')}
  if(ch)ch.onclick=()=>{f27Remove(FINAL27_HIST);final26('#cuoi-ky')}
  return
 }
 const i=match?Number(match[2])-1:0
 const sizes=quick?[3,4,5]:match&&match[3]?match.slice(3).map(Number):counts
 if(match&&sizes.some((v,j)=>v<1||v>limits[j]))return final26('#cuoi-ky')
 const suffix='/'+(i+1)+'/'+sizes.join('-')
 const views={'de':'Đề thi','phieu':'Phiếu trả lời','dap-an':'Đáp án','loi-giai':'Lời giải'}
 const caption=wrongMode?'Ôn lại câu sai đã lưu':drill?groups[drill[1]-1]+' · Bộ '+drill[2]:quick?'Ôn cấp tốc · Lượt '+(i+1):online?'Làm trực tuyến · '+codes[i]+' · '+sizes.join('–'):views[mode]+' · '+codes[i]+' · '+sizes.join('–')
 const rows=wrongMode?f27BuildWrongRows():drill?sets.slice(2*(drill[2]-1),2*drill[2]).flatMap(set=>set[2]).filter(id=>tf[id].group===drill[1]-1).map(id=>{
  const t=tf[id]
  return {kind:'tf',id,text:t.text,options:['Đúng','Sai'],key:t.ok?0:1,why:t.why,lesson:t.lesson}
 }):paper26(i,sizes)
 if(wrongMode&&!rows.length){
  screen26(`${back}<h1>${caption}</h1><section class="card"><p>Không còn câu sai nào cần ôn lại.</p><p>${link('','Quay lại Thi cuối kỳ','f26cta')}</p></section>`)
  return
 }
 const letters='ABCD'
 const key=r=>r.kind==='num'?String(+r.key.toFixed(6)).replace('.',','):r.kind==='one'?letters[r.key]:r.options[r.key]
 const table=r=>{
  if(!r.table||!r.table.length)return ''
  const [head,...body]=r.table
  return `<div class="f26table"><table><thead><tr>${head.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>${body.length?`<tbody>${body.map(row=>`<tr>${row.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>`:''}</table></div>`
 }
 const explain=r=>`<div class="f26why">${esc(r.why)}</div>${r.lesson?`<a href="#ly-thuyet/${r.lesson.replace('.','/')}">Ôn mục ${r.lesson}</a><p class="muted">${esc(lessons21[r.lesson][0])}</p>`:''}`
 const heading=(r,j)=>drill||wrongMode||j&&rows[j-1].kind===r.kind?'':`<h2 id="sec26-${r.kind}" class="f26sec">${titles[r.kind]}</h2>`
 const stem=(r,j)=>`<p><b>Câu ${j+1}.</b> ${esc(r.text)}</p>${table(r)}`
 const question=(r,j,interactive,withFlag=false)=>{
  const name='r'+j
  let fields
  if(r.kind==='num')fields=interactive?`<input type="text" name="${name}" aria-label="Kết quả câu ${j+1}" placeholder="Nhập kết quả" maxlength="40">`:'Kết quả .........................................'
  else fields=r.options.map((o,k)=>{
   const label=(r.kind==='one'?letters[k]+'. ':'')+esc(o)
   return interactive?`<label><input type="radio" name="${name}" value="${k}"> ${label}</label>`:`<div>${r.kind==='tf'?'□ ':''}${label}</div>`
  }).join('')
  const flagBtn=withFlag?`<button type="button" class="f26flag" data-flag="${j}" aria-pressed="false" aria-label="Đánh dấu câu ${j+1}">☆ Đánh dấu</button>`:''
  const head=withFlag?`<div class="f26qhead">${stem(r,j)}${flagBtn}</div>`:stem(r,j)
  return heading(r,j)+`<article class="f26q" id="f26q-${j}" role="group" aria-label="Câu ${j+1}">${head}<div class="${r.kind==='tf'?'row':''}">${fields}</div></article>`
 }
 const guide='Nhập số thập phân với dấu phẩy hoặc dấu chấm. Giữ đủ chữ số ở bước trung gian. Sai số cho phép ±0,0005.'
 if(online){
  const presentKinds=['num','one','tf'].filter(k=>rows.some(r=>r.kind===k))
  const startAt=Date.now()
  const limitSec=final27Mins>0?final27Mins*60:null
  const deadline=limitSec!==null?startAt+limitSec*1000:null
  const flags=new Set()
  let finished=false
  const sticky=`<div id="lamBar26" class="f26bar" role="region" aria-label="Thanh trạng thái làm bài">
   <div class="f26barMeta">
    <span class="f26timerWrap">Thời gian: <strong id="timer26" aria-live="off">${limitSec!==null?f27Clock(limitSec):'Không giới hạn'}</strong></span>
    <span id="timerWarn26" class="f26warn" role="status" hidden>⚠ Sắp hết giờ (còn ≤ 5 phút)</span>
    <span id="prog26">Đã làm 0/${rows.length}</span>
   </div>
   <div class="f26barActions">
    ${presentKinds.map(k=>`<button type="button" class="f26jump" data-jump="${k}">${shortTitles[k]}</button>`).join('')}
    <button type="button" class="primary" id="submitBtn26">Nộp bài</button>
   </div>
  </div>`
  const palette=`<details class="card f26idxbox" open><summary>Chỉ mục câu hỏi · Nhấn số để chuyển nhanh</summary>
   <div id="idx26">${rows.map((r,j)=>`<button type="button" class="f26idx" data-go="${j}" aria-label="Câu ${j+1}, chưa làm">${j+1}</button>`).join('')}</div>
   <p class="muted f26legend">Trắng: chưa làm · Xanh: đã làm · ★: gắn cờ xem lại</p></details>`
  screen26(`${back}<h1>${caption}</h1>
   <p>${guide} Mỗi câu đúng tính 1 điểm luyện tập; sai hoặc bỏ trống tính 0. Thời lượng tự luyện, chưa phải quy định thi chính thức.</p>
   ${sticky}${palette}
   <form id="quiz26">${rows.map((r,j)=>question(r,j,true,true)).join('')}
    <p role="alert" id="err26"></p>
    <div id="confirm26" class="f26confirm" role="region" aria-label="Xác nhận nộp bài" hidden>
     <p id="confirmText26"></p>
     <div class="row"><button type="button" class="primary" id="confirmYes26">Xác nhận nộp bài</button><button type="button" id="confirmNo26">Tiếp tục làm bài</button></div>
    </div>
    <div class="row"><button class="primary" id="submitFoot26" type="submit">Nộp bài</button>${link('/de'+suffix,'Mở đề in A4')}</div>
   </form>`)
  const formEl=$('quiz26')
  const readAnswers=()=>{
   const form=new FormData(formEl)
   return rows.map((r,j)=>(form.get('r'+j)||'').toString().trim())
  }
  const syncStatus=()=>{
   const ans=readAnswers()
   let done=0
   for(let j=0;j<rows.length;j++){
    const isDone=ans[j]!==''
    if(isDone)done++
    const isFlag=flags.has(j)
    const btn=formEl.parentElement.querySelector(`[data-go="${j}"]`)
    if(btn){
     btn.classList.toggle('done',isDone)
     btn.classList.toggle('flag',isFlag)
     btn.textContent=isFlag?(j+1)+'★':String(j+1)
     btn.setAttribute('aria-label',`Câu ${j+1}, ${isDone?'đã làm':'chưa làm'}${isFlag?', đã gắn cờ':''}`)
    }
   }
   const pEl=$('prog26')
   if(pEl)pEl.textContent=`Đã làm ${done}/${rows.length}`
  }
  formEl.addEventListener('input',syncStatus)
  formEl.addEventListener('change',syncStatus)
  formEl.querySelectorAll('[data-flag]').forEach(btn=>{
   btn.onclick=()=>{
    const j=Number(btn.dataset.flag)
    if(flags.has(j)){flags.delete(j);btn.setAttribute('aria-pressed','false');btn.textContent='☆ Đánh dấu'}
    else{flags.add(j);btn.setAttribute('aria-pressed','true');btn.textContent='★ Đã đánh dấu'}
    btn.closest('.f26q')?.classList.toggle('flagged',flags.has(j))
    syncStatus()
   }
  })
  const rootEl=$('final26')
  rootEl.querySelectorAll('[data-jump]').forEach(btn=>{
   btn.onclick=()=>$('sec26-'+btn.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'})
  })
  rootEl.querySelectorAll('[data-go]').forEach(btn=>{
   btn.onclick=()=>{
    const j=Number(btn.dataset.go)
    const card=$('f26q-'+j)
    if(card){
     card.scrollIntoView({behavior:'smooth',block:'start'})
     const inp=card.querySelector('input')
     if(inp)inp.focus({preventScroll:true})
    }
   }
  })
  const gradeAndRender=isAuto=>{
   if(finished)return
   finished=true
   stopFinal27Timer()
   const answers=readAnswers()
   const invalidFmt=rows.map((r,j)=>r.kind==='num'&&answers[j]!==''&&!Number.isFinite(num(answers[j])))
   const ok=rows.map((r,j)=>answers[j]!==''&&!invalidFmt[j]&&(r.kind==='num'?Math.abs(num(answers[j])-r.key)<=0.000500000001:+answers[j]===r.key))
   const totalOk=ok.filter(Boolean).length
   const wrongCount=rows.length-totalOk
   const rawElapsed=Math.max(0,Math.round((Date.now()-startAt)/1000))
   const elapsedSec=isAuto&&limitSec!==null?Math.min(rawElapsed,limitSec):rawElapsed
   const partScores=['num','one','tf'].map(kind=>rows.filter((r,j)=>r.kind===kind&&ok[j]).length+'/'+rows.filter(r=>r.kind===kind).length)
   f27SaveResult({at:Date.now(),paper:i+1,code:codes[i],sizes:[...sizes],score:totalOk,total:rows.length,parts:partScores,elapsedSec,auto:isAuto},rows,ok)
   const summary=Object.entries(titles).map(([kind,name])=>{
    const n=rows.filter(r=>r.kind===kind).length
    return n?`<span class="f26pill">${name} · <strong>${rows.filter((r,j)=>r.kind===kind&&ok[j]).length}/${n}</strong></span>`:''
   }).join('')
   screen26(`${back}<h1>${caption}</h1>
    <h2>Kết quả · ${totalOk}/${rows.length}</h2>
    <p class="muted">Thời gian đã làm: <strong>${f27Clock(elapsedSec)}</strong>${isAuto?' · Đã tự động nộp bài khi hết giờ.':''}</p>
    <div class="row f26summary">${summary}</div>
    <div class="row f26links">
     <button type="button" class="primary" id="fltAll26" aria-pressed="true">Tất cả (${rows.length})</button>
     <button type="button" id="fltWrong26" aria-pressed="false">Chỉ câu sai &amp; bỏ trống (${wrongCount})</button>
     <button type="button" id="retry26">Làm lại</button>
     ${link('/de'+suffix,'Mở đề in A4')}
    </div>
    <p id="fltEmpty26" class="muted" hidden>Bạn đã làm đúng toàn bộ câu hỏi.</p>
    ${rows.map((r,j)=>{
     const mine=invalidFmt[j]?esc(answers[j])+' (lỗi định dạng, tính 0 điểm)':answers[j]===''?'Bỏ trống':r.kind==='num'?esc(answers[j]):r.kind==='tf'?r.options[answers[j]]:letters[answers[j]]
     const state=ok[j]?'Chính xác':invalidFmt[j]?'Lỗi định dạng':answers[j]===''?'Bỏ trống':'Cần xem lại'
     return heading(r,j)+`<article class="f26q" data-ok="${ok[j]?'1':'0'}">${stem(r,j)}<p><strong class="${ok[j]?'f26ok':'f26no'}">${state}</strong> · Bạn chọn ${mine} · Đáp án ${key(r)}</p>${explain(r)}</article>`
    }).join('')}`)
   const fltAll=$('fltAll26'), fltWrong=$('fltWrong26'), fltEmpty=$('fltEmpty26')
   const applyFilter=onlyWrong=>{
    fltAll.classList.toggle('primary',!onlyWrong)
    fltAll.setAttribute('aria-pressed',String(!onlyWrong))
    fltWrong.classList.toggle('primary',onlyWrong)
    fltWrong.setAttribute('aria-pressed',String(onlyWrong))
    let shown=0
    $('final26').querySelectorAll('.f26q[data-ok]').forEach(card=>{
     const hide=onlyWrong&&card.dataset.ok==='1'
     card.hidden=hide
     if(!hide)shown++
    })
    $('final26').querySelectorAll('.f26sec').forEach(sec=>{
     let el=sec.nextElementSibling, any=false
     while(el&&!el.classList.contains('f26sec')){if(el.matches('.f26q')&&!el.hidden)any=true;el=el.nextElementSibling}
     sec.hidden=!any
    })
    if(fltEmpty)fltEmpty.hidden=!(onlyWrong&&shown===0)
   }
   fltAll.onclick=()=>applyFilter(false)
   fltWrong.onclick=()=>applyFilter(true)
   $('retry26').onclick=()=>final26(hash)
  }
  const tryManualSubmit=()=>{
   if(finished)return
   const answers=readAnswers()
   const invalid=rows.findIndex((r,j)=>r.kind==='num'&&answers[j]!==''&&!Number.isFinite(num(answers[j])))
   if(invalid!==-1){
    $('confirm26').hidden=true
    $('err26').textContent='Câu '+(invalid+1)+' cần một số thập phân hợp lệ (dùng dấu phẩy hoặc dấu chấm).'
    const target=formEl.elements['r'+invalid]
    if(target){target.scrollIntoView({behavior:'smooth',block:'center'});target.focus()}
    return
   }
   $('err26').textContent=''
   const blank=answers.filter(a=>a==='').length
   if(blank>0){
    const box=$('confirm26')
    $('confirmText26').textContent=`Còn ${blank} câu chưa trả lời. Bạn có muốn nộp bài ngay không?`
    box.hidden=false
    box.scrollIntoView({behavior:'smooth',block:'center'})
    $('confirmNo26').focus({preventScroll:true})
    return
   }
   gradeAndRender(false)
  }
  formEl.onsubmit=e=>{e.preventDefault();tryManualSubmit()}
  $('submitBtn26').onclick=tryManualSubmit
  $('confirmYes26').onclick=()=>gradeAndRender(false)
  $('confirmNo26').onclick=()=>{$('confirm26').hidden=true;$('submitBtn26').focus({preventScroll:true})}
  const updateTimer=()=>{
   if(finished||!$('lamBar26')){stopFinal27Timer();return}
   if(deadline===null)return
   const rem=Math.max(0,Math.ceil((deadline-Date.now())/1000))
   const tEl=$('timer26'), wEl=$('timerWarn26')
   if(tEl)tEl.textContent=f27Clock(rem)
   if(rem<=300&&rem>0){
    tEl?.classList.add('f26urgent')
    if(wEl&&wEl.hidden)wEl.hidden=false
   }
   if(rem<=0)gradeAndRender(true)
  }
  if(deadline!==null){
   updateTimer()
   final27Timer=setInterval(updateTimer,1000)
  }
  return
 }
 if(quick||drill||wrongMode){
  screen26(`${back}<h1>${caption}</h1><p>${quick||wrongMode?guide+' ':''}Mỗi câu đúng tính 1 điểm luyện tập. Bỏ trống hoặc sai tính 0. ${wrongMode?'Câu làm đúng sẽ được bỏ khỏi danh sách câu sai.':'Kết quả chỉ hiện trong lượt này.'}</p>
   <form id="quiz26">${rows.map((r,j)=>question(r,j,true)).join('')}<p role="alert" id="err26"></p><button class="primary">Nộp và xem giải thích</button></form>`)
  $('quiz26').onsubmit=e=>{
   e.preventDefault()
   const form=new FormData(e.currentTarget)
   const answers=rows.map((r,j)=>(form.get('r'+j)||'').toString().trim())
   const invalid=rows.findIndex((r,j)=>r.kind==='num'&&answers[j]&&!Number.isFinite(num(answers[j])))
   if(invalid!==-1){
    $('err26').textContent='Câu '+(invalid+1)+' cần một số thập phân.'
    e.currentTarget.elements['r'+invalid].focus()
    return
   }
   const ok=rows.map((r,j)=>answers[j]!==''&&(r.kind==='num'?Math.abs(num(answers[j])-r.key)<=0.000500000001:+answers[j]===r.key))
   if(wrongMode){
    const cleared=new Set(rows.filter((r,j)=>ok[j]).map(r=>r.kind+':'+r.id))
    f27Write(FINAL27_WRONG,f27Read(FINAL27_WRONG).filter(it=>!cleared.has(it.k+':'+it.id)))
   }
   const summary=Object.entries(titles).map(([kind,name])=>{
    const n=rows.filter(r=>r.kind===kind).length
    return n?`<span>${name} · ${rows.filter((r,j)=>r.kind===kind&&ok[j]).length}/${n}</span>`:''
   }).join('')
   screen26(`${back}<h1>${caption}</h1><h2>Kết quả · ${ok.filter(Boolean).length}/${rows.length}</h2>
    <div class="row">${summary}</div><p><button id="retry26">${wrongMode?'Ôn tiếp câu còn sai':'Làm lại'}</button></p>
    ${rows.map((r,j)=>{
     const mine=answers[j]===''?'Bỏ trống':r.kind==='num'?esc(answers[j]):r.kind==='tf'?r.options[answers[j]]:letters[answers[j]]
     return `<article class="f26q">${stem(r,j)}<p><strong>${ok[j]?'Chính xác':'Cần xem lại'}</strong> · Bạn chọn ${mine} · Đáp án ${key(r)}</p>${explain(r)}</article>`
    }).join('')}`)
   $('retry26').onclick=()=>final26(hash)
  }
  return
 }
 const toolbar=`<div class="f26tools">${back}<div class="f26links">${Object.entries(views).map(([v,t])=>v===mode?`<strong>${t}</strong>`:link('/'+v+suffix,t)).join('')}${mode==='de'?link('/lam'+suffix,'Làm trực tuyến đề này','f26cta'):''}<button class="primary" id="print26">In A4 / Lưu PDF</button></div></div>`
 const info='<p>Họ tên ........................................................... MSSV ...................................</p>'
 let content
 if(mode==='de')content=info+'<p>Đề tự luyện · Không dùng tài liệu. Điền số, khoanh một lựa chọn hoặc đánh dấu Đúng/Sai. Làm tròn đến 3 chữ số thập phân nếu cần.</p>'+rows.map((r,j)=>question(r,j,false)).join('')
 if(mode==='phieu'||mode==='dap-an'){
  const blank=mode==='phieu'
  content=(blank?info:'')+Object.entries(titles).map(([kind,t])=>'<h2>'+t+'</h2><div class="f26sheet">'+rows.map((r,j)=>r.kind!==kind?'':`<div><b>${j+1}.</b> ${!blank?key(r):kind==='num'?'..............':kind==='one'?'A　B　C　D':'□ Đ　□ S'}</div>`).join('')+'</div>').join('')
 }
 if(mode==='loi-giai')content=rows.map((r,j)=>heading(r,j)+`<article class="f26q">${stem(r,j)}<b>Đáp án ${key(r)}</b>${explain(r)}</article>`).join('')
 screen26(toolbar+'<h1>INT3209 · '+caption+'</h1>'+content)
 $('print26').onclick=()=>window.print()
}
