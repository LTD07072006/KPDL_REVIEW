// Ordered matches within a topic. Each row gives a lesson and optionally a worked example.
function target17(q){
 const t=norm([q.q,q.formula||q.idea].join(' '))
 const rules=[
  [[/crisp/,'1.2'],[/spearman.*dong hang|dong hang.*spearman/,'2.7','3.3'],[/spearman/,'2.7','3.2'],[/chi.square|χ|doc lap/,'2.7','3.5'],[/pearson|tuong quan/,'2.6','3.1'],[/histogram|bieu do cot/,'2.4'],[/q.q plot/,'2.5'],[/iqr|q₁|q₃/,'2.3','2.3'],[/phan vi/,'2.8','2.5'],[/hop|box.plot/,'2.3','2.4'],[/trung vi/,'2.3','1.3'],[/tan so|trong so/,'2.4','1.2'],[/trung binh/,'2.3','1.6'],[/.*/,'2.1']],
  [[/tam giac.*cos|cos.*tam giac/,'10.5','6.2'],[/cos|goc/,'10.2','6.2'],[/jaccard/,'10.2','6.11'],[/hamming/,'10.2','6.3'],[/hon hop/,'10.3','6.4'],[/kl\b|kullback/,'10.4','6.5'],[/sua|levenshtein/,'10.4','6.6'],[/.*/,'10.1','6.1']],
  [[/thieu|o trong/,'3.1','4.4'],[/pca/,'3.5'],[/lay mau/,'3.6'],[/dich dau|thap phan/,'3.4','5.10'],[/min.max|mien moi|chuan hoa ve/,'3.7','5.11'],[/diem z|z.score|do lech chuan/,'3.4','5.9'],[/lam min/,'3.3','5.7'],[/tich hop/,'3.2'],[/.*/,'3.3','5.3']],
  [[/fp.tree|tien to/,'4.5'],[/cuc dai|dong\b/,'4.3'],[/apriori|ung vien/,'4.2'],[/nguong|%/,'4.7'],[/.*/,'4.1']],
  [[/lift|doc lap/,'4.6'],[/.*/,'4.4']],
  [[/svm|le toi da/,'6.6'],[/gain ratio|splitinfo/,'6.3','8.4'],[/information gain|id3/,'6.3','8.3'],[/gini|entropy|gain/,'6.3','8.7'],[/.*/,'6.2','8.5']],
  [[/logistic/,'6.2'],[/laplace/,'6.4','9.2'],[/gauss|phan phoi chuan/,'6.4','9.3'],[/.*/,'6.4','9.4']],
  [[/trong so/,'6.10','6.1'],[/.*/,'6.5','6.1']],
  [[/f1|f₁/,'6.8','7.3'],[/roc|auc/,'6.11'],[/macro/,'6.8','7.5'],[/micro/,'6.8','7.4'],[/kiem thu|kiem dinh cheo/,'6.1'],[/.*/,'6.8','7.6']],
  [[/bcubed|silhouette/,'5.7','7.1'],[/medoid/,'5.5'],[/.*/,'5.4']],
  [[/ward/,'5.3','6.10'],[/cat cay|dendrogram/,'5.2','6.8'],[/.*/,'5.3','6.7']],
  [[/hai cum|ca hai/,'5.9'],[/.*/,'5.6']],
  [[/jaccard/,'10.2','6.11'],[/diem z|z.score/,'3.4','5.9'],[/iqr|phan vi|rau/,'2.3','2.4'],[/negative.outlier/,'11.3'],[/lof/,'11.2'],[/.*/,'11.1']],
  [[/stride|padding|buoc truot/,'7.8'],[/pool/,'7.5'],[/cnn|tich chap/,'7.4'],[/lstm/,'7.6'],[/attention|chu y/,'7.7'],[/lan truyen|gradient/,'7.3'],[/.*/,'7.2']],
  [[/bigram/,'8.7'],[/tf|idf|tui tu|vector dem/,'8.3','5.2'],[/thuc the/,'8.2'],[/nhung/,'8.4'],[/do thi/,'8.5'],[/tom tat/,'8.6'],[/.*/,'8.1']],
  [[/ndcg/,'9.6'],[/thu hang|top.k|@k/,'9.5'],[/nhan tu/,'9.3'],[/ngam/,'9.4'],[/cos|hang|cot/,'9.2'],[/.*/,'9.1']]
 ]
 const [,L,M]=rules[q.t].find(([re])=>re.test(t))
 return {L,M}
}
function links17(q){
 const {L,M}=target17(q),[g,n]=L.split('.').map(Number)
 let buttons=btn('Ôn · '+esc(thBook[g][n-1].title),'theory('+g+','+n+')')
 if(M){
  const [a,b]=M.split('.').map(Number)
  buttons+=btn('Công thức · '+esc(manualData[a][b-1].title),'manual('+a+','+(b-1)+')')
 }
 return '<div class="review17 row">'+buttons+btn('Tự kiểm tra mục '+L,"theory("+g+","+n+",'test')")+'</div>'
}
function back17(kind,g,n){
 const x=s?.items[s.pos],id=g+'.'+n
 let html=''
 if(x?.ok===false && target17(Q[x.id])[kind]===id){
  html=btn('Trở lại câu sai #'+(x.id+1),'jump('+s.pos+')')
  const q=Q[x.id]
  html+='<details><summary>'+(q.formula?'Công thức':'Cách suy luận')+' của câu #'+(x.id+1)+'</summary><p>'+esc(q.q)+'</p><p>'+esc(q.formula||q.idea)+'</p></details>'
 }
 const old=kind==='L'?[5,7,6,6,8,9,7,6,5,4,2]:[5,4,4,3,10,10,5,6,3]
 if(n>old[g-1])html+='<p>Mục bổ sung V17 · Trang PDF gợi ý theo chủ đề, chưa đối chiếu với bản gốc của lớp.</p>'
 return html?'<div class="review17">'+html+'</div>':''
}
