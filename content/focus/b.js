const setsB22 = (() => {
  const fmt = x => String(+x.toFixed(6)).replace('.', ',')
  const ratio = (a,b) => {
    let x = Math.abs(a), y = b
    while (y) [x,y] = [y,x%y]
    return y/x===1 ? String(a/x) : (a/x)+'/'+(b/x)
  }
  const gini = (p,m) => 2*p*m/(p+m)**2
  return [
    {
      title:'Khoảng cách giữa hai cụm', lesson:'5.3',
      cue:'Có hai nhóm điểm và đề hỏi mức gộp theo single, complete hoặc average linkage. Lập các cặp mà mỗi đầu thuộc một nhóm.',
      formula:'Dùng d(x,y) = |x−y| trên trục số. Single lấy min, complete lấy max, average lấy tổng khoảng cách chéo chia cho |U| × |V|.',
      pitfall:'Khoảng cách trong cùng nhóm không được đưa vào tổng. Average dùng mọi cặp chéo với trọng số bằng nhau.',
      make(n,inverse){
        const t=2+n%5, gap=1+Math.floor(n/5), w=3+n%3
        const a=t+gap, b=a+w, sum=a+b+gap+(b-t)
        const given=`Trên trục số, U = {0, ${t}} và V = {${a}, ${inverse?'x':b}}. Dùng khoảng cách tuyệt đối. `
        if(inverse) return {
          given:given+`Biết x > ${a} và average linkage bằng ${fmt(sum/4)}. Hãy tìm tọa độ bị che.`,
          steps:[
            ['Tổng bốn khoảng cách chéo',sum,'Đổi trung bình về tổng bằng số cặp chéo.',`Có 2 × 2 = 4 cặp. Tổng là 4 × ${fmt(sum/4)} = ${sum}.`],
            ['Tổng khoảng cách từ hai điểm U đến x',2*b-t,'Trừ đi hai khoảng cách đến điểm đã biết của V.',`Điểm ${a} góp ${a} + (${a} − ${t}) = ${a+gap}. Phần còn lại bằng ${sum} − ${a+gap} = ${2*b-t}.`],
            ['Tọa độ x',b,'Vì x ở bên phải cả hai điểm của U, hai khoảng cách là x và x−t với t là điểm thứ hai của U.',`x + (x − ${t}) = ${2*b-t}. Vậy x = (${2*b-t} + ${t})/2 = ${b}, thỏa x > ${a}.`]
          ]
        }
        return {given:given+'Tính ba độ đo liên kết giữa U và V.',steps:[
          ['Single linkage',gap,'Hai điểm sát khe giữa hai nhóm tạo cặp gần nhất.',`Bốn khoảng cách là ${a}, ${b}, ${gap}, ${b-t}. Nhỏ nhất là ${a} − ${t} = ${gap}.`],
          ['Complete linkage',b,'Tìm hai đầu mút cách xa nhau nhất, mỗi đầu ở một nhóm.',`Cặp (0, ${b}) trải toàn bộ miền giá trị. Khoảng cách lớn nhất là ${b} − 0 = ${b}.`],
          ['Average linkage',sum/4,'Đếm cả hai cặp không phải cực trị.',`(${a} + ${b} + ${gap} + ${b-t})/4 = ${sum}/4 = ${fmt(sum/4)}.`]
        ]}
      }
    },
    {
      title:'Silhouette của một điểm',lesson:'5.7',
      cue:'Đề cho khoảng cách từ p đến từng nhóm. Tách nhóm chứa p ra trước rồi tìm nhóm cạnh tranh gần nhất theo trung bình.',
      formula:'a = trung bình đến các điểm khác cùng cụm. b = nhỏ nhất trong các trung bình đến từng cụm khác. s = (b−a)/max(a,b).',
      pitfall:'Bỏ khoảng cách từ p đến chính nó. Nếu s âm thì mẫu số là a, khi s dương thì mẫu số là b.',
      make(n,inverse){
        const a=3+n%5, b=4+2*Math.floor(n/5), c=b+3, top=Math.max(a,b), s=(b-a)/top
        const given=`Từ p đến hai điểm khác cùng cụm có khoảng cách ${a-1} và ${inverse?'x':a+1}. Đến cụm B là ${b-1} và ${b+1}, đến cụm C là ${c-2} và ${c+2}. Chỉ có ba cụm. `
        const near=['Trung bình nhỏ nhất b đến một cụm khác',b,'Tính trung bình riêng cho B và C trước khi so sánh.',`B cho (${b-1} + ${b+1})/2 = ${b}. C cho (${c-2} + ${c+2})/2 = ${c}. Vậy b = ${b}.`]
        if(inverse) return {given:given+`Silhouette s = ${ratio(b-a,top)}. Tìm khoảng cách x.`,steps:[
          near,
          ['Trung bình nội cụm a',a,'Từ dấu của s, xác định max(a,b) rồi chuyển vế để cô lập a.',s<0
            ? `s < 0 nên a > b. Từ s = b/a − 1 suy ra a = b/(1+s) = ${b}/(1 + (${ratio(b-a,top)})) = ${a}.`
            : `s ≥ 0 nên b ≥ a. Từ s = 1 − a/b suy ra a = b(1−s) = ${b} × (1 − ${ratio(b-a,top)}) = ${a}.`],
          ['Khoảng cách x',a+1,'Khôi phục tổng hai khoảng cách nội cụm rồi trừ phần đã biết.',`(${a-1} + x)/2 = ${a} nên x = 2 × ${a} − ${a-1} = ${a+1}.`]
        ]}
        return {given:given+'Tính silhouette của p.',steps:[
          ['Trung bình nội cụm a',a,'Có hai điểm khác p trong cụm đang xét.',`a = (${a-1} + ${a+1})/2 = ${a}. Không thêm số 0 của chính p.`],
          near,
          ['Hệ số s',s,'Lấy trung bình ngoài gần nhất trừ trung bình trong rồi chia cho số lớn hơn.',`s = (${b} − ${a})/${top} ≈ ${fmt(s)}. ${s<0?'p gần cụm B hơn theo trung bình.':s>0?'p gần cụm của mình hơn theo trung bình.':'Hai trung bình bằng nhau.'}`]
        ]}
      }
    },
    {
      title:'Độ giảm Gini sau khi chia',lesson:'6.3',
      cue:'Đề cho hai nút con với số dương và âm. Tính độ hỗn tạp tại từng nút rồi cân theo số mẫu.',
      formula:'Nếu tỉ lệ dương là p thì G = 2p(1−p). G_sau = (NₗGₗ + NᵣGᵣ)/N. Độ giảm = G_cha − G_sau.',
      pitfall:'Hai tỉ lệ p và 1−p cho cùng Gini. Khi suy ngược cần biết lớp nào chiếm đa số.',
      make(n,inverse){
        const l=6+n%5, r=11+Math.floor(n/5), m=1+n%2, u=l-m, v=2+Math.floor(n/5), w=r-v, total=l+r
        const gl=gini(u,m), gr=gini(v,w), parent=gini(u+v,m+w)
        const den=l*r*total, num=2*(u*m*r+v*w*l), after=num/den
        const right=['Gini nút phải',gr,'Nhân hai tỉ lệ lớp ở nút phải rồi nhân 2.',`Gᵣ = 2 × ${v}/${r} × ${w}/${r} ≈ ${fmt(gr)}.`]
        if(inverse) return {
          given:`Cây phân lớp nhị phân chia ${total} mẫu. Nút trái có ${l} mẫu, lớp dương chiếm hơn một nửa. Nút phải có ${v} dương và ${w} âm. Gini sau chia có trọng số bằng ${ratio(num,den)}. Khôi phục số dương bên trái.`,
          steps:[right,
            ['Gini nút trái',gl,'Nhân Gini sau chia với tổng số mẫu, trừ đóng góp của nút phải rồi chia cho số mẫu trái.',`Gₗ = (${total} × ${ratio(num,den)} − ${r} × ${ratio(2*v*w,r*r)})/${l} = ${ratio(2*u*m,l*l)} ≈ ${fmt(gl)}.`],
            ['Tỉ lệ dương ở nút trái',u/l,'Giải 2p(1−p) = Gₗ. Chọn nghiệm lớn hơn 1/2.',`p = (1 + √(1 − 2 × ${ratio(2*u*m,l*l)}))/2 = ${u}/${l} ≈ ${fmt(u/l)}. Nghiệm còn lại ứng với lớp thiểu số.`],
            ['Số mẫu dương bên trái',u,'Dùng tỉ lệ chưa làm tròn nhân quy mô nút.',`Nₗp = ${l} × ${u}/${l} = ${u}. Còn ${m} mẫu âm.`]
          ]
        }
        return {given:`Cây nhị phân chia ${total} mẫu. Nút trái có ${u} dương và ${m} âm. Nút phải có ${v} dương và ${w} âm. Tính độ giảm Gini.`,steps:[
          ['Gini nút cha',parent,'Cộng số lượng cùng lớp từ hai nút rồi mới tính tỉ lệ.',`Có ${u+v} dương và ${m+w} âm. G_cha = 2 × ${u+v} × ${m+w}/${total}² ≈ ${fmt(parent)}.`],
          ['Gini nút trái',gl,'Tính trên toàn bộ mẫu ở bên trái.',`Gₗ = 2 × ${u}/${l} × ${m}/${l} ≈ ${fmt(gl)}.`],
          right,
          ['Gini sau chia có trọng số',after,'Mỗi nút đóng góp theo phần mẫu đi vào nút ấy.',`G_sau = (${l} × ${ratio(2*u*m,l*l)} + ${r} × ${ratio(2*v*w,r*r)})/${total} = ${ratio(num,den)} ≈ ${fmt(after)}.`],
          ['Độ giảm Gini',parent-after,'So độ hỗn tạp trước và sau phép chia.',`G_cha − G_sau = ${ratio(2*(u+v)*(m+w),total*total)} − ${ratio(num,den)} ≈ ${fmt(parent-after)}.`]
        ]}
      }
    },
    {
      title:'Hậu nghiệm Naive Bayes',lesson:'6.4',
      cue:'Biết tần số đặc trưng trong từng lớp. Nhân tiên nghiệm với các xác suất điều kiện, sau đó chuẩn hóa hai điểm số.',
      formula:'Với lớp c, q_c = P(c)P(X=1|c)P(Y=1|c). P(A|X=1,Y=1) = q_A/(q_A + q_B).',
      pitfall:'Mẫu số khi ước lượng xác suất đặc trưng là số mẫu thuộc lớp. Hai điểm chưa chuẩn hóa chỉ đủ để so lớp.',
      make(n,inverse){
        const a=10+Math.floor(n/5), b=12, x=3+n%5, y=4+n%4, z=4, t=3+n%6, total=a+b
        const qa=x*y/(a*total), qb=z*t/(b*total), num=x*y*b, other=z*t*a, post=num/(num+other)
        const rawA=ratio(x*y,a*total), rawB=ratio(z*t,b*total)
        const given=`Hai lớp A và B có ${a} và ${b} mẫu. Trong A có ${x} mẫu X=1 và ${inverse?'k':y} mẫu Y=1. Trong B có ${z} mẫu X=1 và ${t} mẫu Y=1. Dùng tần suất quan sát, không làm trơn, X và Y độc lập khi biết lớp. Mẫu mới có X=Y=1. `
        const prior=['Tiên nghiệm P(A)',a/total,'Tính tỉ lệ lớp A trong toàn bộ tập học.',`P(A) = ${a}/(${a} + ${b}) = ${a}/${total} ≈ ${fmt(a/total)}.`]
        const scoreB=['Điểm chưa chuẩn hóa q_B',qb,'Nhân tỉ lệ B trên toàn tập với hai tỉ lệ tính riêng trong B.',`q_B = ${b}/${total} × ${z}/${b} × ${t}/${b} = ${rawB} ≈ ${fmt(qb)}.`]
        if(inverse) return {given:given+`Hậu nghiệm của A là ${ratio(num,num+other)}. Tìm k.`,steps:[
          scoreB,
          ['Điểm chưa chuẩn hóa q_A',qa,'Gọi hậu nghiệm là p. Tỉ số p/(1−p) chính là q_A/q_B.',`q_A = q_B × p/(1−p) = ${rawB} × ${ratio(num,other)} = ${rawA} ≈ ${fmt(qa)}.`],
          ['Xác suất P(Y=1|A)',y/a,'Chia q_A cho tích tiên nghiệm của A và khả năng X=1 trong A.',`P(Y=1|A) = (${rawA})/[(${a}/${total}) × (${x}/${a})] = ${y}/${a} ≈ ${fmt(y/a)}.`],
          ['Số mẫu k',y,'Đổi tỉ lệ trong lớp A về số mẫu của chính lớp đó.',`k = ${a} × ${y}/${a} = ${y}. Giá trị này là số nguyên từ 0 đến ${a}.`]
        ]}
        return {given:given+'Tính xác suất hậu nghiệm của A.',steps:[
          prior,
          ['Điểm chưa chuẩn hóa q_A',qa,'Nhân P(A) với hai tỉ lệ trong A.',`q_A = ${a}/${total} × ${x}/${a} × ${y}/${a} = ${rawA} ≈ ${fmt(qa)}.`],
          scoreB,
          ['Hậu nghiệm của A',post,'Chia điểm A cho tổng điểm của cả hai lớp.',`P(A|X=1,Y=1) = (${rawA})/(${rawA} + ${rawB}) = ${ratio(num,num+other)} ≈ ${fmt(post)}.`]
        ]}
      }
    },
    {
      title:'Precision, recall và F1',lesson:'6.8',
      cue:'Tách số dự báo dương khỏi số dương thật. Phần giao của hai nhóm là TP.',
      formula:'P = TP/(TP+FP), R = TP/(TP+FN), F1 = 2PR/(P+R). Nhập tỉ lệ từ 0 đến 1.',
      pitfall:'TN không nằm trong ba công thức. Khi suy ra số mẫu, giữ phân số chính xác đến cuối.',
      make(n,inverse){
        const tp=12+n, fp=3+n%4, fn=5+n%6, pred=tp+fp, actual=tp+fn
        const p=tp/pred, r=tp/actual, f=2*tp/(pred+actual)
        const pr=ratio(tp,pred), rr=ratio(tp,actual), fr=ratio(2*tp,pred+actual)
        if(inverse) return {given:`Một mô hình phân lớp nhị phân dự báo ${pred} mẫu dương. Với lớp dương, recall = ${rr} và F1 = ${fr}. Tìm số mẫu trong từng ô liên quan đến lớp dương.`,steps:[
          ['Precision',p,'Từ F1(P+R)=2PR, chuyển các hạng tử chứa P về cùng phía.',`P = F1 × R/(2R − F1) = (${fr} × ${rr})/(2 × ${rr} − ${fr}) = ${pr} ≈ ${fmt(p)}.`],
          ['Số dương đúng TP',tp,'Precision cho biết phần đúng trong số dự báo dương.',`TP = ${pred} × ${pr} = ${tp}.`],
          ['Số dương giả FP',fp,'Trong các dự báo dương, bỏ đi các dự báo đúng.',`FP = ${pred} − ${tp} = ${fp}.`],
          ['Số âm giả FN',fn,'Khôi phục số dương thật từ recall, sau đó trừ TP.',`FN = TP/R − TP = ${tp}/(${rr}) − ${tp} = ${actual} − ${tp} = ${fn}.`]
        ]}
        return {given:`Mô hình dự báo dương cho ${pred} mẫu, trong đó ${tp} mẫu thực sự dương. Trong nhóm dự báo âm, ${fn} mẫu là dương thật và 40 mẫu là âm thật. Tính các độ đo của lớp dương.`,steps:[
          ['Số dương giả FP',fp,'Có bao nhiêu dự báo dương không đúng?',`FP = ${pred} − ${tp} = ${fp}.`],
          ['Precision',p,'Chỉ xét các dự báo dương.',`P = ${tp}/${pred} ≈ ${fmt(p)}.`],
          ['Recall',r,'Đếm cả các mẫu dương bị bỏ sót trong mẫu số.',`R = ${tp}/(${tp} + ${fn}) = ${rr} ≈ ${fmt(r)}.`],
          ['F1',f,'Lấy trung bình điều hòa của P và R hoặc dùng trực tiếp số đếm.',`F1 = 2 × ${tp}/(2 × ${tp} + ${fp} + ${fn}) = ${fr} ≈ ${fmt(f)}.`]
        ]}
      }
    },
    {
      title:'Đánh giá xếp hạng NDCG',lesson:'9.6',
      cue:'Biết mức liên quan theo thứ hạng và cần đánh giá thứ tự ưu tiên. So kết quả với thứ tự lý tưởng trên cùng tập ứng viên.',
      formula:'DCG@3 = r₁ + r₂/log₂(3) + r₃/2. IDCG@3 là DCG của ba mức cao nhất xếp giảm dần. NDCG@3 = DCG@3/IDCG@3.',
      pitfall:'Dùng gain tuyến tính và hạng bắt đầu từ 1. Phải xét cả các món ngoài top 3 khi tìm thứ tự lý tưởng.',
      make(n,inverse){
        const h=5+Math.floor(n/8), a=1+Math.floor(n/4)%2, x=(n+2)%4, c=(n+1)%3
        const log=Math.log2(3), dcg=a+x/log+c/2, ideal=h+4/log+3/2, score=dcg/ideal
        const shown=score.toFixed(10).replace('.',',')
        const given=`Sáu món có mức liên quan nguyên từ 0 đến ${h}. Top 3 theo thứ tự là [${a}, ${inverse?'x':x}, ${c}]. Ba món còn lại có mức ${h}, 4, 3. Dùng gain tuyến tính và mẫu số log₂(i+1) cho hạng i. `
        const best=['IDCG@3',ideal,'Chọn ba mức cao nhất trong cả sáu món rồi xếp giảm dần.',`Ba mức lý tưởng là [${h}, 4, 3]. IDCG = ${h} + 4/log₂(3) + 3/2 ≈ ${fmt(ideal)}.`]
        if(inverse) return {given:given+`Biết 0 ≤ x ≤ 3 và NDCG@3 ≈ ${shown} (làm tròn 10 chữ số thập phân). Tìm số nguyên x.`,steps:[
          best,
          ['DCG@3 thực tế',dcg,'Từ tỉ số chuẩn hóa, nhân ngược với giá trị lý tưởng.',`DCG ≈ ${shown} × (${h} + 4/log₂(3) + 3/2) ≈ ${fmt(dcg)}.`],
          ['Phần đóng góp của hạng 2',x/log,'Trừ phần đóng góp đã biết của hạng 1 và hạng 3.',`x/log₂(3) = DCG − ${a} − ${c}/2 ≈ ${fmt(x/log)}.`],
          ['Mức liên quan x',x,'Nhân phần đóng góp với mẫu số của hạng 2 rồi làm tròn về số nguyên gần nhất.',`x ≈ ${fmt(x/log)} × log₂(3) ≈ ${x}. Hai mức liên tiếp cách nhau 1/(log₂(3) × IDCG) ≈ ${fmt(1/log/ideal)} trên thang NDCG, lớn hơn sai số làm tròn.`]
        ]}
        return {given:given+'Tính NDCG@3.',steps:[
          ['Phần đóng góp của hạng 2',x/log,'Thay i = 2 vào mẫu số chiết khấu.',`r₂/log₂(2+1) = ${x}/log₂(3) ≈ ${fmt(x/log)}.`],
          ['DCG@3 thực tế',dcg,'Cộng ba đóng góp theo thứ tự đã cho. Hạng 1 có mẫu số 1, hạng 3 có mẫu số 2.',`DCG = ${a} + ${x}/log₂(3) + ${c}/2 ≈ ${fmt(dcg)}.`],
          best,
          ['NDCG@3',score,'Chia DCG quan sát cho IDCG cùng độ sâu.',`NDCG = DCG/IDCG ≈ ${fmt(dcg)} / ${fmt(ideal)} ≈ ${fmt(score)}. Giữ đầy đủ chữ số khi tính.`]
        ]}
      }
    }
  ]
})()
