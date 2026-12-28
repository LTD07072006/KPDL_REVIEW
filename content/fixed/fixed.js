// Each paper keeps a separate attempt, independent from the random exam log.
function fixed19(exam=1) {
  fixed19.open(Number(exam))
}
;(function(api,{sets,original}){
  const cache = new Map(), dirty = new Set(), previous = new Map()
  let paper, questions, state, key, unsaved
  const blank = a => Array.isArray(a) ? !a.length : !a.trim()
  const filledCount = () => state.answers.filter(a=>!blank(a)).length
  function fresh(){
    return {exam:sets.indexOf(paper)+1,version:paper.version,pos:0,practice:false,done:false,
      answers:questions.map(q=>q.o.length?[]:''),
      marked:questions.map(()=>false),checked:questions.map(()=>false)}
  }
  function valid(s){
    const list=a=>Array.isArray(a)&&a.length===questions.length
    return s && s.version===paper.version && s.exam===sets.indexOf(paper)+1 &&
      Number.isInteger(s.pos) && questions[s.pos] &&
      [s.done,s.practice].every(b=>typeof b==='boolean') &&
      [s.marked,s.checked].every(a=>list(a)&&a.every(b=>typeof b==='boolean')) &&
      list(s.answers)&&s.answers.every((a,i)=>questions[i].o.length?
        Array.isArray(a)&&a.every(v=>paper.items[i].order.includes(v))&&new Set(a).size===a.length:
        typeof a==='string')
  }
  function persist(){
    cache.set(key,state)
    try {
      if(previous.has(key)&&localStorage.getItem(key)!==previous.get(key)){
        dirty.add(key)
        unsaved=true
        return
      }
      const raw=JSON.stringify(state)
      localStorage.setItem(key,raw)
      previous.set(key,raw)
      dirty.delete(key)
      unsaved=false
    }
    catch {dirty.add(key);unsaved=true}
  }
  function open(n){
    paper=sets[n-1]||sets[0]
    questions=paper.items.map(({id})=>(paper===sets[0]?original:Q)[id])
    key='int3209.fixed19.'+paper.code
    let saved=cache.get(key)
    try {
      if(!dirty.has(key)){
        const raw=localStorage.getItem(key)
        previous.set(key,raw)
        saved=JSON.parse(raw)||saved
      }
    }catch{}
    state=valid(saved)?saved:fresh()
    persist()
    render()
    $('fixedQuestion')?.focus?.()
  }
  function correct(i){
    const q=questions[i], a=state.answers[i]
    return q.o.length ? a.length===q.a.length&&q.a.every(v=>a.includes(v))
      : Math.abs(num(a)-q.a)<=.000500000001
  }
  function score(){
    return questions.reduce((total,q,i)=>total+(correct(i)?weight(q):0),0)
  }
  function action(name,value){
    const i=state.pos,q=questions[i],a=state.answers[i]
    if(name==='go'&&Number.isInteger(value)&&questions[value])state.pos=value
    else if(name==='reset'){
      if(!confirm('Xóa câu trả lời và làm lại '+paper.code+'?'))return
      state=fresh()
    } else if(state.done)return
    else if(name==='mark')state.marked[i]=!state.marked[i]
    else if(name==='practice'){
      if(state.practice||state.checked.some(Boolean))return
      state.practice=true
    } else if(name==='answer'&&!state.checked[i]){
      if(!q.o.length){
        state.answers[i]=String(value)
        persist()
        $('fixedProgress').textContent=filledCount()+'/55 câu đã trả lời'
        $('fixedCell'+i).classList.toggle('chosen',!blank(state.answers[i]))
        $('fixedCell'+i).setAttribute('aria-label','Câu '+(i+1)+(blank(state.answers[i])?', bỏ trống':', đã trả lời')+(state.marked[i]?', đã đánh dấu':''))
        $('fixedError').textContent=unsaved?'Không lưu được hoặc đề đã đổi ở tab khác. Giữ tab này mở để xem câu trả lời.':''
        return
      }
      if(!paper.items[i].order.includes(value))return
      state.answers[i]=a.includes(value)?a.filter(v=>v!==value):q.a.length===1?[value]:[...a,value]
    } else if(name==='check'&&state.practice){
      if(blank(a)||(!q.o.length&&!Number.isFinite(num(a)))){
        $('fixedError').textContent=q.o.length?'Hãy chọn đáp án.':'Nhập một số, ví dụ 0,625.'
        return
      }
      state.checked[i]=true
    } else if(name==='submit'){
      const bad=state.answers.findIndex(a=>typeof a==='string'&&!blank(a)&&!Number.isFinite(num(a)))
      if(bad>=0){
        action('go',bad)
        $('fixedError').textContent='Nhập một số hợp lệ hoặc để trống.'
        return
      }
      const empty=questions.length-filledCount()
      if(empty&&!confirm('Còn '+empty+' câu bỏ trống. Vẫn nộp bài?'))return
      state.done=true
    } else return
    const focusId=name==="answer"?"fixedOpt"+value:name==="mark"?"fixedMark":name==="check"?"fixedWhy":name==="submit"?"fixedResult":"fixedQuestion"
    persist()
    render()
    $(focusId)?.focus?.()
  }
  const button=(id,title,act,c='')=>`<button id="fixed${id}" class="${c}" onclick="fixed19.action('${act}')">${title}</button>`
  const visible=i=>state.done||(state.practice&&state.checked[i])
  function render(){
    const i=state.pos,q=questions[i],a=state.answers[i],order=paper.items[i].order
    const show=visible(i),lock=show?'disabled':''
    const table=!q.b?'':'<div class="scroll" tabindex="0"><table><caption>Dữ kiện câu '+(i+1)+'</caption>'+q.b.map((row,r)=>{
      const tag=r?'td':'th'
      return '<tr>'+row.map(c=>'<'+tag+'>'+esc(c)+'</'+tag+'>').join('')+'</tr>'
    }).join('')+'</table></div>'
    const options=!q.o.length?
      `<label>Nhập số, làm tròn đến 3 chữ số thập phân nếu cần<input class="num" inputmode="decimal" value="${esc(a)}" oninput="fixed19.action('answer',this.value)" ${lock}></label>`:
      order.map((v,j)=>{
        const chosen=a.includes(v)
        const color=show?(q.a.includes(v)?'ok':chosen?'bad':''):chosen?'chosen':''
        return `<button id="fixedOpt${v}" class="opt ${color} ${type(q)===1?'multi':''}" aria-pressed="${chosen}" onclick="fixed19.action('answer',${v})" ${lock}><b>${letters[j]}</b><span class="grow">${esc(q.o[v])}${show&&chosen?' · Đã chọn':''}</span></button>`
      }).join('')
    let why=''
    if(show){
      const answer=q.o.length?order.map((v,j)=>q.a.includes(v)?letters[j]:'').filter(Boolean).join(', '):fmt(q.a)
      const reason=q.o.length?order.map((v,j)=>'<p><b>'+letters[j]+'.</b> '+esc(q.why[v])+'</p>').join(''):esc(q.e)
      why=`<div id="fixedWhy" tabindex="-1" class="why"><strong>${correct(i)?'Đúng':blank(a)?'Bỏ trống':'Chưa đúng'} · Đáp án ${answer}</strong><p></p>${reason}<p class="muted">Nguồn · ${q.ref.map(esc).join(' · ')}</p></div>`
    }
    const cells=state.answers.map((ans,j)=>{
      const color=visible(j)?correct(j)?'ok':'bad':blank(ans)?'':'chosen'
      return `<button id="fixedCell${j}" class="${color} ${j===i?'current':''} ${state.marked[j]?'marked':''}" onclick="fixed19.action('go',${j})" aria-label="Câu ${j+1}, ${blank(ans)?"bỏ trống":visible(j)?correct(j)?"đúng":"sai":"đã trả lời"}${state.marked[j]?', đã đánh dấu':''}">${j+1}</button>`
    }).join('')
    const links=sets.map(p=>`<a href="#${p.code.toLowerCase()}" ${paper===p?'aria-current="page"':''}>${p.code}</a>`).join('')
    const step=(j,text)=>questions[j]?`<button onclick="fixed19.action('go',${j})">${text}</button>`:''
    screen(11,`<section class="fixed19">
      <h1>Đề cố định · ${paper.code}</h1>
      <div class="row fixed-tabs">${links}<a href="dm01.html">Trang DM01 gốc</a></div>
      <div class="grid"><article class="card">
      <div class="row spread"><span class="chip">Câu ${i+1} / 55 · ${types[type(q)]} · ${weight(q)} điểm</span>
      ${state.done?'':button('Mark',state.marked[i]?'Bỏ đánh dấu':'Đánh dấu','mark',state.marked[i]?'flag':'')}</div>
      <h2 id="fixedQuestion" tabindex="-1" class="question">${esc(q.q)}</h2>${q.image||''}${table}${options}
      <p id="fixedError" class="notice" role="alert">${unsaved?'Không lưu được hoặc đề đã đổi ở tab khác. Giữ tab này mở để xem câu trả lời.':''}</p>
      ${why}<div class="row spread">${step(i-1,'Câu trước')}${state.practice&&!show?button('Check','Chấm câu','check','primary'):''}${step(i+1,'Câu sau')}</div>
      </article><aside class="card">
      ${state.done?`<h2 id="fixedResult" tabindex="-1">Điểm ${score()}/70</h2>`:
        state.practice?'<p>Luyện tập · Chấm từng câu để xem lời giải.</p>':'<p>Thi mô phỏng · Xem lời giải sau khi nộp.</p>'}
      <strong id="fixedProgress">${filledCount()}/55 câu đã trả lời</strong>
      <div class="nums">${cells}</div>
      <div class="row">${state.done?'':button('Submit','Nộp bài','submit','primary')}
      ${state.done||state.practice?'':button('Practice','Chuyển sang luyện tập','practice')}
      ${button('Reset','Làm lại','reset')}</div>
      </aside></div></section>`,false)
  }
  Object.assign(api,{sets,original,open,score,correct,action})
  Object.defineProperty(api,'state',{get:()=>state})
})(fixed19,fixedData19)
