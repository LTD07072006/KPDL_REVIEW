// Compare class scores with the normalized posterior, including the zero-frequency case.
sim17.add('Naive Bayes',[
 ['Tần suất bằng 0',[6,4,0],[4,1,3]],
 ['Lớp hiếm',[2,2,2],[8,3,4]],
 ['Hai lớp cân bằng',[5,4,2],[5,2,3]]
],([,a,b],{smooth=0},{table,f})=>{
 const n=a[0]+b[0], rows=[a,b], controls=[['Làm trơn điều kiện','smooth',['Không','Laplace +1']]]
 const intro='Dự đoán lớp cho X=1, Y=1. Hai thuộc tính nhị phân độc lập có điều kiện theo lớp. Giữ prior thực nghiệm.'+
   table(['Lớp','Số mẫu','X=1','Y=1'],rows.map((r,i)=>['AB'[i],...r]))
 const parts=rows.map(([m,x,y])=>[m/n,(x+smooth)/(m+2*smooth),(y+smooth)/(m+2*smooth)])
 const [u,v]=parts.map(([p,x,y])=>p*x*y), answer=f(u/(u+v))
 const steps=[
  '<h2>Tách xác suất theo lớp</h2><p>Chia số lần xuất hiện cho cỡ lớp. Khi làm trơn, cộng 1 ở tử và 2 ở mẫu vì mỗi thuộc tính có hai giá trị.</p>'+
  table(['Lớp','Prior','P(X=1|C)','P(Y=1|C)'],parts.map((r,i)=>['AB'[i],...r.map(f)])),
  `<h2>Nhân từng hàng</h2><p>Điểm A ≈ ${f(u)}, điểm B ≈ ${f(v)}. Một thừa số bằng 0 sẽ triệt tiêu cả tích.</p>`,
  `<h2>Chuẩn hóa</h2><p>Chia điểm A cho tổng hai điểm trước khi làm tròn. P(A|X=1,Y=1) ≈ ${answer}. Chỉ so hai điểm khi cần nhãn lớp.</p>`]
 return {controls,intro,steps,question:'Xác suất hậu nghiệm của A (làm tròn 4 chữ số thập phân)?',
  answer,choices:[...new Set([f(a[0]/n),f(u),answer,f(1-answer)])].sort((x,y)=>x-y)}
})

sim17.add('Luật kết hợp',[
 ['Hai chiều khác nhau',10,6,4,3],
 ['Độc lập',20,8,5,2],
 ['Cùng xuất hiện ít',12,8,6,3]
],([,n,x,y,z],{direction=0},{table,f})=>{
 const [left,right,a,b]=direction?['B','A',y,x]:['A','B',x,y]
 const rule=left+' → '+right, answer=f(z/a)
 return {controls:[['Chiều luật','direction',['A → B','B → A']]],
  intro:'Mỗi giỏ được đếm đúng một lần.'+table(['','Có B','Không B'],[['Có A',z,x-z],['Không A',y-z,n-x-y+z]]),
  question:'Confidence của '+rule+' (làm tròn 4 chữ số thập phân)?',answer,
  choices:[...new Set([f(z/n),answer,f(z/b),f(b/n),f(1-answer)])].sort((x,y)=>x-y),
  steps:[`<h2>Đếm giao</h2><p>Support của luật là ${z}/${n} ≈ ${f(z/n)}. Đảo chiều giữ nguyên giao.</p>`,
   `<h2>Giới hạn ở tiền đề</h2><p>Chỉ xét ${a} giỏ có ${left}. Trong đó ${z} giỏ có ${right}. Confidence = ${z}/${a} ≈ ${answer}.</p>`,
   `<h2>So với tỷ lệ nền</h2><p>Lift = (${z}/${a}) / (${b}/${n}) ≈ ${f(z*n/(a*b))}. Đổi chiều có thể làm đổi confidence nhưng lift vẫn là ${z} × ${n} / (${x} × ${y}).</p>`]}
})
