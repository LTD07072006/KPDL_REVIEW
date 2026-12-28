function sim17(){
  const models=sim17.models;
  let m=0,d=0,i=0,guess='',params={},lesson;
  try{history.replaceState(null,'','#mo-phong')}catch{}
  screen(7,'<section id="sim17"><h1>Mô phỏng thuật toán</h1><div class="s17controls"></div><div class="s17work" aria-live="polite"></div></section>');
  const root=document.getElementById('sim17');
  function select(label,key,items,value){
    return `<label>${label}<select data-key="${key}">${items.map((v,j)=>`<option value="${j}" ${j===value?'selected':''}>${v}</option>`).join('')}</select></label>`;
  }
  function restart(){
    i=0; guess='';
    const model=models[m];
    lesson=model.build(model.cases[d],params);
    root.firstElementChild.nextElementSibling.innerHTML=select('Thuật toán','model',models.map(x=>x.name),m)+
      select('Dữ kiện','sample',model.cases.map(x=>x[0]),d)+
      lesson.controls.map(([label,key,values])=>select(label,key,values,params[key]??0)).join('');
    render();
  }
  function render(){
    const {steps,question,answer,choices,intro}=lesson;
    const button=(key,title,disabled=false)=>`<button data-act="${key}" ${disabled?'disabled':''}>${title}</button>`;
    root.lastElementChild.innerHTML=`<p>${intro}</p>
      <div class="s17nav">${button('back','Lùi',!i)}${button('next','Tiến',!guess||i===steps.length)}${button('reset','Đặt lại')}<b>Bước ${i}/${steps.length}</b></div>
      ${!i?`<h2>Dự đoán</h2><p>${question}</p><div class="s17nav">${choices.map(v=>`<button data-act="guess" aria-pressed="${guess===String(v)}">${v}</button>`).join('')}</div><p>Chọn đáp án rồi nhấn Tiến để kiểm tra từng bước.</p>`:steps[i-1]}
      ${i===steps.length?`<div class="s17result">${guess===String(answer)?'Dự đoán đúng!':'Bạn chọn '+guess+'.'} ${question} <strong>${answer}</strong></div>`:''}`;
  }
  root.onchange=e=>{
    const key=e.target.dataset.key,n=+e.target.value;
    if(key==='model'){m=n;d=0;params={}}
    else if(key==='sample'){d=n;params={}}
    else params[key]=n;
    restart();
    root.querySelector(`[data-key="${key}"]`).focus();
  };
  root.onclick=e=>{
    const action=e.target.dataset.act;
    if(!action)return;
    if(action==='reset')return restart();
    if(action==='guess')guess=e.target.textContent;
    else i+=action==='next'?1:-1;
    render();
    root.querySelector(`[data-act="${action}"]:not(:disabled)`)?.focus({preventScroll:true});
  };
  restart();
}
sim17.models=[];
sim17.add=function(name,cases,fn){
  const f=n=>+n.toFixed(4);
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const table=(headers,rows)=>`<div class="s17table" tabindex="0"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  function line(x,labels,centers=[]){
    const pos=t=>18+260*(t-Math.min(...x))/(Math.max(...x)-Math.min(...x)||1);
    return `<svg viewBox="0 0 296 104" role="img" aria-label="Trục số với các điểm và nhãn"><path d="M12 50H284" stroke="#91a5aa"/>${x.map((v,j)=>`<circle cx="${pos(v)}" cy="${50+12*x.slice(0,j).filter(n=>n===v).length}" r="5" fill="${labels[j]==='1'?'#06776b':'#975307'}"/><text x="${pos(v)}" y="${j%2?16:35}">${v}·${labels[j]}</text>`).join('')}${centers.map((v,j)=>`<text x="${pos(v)}" y="${81+16*j}">▲${j+1}</text>`).join('')}</svg>`;
  }
  sim17.models.push({name,cases,build:(data,p={})=>fn(data,p,{f,sum,table,line})});
};
sim17.add('K-means',[
  ['Hai nhóm tách biệt',[0,2,8,10]],
  ['Điểm ở giữa',[0,2,4]],
  ['Tọa độ trùng nhau',[1,1,7,9]]
],([,x],{a=0,b=0},{sum,f,table,line})=>{
  const points=x.map((v,j)=>`P${j+1} = ${v}`);
  let c=[x[a],x[x.length-1-b]],steps=[];
  const intro=`Điểm trên trục số: ${x.join(', ')}. Tâm đầu: ${c.join(' và ')}. Hòa chọn cụm 1, cụm rỗng giữ tâm cũ. ▲ chỉ tâm cụm.`;
  let answer;
  for(let r=1;;r++){
    const distances=x.map(t=>c.map(v=>Math.abs(v-t)));
    const g=distances.map(([u,v])=>u<=v?0:1);
    const labels=g.map(j=>String(j+1));
    const sse=()=>f(sum(x.map((t,j)=>(t-c[g[j]])**2)));
    steps.push(`<h2>Vòng ${r} · Gán điểm</h2>Tâm: ${c.map(f).join(' và ')}. Chọn khoảng cách nhỏ nhất.${line(x,labels,c)}${table(['x','d₁','d₂','Cụm'],x.map((t,j)=>[t,...distances[j].map(f),labels[j]]))}<p>SSE = Σ(x − tâm)² = ${sse()}</p>`);
    const groups=c.map((_,k)=>x.filter((t,j)=>g[j]===k));
    const next=groups.map((xs,k)=>xs.length?sum(xs)/xs.length:c[k]);
    const done=c.every((v,j)=>v===next[j]);
    c=next;
    answer=g.filter(v=>!v).length;
    steps.push(`<h2>Vòng ${r} · Cập nhật tâm</h2>${groups.map((xs,k)=>`<p>μ${k+1} = ${xs.length?'('+xs.join(' + ')+') / '+xs.length:'giữ nguyên (rỗng)'} = ${f(c[k])}</p>`).join('')}${line(x,labels,c)}SSE = ${sse()}. ${done?'Tâm không đổi, dừng.':'Gán lại toàn bộ điểm ở vòng sau.'}`);
    if(done)break;
  }
  return {intro,steps,answer,question:'Khi dừng, cụm 1 có bao nhiêu điểm?',choices:x.map((_,j)=>j+1),controls:[['Tâm 1','a',points],['Tâm 2','b',points.slice().reverse()]]};
});
sim17.add('DBSCAN',[
  ['Lõi, biên và nhiễu',[0,2,3,5,12]],
  ['Hai cụm chung điểm biên',[0,1,2,3,6,9,10,11,12]],
  ['Tất cả cách xa',[0,4,8,12]]
],([,x],{e=0,m=0,order=0},{table,line})=>{
  const eps=[3,1,2,4][e],min=[4,2,3,5][m];
  const ids=x.map((_,j)=>j);
  if(order)ids.reverse();
  const near=x.map(t=>ids.filter(j=>Math.abs(t-x[j])<=eps));
  const core=near.map(ns=>ns.length>=min);
  const group=x.map(()=>0);
  const intro=`x = ${x.join(', ')}. Đếm cả chính điểm, khoảng cách ≤ ${eps}. Lõi cần ít nhất ${min} điểm. Duyệt ${order?'giảm':'tăng'} dần theo x. Biên chung thuộc cụm đầu tiên chạm tới nó. Chỉ mở rộng từ lõi.`;
  const steps=[`<h2>Tìm lõi</h2>${table(['x','Lân cận','Số điểm','Lõi?'],x.map((t,j)=>[t,near[j].map(k=>x[k]).join(', '),near[j].length,core[j]?'Có':'Không']))}`];
  let answer=0;
  const show=final=>line(x,group.map(n=>String(n||(final?'N':'?'))))+table(['x','Loại','Cụm'],x.map((t,j)=>[t,core[j]?'Lõi':group[j]?'Biên':final?'Nhiễu':'Chưa rõ',group[j]||'–']));
  for(const j of ids){
    if(!core[j]||group[j])continue;
    answer++;
    const queue=[j];
    group[j]=answer;
    for(const u of queue){
      for(const v of near[u])if(!group[v]){
        group[v]=answer;
        if(core[v])queue.push(v);
      }
    }
    steps.push(`<h2>Mở rộng cụm ${answer}</h2>Thứ tự duyệt lõi: ${queue.map(k=>x[k]).join(' → ')}. Dấu ? chỉ điểm chưa gán.${show(false)}`);
  }
  steps.push(`<h2>Kết quả · ${answer} cụm</h2>Điểm chưa gán là nhiễu (N).${show(true)}`);
  return {intro,steps,answer,question:'Có bao nhiêu cụm nếu bỏ qua nhiễu?',choices:[0,1,2,3,4],controls:[['ε','e',[3,1,2,4]],['MinPts','m',[4,2,3,5]],['Duyệt','order',['Tăng dần','Giảm dần']]]};
});
sim17.add('Cây quyết định',[
  ['Tách thuần','AAABB'],['Lá hòa phiếu','ABBBA'],['Nút gốc thuần','AAAAA']
],([,s],{op=0,t=0},{table,f,sum})=>{
  const x=[1,2,3,4,5],cut=[3,2,4][t];
  function stats(xs){
    const a=xs.filter(v=>s[v-1]==='A').length,b=xs.length-a;
    const p=[a,b].map(n=>n/xs.length);
    return {a,b,h:-sum(p.map(q=>q?q*Math.log2(q):0)),g:1-sum(p.map(q=>q*q)),label:a>=b?'A':'B'};
  }
  function split(strict){
    const left=v=>strict?v<cut:v<=cut;
    const groups=[x.filter(left),x.filter(v=>!left(v))];
    const nodes=groups.map(stats);
    const predict=v=>nodes[left(v)?0:1].label;
    return {groups,nodes,predict};
  }
  const root=stats(x),{groups,nodes,predict}=split(op),other=split(!op);
  const delta=x.filter(v=>predict(v)!==other.predict(v));
  const weighted=k=>sum(nodes.map((n,j)=>groups[j].length*n[k]/x.length));
  const regions=['x '+(op?'<':'≤')+' '+cut,'x '+(op?'≥':'>')+' '+cut];
  const intro=`Thử một phép chia. Rẽ trái khi ${regions[0]}. Lá dự đoán theo đa số, hòa chọn A.${table(['x',...x], [['Nhãn',...s]])}`;
  const steps=[
    `<h2>Độ hỗn tạp của gốc</h2>A: ${root.a}/5, B: ${root.b}/5. Với p là tỉ lệ mỗi lớp, bỏ qua p = 0.<p>Entropy H = −Σp log₂p = ${f(root.h)} bit</p>Gini G = 1 − Σp² = ${f(root.g)}`,
    `<h2>Chia thành hai miền</h2>${table(['Miền','A','B','H','Gini'],nodes.map((n,j)=>[regions[j],n.a,n.b,f(n.h),f(n.g)]))}Lấy trung bình theo kích thước lá (${groups.map(z=>z.length+'/5').join(' và ')}).<p>IG = H(gốc) − H sau chia = ${f(root.h)} − ${f(weighted('h'))} ≈ ${f(root.h-weighted('h'))}</p>Giảm Gini = ${f(root.g)} − ${f(weighted('g'))} ≈ ${f(root.g-weighted('g'))}`,
    `<h2>Dự đoán tại lá</h2>${table(['Miền','Điểm x','Lớp'],groups.map((g,j)=>[regions[j],g.join(', '),nodes[j].label]))}Nếu đổi sang ${op?'≤':'&lt;'}, chỉ x = ${cut} chuyển từ ${op?'phải sang trái':'trái sang phải'}. Tính lại đa số của cả hai lá. ${delta.length?'Dự đoán đổi ở '+delta.map(v=>'x = '+v+' ('+predict(v)+' → '+other.predict(v)+')').join(', ')+'.':'Không điểm nào đổi lớp dự đoán.'} Nhãn gốc vẫn giữ nguyên.`
  ];
  return {intro,steps,answer:predict(cut),question:`Điểm x = ${cut} được dự đoán thuộc lớp nào?`,choices:['A','B'],controls:[['Dấu','op',['≤','<']],['Ngưỡng','t',[3,2,4]]]};
});
sim17.add('Phân cụm phân cấp',[
  ['Hai cặp gần',[0,1,7,9]],['Chuỗi bắc cầu',[0,2,4,6]],['Hai điểm trùng',[0,0,3,8]]
],([,x],{method=0,h=0},{table,sum,f})=>{
  const cut=[2,0,1,3,4,5,6,7,8,9][h];
  const labels='ABCD';
  let groups=x.map((v,j)=>({name:labels[j],values:[v],cx:34+j*74,y:174}));
  const intro=`${x.map((v,j)=>labels[j]+' = '+v).join(', ')}. Khoảng cách giữa hai cụm là ${['nhỏ nhất','lớn nhất','trung bình'][method]} trong mọi cặp điểm chéo. Nếu hòa, gộp cặp đầu theo thứ tự ma trận.`;
  const steps=[];
  let answer=x.length,paths='',title='Ma trận ban đầu';
  const y=z=>174-z*16;
  while(true){
    const matrix=groups.map(a=>groups.map(b=>{
      if(a===b)return 0;
      const ds=a.values.flatMap(u=>b.values.map(v=>Math.abs(u-v)));
      return [Math.min(...ds),Math.max(...ds),sum(ds)/ds.length][method];
    }));
    const tree=`<svg viewBox="0 0 296 205" role="img" aria-label="Cây gộp, đường cắt nét đứt ở độ cao ${cut}">${x.map((v,j)=>`<text x="${34+j*74}" y="195">${labels[j]}</text>`).join('')}${paths}<path d="M16 ${y(cut)}H286" stroke="#a03d23" stroke-dasharray="5 3"/><text x="8" y="${y(cut)+4}">${cut}</text></svg>`;
    steps.push(`<h2>${title}</h2>${tree}${table(['d',...groups.map(g=>g.name)],matrix.map((row,j)=>[groups[j].name,...row.map(f)]))}`);
    if(groups.length===1)break;
    let best=Infinity,i,j;
    matrix.forEach((row,u)=>row.forEach((v,k)=>{if(k>u&&v<best){best=v;i=u;j=k}}));
    if(best<=cut)answer--;
    const a=groups[i],b=groups[j],cx=(a.cx+b.cx)/2;
    title=`Gộp ${a.name} và ${b.name} tại d = ${f(best)}`;
    paths+=`<path d="M${a.cx} ${a.y}V${y(best)}H${b.cx}V${b.y}" stroke="#086962" fill="none" stroke-width="2"/><text x="${cx}" y="${y(best)-5}">${f(best)}</text>`;
    groups[i]={name:a.name+b.name,values:a.values.concat(b.values),cx,y:y(best)};
    groups.splice(j,1);
  }
  steps[steps.length-1]+=`Giữ mọi lần gộp có d ≤ ${cut}. Còn ${x.length} − ${x.length-answer} = ${answer} cụm.`;
  return {intro,steps,answer,question:`Cắt ở độ cao ${cut} (kể cả bằng) thì còn mấy cụm?`,choices:[1,2,3,4],controls:[['Liên kết','method',['Single','Complete','Average']],['Độ cao cắt','h',[2,0,1,3,4,5,6,7,8,9]]]};
});
sim17.add('KNN',[
  ['Đa số gần',[1,2,4,8],'AABB'],['Cùng khoảng cách',[0,2,4,6],'BABA'],['Trùng truy vấn',[0,1,3,4],'ABBB']
],([,x,s],{k=0,q=0},{table,line})=>{
  const count=[3,1,2,4][k],query=[3,0,5][q];
  const rows=x.map((v,j)=>[v,s[j],Math.abs(v-query)]).sort((a,b)=>a[2]-b[2]);
  const a=rows.slice(0,count).filter(r=>r[1]==='A').length;
  const answer=a*2===count?rows[0][1]:a*2>count?'A':'B';
  return {intro:`Truy vấn x = ${query}. Nếu khoảng cách bằng nhau, ưu tiên x nhỏ hơn. Hòa phiếu chọn lớp của điểm đứng đầu.${line(x,[...s])}`,controls:[['k','k',[3,1,2,4]],['Truy vấn','q',[3,0,5]]],question:'Nhãn dự đoán là gì?',choices:['A','B'],answer,steps:[
    `<h2>Sắp theo |x − ${query}|</h2>${table(['x','Lớp','Khoảng cách','Chọn'],rows.map((r,j)=>[...r,j<count?'✓':'–']))}`,
    `<h2>Bỏ phiếu</h2>Trong ${count} điểm đầu có ${a} phiếu A và ${count-a} phiếu B. Chọn ${answer}.`
  ]};
});
sim17.add('Apriori',[
  ['Mua chung',['ABC','AB','AC','BC']],['Đúng ngưỡng',['ABC','ABC','A','B']],['Không có cặp',['A','A','B','C']]
],([,baskets],{min=0},{table})=>{
  const threshold=[2,1,3,4][min];
  let prev=[],steps=[],answer=0;
  for(const [j,sets] of [['A','B','C'],['AB','AC','BC'],['ABC']].entries()){
    const candidates=sets.filter(s=>!j||[...s].every(c=>prev.includes(s.replace(c,''))));
    const rows=candidates.map(s=>[s,baskets.filter(b=>[...s].every(c=>b.includes(c))).length]);
    prev=rows.filter(r=>r[1]>=threshold).map(r=>r[0]);
    if(j===1)answer=prev.length;
    steps.push(`<h2>Tập ${j+1} phần tử</h2>${rows.length?table(['Ứng viên','Hỗ trợ','Giữ'],rows.map(([s,n])=>[s,n+'/4',n>=threshold?'Có':'Không'])):'Không còn ứng viên.'}Tập phổ biến: ${prev.join(', ')||'không có'}.`);
    if(!prev.length)break;
  }
  return {intro:`Bốn giỏ: ${baskets.join(' · ')}. Giữ tập có mặt trong ít nhất ${threshold} giỏ. Loại ứng viên có tập con không phổ biến.`,controls:[['Hỗ trợ tối thiểu','min',['2/4','1/4','3/4','4/4']]],steps,answer,choices:[0,1,2,3],question:'Có mấy cặp phổ biến?'};
});
sim17.add('ROC',[
  ['Xếp hạng hoàn hảo',[9,8,5,2],'1100'],['Đồng điểm',[9,5,5,1],'1010'],['Đảo thứ tự',[9,7,4,2],'0011']
],([,scores,s],{t=0},{table,f})=>{
  const cut=[5,9,7,1][t],points=[[0,0]],rows=[];
  let auc=0,tp=0,fp=0;
  for(const v of new Set(scores)){
    const prev=points.at(-1);
    scores.forEach((q,j)=>{if(q===v)s[j]==='1'?tp++:fp++});
    const x=fp/2,y=tp/2;
    points.push([x,y]);rows.push([v,tp,fp,x,y]);
    auc+=(x-prev[0])*(y+prev[1])/2;
  }
  const answer=scores.filter((v,j)=>v>=cut&&s[j]==='0').length;
  return {intro:`Dự đoán dương nếu điểm ≥ ngưỡng. Hai mẫu dương, hai mẫu âm.${table(['Điểm',...scores], [['Nhãn',...s]])}`,controls:[['Ngưỡng','t',[5,9,7,1]]],question:`Ngưỡng ${cut} cho bao nhiêu dương tính giả?`,answer,choices:[0,1,2],steps:[
    `<h2>Hạ dần ngưỡng</h2>Xét đồng thời các điểm bằng nhau. FPR = FP/2, TPR = TP/2.${table(['≥','TP','FP','FPR','TPR'],[['>9',0,0,0,0],...rows])}`,
    `<h2>Đường ROC</h2><svg viewBox="0 0 296 180" role="img" aria-label="ROC, FPR ngang và TPR dọc"><path d="M70 15V155H210" fill="none" stroke="#152b3b"/><text x="48" y="22">TPR</text><text x="225" y="171">FPR</text><polyline fill="none" stroke="#086962" stroke-width="3" points="${points.map(([x,y])=>[70+140*x,155-140*y].join(',')).join(' ')}"/></svg>Cộng diện tích các hình thang giữa hai điểm liên tiếp. AUC = ${f(auc)}. Ở ngưỡng ${cut}, FP = ${answer}.`
  ]};
});
sim17.add('CNN',[
  ['Tăng dần',[1,2,3,4,5,6,7,8,9]],['Hằng số',Array(9).fill(2)],['Điểm sáng',[0,0,0,0,5,0,0,0,0]]
],([,x],{k=0},{table})=>{
  const w=[[1,0,0,-1],[1,1,1,1],[-1,0,0,1]][k];
  const grid=(a,n)=>table(Array.from({length:n},(_,j)=>'Cột '+(j+1)),Array.from({length:n},(_,j)=>a.slice(j*n,j*n+n)));
  const out=[];
  const steps=[0,1,3,4].map((i,j)=>{
    const a=[0,1,3,4].map(z=>x[i+z]);
    const v=a.reduce((s,t,r)=>s+t*w[r],0);
    out.push(Math.max(0,v));
    return `<h2>Cửa sổ ${j+1}/4</h2>${grid(a,2)}${a.map((t,r)=>t+' × ('+w[r]+')').join(' + ')} = ${v}. ReLU = ${out[j]}.`;
  });
  const answer=Math.max(...out);
  steps.push(`<h2>Sau ReLU</h2>${grid(out,2)}Max pooling 2 × 2 lấy giá trị lớn nhất: ${answer}.`);
  return {intro:`Trượt từ trái sang phải rồi xuống hàng. Bước 1, không đệm, không lật bộ lọc, bias = 0. ReLU giữ phần không âm.${grid(x,3)}Bộ lọc${grid(w,2)}`,steps,controls:[['Bộ lọc','k',['Hiệu chéo','Tổng','Hiệu ngược']]],answer,choices:[...new Set([0,4,5,8,answer])].sort((a,b)=>a-b),question:'Sau ReLU và max pooling, đầu ra bằng bao nhiêu?'};
});
