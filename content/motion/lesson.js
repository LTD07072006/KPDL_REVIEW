const motionLessons = [
 {
  id:'apriori', group:'Luật kết hợp', title:'Apriori · Bánh mì và sữa có hay đi cùng nhau?',
  lead:'Siêu thị có 6 hóa đơn. Xét luật bánh mì → sữa với độ hỗ trợ tối thiểu 50% và độ tin cậy tối thiểu 70%.',
  steps:[
   ['Đếm theo hóa đơn','Giỏ 1, 2, 3, 4 có bánh mì. Giỏ 1, 2, 4, 5 có sữa. Táo xuất hiện ở giỏ 2 và 6. Mỗi món chỉ tính một lần trong mỗi giỏ.'],
   ['Loại ứng viên không đủ hỗ trợ','Cần ít nhất 3 giỏ. Táo chỉ có 2 nên mọi tập chứa táo cũng có tối đa 2. Chỉ còn cặp bánh mì và sữa cần xét.'],
   ['Tính độ hỗ trợ','Ba giỏ màu xanh (1, 2, 4) có cả hai món. Support = 3/6 = 50%, vừa đủ ngưỡng.'],
   ['Kiểm tra chiều của luật','Trong 4 giỏ có bánh mì, giỏ 3 thiếu sữa. Confidence = 3/4 = 75%, vượt 70%. Lift = 0,75 ÷ (4/6) = 1,125.']
  ],
  trap:'Độ hỗ trợ chia cho tất cả giỏ. Độ tin cậy chia cho số giỏ chứa vế trái. Hai chiều ở đây tình cờ bằng nhau vì mỗi món đều có 4 giỏ. Luật chưa chứng minh quan hệ nhân quả.',
  source:'4. Luật kết hợp · tr. 12–18, 29–37, 68', lesson:'4/2'
 },
 {
  id:'knn',group:'Phân lớp',title:'k-NN · Đơn hàng mới thuộc nhóm nào?',
  lead:'Mỗi đơn có hai đặc trưng đã chuẩn hóa là giá trị đơn và số món. Chấm tròn A là đơn thường, tam giác B là đơn cần kiểm tra. Chọn k = 3.',
  steps:[
   ['Đặt đơn X lên lưới','12 đơn cũ đã có nhãn. X màu vàng chưa có nhãn. Lấy X làm gốc tọa độ, mỗi bước lưới bằng 1 đơn vị.'],
   ['Đo khoảng cách Euclid','Với mỗi đơn, tính d = √(Δx² + Δy²). Tam giác cách X một ô sang trái và một ô lên trên có d = √2.'],
   ['Lấy đúng 3 hàng xóm','Theo thứ tự gần đến xa, ta gặp A bên phải (1), B bên trái phía trên (√2) và A phía dưới (2). Điểm trên đường tròn vẫn được tính.'],
   ['Bỏ phiếu đa số','A nhận 2 phiếu, B nhận 1. Dự đoán đơn thường. Mỗi hàng xóm có một phiếu, dù khoảng cách khác nhau.']
  ],
  trap:'k là số hàng xóm, không phải số lớp. Nếu chưa chuẩn hóa, đặc trưng có thang đo lớn có thể chi phối khoảng cách. Tỷ lệ 2/3 phiếu chưa phải xác suất đã hiệu chỉnh.',
  source:'7. Phân lớp · tr. 65–66',lesson:'6/5'
 },
 {
  id:'kmeans',group:'Phân cụm',title:'K-means · Vì sao ba điểm đổi cụm?',
  lead:'Nhóm 14 khách hàng theo hai điểm số cùng thang đo về tần suất mua và mức chi tiêu. Chưa có nhãn. Mỗi dấu × là tâm một cụm.',
  steps:[
   ['Khởi tạo hai tâm','Chọn A = (1, 2) và B = (3, 4). Hai tâm cùng nằm về phía trái. Các điểm dữ liệu cố định suốt quá trình.'],
   ['Gán về tâm gần nhất','So sánh khoảng cách Euclid đến hai tâm. Nếu bằng nhau, chọn A. Lượt đầu có 4 điểm ở A và 10 ở B.'],
   ['Lấy trung bình từng tọa độ','A nhận (1, 2), (1, 4), (2, 3), (3, 2). Tâm mới là (7/4, 11/4) = (1,75; 2,75). Tâm B chuyển tới (6,3; 4,3).'],
   ['Gán lại rồi kiểm tra','Các điểm (2, 5), (3, 4), (4, 3) chuyển từ B sang A. Hai tâm mới xấp xỉ (2,29; 3,29) và (7,71; 4,43). Gán lại vẫn là 7–7 nên dừng.']
  ],
  trap:'K-means dừng vì phép gán đã ổn định. Hai cụm bằng nhau về kích thước chỉ là tình cờ. Khởi tạo khác có thể dẫn tới nghiệm khác.',
  source:'5. Phân cụm · tr. 37–45',lesson:'5/4'
 },
 {
  id:'self',group:'Bán giám sát',title:'Self-Training · Khi nào nên tin nhãn dự đoán?',
  lead:'Cảm biến đo độ rung của máy. Chỉ có hai mẫu được kiểm tra thật, 1 là bình thường (A), 9 là bất thường (B). Vòng kép đánh dấu nhãn giả.',
  steps:[
   ['Học từ hai nhãn thật','L = {1, 9} có nhãn, U = {2, 3, 5, 7, 8} chưa có nhãn. Bộ phân lớp chọn tâm lớp gần hơn. Ban đầu biên nằm tại 5.'],
   ['Chọn dự đoán đủ tin cậy','Ví dụ dùng điểm d xa / (d gần + d xa) và ngưỡng 77%. Mẫu 2 cách hai tâm 1 và 7 nên đạt 7/8 = 87,5%. Mẫu 3 chỉ đạt 6/8 = 75%.'],
   ['Gán nhãn giả và huấn luyện lại','Chuyển 2 vào lớp A và 8 vào B. Tính lại trung bình mỗi lớp được 1,5 và 8,5. Lúc này 3 và 7 cùng đạt 5,5/7 ≈ 78,6%.'],
   ['Dừng khi hết mẫu đủ ngưỡng','Thêm 3 vào A và 7 vào B. Hai tâm trở thành 2 và 8. Mẫu 5 cách đều hai tâm, chỉ đạt 50% nên giữ lại để người kiểm tra.']
  ],
  trap:'Ngưỡng 77% và công thức điểm là lựa chọn cho ví dụ này. Nhãn giả có thể sai và làm sai cả lần học sau. Không dùng nhãn giả làm đáp án chuẩn để đánh giá.',
  source:'7. Phân lớp · tr. 73–77, 83',lesson:'6/9'
 }
]

