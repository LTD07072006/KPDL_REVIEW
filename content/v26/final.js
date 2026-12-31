// Keep final-paper practice separate from the legacy sessions and their grading history.
function final26(hash){
 const groups=['Kiến thức chung','Hiểu và tiền xử lý dữ liệu','Phân cụm','Phân lớp']
 const titles={num:'I. Điền kết quả',one:'II. Chọn một đáp án đúng',tf:'III. Đúng hoặc Sai'}
 const {tf,sets,counts}=finalData26
 const link=(path,label,cls='')=>`<a class="${cls}" href="#cuoi-ky${path}">${label}</a>`
 const back=link('','← Thi cuối kỳ')
 const screen26=html=>screen(19,'<div id="final26">'+html+'</div>')
 const codes=sets.map((_,i)=>'CK0'+(i+1))
 const choosePaper=(current=0)=>`<label>Mã đề <select name="code">${codes.map((c,i)=>`<option value="${i+1}" ${current===i?'selected':''}>${c}</option>`).join('')}</select></label>`
 const limits=[22,32,40]
 const mode=hash.split('/')[1]
 const match=hash.match(/^#cuoi-ky\/(de|phieu|dap-an|loi-giai|cap-toc)\/([1-8])(?:\/(\d{1,2})-(\d{1,2})-(\d{1,2}))?$/)
 const drill=hash.match(/^#cuoi-ky\/dung-sai\/([1-4])\/([1-4])$/)
 const quick=mode==='cap-toc'
 if(!match&&!drill){
  screen26(`<h1>Thi cuối kỳ</h1>
   <p>Thi trên giấy, không dùng tài liệu. Luyện theo thông báo cho ngày 09/01/2027. Số câu và cách chấm dưới đây dùng để tự ôn, chưa có ma trận chính thức.</p>
   <div class="grid"><section class="card"><h2>Đề giấy</h2>
   <p>8 mã đề. Mặc định mỗi đề có đủ 11 nhóm tính toán, gồm cả luật kết hợp và BoW, TF–IDF.</p>
   <form id="config26"><div class="row">${choosePaper()}
    ${['Điền số','Chọn một','Đúng/Sai'].map((name,i)=>`<label>${name} <input name="size" type="number" min="1" max="${limits[i]}" value="${counts[i]}" required></label>`).join('')}</div>
    <p class="muted">Có thể đổi số câu khi cô công bố cấu trúc. Khi tăng số câu, các mã có thể dùng chung bài.</p>
    <div class="row"><button class="primary" type="submit">Mở đề và in A4</button><button type="reset">Mặc định</button></div></form></section>
   <section class="card"><h2>Ôn cấp tốc · 12 câu</h2>
    <p>Mỗi lượt gồm 3 bài số, 4 câu chọn một và 5 nhận định. Nộp để xem kết quả từng phần và giải thích.</p>
    <div class="f26links">${codes.map((c,i)=>link('/cap-toc/'+(i+1),'Lượt '+(i+1))).join('')}</div>
   </section></div>
   <h2>160 nhận định Đúng/Sai</h2><p>Chọn một nhóm 10 câu. Khi làm xong, xem điều kiện quyết định đáp án và đọc lại phần lý thuyết liên quan.</p>
   <div class="grid">${groups.map((name,g)=>`<section class="card"><h3>${name}</h3><div class="f26links">${[1,2,3,4].map(k=>link('/dung-sai/'+(g+1)+'/'+k,'Bộ '+k)).join('')}</div></section>`).join('')}</div>`)
  $('config26').onsubmit=e=>{
   e.preventDefault()
   const form=new FormData(e.currentTarget)
   location.hash='#cuoi-ky/de/'+form.get('code')+'/'+form.getAll('size').map(Number).join('-')
  }
  return
 }
 const i=match?Number(match[2])-1:0
 const sizes=quick?[3,4,5]:match?.[3]?match.slice(3).map(Number):counts
 if(sizes.some((v,j)=>v<1||v>limits[j]))return final26('#cuoi-ky')
 const suffix='/'+(i+1)+'/'+sizes.join('-')
 const views={'de':'Đề thi','phieu':'Phiếu trả lời','dap-an':'Đáp án','loi-giai':'Lời giải'}
 const caption=drill?groups[drill[1]-1]+' · Bộ '+drill[2]:quick?'Ôn cấp tốc · Lượt '+(i+1):views[mode]+' · '+codes[i]+' · '+sizes.join('–')
 const rows=drill?sets.slice(2*(drill[2]-1),2*drill[2]).flatMap(set=>set[2]).filter(id=>tf[id].group===drill[1]-1).map(id=>{
  const t=tf[id]
  return {kind:'tf',id,text:t.text,options:['Đúng','Sai'],key:t.ok?0:1,why:t.why,lesson:t.lesson}
 }):paper26(i,sizes)
 const letters='ABCD'
 const key=r=>r.kind==='num'?String(+r.key.toFixed(6)).replace('.',','):r.kind==='one'?letters[r.key]:r.options[r.key]
 const table=r=>r.table?`<div class="f26table"><table>${r.table.map(row=>'<tr>'+row.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')}</table></div>`:''
 const explain=r=>`<div class="f26why">${esc(r.why)}</div>${r.lesson?`<a href="#ly-thuyet/${r.lesson.replace('.','/')}">Ôn mục ${r.lesson}</a><p class="muted">${esc(lessons21[r.lesson][0])}</p>`:''}`
 const heading=(r,j)=>drill||j&&rows[j-1].kind===r.kind?'':'<h2>'+titles[r.kind]+'</h2>'
 const stem=(r,j)=>`<p><b>Câu ${j+1}.</b> ${esc(r.text)}</p>${table(r)}`
 const question=(r,j,interactive)=>{
  const name='r'+j
  let fields
  if(r.kind==='num')fields=interactive?`<input type="text" name="${name}" aria-label="Kết quả câu ${j+1}" placeholder="Nhập kết quả" maxlength="40">`:'Kết quả .........................................'
  else fields=r.options.map((o,k)=>{
   const label=(r.kind==='one'?letters[k]+'. ':'')+esc(o)
   return interactive?`<label><input type="radio" name="${name}" value="${k}"> ${label}</label>`:`<div>${r.kind==='tf'?'□ ':''}${label}</div>`
  }).join('')
  return heading(r,j)+`<article class="f26q" role="group" aria-label="Câu ${j+1}">${stem(r,j)}<div class="${r.kind==='tf'?'row':''}">${fields}</div></article>`
 }
 const guide='Nhập số thập phân với dấu phẩy hoặc dấu chấm. Giữ đủ chữ số ở bước trung gian. Sai số cho phép ±0,0005.'
 if(quick||drill){
  screen26(`${back}<h1>${caption}</h1><p>${quick?guide+' ':''}Mỗi câu đúng tính 1 điểm luyện tập. Bỏ trống hoặc sai tính 0. Kết quả chỉ hiện trong lượt này.</p>
   <form id="quiz26">${rows.map((r,j)=>question(r,j,true)).join('')}<p role="alert" id="err26"></p><button class="primary">Nộp và xem giải thích</button></form>`)
  $('quiz26').onsubmit=e=>{
   e.preventDefault()
   const form=new FormData(e.currentTarget)
   const answers=rows.map((r,j)=>form.get('r'+j)?.trim()||'')
   const invalid=rows.findIndex((r,j)=>r.kind==='num'&&answers[j]&&!Number.isFinite(num(answers[j])))
   if(invalid!==-1){
    $('err26').textContent='Câu '+(invalid+1)+' cần một số thập phân.'
    e.currentTarget.elements['r'+invalid].focus()
    return
   }
   const ok=rows.map((r,j)=>answers[j]!==''&&(r.kind==='num'?Math.abs(num(answers[j])-r.key)<=0.000500000001:+answers[j]===r.key))
   const summary=Object.entries(titles).map(([kind,name])=>{
    const n=rows.filter(r=>r.kind===kind).length
    return n?`<span>${name} · ${rows.filter((r,j)=>r.kind===kind&&ok[j]).length}/${n}</span>`:''
   }).join('')
   screen26(`${back}<h1>${caption}</h1><h2>Kết quả · ${ok.filter(Boolean).length}/${rows.length}</h2>
    <div class="row">${summary}</div><p><button id="retry26">Làm lại</button></p>
    ${rows.map((r,j)=>{
     const mine=answers[j]===''?'Bỏ trống':r.kind==='num'?esc(answers[j]):r.kind==='tf'?r.options[answers[j]]:letters[answers[j]]
     return `<article class="f26q">${stem(r,j)}<p><strong>${ok[j]?'Chính xác':'Cần xem lại'}</strong> · Bạn chọn ${mine} · Đáp án ${key(r)}</p>${explain(r)}</article>`
    }).join('')}`)
   $('retry26').onclick=()=>final26(hash)
  }
  return
 }
 const toolbar=`<div class="f26tools">${back}<div class="f26links">${Object.entries(views).map(([v,t])=>v===mode?`<strong>${t}</strong>`:link('/'+v+suffix,t)).join('')}<button class="primary" id="print26">In A4 / Lưu PDF</button></div></div>`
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
