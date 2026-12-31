// GIF89a. Use a small fixed palette, clear before the LZW code width changes.
// Only the selected worked example is encoded, never the entire catalog.
function motionGif(width,height){
 const bytes=[]
 const word=n=>bytes.push(n&255,n>>8)
 const ascii=s=>bytes.push(...Array.from(s,c=>c.charCodeAt(0)))
 ascii('GIF89a')
 word(width);word(height)
 bytes.push(247,0,0)
 for(let i=0;i<256;i++)bytes.push(Math.round((i>>5)*255/7),Math.round((i>>2&7)*255/7),(i&3)*85)
 bytes.push(33,255,11);ascii('NETSCAPE2.0');bytes.push(3,1,0,0,0)
 function append(ctx,delay){
  bytes.push(33,249,4,4);word(delay);bytes.push(0,0,44)
  word(0);word(0);word(width);word(height);bytes.push(0,8)
  const pixels=ctx.getImageData(0,0,width,height).data
  let cache=new Map(),block=[],acc=0,bits=0,prev=-1
  function emit(n){
   acc|=n<<bits
   bits+=9
   while(bits>=8){
    block.push(acc&255)
    if(block.length===255){bytes.push(255,...block);block=[]}
    bits-=8
    acc>>>=8
   }
  }
  emit(256)
  for(let j=0;j<pixels.length;j+=4){
   const value=(pixels[j]&224)|((pixels[j+1]>>3)&28)|(pixels[j+2]>>6)
   if(prev<0){prev=value;continue}
   const key=prev*256+value
   const found=cache.get(key)
   if(found!==undefined){prev=found;continue}
   emit(prev)
   if(cache.size>=250){emit(256);cache.clear()}
   else cache.set(key,258+cache.size)
   prev=value
  }
  emit(prev);emit(257)
  if(bits)block.push(acc&255)
  if(block.length)bytes.push(block.length,...block)
  bytes.push(0)
 }
 return {append,finish(){
  bytes.push(59)
  let raw=''
  for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.slice(i,i+8192))
  return btoa(raw)
 }}
}

