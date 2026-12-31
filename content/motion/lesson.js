const motionLessons = [
 {
  id:'apriori', group:'Luật kết hợp', title:'Apriori · Quét giỏ, cắt tỉa, sinh luật & Lift',
  lead:'Siêu thị có 6 hóa đơn gồm 4 món (Bánh mì, Sữa, Bơ, Táo). Chọn minsup = 50% (≥ 3 giỏ) và minconf = 70%. Theo dõi trọn quy trình từ đếm L₁ đến kiểm định Lift.',
  steps:[
   ['Quét CSDL & đếm L₁','Đọc lần lượt 6 hóa đơn: Bánh mì (4), Sữa (5), Bơ (3), Táo (2). Mỗi món chỉ tính tối đa một lần trong mỗi hóa đơn.'],
   ['Cắt tỉa theo nguyên lý Apriori','Táo chỉ có 2/6 < 50% nên bị loại. Mọi tập chứa Táo (MT, ST, BT…) lập tức bị cắt tỉa không cần đếm.'],
   ['Nối L₁ → C₂ & đếm cặp','Từ {M, S, B} sinh 3 cặp: M&S = 3/6 (50%), M&B = 3/6 (50%) đạt; S&B = 2/6 (33%) bị loại nên bộ ba M&S&B cũng bị tỉa luôn.'],
   ['Sinh luật mạnh (minconf 70%)','Xét Bánh mì → Sữa: có 4 giỏ chứa Bánh mì, trong đó 3 giỏ có Sữa → Conf = 3/4 = 75% ≥ 70%, Support = 50% → đạt luật mạnh.'],
   ['So sánh hai chiều luật','Bánh mì → Bơ có Conf = 3/4 = 75%, nhưng chiều ngược Bơ → Bánh mì đạt 3/3 = 100%. Cùng Support nhưng Confidence không đối xứng!'],
   ['Kiểm định Lift (luật thú vị)','Dù cùng Conf = 75%, Bánh mì → Sữa có Lift = 0,75/(5/6) = 0,90 < 1 (do Sữa quá phổ biến), còn Bánh mì → Bơ có Lift = 1,50 > 1 (cộng hưởng thật).']
  ],
  trap:'Độ hỗ trợ chia cho tổng số giỏ (6). Độ tin cậy chia cho số giỏ chứa vế trái. Luật mạnh (Support & Confidence cao) vẫn có thể có Lift ≤ 1 nếu vế phải quá phổ biến.',
  source:'4. Luật kết hợp · tr. 12–18, 29–39, 68', lesson:'4/2'
 },
 {
  id:'knn', group:'Phân lớp', title:'k-NN · Phân lớp đa lớp (A, B, C), chọn k & phá hòa',
  lead:'14 mẫu đã có nhãn thuộc 3 lớp A (tròn), B (tam giác), C (thoi) trong mặt phẳng 2D. Điểm X cần phân lớp theo khoảng cách Euclid với k = 1, k = 3 và k = 5.',
  steps:[
   ['Không gian 3 lớp A, B, C','k-NN là phương pháp học lười (lazy learning), không dựng hàm phân tách trước và xử lý tự nhiên mọi bài toán nhiều lớp.'],
   ['Đo khoảng cách Euclid tới mọi mẫu','Tính d = √(Δx² + Δy²) từ X đến cả 14 điểm và xếp tăng dần: gần nhất là B (1,00), A (1,41), A (2,00), C (2,24), C (2,24).'],
   ['Xét k = 1 (nhạy với nhiễu)','Vòng tròn chỉ chứa 1 điểm gần nhất là lớp B (d = 1,00) → gán X thuộc B. Nếu điểm này là nhiễu thì dự đoán sai ngay.'],
   ['Tăng k = 3 (đổi sang lớp A)','Mở rộng vòng tròn lấy 3 láng giềng: 2 phiếu A và 1 phiếu B → A thắng đa số 2–1. Nhãn dự đoán đổi từ B sang A!'],
   ['Tăng k = 5 (hòa phiếu đa lớp)','Gom thêm 2 điểm lớp C (d = 2,24) tạo tỉ số 2 A – 1 B – 2 C. Ngay cả khi k lẻ, bài toán 3 lớp vẫn có thể hòa phiếu!'],
   ['Phá hòa & chọn k hợp lý','Theo slide cô Quỳnh (tr. 66): khi hòa phiếu, chọn lớp có tổng khoảng cách nhỏ hơn → Σd(A)=3,41 < Σd(C)=4,47 nên chọn A.']
  ],
  trap:'k là số láng giềng, không phải số lớp. Nếu không chuẩn hóa dữ liệu, thuộc tính có miền lớn sẽ chi phối khoảng cách. Khi có từ 3 lớp trở lên, k lẻ vẫn có thể hòa phiếu.',
  source:'7. Phân lớp · tr. 65–66', lesson:'6/5'
 },
 {
  id:'kmeans', group:'Phân cụm', title:'K-means · Phân hoạch 3 cụm (A, B, C), hội tụ & Elbow',
  lead:'18 điểm chưa có nhãn trong không gian 2D với k = 3 tâm cụm (dấu ×). Theo dõi trọn 2 vòng lặp gán cụm – cập nhật tâm cho đến khi hội tụ và cách chọn k bằng Elbow.',
  steps:[
   ['Khởi tạo k = 3 tâm ban đầu','Đặt 3 dấu × làm tâm ban đầu (nên chọn xa nhau theo Maximin để tránh rơi vào cực tiểu cục bộ). Các điểm dữ liệu cố định suốt quá trình.'],
   ['Vòng 1 · Gán về tâm gần nhất','Mỗi điểm tính khoảng cách Euclid tới 3 tâm và vào cụm gần nhất: A = 5 điểm, B = 9 điểm, C = 4 điểm (SSE ≈ 93,0).'],
   ['Vòng 1 · Cập nhật tâm về trung bình','Lấy trung bình tọa độ (x̄, ȳ) từng cụm và dời 3 dấu × sang vị trí mới. Tổng sai số bình phương SSE giảm mạnh còn 54,0.'],
   ['Vòng 2 · Gán lại (điểm biên đổi cụm)','So lại khoảng cách tới 3 tâm mới: 2 điểm ở vùng biên (viền vàng) đổi sang cụm gần hơn → A = 6, B = 7, C = 5 (SSE ≈ 42,0).'],
   ['Vòng 2 · Cập nhật tâm & hội tụ','Tính lại 3 tâm mới (SSE ≈ 37,0). Kiểm tra gán lại lần nữa không còn điểm nào đổi cụm → thuật toán K-means dừng!'],
   ['Chọn số cụm k bằng Elbow','Vẽ SSE theo k = 1..5: SSE giảm rất mạnh tới k = 3 rồi phẳng dần từ k = 4 trở đi → khuỷu tay tại k = 3 là lựa chọn hợp lý.']
  ],
  trap:'K-means tối thiểu hóa tổng bình phương khoảng cách (SSE), chỉ tạo cụm dạng cầu lồi, nhạy với ngoại lệ và khởi tạo tâm ban đầu. Cần biết trước k.',
  source:'5. Phân cụm · tr. 37–46', lesson:'5/4'
 },
 {
  id:'self', group:'Bán giám sát', title:'Self-Training · Tự huấn luyện 3 lớp (A, B, C) & rủi ro lan sai',
  lead:'Tập nhãn thật L chỉ có 3 mẫu đại diện cho 3 lớp A, B, C, trong khi tập chưa nhãn U có 10 mẫu. Vòng đơn là nhãn thật, vòng kép là nhãn giả được nạp qua từng vòng.',
  steps:[
   ['Tập nhãn thật L nhỏ & tập U lớn','Gán nhãn thủ công rất tốn kém nên chỉ có 3 mẫu neo thật (A, B, C) và 10 điểm dấu ? chưa có nhãn.'],
   ['Huấn luyện bộ phân lớp ban đầu','Dùng duy nhất 3 mẫu thật L để dựng bộ phân lớp θ₀ và chia sơ khởi 3 vùng quyết định trên mặt phẳng.'],
   ['Chấm độ tin cậy trên tập U','Dự đoán toàn bộ tập U và chọn các mẫu vượt ngưỡng tin cậy ≥ 80%. Có 3 điểm sát tâm đạt 89%–91%; hai điểm ở giữa chỉ đạt 52%–56%.'],
   ['Vòng 1 · Gán nhãn giả & học lại','Gắn nhãn giả (vòng kép) cho 3 mẫu tự tin nhất, đưa vào tập huấn luyện cùng L rồi cập nhật lại biên phân tách.'],
   ['Vòng 2 · Mở rộng vùng tin cậy','Mô hình mới mạnh hơn → tiếp tục gán nhãn giả cho 5 mẫu vùng trong (81%–86%), giúp biên quyết định bám sát ranh giới tự nhiên 3 cụm.'],
   ['Dừng & cảnh báo lan truyền sai','Giữ lại 2 điểm đỏ mơ hồ (52%, 56%) để chuyên gia gán nhãn. Không dùng nhãn giả làm tập test vì nhãn giả sai sớm sẽ làm hỏng các vòng sau!']
  ],
  trap:'Self-Training dễ triển khai với mọi bộ phân lớp có sẵn, nhưng nếu vòng đầu gán nhầm nhãn giả với độ tin cậy ảo cao, lỗi sai sẽ khuếch đại qua các vòng lặp sau.',
  source:'7. Phân lớp · tr. 73–77, 83', lesson:'6/9'
 }
]

