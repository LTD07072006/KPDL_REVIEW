// Match only an already visible intermediate or a named alternative, never disclose later steps.
function stepAdvice23(id,mode,steps,i,raw){
 const [label,value,hint]=steps[i]
 const hits=[]
 const compare=(x,msg)=>{if(Number.isFinite(x)&&matches22(raw,x))hits.push(msg)}
 if(id===5&&!mode&&i===1){
   const ab=Math.round(steps[0][1]*100), b=Math.round(steps[2][1]*100)
   compare(ab/100,`Bạn có thể đã dùng support (${ab}/100). Với confidence, nhóm nào thỏa vế trái?`)
   compare(ab/b,`Kết quả khớp ${ab}/${b}, tức chiều B ⇒ A. Thử đổi lại nhóm điều kiện.`)
 }else if(id===11&&!mode&&i===3){
   compare((steps[1][1]+steps[2][1])/2,'Kết quả khớp trung bình cộng. F1 cần trung bình điều hòa.')
 }else if(id===9&&!mode&&i===3){
   compare((steps[1][1]+steps[2][1])/2,'Kết quả khớp trung bình đều hai nút. Kiểm tra kích thước từng nút con.')
 }
 if(!hits.length)for(const [name,v] of steps.slice(0,i))compare(v,'Kết quả trùng bước “'+name+'”. Bạn đã chuyển sang đại lượng mới chưa?')
 if(!hits.length&&value!==0&&number22(raw)!==0){
   compare(-value,'Kết quả có thể bị đảo dấu. Kiểm tra thứ tự phép trừ.')
   for(const factor of [.01,100])compare(value*factor,'Kiểm tra lại cách quy đổi phần trăm và số thập phân.')
 }
 return (hits.length===1?hits[0]:'Chưa xác định được phép tính sai ở bước “'+label+'”.')+' '+hint
}
