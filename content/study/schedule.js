/* P14. Replay persisted events so a merge or time-zone change cannot leave a stale calendar. */
const {plan18,due18,cardDue18,canAdvance18,export18,preview18,merge18,schedule18}=(()=>{
 const gaps=[1,3,7,14,30]
 const kind=m=>m==='practice'||m==='exam'?'q':m
 const day=at=>{
  const d=new Date(at)
  return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
 }
 const label=n=>new Date(n*86400000).toLocaleDateString('vi-VN',{timeZone:'UTC'})
 const current=e=>kind(e.mode)==='q'?!!Q[e.id]&&version18(Q[e.id])===e.version:
  e.mode==='self'?e.id<77&&e.version==='lesson1':e.id<45&&e.version==='card1'
 function canAdvance18(mode,id,version,at=Date.now()){
  const today=day(at)
  for(let i=study18.events.length-1;i>=0;i--){
   const e=study18.events[i]
   if(e.id===id&&kind(e.mode)===kind(mode)&&e.version===version&&
     (e.viewed||e.result==='right')&&day(e.at)===today)return false
  }
  return true
 }
 function plan18(at=Date.now()){
  const today=day(at),rows=new Map(),seen=new Set(),counts={q:0,self:0,card:0}
  for(const e of [...study18.events].sort((a,b)=>a.at-b.at)){
   if(seen.has(e.uid)||!current(e))continue
   seen.add(e.uid)
   const k=kind(e.mode),key=k+e.id,d=day(e.at)
   const r=rows.get(key)||{kind:k,id:e.id,version:e.version,step:0,lastIndependent:null,due:d}
   rows.set(key,r)
   ++counts[k]
   if(r.retryAt!==undefined)r.retryAt++
   if(e.result==='blank'){if(e.viewed)r.blocked=d;continue}
   if(e.independent&&r.blocked!==d)r.lastIndependent=e.at
   if(e.result==='wrong'){
    r.step=0
    r.due=d+1
    r.retryAt=counts[k]+3
   }else if(e.independent&&r.blocked!==d){
    r.step=Math.min(gaps.length,r.step+1)
    r.due=d+gaps[r.step-1]
    delete r.retryAt
   }
   if(e.viewed||e.result==='right')r.blocked=d
  }
  for(const r of rows.values()){
   r.retry=r.retryAt!==undefined&&counts[r.kind]>=r.retryAt
   r.ready=r.due<=today||r.retry
  }
  return [...rows.values()].sort((a,b)=>Number(b.ready)-Number(a.ready)||a.due-b.due||a.id-b.id)
 }
 const ids=(rows,k)=>rows.filter(r=>r.kind===k&&r.ready).map(r=>r.id)
 const due18=at=>ids(plan18(at),'q')
 const cardDue18=at=>ids(plan18(at),'card')
 const requireValid=ok=>{if(!ok)throw Error('Invalid study file')}
 const shape=(x,keys)=>x&&typeof x==='object'&&!Array.isArray(x)&&
  Object.keys(x).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(x,k))
 const integer=(x,max)=>Number.isSafeInteger(x)&&x>=0&&x<=max
 const fields='uid id version skill mode at result viewed independent ms'.split(' ')
 const maxBytes=12*1024*1024
 const export18=()=>JSON.stringify({schema:'INT3209.study',version:1,events:study18.events,stars:study18.stars})
 function prepare(json){
  requireValid(typeof json==='string'&&json.length<=maxBytes)
  const f=JSON.parse(json)
  requireValid(shape(f,['schema','version','events','stars'])&&f.schema==='INT3209.study'&&f.version===1&&
   Array.isArray(f.events)&&Array.isArray(f.stars)&&f.stars.every(n=>integer(n,44)))
  const events=study18.events.slice(),known=new Map(events.map((e,i)=>[e.uid,i]))
  const stars=[...new Set([...study18.stars,...f.stars])]
  const summary={updated:0,added:0,duplicates:0,old:0,stars:stars.length-study18.stars.length,valid:0}
  for(const e of f.events){
   requireValid(shape(e,fields)&&typeof e.uid==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(e.uid)&&
    ['practice','exam','self','card'].includes(e.mode)&&['right','wrong','blank'].includes(e.result)&&
    typeof e.viewed==='boolean'&&typeof e.independent==='boolean'&&integer(e.id,999999)&&
    integer(e.skill,kind(e.mode)==='q'?15:10)&&integer(e.at,253402300799999)&&integer(e.ms,Number.MAX_SAFE_INTEGER)&&
    typeof e.version==='string'&&/^(v|card|lesson)[0-9]{1,5}$/.test(e.version))
   if(!current(e)){summary.old++;continue}
   requireValid(e.skill===(kind(e.mode)==='q'?Q[e.id].t:e.mode==='self'?thUnits[e.id].g-1:Math.floor(e.id/5)))
   summary.valid++
   const index=known.get(e.uid),prior=events[index]
   if(prior){
    requireValid(fields.every(k=>k==='viewed'||prior[k]===e[k]))
    if(e.viewed&&!prior.viewed){
     events[index]={...prior,viewed:true}
     summary.updated++
    }
    summary.duplicates++
   }else{
    known.set(e.uid,events.length)
    events.push(e)
    summary.added++
   }
  }
  events.sort((a,b)=>a.at-b.at)
  return {summary,next:{events,stars}}
 }
 const preview18=json=>prepare(json).summary
 const backupKey=studyKey18+'.beforeImport'
 function merge18(json){
  const {summary,next}=prepare(json)
  if(!summary.added&&!summary.stars&&!summary.updated)return summary
  requireValid(typeof studyReadable18==='undefined'||studyReadable18)
  localStorage.setItem(backupKey,export18())
  localStorage.setItem(studyKey18,JSON.stringify(next))
  study18=next
  return summary
 }
 function schedule18(){
  const rows=plan18(),questions=ids(rows,'q'),cards=ids(rows,'card')
  const row=r=>{
   const u=r.kind==='self'&&thUnits[r.id]
   const title=u?'Tự kiểm tra '+u.g+'.'+u.n:(r.kind==='card'?'Thẻ ':'Câu ')+(r.id+1)
   const name=u?btn(title,"theory("+u.g+","+u.n+",'test')"):title
   return '<li><div>'+name+' · '+r.version+' · Bậc '+r.step+
    '<br><small>Lần tự trả lời gần nhất '+(r.lastIndependent===null?'—':label(day(r.lastIndependent)))+'</small></div>'+
    '<strong>'+(r.retry&&r.due>day(Date.now())?'Luyện lại':(r.ready?'Đến hạn · ':'')+label(r.due))+'</strong></li>'
  }
  screen(9,`<section class="calendar18">
   <div class="card"><h1>Lịch ôn</h1>
   <p>Mỗi ngày, lần đúng độc lập đầu tiên tăng một bậc. Ôn lại sau <b>1, 3, 7, 14 rồi 30 ngày</b> theo lịch trên thiết bị. Bậc cuối lặp sau 30 ngày.</p>
   <p>Sai thì về bậc 0 và ôn lại sau 3 lượt cùng loại hoặc vào ngày mai. Đã xem lời giải thì trả lời đúng trong ngày không tăng bậc. Câu bỏ trống chưa có lịch được ôn ngay.</p>
   <div class="row"><button id="duePractice18" class="primary" ${questions.length?'':'disabled'}>Luyện câu đến hạn (${questions.length})</button>
   <button onclick="cards18()">Thẻ ôn tập (${cards.length} đến hạn)</button>
   <button onclick="stats18()">Thống kê</button></div></div>
   <div class="card"><h2>Đến hạn hôm nay và quá hạn · ${rows.filter(r=>r.ready).length}</h2>
   <ul>${rows.filter(r=>r.ready).map(row).join('')||'<li>Chưa có mục đến hạn.</li>'}</ul>
   <details><summary>Lịch sắp tới (${rows.filter(r=>!r.ready).length})</summary><ul>${rows.filter(r=>!r.ready).map(row).join('')}</ul></details></div>
   <div class="card"><h2>Sao lưu tiến độ</h2>
   <p>Tệp JSON gồm lượt thi, luyện, tự kiểm tra, đánh giá thẻ và thẻ đã đánh dấu. Không gồm bảng điểm thi hay phiên đang làm. Dữ liệu chỉ xử lý trên thiết bị này.</p>
   <div class="row"><button id="exportStudy18">Xuất JSON</button><button id="previous18">Tải bản trước lần nhập gần nhất</button></div>
   <p><label>Nhập thử JSON (tối đa 12 MB) <input type="file" accept=".json,application/json" id="file18"></label></p>
   <p role="status" id="notice18"></p><button class="primary" id="mergeStudy18" disabled>Hợp nhất tiến độ</button></div></section>`)
  $('duePractice18').onclick=()=>start(due18().map(i=>Q[i]),false)
  const notice=$('notice18'),input=$('file18'),merge=$('mergeStudy18'),previous=$('previous18')
  function download(data,name){
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}))
   a.download=name+'.json'
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
  $('exportStudy18').onclick=()=>download(export18(),'INT3209-study')
  try{
   const backup=localStorage.getItem(backupKey)
   previous.disabled=!backup
   previous.onclick=()=>download(backup,'INT3209-before')
  }catch{previous.disabled=true}
  input.onchange=async()=>{
   const file=input.files[0]
   merge.disabled=true
   notice.textContent=''
   if(!file)return
   try{
    requireValid(file.size<=maxBytes)
    const json=await file.text()
    if(input.files[0]!==file)return
    const p=preview18(json)
    notice.textContent=p.valid+' lượt hợp lệ · '+p.added+' mới · '+p.duplicates+' trùng · '+p.old+' ID hoặc phiên bản cũ bị bỏ qua · '+p.stars+' đánh dấu mới. Sẽ sao lưu trên thiết bị trước khi hợp nhất.'
    merge.disabled=!p.added&&!p.stars&&!p.updated
    merge.onclick=()=>{
     try{merge18(json)}catch{notice.textContent='Không ghi được dữ liệu. Hãy kiểm tra dung lượng lưu trữ. Tiến độ hiện tại được giữ nguyên.';return}
     schedule18()
     $('notice18').textContent='Đã sao lưu và hợp nhất tiến độ.'
    }
   }catch{if(input.files[0]===file)notice.textContent='Tệp quá lớn, bị hỏng hoặc không đúng định dạng. Tiến độ không đổi.'}
  }
 }
 return {plan18,due18,cardDue18,canAdvance18,export18,preview18,merge18,schedule18}
})()
