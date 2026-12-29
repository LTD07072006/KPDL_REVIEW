function workedFromFocus(id){
 const guide=['4/1','5/4','6/1','6/3',null,null,'6/5','7/1','8/2','9/1','7/3',null][id-1]
 return guide?'<a href="#bai-tap/'+guide+'">Xem từng bước theo đề cương</a>':'<span class="muted">Luyện mở rộng ngoài 9 nhóm tính toán</span>'
}
const workedPath=(g,i=0)=>'#bai-tap/'+g+'/'+(i+1)
function workedSearch(match,key){
 return workedGroups.flatMap((rows,g)=>rows.flatMap((card,i)=>
  match([card.title,card.goal,...card.steps.map(row=>row[0])].join(' ')).includes(key)
    ? [btn('<small>Giải chi tiết · '+(g+1)+'</small> '+esc(card.title),"location.hash='"+workedPath(g+1,i)+"'")]
    : [])).join('')
}
function workedLink(g,i){
 const rows=workedGroups[g-1]
 const n=workedMap[g-1][i]-1
 return '<div class="workLink"><a href="'+workedPath(g,n)+'">Giải từng bước · '+esc(rows[n].title)+' →</a></div>'
}
function workedGuide(g,i){
 const rows=workedGroups[g-1]
 if(!rows[i]){address20(workedPath(g));return workedGuide(g,0)}
 const c=rows[i]
 const link=(href,title)=>'<a href="'+href+'">'+esc(title)+'</a>'
 const nav=manualTopics.map(([title],j)=>'<option value="'+(j+1)+'" '+(g===j+1?'selected':'')+'>'+(j+1)+' · '+esc(title)+'</option>').join('')
 const related=manualData[g].flatMap((v,j)=>workedMap[g-1][j]===i+1?[link(manualKey(g,j),v.short)]:[])
 const choices=rows.map((v,j)=>j===i?'<span aria-current="page">'+esc(v.title)+'</span>':link(workedPath(g,j),v.title)).join('')
 const next=i+1<rows.length?workedPath(g,i+1):workedPath(g%9+1)
 const prev=i?workedPath(g,i-1):workedPath(g===1?9:g-1,workedGroups[(g+7)%9].length-1)
 screen(4,`<div class="worked">
 <div class="row spread"><h1>Giải bài theo đề cương</h1>${link('#huong-dan/'+g+'/1','Xem ví dụ ngắn')}</div>
 <label>Phần I · KPDL_On tap.docx<select onchange="location.hash=workedPath(+this.value)">${nav}</select></label>
 <nav aria-label="Chọn bài giải">${choices}</nav>
 <article class="card"><small>Bài ${g}.${i+1} · ${i+1}/${rows.length} trong nhóm</small>
 <h2>${esc(c.title)}</h2><p>${esc(c.goal)}</p>
 <section class="workGiven"><h3>Đề bài</h3><p>${esc(c.problem)}</p>${manualTable(c.table)}</section>
 <div class="row spread"><h3>Cách làm từng bước</h3><button type="button" id="workToggle">Thu gọn lời giải</button></div>
 <div id="workSteps">${c.steps.map(([title,why,calc],j)=>`<details open><summary>Bước ${j+1} · ${esc(title)}</summary><p>${esc(why)}</p><p class="substitution">${esc(calc)}</p></details>`).join('')}
 <section class="workAnswer"><h3>Kết quả</h3><p>${esc(c.answer)}</p><b>Kiểm tra lại</b><p>${esc(c.check)}</p></section>
 <h3>Những chỗ dễ sai</h3>${c.traps.map(([wrong,fix])=>'<div class="workTrap"><b>'+esc(wrong)+'</b><p>'+esc(fix)+'</p></div>').join('')}</div>
 <form id="workQuiz"><h3>Đổi dữ kiện và thử lại</h3><label for="workValue">${esc(c.quiz[0])}</label>
 <div class="row"><input id="workValue" autocomplete="off" placeholder="Số hoặc phân số"><button class="primary">Kiểm tra</button><button type="button" id="workShow">Xem cách giải</button></div>
 <small>Nhập số thập phân, phân số hoặc phần trăm. Chỉ làm tròn khi đề yêu cầu.</small>
 <p role="status" id="workResult"></p></form>
 <div class="mrefs"><b>Đối chiếu PDF</b><p>${esc(c.source)}</p>
 ${link('#ly-thuyet/'+c.lesson.replace('.','/'),'Ôn lý thuyết liên quan')}</div>
 ${related.length?'<h3>Ví dụ ngắn cùng dạng</h3><nav>'+related.join('')+'</nav>':''}
 </article><div class="row spread">${link(prev,'← Bài trước')}${link(next,'Bài tiếp theo →')}</div></div>`)
 const toggle=$('workToggle'), steps=$('workSteps'), result=$('workResult'),input=$('workValue')
 toggle.onclick=()=>{
  steps.hidden=!steps.hidden
  toggle.textContent=steps.hidden?'Mở lời giải':'Thu gọn lời giải'
  toggle.setAttribute('aria-expanded',String(!steps.hidden))
 }
 toggle.setAttribute('aria-controls','workSteps')
 toggle.setAttribute('aria-expanded','true')
 const explain=()=>String(c.quiz[1]).replace('.',',')+' · '+c.quiz[2]
 $('workShow').onclick=()=>result.textContent=explain()
 input.oninput=()=>result.textContent=''
 $('workQuiz').onsubmit=e=>{
  e.preventDefault()
  const value=number22(input.value)
  if(value===null){
   result.textContent='Cần một số hữu hạn hoặc phân số có mẫu khác 0.'
  }else{
   const correct=c.decimals===undefined?Math.abs(value-c.quiz[1])<1e-10:Number(value.toFixed(c.decimals))===c.quiz[1]
   result.textContent=correct?'Đúng. '+explain():'Chưa đúng. Kiểm tra lại dữ kiện vừa thay đổi và đơn vị của đáp án.'
  }
 }
}
