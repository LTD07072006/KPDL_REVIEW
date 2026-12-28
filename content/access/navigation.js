// Use one history entry per view. Moving between questions only changes the session.
let routing20=false, oralReturn20=''
function address20(hash){
 if(location.hash===hash)return
 try{
  const method=routing20?'replaceState':'pushState'
  history[method](null,'',hash||location.pathname+location.search)
 }catch{}
}
function route20(){
 routing20=true
 try{
  const h=location.hash
  if(/^#van-dap\/(?:[1-9]|1\d|2[0-4])$/.test(h)){
   oralReturn20=h
   return oral19(+h.split('/')[1]-1)
  }
  if(/^#dm(?:0[1-9]|10)$/.test(h))return fixed19(+h.slice(3))
  const destinations=new Map([
   ['#phong-thi',lobby20],['#ngan-hang',bank],['#lich-su',historyView],
   ['#on-ca-nhan',stats18],['#lich-on',schedule18],['#the-hoc',cards18],
   ['#lam-bai',()=>s?play():lobby20()]
  ])
  if(destinations.has(h))return destinations.get(h)()
  return openManualLink()
 }finally{routing20=false}
}
function lobby20(){
 const resume=s?btn(s.done?'Xem kết quả gần nhất':'Tiếp tục làm bài','play()','primary'):''
 const links=Array.from({length:10},(_,j)=>{
  const id=String(j+1).padStart(2,'0')
  return '<a href="#dm'+id+'">DM'+id+'</a>'
 }).join('')
 screen(13,'<div class="lobby20"><h1>Phòng thi</h1><section class="card"><h2>Đề cố định</h2>'+
 '<p>Chọn một mã đề để làm hoặc tiếp tục. Ở chế độ thi, lời giải chỉ hiện sau khi nộp bài.</p>'+
 '<div class="sets20">'+links+'</div><a href="./dm01.html">Mở trang DM01 gốc</a></section>'+
 '<section class="card"><h2>Đề ngẫu nhiên</h2><p>55 câu · 70 điểm. Có thể kiểm tra ngay từng câu.</p>'+
 '<div class="row">'+resume+btn('Tạo đề thường','exam()')+btn('Tạo đề nâng cao','exam(true)')+'</div></section>'+
 '<section class="card"><h2>Vấn đáp</h2><p>24 chuỗi câu hỏi, gợi ý và thang tự chấm riêng.</p><a href="#van-dap/1">Luyện vấn đáp</a></section></div>')
}
function navigation20(p){
 const nav=$('nav')
 const groups=[
  [0,'Tổng quan','home()'],[1,'Ngân hàng','bank()'],[13,'Phòng thi','lobby20()'],
  [3,'Lịch sử','historyView()'],[5,'Ôn tập lý thuyết','theory()'],[4,'Hướng dẫn bài tập','manual()'],
  [8,'Ôn cá nhân','stats18()']
 ]
 const secondary=[
  [6,'Đọc hình','visual17()'],[7,'Mô phỏng','sim17()'],[12,'Vấn đáp',"location.hash='#van-dap/1'"],
  [9,'Lịch ôn','schedule18()'],[10,'Thẻ học','cards18()']
 ]
 const tab=([id,label,action])=>btn(label,action,id===p||id===13&&[2,11].includes(p)?'on':'')
 nav.innerHTML=groups.map(tab).join('')+'<details class="more20"><summary>Công cụ ôn tập</summary><div>'+secondary.map(tab).join('')+'</div></details>'
 nav.querySelector('.on')?.setAttribute('aria-current','page')
 if(p===5&&oralReturn20)app.insertAdjacentHTML('afterbegin','<a class="return20" href="'+oralReturn20+'">← Trở lại vấn đáp '+oralReturn20.split('/')[1]+'</a>')
 if(p!==5&&p!==12)oralReturn20=''
}
function after20(p,top){
 navigation20(p)
 if([1,2].includes(p)&&app.querySelector('.question,.score'))address20('#lam-bai')
 else if([0,1,3,8,9,10,13].includes(p))
  address20(({0:'',1:'#ngan-hang',3:'#lich-su',8:'#on-ca-nhan',9:'#lich-on',10:'#the-hoc',13:'#phong-thi'})[p])
 if(top){
  const heading=app.querySelector('.question,h1,h2')||app
  heading.tabIndex=-1
  heading.focus({preventScroll:true})
  window.scrollTo(0,0)
 }
}
document.addEventListener('keydown',e=>{
 const menu=document.querySelector('.more20[open]')
 if(menu&&e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}
})
document.addEventListener('click',e=>{
 const menu=document.querySelector('.more20[open]')
 if(menu&&!menu.contains(e.target))menu.open=false
})