function motionSection(m){
 if(['forest','bagging','boost','xgboost'].includes(m.id))return 'Tổ hợp mô hình'
 if(['cover','aq','cn2','ripper','oner','c45rules','beam','conflict','mdl','specialize','rulequality'].includes(m.id))return 'Học luật phân lớp'
 if(['gis','iis','newton','lbfgs','conjugate','ascent','descent','sgd'].includes(m.id))return 'Tối ưu hóa'
 if(['fptree','fpgrowth','project'].includes(m.id))return 'FP-Tree và FP-Growth'
 if(['grid','hcs','subspace','som'].includes(m.id))return 'Lưới, đồ thị và không gian con'
 if(m.lesson.startsWith('7/'))return 'Mạng nơron và học sâu'
 if(m.lesson.startsWith('10/'))return 'Khoảng cách và độ tương tự'
 return ({
  '4/2':'Tìm tập phổ biến','4/3':'Tập cực đại','4/4':'Sinh luật','4/6':'Đánh giá và lọc luật',
  '5/2':'Phân cấp','5/3':'Tiêu chí gộp cụm','5/4':'Phân hoạch và khởi tạo',
  '5/5':'Xu hướng cụm và chọn k','5/6':'Mật độ','5/7':'Đánh giá cụm','5/8':'Mô hình trộn',
  '6/1':'Chia dữ liệu và so sánh mô hình','6/2':'Cây quyết định','6/3':'Độ thuần của nút',
  '6/4':'Bayes','6/5':'Láng giềng và tìm kiếm','6/6':'SVM và hồi quy',
  '6/7':'Đường cong đánh giá','6/8':'Độ đo phân lớp','6/9':'Học bán giám sát'
 })[m.lesson]||m.group
}