function drawMotion(item,animate){
 const canvas=document.createElement('canvas')
 canvas.width=720;canvas.height=480
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 const sheet=document.createElement('canvas')
 sheet.width=720;sheet.height=1920
 const gif=animate?motionGif(720,480):null
 const ink='#0b2940',white='#f7faff',mint='#65e6b7',blue='#89c6ff',gold='#ffcf74',dim='#afc8df',line='#294b65'
 const colors=[mint,blue,gold,'#ff9377']
 function box(x,y,w,h,c,r=12){
  ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
 }
 function text(s,x,y,c=white,size=26,max=650){
  ctx.fillStyle=c;ctx.font='600 '+size+'px system-ui, sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y,max)
 }
 function link(x,y,u,v,color=line,w=4){
  ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
 }
 function dot(x,y,r,c){
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()
 }
 function tokens(values,y,amount=1){
  const step=Math.min(178,646/values.length)
  values.forEach((s,j)=>{
   const x=360+(j-(values.length-1)/2)*step
   const f=Math.min(1,Math.max(0,amount*values.length-j))
   box(x-step/2+4,y-26,step-8,52,line)
   if(f){
    box(x-step/2+4,y-26,step-8,52,colors[j%3])
    text(s,x,y,ink,26,step-17)
   }
  })
 }
 function trace(i,t){
  // Keep all previously reached states visible for comparisons.
  item.steps.forEach(([label,value],j)=>{
   const y=110+j*94
   if(j<3)link(48,y,48,y+94,j<i?mint:line)
   dot(48,y,19,j<i?mint:j===i?gold:line)
   text(j+1,48,y,j<=i?ink:dim,22)
   if(j>i){link(94,y,653,y,line,2);return}
   text(label,205,y,j===i?gold:dim,23,241)
   const parts=value.split(' ')
   const numeric=parts.length>1 && parts.every(s=>/^\d+([,․]\d+)?%?$/.test(s))
   const cells=parts.length<=7 && parts.every(s=>s.length<=6) && !/[→÷×+−=≈∩∧]/.test(value)
   const f=j<i?1:t
   const count=cells?parts.length:1
   const width=340/count
   for(let k=0;k<count;k++){
    const x=346+k*width
    const active=f*count>k
    box(x,y-30,width-6,60,active?(i===j?'#17645c':line):'#15394f')
    if(!active)continue
    if(numeric&&cells){
     const nums=parts.map(s=>parseFloat(s.replace(',','.')))
     const h=48*nums[k]/Math.max(...nums,1e-6)
     box(x+3,y+26-h,width-12,h, '#307982',4)
    }
    text(cells?parts[k]:value,x+(width-6)/2,y,white,26,width-15)
   }
   if(i===j)link(347,y+36,347+330*t,y+36,mint,3)
  })
 }
 function diagram(i,t){
  const key=item.id
  const data=item.steps[i][1]
  const phase=(i+t)/4
  const points=({
    single:[1,3,5,9],complete:[1,3,5,9],average:[1,3,5,9],centroid:[1,3,5,9],
    dbscan:[0,1,2,3,8],reach:[0,1,2,3],optics:[0,1,2,8,9],denclue:[1,2,8,9],
    agglo:[1,2,8,10],divisive:[1,2,8,10],medoids:[1,2,9],pam:[1,2,8,9],
    clara:[1,2,3,8,9,10],medians:[1,2,12],maximin:[1,2,5,9,10],sampleinit:[1,2,3,7,8,9],
    clustroid:[1,2,3,4,10],radius:[1,3,8],diameter:[1,3,8],svm:[1,3,7,8],tsvm:[0,1,2,3,4,5,9,10]
   })[key]
  if(points){
   const unit=544/(points.at(-1)-points[0]),X=v=>88+(v-points[0])*unit
   const y=211
   link(50,y,670,y)
   if(['single','average','complete','centroid'].includes(key)){
    const pairs=key==='single'?[[3,5]]:key==='complete'?[[1,9]]:key==='centroid'?[[2,7]]:[[1,5],[1,9],[3,5],[3,9]]
    if(i) pairs.forEach(([a,b],j)=>{
     ctx.strokeStyle=gold;ctx.lineWidth=3;ctx.beginPath()
     ctx.moveTo(X(a),y);ctx.quadraticCurveTo((X(a)+X(b))/2,58+j*29,X(b),y);ctx.stroke()
    })
   }
   if(key==='dbscan'||key==='reach'){
    const center=X(i<2?1:2)
    box(center-unit,y-43,unit*2,86,'#174d58',24)
    link(center-unit,y,center+unit,y,gold,3)
   }
   if(key==='svm'||key==='tsvm'){
    const b=key==='svm'?5:5+Math.max(0,phase*4-3)*2
    if(i>=2)link(X(b),123,X(b),288,gold,4)
   }
   let split=5
   if(key==='agglo'||key==='divisive'){
    const stage=key==='agglo'?i:[3,2,2,1][i]
    for(let j=0;j<3;j++)if(stage>=[1,3,2][j])link(X(points[j]),y,X(points[j+1]),y,mint,10)
    split=stage===3?12:5
   }
   points.forEach((v,j)=>{
    let c=v<split?mint:blue
    if(key==='optics')c=v<8?mint:blue
    if(key==='tsvm'&&i===3)c=v<7?mint:blue
    if(key==='agglo'&&i<2)c=i===0?colors[j]:[mint,mint,blue,gold][j]
    if(key==='divisive'&&i===3&&v===10)c=gold
    if(['dbscan','reach'].includes(key))c=v===8?'#f99379':v===1||v===2?mint:blue
    if(['medoids','clustroid','radius','diameter','medians'].includes(key))c=mint
    if(key==='tsvm'&&i<3&&v!==0&&v!==10)c=dim
    dot(X(v),y,15,c);text(v,X(v),y+50,white,24)
   })
   const pivot=({medoids:2,medians:2,clustroid:i===1?3:4,radius:4,maximin:5})[key]
   if(pivot&&i>0)text('▼',X(pivot),y-44,gold)
   if(key==='pam')text('▼',X(2+6*Math.max(0,Math.min(1,i-2+t))),y-44,gold)
   if(key==='optics')text('▼',X(points[Math.min(4,Math.floor(phase*5))]),y-44,gold)
  }else{
   function node(x,y,label,c){
    box(x-85,y-25,170,50,c)
    text(label,x,y,ink,24,154)
   }
   if(key==='eclat'){
    for(let row=0;row<2;row++){
     const list=row?[1,2,4,5]:[1,2,3,4]
     for(const n of list){
      const x=96+n*88
      if(i>=2&&[1,2,4].includes(n))link(x,146,x,270,gold,5)
      if(row>i)continue
      dot(x,146+row*124,25,i>=2&&[3,5].includes(n)?dim:row?blue:mint)
      text(n,x,146+row*124,ink)
     }
    }
   }else if(['hunt','cart','id3','tree','c45rules','prune'].includes(key)){
    const [root,left,right]=({
     hunt:['A = 0 ?','+ +','− −'],cart:['x ≤ 3,5 ?','1⁺ 2⁺','5⁻ 8⁻'],
     id3:['A','+ +','− −'],tree:['Tuổi ≥ 18 ?','Nợ = 0 ?','Từ chối'],
     c45rules:['A ?','B ?','Khác'],prune:['Nút cha','Nhánh 1','Nhánh 2']
    })[key]
    const pruned=key==='prune'&&i>=2
    if(!pruned){
     for(const [j,x] of [214,506].entries()){
      const active=i>0&&(!j||key!=='tree')
      link(360,114,x,215,active?mint:line)
      node(x,215,j?right:left,active?mint:dim)
     }
     if(['tree','c45rules'].includes(key)&&i>1){
      link(214,240,160,280,gold)
      node(160,282,key==='tree'?'Duyệt':'+',gold)
     }
     if(key==='prune')for(const x of [214,506])for(const dx of [-50,50]){
      link(x,240,x+dx,280);dot(x+dx,280,12,blue)
     }
    }
    node(360,114,pruned?'Lá đa số':root,gold)
   }else if(['forest','bagging'].includes(key)){
    const labels=key==='forest'?['+','−','+']:['A','B','A']
    const samples=item.steps[key==='forest'?0:1][1].split(' ')
    for(let j=0;j<3;j++){
     const x=155+j*205
     node(x,110,i===1&&key==='forest'?['AC','BC','AB'][j]:samples[j],blue)
     for(const dx of [-46,46]){
      link(x,170,x+dx,224,i>0?mint:line)
      dot(x+dx,224,13,i>0?mint:line)
     }
     dot(x,170,15,i>0?gold:line)
     if(i>1)node(x,278,labels[j],j===1?dim:mint)
    }
   }else if(['sem','gmm','em'].includes(key)){
    const weights=key==='sem'?[0.8,0.2]:key==='em'?[0.8,0.2]:[0.75,0.25]
    for(let j=0;j<2;j++){
     const x=180+360*j
     link(360,115,x,235,colors[j],i?weights[j]*22:3)
     node(x,236,!i?['A','B'][j]:['A','B'][j]+' · '+weights[j]*100+'%',colors[j])
    }
    node(360,116,key==='em'?'x = 0':key==='sem'?'U':'x',gold)
   }else if(['clusterlabel','hcs'].includes(key)){
    for(let j=0;j<2;j++){
     const x=204+312*j
     const pos=[[x,130],[x-75,255],[x+75,255]]
     if(key==='hcs'&&i===1)link(279,255,441,255,gold)
     if(i||key==='hcs'){
      const edges=key==='clusterlabel'&&j===1?1:3
      for(let k=0;k<edges;k++)link(...pos[k],...pos[(k+1)%3],colors[j])
     }
     pos.forEach(([u,v],k)=>{
      if(key==='clusterlabel'&&j===1&&k===2)return
      const known=key==='hcs'||!k||i===3
      dot(u,v,25,known?colors[j]:dim)
      text(key==='hcs'?['ABC','EDF'][j][k]:known?'AB'[j]:'?',u,v,ink)
     })
    }
   }else if(['roc','prcurve','elbow'].includes(key)){
    link(154,92,154,283,dim);link(154,283,585,283,dim)
    const series=key==='roc'?[[0,0],[0,.5],[.5,.5],[.5,1],[1,1]]:
     key==='prcurve'?[[.5,1],[.5,.5],[1,2/3],[1,.5]]:[[0,1],[1/3,.36],[2/3,.3],[1,.27]]
    const end=key==='roc'?[0,1,3,5][i]:key==='prcurve'?i:[0,4,4,4][i]
    let last
    for(const [x,y] of series.slice(0,end)){
     const p=[154+410*x,283-182*y]
     if(last)link(...last,...p,mint,5)
     dot(...p,9,gold);last=p
    }
    text(key==='roc'?'TPR':key==='elbow'?'SSE':'P',97,108,dim)
    text(key==='roc'?'FPR':key==='elbow'?'k':'R',623,280,dim)
   }else if(['cnn','pooling','activation','wknn','grid','softmargin','confusion'].includes(key)){
    tokens(item.steps[0][1].split(' '),133)
    if(i>0){
     text('↓',360,204,gold,42)
     tokens(data.split(' '),271,t)
    }
   }else if(key==='fptree'){
    const n=i, v=360
    if(n)link(v,142,245,257,mint)
    if(n>=2)link(v,142,475,257,blue)
    for(const [x,y,s,c] of [[v,142,'A × '+n,mint],[245,257,'B × '+(n===3?2:1),mint],[475,257,'C × 1',blue]].slice(0,Math.min(3,n+1))){
     box(x-70,y-27,140,54,c);text(s,x,y,ink)
    }
   }else if(key==='graphssl'||key==='transductive'){
    const a=key==='graphssl'?['A','u','v','B']:['A','u','B','v']
    a.forEach((v,j)=>{
     const x=135+j*150
     if(j<3&&(key==='graphssl'||j!==1))link(x+32,206,x+118,206,i>1?gold:line)
     dot(x,206,32,j===0||i>=2&&j===1?mint:j===3&&key==='graphssl'||i>=2&&j>1||j===2&&key==='transductive'?blue:dim)
     text(v,x,206,ink)
    })
   }else if(key==='cotrain'){
    for(let j=0;j<2;j++){
     const x=j?530:190
     box(x-94,171,188,72,j?blue:mint)
     text(j?'Nội dung':'Tiêu đề',x,207,ink)
     if(i>=2){
      const f=i===3?1:t
      const pos=x+(j?-1:1)*340*f
      link(x,131+150*j,pos,131+150*j,gold)
      text(j?'y⁻':'x⁺',pos,124+150*j,gold)
     }
    }
   }else return false
  }
  text(item.steps[i][0],360,337,dim,26)
  text(data,360,395,gold,34)
  return true
 }
 for(let i=0;i<4;i++){
  for(const t of animate?[0.24,0.55,0.8,1]:[1]){
   box(0,0,720,480,ink,0)
   text(item.title,320,39,white,29,585)
   text((i+1)+'/4',655,39,gold,24)
   if(!diagram(i,t))trace(i,t)
   for(let n=0;n<4;n++){
    box(30+n*168,448,156,7,line,3)
    if(n<=i)box(30+n*168,448,156*(n===i?t:1),7,mint,3)
   }
   if(t===1)sheet.getContext('2d').drawImage(canvas,0,i*480)
   if(gif)gif.append(ctx,t===1?325:25)
  }
 }
 return [gif?.finish(),sheet.toDataURL().split(',')[1]]
}
