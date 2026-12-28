function cards18(group=0,sheet=false){
  const kinds=['Nhận dạng','Mẫu số','Điều kiện','Lỗi hay gặp','Giải ngược']
  const prompts=[
    [0,1,2,3,'Trung bình có trọng số chia cho gì?','Tổng trọng số.','Mỗi giá trị đại diện cho số lượt tương ứng.'],
    [2,1,3,0,'Trong nội suy tuyến tính với chỉ số từ 0, vị trí j ứng với tỷ lệ nào trên dãy n > 1?','j chia cho n − 1.','Từ đầu đến cuối dãy có n − 1 khoảng.'],
    [0,3,1,2,'Mẫu số của mỗi số hạng chi bình phương là gì?','Tần số kỳ vọng.','Độ lệch bình phương được chuẩn hóa theo mức kỳ vọng.'],
    [1,0,2,0,'Khi điền thiếu bằng trung bình, chia tổng cho số nào?','Số giá trị quan sát trong tập dùng để học.','Ô thiếu không được coi là số 0.'],
    [8,7,2,6,'Khi đưa về [0, 1], chia hiệu x − min cho gì?','Max − min.','Độ rộng ban đầu phải khác 0.'],
    [0,2,1,4,'Mẫu số của Jaccard cho hai tập là gì?','Số phần tử của hợp.','Phần chung chỉ được đếm một lần trong hợp.'],
    [0,2,3,4,'Recall của lớp dương dùng mẫu số nào?','TP + FN.','Đây là tất cả mẫu dương thật.'],
    [0,1,3,2,'Trọng số của mỗi nhánh khi tính Gini sau chia có mẫu số nào?','Số mẫu ở nút cha.','Tỷ lệ các nhánh con cộng lại bằng 1.'],
    [0,1,2,0,'Với Laplace cộng 1 cho thuộc tính có k mức, mẫu số trong một lớp là gì?','Số mẫu có thuộc tính đã biết trong lớp cộng k.','Mỗi mức nhận thêm một lượt giả.']
  ]
  const rows=prompts.flatMap(([a,b,c,d,q,ans,reason],j)=>{
    const units=manualData[j+1]
    return [a,b,c,d,units.length-1].map((i,k)=>{
      const u=units[i],ex=u.given+' '+u.result
      if(k===0)return [i,'Dùng quy tắc nào cho bài sau? '+u.given,u.formula[0],u.when,ex]
      if(k===1)return [i,q,ans,reason,ex]
      if(k===2)return [i,'Khi nào dùng cách tính này? '+u.title,u.when,u.trap,ex]
      if(k===3)return [i,'Cần tránh nhầm lẫn nào khi làm bài này? '+u.given,u.trap,u.steps[0],ex]
      return [i,u.given,u.result,u.steps.join(' '),ex]
    })
  })
  const notes = [
    'n đếm mọi quan sát, kể cả giá trị lặp. Các số đo giữ đơn vị gốc. Dãy rỗng không có trung bình.',
    'Phân vị dùng tỷ lệ p từ 0 đến 1. Khoảng biến thiên và IQR giữ đơn vị gốc. Chọn quy ước phân vị theo đề.',
    'Hệ số tương quan không có đơn vị và không xác định khi một cột hằng. Tần số kỳ vọng trong mẫu số phải dương.',
    'Dùng cùng đơn vị cho y, ŷ và phần dư. Không thể ước lượng trung bình nếu thiếu toàn bộ giá trị.',
    'Các mốc chia giữ đơn vị gốc. Điểm z không có đơn vị và cần độ lệch chuẩn dương. Min–max cần cột có độ rộng dương.',
    'Khoảng cách Euclid giữ đơn vị khi các trục cùng đơn vị. Cosine không có đơn vị. KL dùng log₂ cho kết quả theo bit.',
    'Các hệ số không có đơn vị. Khi mẫu số bằng 0, kiểm tra quy ước của đề. Với cụm đơn, thường đặt silhouette bằng 0.',
    'Entropy dùng log₂ tính bằng bit. Gini và Gain Ratio không có đơn vị. Bỏ qua số hạng có xác suất bằng 0 trong entropy.',
    'Xác suất nằm trong [0, 1]. Mật độ có đơn vị nghịch đảo đơn vị đo. Không chuẩn hóa được khi tổng điểm bằng 0.'
  ]
  const cards = rows.map(([i,q,a,why,ex],id)=>({id,g:1+Math.floor(id/5),i,q,a,why,ex}))
  const cardsLessons = manualTopics.flatMap(([title],j)=>manualData[j+1].map((u,i)=>({
    g:j+1,i,u,title,related:cards.filter(c=>c.g===j+1 && c.i===i)
  })))
  const cardKey18 = s=>norm(s.normalize('NFKC')).replace(/[–—-]/g,' ').trim()
  const link = (g,i)=>`<a href="${manualKey(g,i)}">Bài đầy đủ · ${esc(manualData[g][i].title)}</a>`
  const star = id=>study18.stars.includes(id)
  const mark = id=>`<button data-star="${id}" aria-pressed="${star(id)}">${star(id)?'★ Đã lưu':'☆ Lưu thẻ'} · ${kinds[id%5]}</button>`
  const expressions = u=>u.formula.map(s=>`<p>${esc(s)}</p>`).join('')
  screen(10,`<section id="cards18">
    <div class="row spread c18tools">
      <button data-sheet></button><button data-print>In A4</button>
    </div>
    <h1></h1>
    <div class="row c18tools">
      <select aria-label="Dạng bài" data-group><option value="0">Cả 9 dạng</option>
        ${manualTopics.map(([title],j)=>`<option value="${j+1}">${j+1} · ${esc(title)}</option>`).join('')}
      </select>
      <select aria-label="Lọc thẻ" data-filter><option value="all">Tất cả</option><option value="stars">Đã lưu</option><option value="due">Đến hạn</option></select>
      <input type="search" placeholder="Tìm trong dạng đã chọn" aria-label="Tìm thẻ hoặc công thức">
    </div>
    <p class="muted" role="status"></p>
    <div data-body></div>
  </section>`)
  const root = document.getElementById('cards18')
  const get = s=>root.querySelector(s)
  const cardCategories18 = get('[data-group]'), cardFilter18 = get('[data-filter]'), cardSearch18 = get('input')
  cardCategories18.value = String(group)
  let index = 0, back = false
  function render() {
    const due = new Set(cardDue18())
    const query = cardKey18(cardSearch18.value)
    const matches = c=>cardFilter18.value==='stars'?star(c.id):cardFilter18.value==='due'?due.has(c.id):true
    const list = cardsLessons.filter(l=>!+cardCategories18.value || +cardCategories18.value===l.g).flatMap(l=>{
      const common = cardKey18([l.title,l.u.short,l.u.title,l.u.when,...l.u.formula].join(' ')).includes(query)
      const related = l.related.filter(c=>matches(c) && (common || cardKey18([kinds[c.id%5],c.q,c.a,c.why,c.ex].join(' ')).includes(query)))
      if (!sheet) return related
      return related.length || (cardFilter18.value==='all' && common) ? [{...l,related}] : []
    })
    get('h1').textContent = sheet?'Tờ công thức':'Thẻ nhớ'
    get('[data-sheet]').textContent = sheet?'Ôn bằng thẻ':'Tờ công thức'
    get('[data-print]').hidden = !sheet
    get('[data-print]').disabled = !list.length
    get('[role=status]').textContent = list.length
      ? sheet ? `${list.length} bài · In các bài đang hiển thị` : `Thẻ ${index+1}/${list.length} · Tự đánh giá được lưu riêng với điểm thi.`
      : 'Không có kết quả. Thử chọn cả 9 dạng, đổi bộ lọc hoặc xóa từ khóa.'
    const body = get('[data-body]')
    if (!list.length) {body.innerHTML=''; return}
    if (sheet) {
      body.innerHTML = '<p>Σ là tổng, n là số quan sát. Giữ đủ chữ số ở bước giữa, chỉ làm tròn kết quả cuối theo đề.</p>' +
        list.map(({g,i,u,title,related},j)=>`<article class="card">
          ${list[j-1]?.g!==g?`<h2>Dạng ${g} · ${esc(title)}</h2><p>${notes[g-1]}</p>`:''}
          <h3>${g}.${i+1} · ${esc(u.title)}</h3><p>${esc(u.when)}</p>
          <div class="c18math">${expressions(u)}</div>
          <div class="row c18tools">${link(g,i)}${related.map(c=>mark(c.id)).join('')}</div>
        </article>`).join('')
      return
    }
    const {g,i,id,q,a,why,ex} = list[index]
    const last = study18.events.slice().reverse().find(e=>e.mode==='card' && e.version==='card1' && e.id===id)
    body.innerHTML = `<article class="card" data-id="${id}">
      <div class="row spread"><span class="chip">Dạng ${g} · ${esc(manualTopics[g-1][0])}</span>${mark(id)}</div>
      <h2>${esc(q)}</h2>
      <button class="primary" data-flip aria-expanded="${back}" aria-controls="answer18">${back?'Xem lại câu hỏi':'Lật thẻ'}</button>
      <div id="answer18" aria-live="polite">${back?`
        <p><strong>${esc(a)}</strong> ${esc(why)}</p>
        <p><b>Ví dụ</b> · ${esc(ex)}</p>
        <div class="c18math">${expressions(manualData[g][i])}</div>
        ${link(g,i)}
        <div class="row"><button data-rate="wrong">Cần ôn</button><button data-rate="right" class="primary">Đã nhớ</button></div>`:''}</div>
      <div class="row spread"><button data-prev>← Trước</button>
        <small>${last?'Lần gần nhất · '+(last.result==='right'?'Đã nhớ':'Cần ôn'):'Chưa tự đánh giá'}</small>
        <button data-next>Tiếp →</button></div>
    </article>`
    function move(step) {
      index = (index+step+list.length)%list.length
      back = false
      globalThis.track18?.({})
      render()
      get('[data-flip]')?.focus()
    }
    get('[data-next]').onclick = ()=>move(1)
    get('[data-prev]').onclick = ()=>move(-1)
    get('[data-flip]').onclick = ()=>{back=!back; render(); get('[data-flip]').focus()}
    body.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{
      rateCard18(id,g-1,b.dataset.rate==='right')
      if (cardFilter18.value==='due') {
        const remaining = cardDue18()
        if (!remaining.includes(id)) {
          if (index===list.length-1) index=0
          return move(0)
        }
      }
      move(1)
    })
  }
  function reset() {index=0; back=false; render()}
  cardCategories18.onchange=cardFilter18.onchange=cardSearch18.oninput=reset
  get('[data-sheet]').onclick=()=>{sheet=!sheet; reset()}
  get('[data-print]').onclick=()=>window.print()
  root.addEventListener('click',e=>{
    const button = e.target.closest('[data-star]')
    if (!button) return
    const id = +button.dataset.star
    study18.stars = star(id)?study18.stars.filter(x=>x!==id):[...study18.stars,id]
    saveStudy18()
    if (cardFilter18.value==='stars') reset()
    else render()
    get(`[data-star="${id}"]`)?.focus()
  })
  reset()
}