function showMotion(hash){
 const all=[...motionLessons,...motionCatalog]
 const item=all.find(m=>m.id===hash.split('/')[1]) || motionLessons[0]
 const sections=new Map()
 for(const m of all.filter(m=>m.group===item.group)){
  const section=motionSection(m)
  if(!sections.has(section))sections.set(section,[])
  sections.get(section).push(m)
 }
 const group=[...sections.values()].flat()
 const idx=group.indexOf(item)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let [gif,still]=motionArt[item.id] || drawMotion(item,!reduced)
 const name=m=>motionArt[m.id]?m.title.split(' · ')[0]:m.title
 const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').replace(/[^a-z0-9]/g,'')
 const options=list=>list.map(m=>`<option value="${m.id}" ${m===item?'selected':''}>${name(m)}</option>`).join('')
 const neighbor=(j,label)=>`<a href="#minh-hoa/${group[(idx+j+group.length)%group.length].id}">${label}</a>`
 screen(20,`<div class="motionLab">
  <h1>Minh họa thuật toán</h1>
  <div class="motionTopics">${motionLessons.map(m=>`<a href="#minh-hoa/${m.id}" ${m.group===item.group?'aria-current="page"':''}>${m.group} (${all.filter(x=>x.group===m.group).length})</a>`).join('')}</div>
  <div class="motionBrowse">
   <select aria-label="Chọn minh họa theo nhóm">${[...sections].map(([title,list])=>`<optgroup label="${title}">${options(list)}</optgroup>`).join('')}</select>
   <details><summary>Tìm trong ${all.length} minh họa</summary>
    <input type="search" placeholder="Ví dụ: DBSCAN, C4.5, EM…" aria-label="Tìm theo tên thuật toán">
    <div class="motionResults"></div>
   </details>
  </div>
  <article>
   <h2>${item.title}</h2>
   <p>${item.lead||item.trap}</p>
   <div class="motionBody">
    <div>
     <div class="motionView"><img alt=""></div>
     <div class="motionControls">
      <button class="primary" type="button"></button>
      <button type="button" aria-label="Bước trước">←</button>
      <button type="button" aria-label="Bước sau">→</button>
      <a href="#" download="${item.id}.gif">Tải GIF</a>
     </div>
    </div>
    <div class="motionNotes" role="group" aria-label="Chọn bước để xem hình tĩnh">
     ${item.steps.map(([title,note],i)=>`<button type="button"><b>${i+1}</b><span><strong>${title}</strong>${note}</span></button>`).join('')}
     <div class="motionCaption"></div>
    </div>
   </div>
   ${item.lead?`<aside><strong>Dễ nhầm</strong> ${item.trap}</aside>`:''}
   <footer>Ví dụ tự dựng · Tham chiếu PDF ${item.source} <a href="#ly-thuyet/${item.lesson}">Lý thuyết liên quan →</a></footer>
   <div class="motionPager">${neighbor(-1,'← Mục trước')}<span>${idx+1} / ${group.length}</span>${neighbor(1,'Mục sau →')}</div>
  </article>
 </div>`)
 const root=app.querySelector('.motionLab')
 const browse=root.querySelector('.motionBrowse')
 browse.querySelector('select').onchange=e=>location.hash='#minh-hoa/'+e.target.value
 const input=browse.querySelector('input')
 function results(){
  const query=fold(input.value)
  const found=all.filter(m=>fold(m.title+' '+m.group+' '+motionSection(m)).includes(query)||fold(m.id)===query)
  browse.querySelector('.motionResults').innerHTML=found.map(m=>`<a href="#minh-hoa/${m.id}">${name(m)}<small>${m.group}</small></a>`).join('')||'Không tìm thấy. Thử tên viết tắt hoặc bỏ dấu.'
 }
 input.oninput=results
 browse.querySelector('.motionResults').onclick=e=>{
  if(e.target.closest('a'))browse.querySelector('details').open=false
 }
 browse.querySelector('details').ontoggle=e=>{
  if(e.target.open){results();input.focus()}
 }
 const download=root.querySelector('[download]')
 function ensureGif(){
  if(!gif)gif=drawMotion(item,true)[0]
  download.href='data:image/gif;base64,'+gif
 }
 download.onclick=ensureGif
 const img=root.querySelector('img')
 const [play,prev,next]=root.querySelectorAll('.motionControls button')
 const steps=[...root.querySelectorAll('.motionNotes button')]
 let timer, index=0, playing=false
 if(matchMedia('(max-width:920px), (max-height:850px)').matches)
  root.scrollIntoView({block:'start'})
 function select(n){
  index=n
  prev.disabled=n===0
  next.disabled=n===3
  steps.forEach((el,j)=>el.setAttribute('aria-pressed',String(n===j)))
  root.querySelector('.motionCaption').replaceChildren(steps[n].querySelector('span').cloneNode(true))
 }
 function freeze(n){
  clearInterval(timer)
  playing=false
  select(n)
  img.alt=item.steps[n].join('. ')
  img.src='data:image/png;base64,'+still
  img.style.transform='translateY(-'+n*25+'%)'
  play.textContent='Phát lại GIF'
 }
 function start(){
  ensureGif()
  playing=true
  select(0)
  img.alt=item.title+'. Bốn bước được giải thích trong phần văn bản.'
  img.style.transform=''
  img.src='data:image/gif;base64,'+gif
  play.textContent='Dừng GIF'
  timer=setInterval(()=>{
   if(!root.isConnected)return clearInterval(timer)
   if(index===3)return freeze(3)
   select(index+1)
  },4000)
 }
 play.onclick=()=>playing?freeze(index):start()
 prev.onclick=()=>freeze(index-1)
 next.onclick=()=>freeze(index+1)
 steps.forEach((el,n)=>el.onclick=()=>{
  freeze(n)
  if(img.parentElement.getBoundingClientRect().top<0)
   img.parentElement.scrollIntoView({block:'start'})
 })
 if(reduced)freeze(0)
 else start()
}