function motionSection(m) {
 if (['ensemble'].includes(m.id)) return 'Tổ hợp mô hình'
 if (['rulebased','c45rules'].includes(m.id)) return 'Phân lớp dựa trên luật'
 if (['fptree','fpgrowth'].includes(m.id)) return 'FP-Tree và FP-Growth'
 return ({
  '4/2':'Apriori, Vét cạn & ECLAT', '4/5':'FP-Tree và FP-Growth', '4/6':'Đánh giá luật kết hợp',
  '5/2':'Phân cụm phân cấp', '5/3':'Tiêu chí nối cụm', '5/4':'Phân cụm phân hoạch',
  '5/6':'Phân cụm mật độ (DBSCAN)', '5/7':'Đánh giá phân cụm', '5/8':'Phân cụm phân bố (GMM & EM)',
  '6/2':'Cây quyết định', '6/3':'Độ đo chia nhánh (Entropy / Gini)', '6/4':'Phân lớp Bayes',
  '6/5':'k-Láng giềng gần nhất', '6/6':'Máy vector hỗ trợ (SVM)',
  '6/7':'Đường cong ROC & AUC', '6/8':'Ma trận nhầm lẫn & P/R/F1', '6/9':'Học bán giám sát',
  '10/1':'Độ đo khoảng cách'
 })[m.lesson] || m.group
}

