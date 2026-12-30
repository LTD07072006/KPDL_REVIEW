function study25(){
 const core=[...core25], hard=Q.filter(q=>q.phase===43).map(q=>q.id)
 const actions=(ids,mode)=>{
  const done=ids.filter(i=>i in db.log), wrong=done.filter(i=>!db.log[i])
  return `<p>Đã chấm ${done.length}/${ids.length} · Đúng lần gần nhất ${done.length-wrong.length}</p>
   <div class="row">${btn('Xem và lọc','extraBank('+mode+')')}
   ${done.length<ids.length?btn('Làm tiếp tối đa 15 câu','practice23(['+ids.filter(i=>!(i in db.log)).slice(0,15)+'])','primary'):''}
   ${wrong.length?btn('Ôn lại '+wrong.length+' câu sai','practice23(['+wrong+'])'):''}</div>`
 }
 screen(18,`<h1>Luyện chuyên sâu</h1>
 <div class="grid"><section class="card"><h2>300 câu trọng tâm</h2>
 <p>16 chủ đề · 165 chọn một, 45 chọn nhiều và 90 bài số. Ưu tiên cách giải khác nhau, bảng và hình. Đây là bộ luyện tự biên.</p>
 ${actions(core,4)}
 <details><summary>Luyện theo chủ đề</summary><div class="row">${T.map((t,i)=>{
   const ids=core.filter(j=>Q[j].t===i)
   return btn(t+' · '+ids.filter(j=>j in db.log).length+'/'+ids.length,'practice23(['+ids+'])')
 }).join('')}</div></details></section>
 <section class="card"><h2>100 bài suy luận</h2>
 <p>4 lượt cùng 25 dạng. Làm một lượt, xem bước sai rồi thử lại với dữ kiện khác. Các bài này luyện riêng ngoài đề thi 55 câu.</p>
 ${actions(hard,5)}
 <div class="row">${[0,1,2,3].map(i=>btn('Lượt '+(i+1)+' · 25 bài','practice23(['+hard.slice(i*25,i*25+25)+'])')).join('')}</div></section></div>
 <section class="card"><h2>Mô phỏng từng bước</h2><p>Chọn thuật toán, dự đoán kết quả rồi đổi một tham số để xem bước nào thay đổi.</p>
 <div class="row">${sim17.models.map((m,i)=>btn(m.name,'sim17('+i+')')).join('')}</div></section>
 <h2>15 dạng bài chuyên sâu</h2>${formats25()}`)
}
