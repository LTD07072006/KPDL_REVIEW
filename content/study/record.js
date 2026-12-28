// V18 keeps study data outside both the exam state and the legacy progress keys.
const studyKey18='int3209.study.v18'
const version18=q=>q.contentVersion?'v16':'v14'
let study18={events:[],stars:[]}, studyReadable18=true
function storageWarning18(){
 let note=$('studyWarning18')
 if(!note){
  note=document.createElement('p')
  note.id='studyWarning18'
  note.setAttribute('role','alert')
  $('nav').after(note)
 }
 note.textContent='Không thể đọc hoặc lưu đầy đủ tiến độ. Giữ tab này mở và xuất JSON ở mục Lịch ôn để giữ các lượt mới.'
}
try{
 const raw=localStorage.getItem(studyKey18)
 if(raw){
  const saved=JSON.parse(raw)
  if(!Array.isArray(saved.events)||!Array.isArray(saved.stars)||
     !saved.events.every(e=>e&&Number.isInteger(e.id)&&Number.isFinite(e.at)&&
       (e.mode==='card'?e.id>=0&&e.id<45:e.mode==='self'?thUnits[e.id]:Q[e.id])))
   throw Error('Invalid study data')
  study18=saved
 }
}catch{studyReadable18=false;storageWarning18()}
function saveStudy18(){
 try{
  if(!studyReadable18)return false
  localStorage.setItem(studyKey18,JSON.stringify(study18))
  return true
 }catch{storageWarning18();return false}
}

// Only the visible, current question accrues time. Stop counting after a minute without input.
let activeItem18=null, tick18=0, lastInput18=0, paused18=document.hidden
function flush18(){
 const now=performance.now()
 if(activeItem18&&!paused18){
  const ms=Math.round(Math.max(0,Math.min(now,lastInput18+60000)-tick18))
  if(ms)activeItem18.ms18=(activeItem18.ms18||0)+ms
 }
 tick18=now
}
function track18(item=null){
 flush18()
 activeItem18=item
 lastInput18=tick18
}
function pause18(){
 flush18()
 paused18=true
 if(activeItem18)save()
}
function resume18(){
 paused18=document.hidden
 tick18=lastInput18=performance.now()
}
for(const name of ['pointerdown','keydown','input','wheel'])
 document.addEventListener(name,()=>{flush18();lastInput18=tick18},{capture:true,passive:true})
window.addEventListener('blur',pause18)
window.addEventListener('focus',resume18)
window.addEventListener('pagehide',pause18)
window.addEventListener('pageshow',resume18)
document.addEventListener('visibilitychange',()=>document.hidden?pause18():resume18())

// A solution opened today can belong to a much older test. Keep this separate from its submission date.
function seen18(id,version,write=false){
 const k=version+'-'+id, today=new Date().toDateString()
 db.seen18??={}
 if(write)db.seen18[k]=today
 return db.seen18[k]===today
}
function append18(mode,id,skill,version,result,viewed,ms){
 const at=Date.now()
 const independent=result!=='blank'&&!seen18(id,version)&&canAdvance18(mode,id,version,at)
 const uid=crypto.randomUUID?.()||'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>
   (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> (+c/4)).toString(16))
 const e={uid,id,version,skill,mode,at,result,viewed,independent,ms:ms||0}
 study18.events.push(e)
 return e
}
function record18(x){
 if(x.uid18)return
 const q=Q[x.id]
 x.uid18=append18(s.exam?'exam':'practice',q.id,q.t,version18(q),
   !filled(x)?'blank':x.ok?'right':'wrong',false,x.ms18).uid
}
function reveal18(x){
 seen18(x.id,version18(Q[x.id]),true)
 if(!x.uid18)return
 const event=study18.events.findLast(e=>e.uid===x.uid18)
 if(event&&!event.viewed){event.viewed=true;saveStudy18()}
}
function recordSelf18(id){
 flush18()
 const i=thUnits.findIndex(u=>u.id===id)
 append18('self',i,thG-1,'lesson1',thResult==='pass'?'right':'wrong',true,activeItem18?.ms18)
 track18()
 saveStudy18()
}
function rateCard18(id,skill,correct){
 flush18()
 append18('card',id,skill,'card1',correct?'right':'wrong',true,activeItem18?.ms18)
 track18({})
 saveStudy18()
}
function formulaLink18(q){
 const m=target17(q).M
 return m?btn('Tờ công thức · Dạng '+m.split('.')[0],'cards18('+Number(m.split('.')[0])+',true)'):
   btn('Tra tờ công thức','cards18(0,true)')
}