function showMotion(hash) {
 const all = [...motionLessons, ...motionCatalog]
 const item = all.find(m => m.id === hash.split('/')[1]) || motionLessons[0]
 const sections = new Map()
 for (const m of all.filter(m => m.group === item.group)) {
  const section = motionSection(m)
  if (!sections.has(section)) sections.set(section, [])
  sections.get(section).push(m)
 }
 const group = [...sections.values()].flat()
 const idx = group.indexOf(item)
 const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
 let [gif, still] = motionArt[item.id] || drawMotion(item, !reduced)
 const totalSteps = item.steps.length
 const name = m => motionArt[m.id] ? m.title.split(' · ')[0] : m.title
 const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').replace(/[^a-z0-9]/g, '')
 const options = list => list.map(m => `<option value="${m.id}" ${m === item ? 'selected' : ''}>${name(m)}</option>`).join('')
 const neighbor = (j, label) => `<a href="#minh-hoa/${group[(idx + j + group.length) % group.length].id}">${label}</a>`
 screen(20, `<div class="motionLab">
  <h1>Minh họa thuật toán</h1>
  <p class="motionSub">Bộ ${all.length} minh họa tinh gọn theo slide bài giảng cô Lê Hoàng Quỳnh · Tốc độ chậm 6,5 giây/bước (6 bước/GIF), phủ đủ toàn bộ các nhóm thuật toán trọng tâm.</p>
  <div class="motionTopics">${motionLessons.map(m => `<a href="#minh-hoa/${m.id}" ${m.group === item.group ? 'aria-current="page"' : ''}>${m.group} (${all.filter(x => x.group === m.group).length})</a>`).join('')}</div>
  <div class="motionBrowse">
   <select aria-label="Chọn minh họa theo nhóm">${[...sections].map(([title, list]) => `<optgroup label="${title}">${options(list)}</optgroup>`).join('')}</select>
   <details><summary>Tìm nhanh (${all.length} mục)</summary>
    <input type="search" placeholder="Ví dụ: DBSCAN, FP-Growth, Naive Bayes, TSVM…" aria-label="Tìm theo tên thuật toán">
    <div class="motionResults"></div>
   </details>
  </div>
  <article>
   <h2>${item.title}</h2>
   <p>${item.lead || item.trap}</p>
   <div class="motionBody">
    <div>
     <div class="motionView"><img alt=""></div>
     <div class="motionControls">
      <button class="primary" type="button"></button>
      <button type="button" aria-label="Bước trước">←</button>
      <button type="button" aria-label="Bước sau">→</button>
      <span class="motionPace">6 bước · 6,5 giây/bước</span>
      <a href="#" download="${item.id}.gif">Tải GIF</a>
     </div>
    </div>
    <div class="motionNotes" role="group" aria-label="Chọn bước để xem hình tĩnh">
     ${item.steps.map(([title, note], i) => `<button type="button"><b>${i + 1}</b><span><strong>${title}</strong>${note}</span></button>`).join('')}
     <div class="motionCaption"></div>
    </div>
   </div>
   ${item.lead ? `<aside><strong>Dễ nhầm</strong> ${item.trap}</aside>` : ''}
   <footer>Ví dụ minh họa theo slide · Tham chiếu PDF ${item.source} <a href="#ly-thuyet/${item.lesson}">Lý thuyết liên quan →</a></footer>
   <div class="motionPager">${neighbor(-1, '← Mục trước')}<span>${idx + 1} / ${group.length}</span>${neighbor(1, 'Mục sau →')}</div>
  </article>
 </div>`)
 const root = app.querySelector('.motionLab')
 const browse = root.querySelector('.motionBrowse')
 browse.querySelector('select').onchange = e => location.hash = '#minh-hoa/' + e.target.value
 const input = browse.querySelector('input')
 function results() {
  const query = fold(input.value)
  const found = all.filter(m => fold(m.title + ' ' + m.group + ' ' + motionSection(m)).includes(query) || fold(m.id) === query)
  browse.querySelector('.motionResults').innerHTML = found.map(m => `<a href="#minh-hoa/${m.id}">${name(m)}<small>${m.group}</small></a>`).join('') || 'Không tìm thấy. Thử tên viết tắt hoặc bỏ dấu.'
 }
 input.oninput = results
 browse.querySelector('.motionResults').onclick = e => {
  if (e.target.closest('a')) browse.querySelector('details').open = false
 }
 browse.querySelector('details').ontoggle = e => {
  if (e.target.open) { results(); input.focus() }
 }
 const isAssetUrl = val => typeof val === 'string' && val.startsWith('./')
 const mediaSrc = (val, mime) => isAssetUrl(val) ? val : 'data:' + mime + ';base64,' + val
 const download = root.querySelector('[download]')
 function ensureGif() {
  if (!gif) gif = drawMotion(item, true)[0]
  download.href = mediaSrc(gif, 'image/gif')
 }
 if (isAssetUrl(gif)) {
  download.href = gif
  if (location.protocol === 'file:') {
   download.target = '_blank'
   download.rel = 'noopener'
   download.title = 'Mở tệp GIF cục bộ (nhấn Ctrl+S hoặc chuột phải để lưu)'
  }
 }
 download.onclick = ensureGif
 const img = root.querySelector('img')
 const [play, prev, next] = root.querySelectorAll('.motionControls button')
 const steps = [...root.querySelectorAll('.motionNotes button')]
 let timer, index = 0, playing = false
 if (matchMedia('(max-width:920px), (max-height:850px)').matches)
  root.scrollIntoView({ block: 'start' })
 function select(n) {
  index = n
  prev.disabled = n === 0
  next.disabled = n === totalSteps - 1
  steps.forEach((el, j) => el.setAttribute('aria-pressed', String(n === j)))
  root.querySelector('.motionCaption').replaceChildren(steps[n].querySelector('span').cloneNode(true))
 }
 function freeze(n) {
  clearInterval(timer)
  playing = false
  select(n)
  img.alt = item.steps[n].join('. ')
  img.src = mediaSrc(still, 'image/png')
  img.style.transform = 'translateY(-' + (n * 100 / totalSteps) + '%)'
  play.textContent = 'Phát lại GIF'
 }
 function start() {
  ensureGif()
  playing = true
  select(0)
  img.alt = item.title + '. Sáu bước minh họa chậm 6,5 giây mỗi bước.'
  img.style.transform = ''
  img.src = mediaSrc(gif, 'image/gif')
  play.textContent = 'Dừng GIF'
  timer = setInterval(() => {
   if (!root.isConnected) return clearInterval(timer)
   if (index === totalSteps - 1) return freeze(totalSteps - 1)
   select(index + 1)
  }, MOTION_STEP_MS)
 }
 play.onclick = () => playing ? freeze(index) : start()
 prev.onclick = () => freeze(index - 1)
 next.onclick = () => freeze(index + 1)
 steps.forEach((el, n) => el.onclick = () => {
  freeze(n)
  if (img.parentElement.getBoundingClientRect().top < 0)
   img.parentElement.scrollIntoView({ block: 'start' })
 })
 if (reduced) freeze(0)
 else start()
}
