;(function () {
  const groups = ['Hiểu dữ liệu','Khoảng cách và KNN','Tiền xử lý','Mẫu và luật','Cây và phân lớp','Đánh giá','Phân cụm','Học sâu và ứng dụng'];
  const ink = '#183653', blue = '#096879', light = '#d8eff1', accent = '#aa4215';
  const text = (x,y,s,c=ink) => `<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${s}</text>`;
  const line = (x,y,X,Y,c=ink,d='') => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="2" stroke-dasharray="${d||'none'}"/>`;
  const rect = (x,y,w,h,c=light,b=blue) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${b}" stroke-width="1.5"/>`;
  const dot = (x,y,r=5,c=blue) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const each = (a,f) => a.map(f).join('');
  const fmt = n => String(n).replace('.',',');
  const range = n => Array.from({length:n},(_,i)=>i);
  const cases = [];
  function add(title, headers, rows, svg, height, ask, choices, answer, why, edge, source) {
    cases.push({title,headers,rows,svg,height,ask,choices,answer,why,edge,source});
  }
  function grid(headers, rows) {
    const w = 288/headers.length;
    return each([headers,...rows],(row,j)=>each(row,(v,i)=>
      rect(6+i*w,6+j*38,w,38,i&&j?'white':light)+text(6+(i+.5)*w,30+j*38,v)));
  }
  const X = x=>54+32*x, Y = y=>215-32*y;
  function plane(rows,underlay='',labels=true) {
    return each(range(7),i=>line(X(i),Y(0),X(i),Y(6),'#cadbe2')+line(X(0),Y(i),X(6),Y(i),'#cadbe2')+
      text(X(i),236,i)+text(34,Y(i)+5,i))+text(269,220,'x')+text(14,27,'y')+underlay+
      each(rows,([name,x,y])=>dot(X(x),Y(y),5,name==='Q'?accent:blue)+(labels?text(X(x)+12,Y(y)-7,name):''));
  }
  const xyz=['Điểm','x','y'];
  {
    const a=[2,5,7,10,13], names=['Râu trái','Q1','Trung vị','Q3','Râu phải'], x=n=>20+18*n;
    const [l,p,m,q,r]=a.map(x);
    add('Thời gian chờ (phút)', ['Mốc','Phút'],a.map((v,i)=>[names[i],v]),
      line(l,52,r,52)+rect(p,26,q-p,52)+each([l,m,r],z=>line(z,26,z,78))+
      each(a,n=>text(x(n),103,n)),118,'Khoảng tứ phân vị dài bao nhiêu phút?',
      [3,5,7,11],a[3]-a[1],`Hai cạnh hộp ở ${a[1]} và ${a[3]} phút. Lấy Q3 − Q1 = ${a[3]-a[1]} phút.`,
      'Nếu hai cạnh trùng nhau thì IQR bằng 0 dù râu có thể dài.','NIST · Box Plot');
  }
  {
    const counts=[3,6,4,0,0,1], interval=i=>`[${i*5}, ${i*5+5})`;
    const isolated=counts.findIndex((n,i)=>n&&counts[i-1]===0);
    add('Thời lượng (phút) · số lượt theo khoảng [a, b)', ['Phút','Số lượt'],counts.map((n,i)=>[interval(i),n]),
      line(30,145,270,145)+each(counts,(n,i)=>(n?rect(30+i*40,145-19*n,40,n*19):'')+
      text(50+i*40,136-19*n,n)+text(30+i*40,167,i*5))+text(270,167,30),180,
      'Khoảng nào chứa lượt dài bất thường, tách khỏi nhóm chính bởi các cột trống?',
      [1,3,4,5].map(interval),interval(isolated),`Cột ${interval(isolated)} có ${counts[isolated]} lượt sau hai khoảng trống. Đây là tín hiệu cần kiểm tra, chưa đủ kết luận lỗi đo.`,
      'Giá trị đúng biên trái được tính vào cột đó.','NIST · Histogram');
  }
  {
    const rows=[5,4,4,2,1].map((y,i)=>[i+1,i+1,y]);
    const sign=rows.at(-1)[2]<rows[0][2]?'Âm':'Dương';
    add('Quan sát · x (giờ), y (số lỗi)',xyz,rows,plane(rows,'',false),246,
      'Xu hướng tương quan nào phù hợp và hình có chứng minh quan hệ nhân quả không?',
      ['Âm, có','Dương, chưa','Âm, chưa','Dương, có'],sign+', chưa',
      `Từ trái sang phải, số lỗi giảm từ ${rows[0][2]} xuống ${rows.at(-1)[2]}. Dữ liệu quan sát có thể chịu tác động của yếu tố khác.`,
      'Hai điểm cùng tung độ vẫn có thể nằm trong xu hướng giảm.','NIST · Scatter Plot');
  }
  {
    const rows=[['Q',1,1],['A',3,3],['B',4,1]], [q,...points]=rows;
    const dist=([,x,y],p)=>Math.abs(x-q[1])**p+Math.abs(y-q[2])**p;
    const nearest=p=>points.slice().sort((a,b)=>dist(a,p)-dist(b,p))[0][0];
    add('Điểm truy vấn Q và hai mẫu',xyz,rows,plane(rows),246,
      'Với k = 1, mẫu gần Q nhất theo Euclid rồi Manhattan lần lượt là gì?',
      ['A → B','B → A','A → A','B → B'],nearest(2)+' → '+nearest(1),
      `Đọc độ lệch trên lưới. Bình phương khoảng cách Euclid đến A, B là ${points.map(p=>dist(p,2)).join(' và ')}. Tổng độ lệch tuyệt đối là ${points.map(p=>dist(p,1)).join(' và ')}.`,
      'Nếu hai khoảng cách bằng nhau cần quy tắc phá hòa.','scikit-learn · Nearest Neighbors');
  }
  {
    const rows=[['Q',2,2],['A',2,3],['B',4,2],['B',2,5],['A',6,2],['A',5,6]];
    const order=rows.slice(1).sort((a,b)=>Math.hypot(a[1]-2,a[2]-2)-Math.hypot(b[1]-2,b[2]-2)).map(r=>r[0]);
    const vote=k=>order.slice(0,k).filter(x=>x==='A').length>k/2?'A':'B';
    add('Q và các mẫu ghi nhãn lớp', ['Nhãn','x','y'],rows,plane(rows),246,
      'KNN Euclid bỏ phiếu đều. Lớp của Q khi tăng k từ 3 lên 5 thay đổi thế nào?',
      ['B → B','A → B','A → A','B → A'],vote(3)+' → '+vote(5),
      `Từ Q ra xa dần gặp ${order.join(', ')}. Ba phiếu đầu cho ${vote(3)}, cả năm cho ${vote(5)}.`,
      'Với k = 4 hai lớp đều được hai phiếu.','scikit-learn · Nearest Neighbors');
  }
  {
    const rows=[['Q',3,3],['A',1,3],['B',4,4],['C',3,5]];
    const tied=rows.slice(1).filter(([,x,y])=>Math.hypot(x-3,y-3)===2).map(r=>r[0]).join(' và ');
    add('Đường tròn tâm Q · bán kính 2',xyz,rows,plane(rows,'<circle cx="150" cy="119" r="64" fill="none" stroke="#aa4215" stroke-dasharray="5 3"/>'),246,
      'Hai mẫu nào hòa nhau ngay tại biên chọn láng giềng thứ hai theo Euclid?',
      ['A và B','A và C','B và C','Không có'],tied,
      `${tied} trên đường tròn cách Q đúng 2. B nằm trong vòng với khoảng cách √2.`,
      'Chọn đúng hai mẫu cần phá hòa. Lấy mọi mẫu cách Q tối đa 2 sẽ được cả ba.','scikit-learn · Nearest Neighbors');
  }
  {
    const edges=[0,4,8,12,16], rows=edges.slice(1).map((e,i)=>['ABCD'[i],`[${edges[i]}, ${e}${i===3?']':')'}`]);
    add('Phân thùng theo tuổi (năm)', ['Thùng','Tuổi'],rows,each(rows,([s],i)=>rect(22+i*64,24,64,44,i%2?'white':light)+text(54+i*64,51,s))+
      each(edges,(v,i)=>text(22+i*64,89,v))+text(150,118,'[a, b) · thùng cuối [a, b]'),136,
      'Tuổi 8 thuộc thùng nào?',rows.map(r=>r[0]),rows[edges.indexOf(8)][0],
      `Mốc 8 là đầu thùng ${rows[2][0]} có miền ${rows[2][1]}. Thùng bên trái loại biên phải.`,
      'Tuổi 16 vẫn thuộc thùng cuối.','scikit-learn · Preprocessing data');
  }
  {
    const a=20,b=60,v=50,rows=[['Trước',a,b],['Sau',0,1]];
    add('Min–max · hai đầu trục', ['Thang','Min','Max'],rows,each(rows,([s,l,r],i)=>text(150,21+65*i,s)+line(40,38+65*i,260,38+65*i)+
      each([l,r],(n,j)=>dot(40+220*j,38+i*65)+text(40+220*j,59+i*65,fmt(n)))),140,
      'Giá trị 50 trên thang đầu sẽ thành bao nhiêu nếu biến đổi tuyến tính cùng chiều?',
      ['0,25','0,5','0,75','0,83'],fmt((v-a)/(b-a)),
      `Hai đầu trục trên là ${a} và ${b}. Tỉ lệ (50 − ${a}) / (${b} − ${a}) = ${fmt((v-a)/(b-a))} trên thang dưới.`,
      'Nếu min bằng max thì phải xử lý riêng vì mẫu số bằng 0.','scikit-learn · Preprocessing data');
  }
  {
    const rows=[['P','Huấn luyện','Cả hai'],['Q','Cả hai','Cả hai']];
    add('Chuẩn hóa · hai tập huấn luyện và kiểm tra',['Luồng','Học μ, σ','Áp dụng'],rows,grid(['Luồng','Học μ, σ','Áp dụng'],rows),132,
      'Luồng nào làm rò rỉ thông tin tập kiểm tra vào tham số chuẩn hóa?',
      ['Chỉ Q','Chỉ P','Cả P và Q','Không có'],'Chỉ '+rows.find(r=>r[1]==='Cả hai')[0],
      `Cột học μ, σ của Q ghi “${rows[1][1]}”, nên cả dữ liệu kiểm tra cũng tác động đến tham số.`,
      'Áp dụng bộ tham số đã cố định cho cả hai tập là hợp lệ.','scikit-learn · Common pitfalls');
  }
  {
    const rows=[['AB',6],['AC',3],['BC',4]], weak=rows.filter(r=>r[1]<4);
    add('Lưới tập mục · số giỏ chứa từng cặp',['Cặp','Số giỏ'],rows,
      each(rows,([p,n],i)=>line(150,33,52+98*i,89)+rect(13+98*i,83,78,34)+text(52+98*i,105,p+' · '+n))+text(150,25,'ABC'),130,
      'Với ngưỡng ít nhất 4 giỏ, cặp nào buộc Apriori tỉa ABC?',
      ['AB','BC','Không cặp nào','AC'],weak[0][0],
      `Nhánh ${weak[0][0]} chỉ có ${weak[0][1]} giỏ. Giỏ chứa ABC bắt buộc chứa cặp này, nên ABC cũng dưới ngưỡng.`,
      'BC có đúng 4 giỏ nên vẫn đạt.','Agrawal & Srikant · VLDB 1994');
  }
  {
    const rows=[['A',8],['B',3],['A → B',5],['A → C',2],['B → C',1]];
    const total=rows.filter(([s])=>s.endsWith('B')).reduce((sum,r)=>sum+r[1],0);
    const coords=[[105,73],[238,73],[48,139],[145,139],[238,139]];
    add('FP-tree · mục và số đếm',['Đường từ gốc','Đếm tại nút'],rows,text(150,20,'Gốc')+
      each(coords,([x,y],i)=>line(...(i<2?[150,25]:coords[i===4?1:0]),x,y-14))+
      each(rows,([s,n],i)=>rect(coords[i][0]-35,coords[i][1]-20,70,30)+text(...coords[i],s.at(-1)+' · '+n)),162,
      'Có bao nhiêu giao dịch chứa B trong cây đầy đủ này?', [3,8,5,11],total,
      `Nút B ngay dưới gốc đếm ${rows[1][1]}, nút B dưới A đếm ${rows[2][1]}. Hai đường rời nhau cho tổng ${total}.`,
      'Không cộng thêm nút C dưới B vì giao dịch đó đã qua B.','Han, Pei & Yin · SIGMOD 2000');
  }
  {
    const h=['Giỏ','A','B'],rows=[[1,1,1],[2,0,1],[3,1,0],[4,0,1],[5,1,1]];
    const both=rows.filter(r=>r[1]&&r[2]).length,b=rows.filter(r=>r[2]).length;
    add('Giỏ hàng · 1 có, 0 không',h,rows,grid(h,rows),242,
      'Đảo luật A ⇒ B thành B ⇒ A. Độ tin cậy của luật mới là bao nhiêu?',
      ['2/3','2/5','2/4','3/4'],both+'/'+b,
      `Cột B có ${b} số 1, trong đó ${both} hàng cũng có A. Chia số giỏ chung cho số giỏ có B.`,
      'Nếu không có giỏ nào chứa B thì độ tin cậy này không xác định.','Agrawal & Srikant · VLDB 1994');
  }
  {
    const rows=[['x ≤ 4','—','L'],['x > 4','y ≤ 2','M'],['x > 4','y > 2','N']];
    add('Cây quyết định · điều kiện trên nhánh',['Điều kiện x','Điều kiện y','Lá'],rows,
      text(150,20,'x')+line(150,28,60,80)+line(150,28,220,80)+line(220,101,156,155)+line(220,101,264,155)+
      text(71,48,rows[0][0])+text(228,48,rows[1][0])+text(60,98,rows[0][2])+text(220,98,'y')+
      text(149,125,rows[1][1])+text(268,125,rows[2][1])+text(156,173,rows[1][2])+text(264,173,rows[2][2]),188,
      'Mẫu (x, y) = (5, 2) đến lá nào?', ['L','M','N','Không có lá'],rows[1][2],
      `Đi theo nhánh phải ${rows[1][0]}, sau đó theo ${rows[1][1]} đến lá ${rows[1][2]}.`,
      'Dấu bằng đưa y = 2 sang trái ở lần chia thứ hai.','scikit-learn · Decision Trees');
  }
  {
    const cut=3,rows=[['P','x < '+cut],['R','x ≥ '+cut]];
    add('Miền lá theo trục x',['Lá','Miền'],rows,rect(20,16,130,82)+rect(150,16,130,82,'white')+
      each(rows,([s,v],i)=>text(85+i*130,46,s)+text(85+i*130,75,v))+line(150,16,150,98,accent),114,
      'Nếu chuyển dấu bằng sang miền còn lại, điểm có x nào đổi lá?', [3,2,4,5],cut,
      `Hai miền gặp nhau tại x = ${cut}. Điểm ở đó chuyển từ ${rows[1][0]} sang ${rows[0][0]}.`,
      'Với x bất kỳ khác mốc chia, hai phép thử cho cùng kết quả trước và sau khi đổi.','scikit-learn · Decision Trees');
  }
  {
    const rows=[['A',1,5],['B',2,3],['C',4,3],['D',5,1]];
    const pair=rows.filter(r=>Math.abs(r[1]-3)===1).map(r=>r[0]).join(' và ');
    add('SVM biên cứng · nét liền phân lớp, nét đứt là hai lề',xyz,[...rows,['Lề trái',2,'Mọi y'],['Phân lớp',3,'Mọi y'],['Lề phải',4,'Mọi y']],plane(rows,each([2,3,4],x=>line(X(x),Y(6),X(x),Y(0),accent,x===3?'':'5 4'))),246,
      'Hai lớp nằm ở hai phía đường liền. Cặp nào là vector hỗ trợ?',
      ['A và B','A và D','C và D','B và C'],pair,
      `${pair} nằm trên hai lề tại x = 2 và x = 4, gần đường phân lớp x = 3 nhất.`,
      'Điểm ở xa hơn lề như A không phải vector hỗ trợ trong bài biên cứng này.','scikit-learn · Support Vector Machines');
  }
  {
    const h=['Dự báo ↓','Thật +','Thật −'],rows=[['+',18,6],['−',2,14]],n=rows[0][1];
    add('Ma trận nhầm lẫn · lớp dương (+)',h,rows,grid(h,rows),134,
      'Precision của lớp dương là phân số nào?', ['18/20','18/24','14/16','18/40'],n+'/'+(n+rows[0][2]),
      `Đọc hàng dự báo +. Đúng ${n} trong ${n} + ${rows[0][2]} dự báo dương. Đọc cột thật + sẽ cho recall.`,
      'Khi không dự báo dương lần nào, mẫu số bằng 0 và cần quy ước riêng.','scikit-learn · Model evaluation');
  }
  {
    const rows=[['A',.1,.5],['B',.2,.8],['C',.4,.9]];
    const xx=x=>42+220*x, yy=y=>205-170*y;
    const best=rows.filter(r=>r[1]<=.2).at(-1);
    add('ROC · trục ngang FPR, trục dọc TPR',['Mốc','FPR','TPR'],rows.map(r=>r.map(fmt)),
      line(42,35,42,205)+line(42,205,262,205)+text(42,19,'TPR')+text(264,243,'FPR')+
      each([0,.1,.2,.4,1],x=>text(xx(x),224,fmt(x)))+each([.5,.8,1],y=>text(20,yy(y)+5,fmt(y)))+
      each(rows,([s,x,y])=>line(xx(x),yy(y),xx(x),205,'#8097a6','3 3')+line(42,yy(y),xx(x),yy(y),'#8097a6','3 3')+dot(xx(x),yy(y))+text(xx(x)+14,yy(y)-5,s)),254,
      'Trong các mốc ghi chữ, mốc nào có TPR cao nhất mà FPR không quá 0,2?',
      ['C','A','B','Không có'],best[0],
      `Giữ các điểm từ vạch 0,2 trở về trái. ${best[0]} cao nhất trong nhóm đó với TPR = ${fmt(best[2])}.`,
      'Nếu yêu cầu FPR nhỏ hơn hẳn 0,2 thì chỉ A thỏa.','scikit-learn · Model evaluation');
  }
  {
    const h=['Mẫu','Điểm','Thật'],rows=[['A',.8,'+'],['B',.6,'−'],['C',.5,'+'],['D',.3,'−']];
    const fp=t=>rows.filter(r=>r[1]>=t&&r[2]==='−').length;
    add('Điểm mô hình và nhãn thật',h,rows.map(r=>r.map(fmt)),grid(h,rows.map(r=>r.map(fmt))),204,
      'Dự báo + khi điểm ≥ ngưỡng. Hạ ngưỡng từ 0,7 xuống 0,5 làm số dương tính giả tăng bao nhiêu?',
      [0,2,3,1],fp(.5)-fp(.7),
      `B và C mới được dự báo +. Chỉ B mang nhãn ${rows[1][2]}, nên FP tăng từ ${fp(.7)} lên ${fp(.5)}.`,
      'C được chọn vì bằng ngưỡng mới nhưng là dương tính thật.','scikit-learn · Model evaluation');
  }
  {
    const rows=[['A',1,2],['B',5,4],['C',4,1],['Q',3,4]];
    const [,x,y]=rows[3],ds=rows.slice(0,3).map(([,u,v])=>(x-u)**2+(y-v)**2);
    add('Ba tâm A, B, C và mẫu Q',xyz,rows,plane(rows),246,
      'Ở bước gán của K-means Euclid, Q thuộc tâm nào?', ['C','A','B','Hòa'],rows[ds.indexOf(Math.min(...ds))][0],
      `Đọc từ Q tới A, B, C rồi cộng bình phương hai độ lệch. Ba kết quả lần lượt là ${ds.join(', ')}. Chọn số nhỏ nhất.`,
      'Nếu có hai cực tiểu bằng nhau thì cần thống nhất quy tắc gán.','scikit-learn · Clustering');
  }
  {
    const h=[2,5,7],cut=5,y=n=>201-24*n;
    const branch=(x,z,b,t,n)=>line(x,y(b),x,y(n))+line(z,y(t),z,y(n))+line(x,y(n),z,y(n));
    add('Cây gộp · độ cao và đường cắt nét đứt',['Gộp','Độ cao'],[['AB',h[0]],['CD',h[1]],['AB với CD',h[2]],['Cắt',cut]],
      branch(60,120,0,0,h[0])+branch(180,240,0,0,h[1])+branch(90,210,h[0],h[1],h[2])+
      each(h,n=>text(24,y(n)+5,n))+each([...'ABCD'],(s,i)=>text(60+60*i,222,s))+line(42,y(cut),266,y(cut),accent,'5 5'),238,
      'Giữ mọi phép gộp có độ cao ≤ đường cắt. Còn bao nhiêu cụm?', [2,4,3,1],4-h.filter(n=>n<=cut).length,
      `Hai nhánh AB và CD gộp ở ${h[0]} và ${h[1]}. Nút chung ở ${h[2]} cao hơn đường cắt ${cut}.`,
      'Nếu dùng dấu nhỏ hơn nghiêm ngặt thì CD chưa gộp và còn ba cụm.','scikit-learn · Clustering');
  }
  {
    const rows=[['A',1,3],['B',2,3],['C',2,4],['D',2,2],['Q',3,3],['E',6,5]];
    const count=([,x,y])=>rows.filter(([,u,v])=>Math.hypot(x-u,y-v)<=1).length;
    const near=count(rows[4]),center=count(rows[1]);
    add('DBSCAN · vòng ε quanh Q',xyz,rows,plane(rows,'<circle cx="150" cy="119" r="32" fill="none" stroke="#aa4215" stroke-dasharray="5 3"/>'),246,
      'Với khoảng cách Euclid ≤ 1 và MinPts = 4 kể cả chính điểm đang xét, Q là gì?',
      ['Lõi','Biên','Nhiễu'],near>=4?'Lõi':center>=4?'Biên':'Nhiễu',
      `Vòng quanh Q chỉ chứa ${near} điểm kể cả Q. B ngay trên vòng là lõi vì có ${center} điểm trong lân cận của B. Q vì thế là điểm biên.`,
      'Nếu loại các điểm cách đúng 1 thì Q chỉ còn chính nó và sẽ là nhiễu.','scikit-learn · Clustering');
  }
  {
    const starts=[1,3],width=2;
    add('CNN · hai vị trí liên tiếp trên cùng hàng',['Cửa sổ','Cột đầu','Cột cuối'],starts.map((n,i)=>[i+1,n,n+width-1]),
      each(range(6),i=>text(45+42*i,22,i+1))+each(starts,(n,i)=>text(13,58+i*52,i+1)+each(range(6),j=>rect(24+j*42,32+i*52,42,40,'white'))+rect(24+(n-1)*42,32+i*52,42*width,40,light,accent)),140,
      'Bước trượt ngang tính bằng số cột là bao nhiêu?', [1,3,2,4],starts[1]-starts[0],
      `Mép trái chuyển từ cột ${starts[0]} ở hàng minh họa trên sang cột ${starts[1]} ở hàng dưới. Lấy hiệu hai vị trí.`,
      'Hai cửa sổ vừa chạm mép khi bước trượt bằng chiều rộng cửa sổ.','D2L · Padding and Strides');
  }
  {
    const tokens=['học','máy','học','sâu','hơn'];
    add('Chuỗi token · chỉ số từ trái sang phải',['Chỉ số','Token'],tokens.map((s,i)=>[i,s]),
      each(tokens,(s,i)=>text(38+56*i,25,i)+rect(10+56*i,37,56,42)+text(38+56*i,64,s)),98,
      'Token ngay sau lần xuất hiện thứ hai của “học” là gì?',
      ['máy','học','hơn','sâu'],tokens[tokens.lastIndexOf('học')+1],
      `Hai vị trí chứa “học” là ${tokens.indexOf('học')} và ${tokens.lastIndexOf('học')}. Dịch sang phải một ô từ vị trí thứ hai gặp “${tokens[3]}”.`,
      'Nếu token cần xét ở cuối dãy thì không có token kế tiếp trong dãy này.','D2L · From Text to Tokens');
  }
  {
    const h=['Bạn','X','Y','Z'],rows=[['An',0,'—',4],['Bình',3,5,'—']];
    const rated=rows[0].slice(1).filter(Number.isFinite);
    add('Điểm phim · thang 0–5, dấu — là chưa chấm',h,rows,grid(h,rows),134,
      'Điểm trung bình các phim An đã chấm là bao nhiêu?', [4,2,3,'1,33'],rated.reduce((a,b)=>a+b)/rated.length,
      `Hàng An có hai điểm ${rated.join(' và ')}. Tổng 4 chia cho 2 phim đã chấm. Ô Y không tham gia phép tính.`,
      'Điểm 0 là quan sát hợp lệ. Nếu cả hàng đều thiếu thì không có trung bình.','D2L · The MovieLens Dataset (thang điểm tự đặt)');
  }

  window.visual17 = function visual17(i=0) {
    if (!Number.isInteger(i) || i<0 || i>=cases.length) i=0;
    const c=cases[i];
    const tableRow=(a,tag)=>'<tr>'+each(a,x=>`<${tag}>${x}</${tag}>`)+'</tr>';
    try{history.replaceState(null,'','#doc-hinh/'+(i+1))}catch{}
    screen(6,`<section class="v17read">
      <header><strong>Đọc hình · ${i+1}/24</strong><select aria-label="Chọn câu đọc hình">
        ${each(cases,(v,j)=>`<option value="${j}" ${j===i?'selected':''}>${j+1}. ${groups[Math.floor(j/3)]}</option>`)}
      </select></header>
      <h2 tabindex="-1">${c.ask}</h2>
      <div class="v17body"><div>
      <figure><figcaption>${c.title}</figcaption>
        <svg viewBox="0 0 300 ${c.height}" role="img" aria-label="${c.title}. Có bảng dữ liệu ngay sau hình.">${c.svg}</svg>
      </figure>
      <details><summary>Đọc bảng dữ liệu</summary><table aria-label="${c.title}"><thead>${tableRow(c.headers,'th')}</thead>
        <tbody>${each(c.rows,row=>tableRow(row,'td'))}</tbody></table></details></div>
      <div><div role="group" aria-label="Chọn đáp án">${each(c.choices,(s,j)=>`<button type="button" aria-pressed="false">${'ABCD'[j]}. ${s}</button>`)}</div>
      <div role="status" aria-live="polite"></div></div></div>
      <footer><button type="button" ${i===0?'disabled':''}>Câu trước</button><button type="button">${i===23?'Về câu 1':'Câu sau'}</button></footer>
      <small>Luyện riêng · Không tính điểm thi · Tham khảo ${c.source}</small>
    </section>`);
    const root=document.querySelector('.v17read');
    root.querySelector('select').onchange=e=>visual17(Number(e.target.value));
    const options=root.querySelectorAll('[role=group] button');
    options.forEach((b,j)=>b.onclick=()=>{
      options.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
      const ok=c.choices[j]===c.answer;
      root.querySelector('[role=status]').innerHTML=`<strong>${ok?'Đúng':'Chưa đúng'} · ${'ABCD'[c.choices.indexOf(c.answer)]}. ${c.answer}</strong>
        <p>${c.why}</p><b>Trường hợp biên</b><p>${c.edge}</p>`;
    });
    root.querySelector('footer button').onclick=()=>visual17(i-1);
    root.querySelector('footer button:last-child').onclick=()=>visual17((i+1)%cases.length);
    root.querySelector('h2').focus({preventScroll:true});
  };
})();
