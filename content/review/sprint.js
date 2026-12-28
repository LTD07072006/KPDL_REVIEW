// Independent plans. Recompute only on explicit request so new attempts do not move today's tasks.
const {sprint23,sprint23Action}=(()=>{
  const key='int3209.sprint.v23'
  const lengths=[1,3,7]
  const sizes={1:9,3:8,7:6}
  const empty=()=>({duration:3,plans:{}})
  let state,skills,owners,confirming=false,volatile=false,repaired=false

  function valid(plan,n){
    return plan && Number.isInteger(plan.day) && plan.day>=0 && plan.day<n &&
      Array.isArray(plan.days) && plan.days.length===n && plan.days.every(day=>{
        if(!day || !Array.isArray(day.blocks) || day.blocks.length!==2 ||
           !day.blocks.every(b=>Array.isArray(b)&&b.length<=sizes[n]&&b.every(id=>owners.has(id))))return false
        const ids=day.blocks.flat()
        return ids.length===Math.min(2*sizes[n],owners.size) &&
          day.blocks[0].length===Math.min(sizes[n],owners.size) && ids.length===new Set(ids).size &&
          Array.isArray(day.done) && day.done.length===4 && day.done.every(v=>typeof v==='boolean') &&
          Array.isArray(day.errors) && day.errors.every(id=>ids.includes(id)) &&
          Array.isArray(day.weak) && day.weak.every(id=>ids.includes(id)) &&
          Array.isArray(day.repeats) && day.repeats.every(id=>ids.includes(id))
      })
  }
  function load(){
    state=empty()
    let raw
    try{raw=localStorage.getItem(key)}catch{volatile=true;return}
    if(!raw)return
    try{
      const old=JSON.parse(raw)
      if(!lengths.includes(old?.duration) || !old.plans || typeof old.plans!=='object')throw Error()
      state.duration=old.duration
      for(const n of lengths)if(old.plans[n]){
        if(valid(old.plans[n],n))state.plans[n]=old.plans[n]
        else repaired=true
      }
    }catch{repaired=true}
  }
  function save(){
    try{localStorage.setItem(key,JSON.stringify(state));volatile=false}catch{volatile=true}
  }

  function create(duration){
    const size=sizes[duration],days=[],seen=new Set()
    const weak=s=>s.sample>=3 && Number.isFinite(s.rate) && s.rate<0.6
    const rate=s=>Number.isFinite(s.rate)?s.rate:0.6
    const priority=skills.slice().sort((a,b)=>b.wrong.length-a.wrong.length ||
      Number(weak(b))-Number(weak(a)) || rate(a)-rate(b) || a.sample-b.sample)
    // Round-robin across skills. Mix numeric work and recognition rather than taking a contiguous bank slice.
    function weave(pick){
      const buckets=priority.map(pick)
      const result=[]
      for(let i=0;buckets.some(b=>i<b.length);i++)
        for(const b of buckets)if(i<b.length)result.push(b[i])
      return result
    }
    const errors=weave(s=>s.wrong), missed=new Set(errors)
    const mixed=weave(s=>s.ids), practice=mixed.filter(id=>weak(owners.get(id)))
    for(let d=0;d<duration;d++){
      const selected=new Set(),groups=new Set(),blocks=[[],[]]
      const day={blocks,errors:[],weak:[],repeats:[],done:[false,false,false,false]}
      function take(b,pool,k,fresh=true,unique=true){
        for(const id of pool){
          if(k<=0 || blocks[b].length===size)break
          if(selected.has(id) || (fresh&&seen.has(id)) || (unique&&Q[id].g!=null&&groups.has(Q[id].g)))continue
          blocks[b].push(id)
          selected.add(id)
          groups.add(Q[id].g)
          if(seen.has(id))day.repeats.push(id)
          if(missed.has(id))day.errors.push(id)
          if(weak(owners.get(id)))day.weak.push(id)
          k--
        }
      }
      // Revisit an anchor from one and three days ago before filling today's blocks.
      for(const gap of [1,3])if(d>=gap)take(1,days[d-gap].blocks[0],1,false)
      take(0,errors,3)
      take(0,practice,3)
      for(let b=0;b<2;b++){
        take(b,mixed.filter(id=>!Q[id].o?.length),Math.floor(size/3))
        take(b,mixed,size)
        take(b,mixed,size,true,false)
        take(b,mixed,size,false,false)
      }
      selected.forEach(id=>seen.add(id))
      days.push(day)
    }
    return {day:0,days}
  }

  function sprint23Action(action,value){
    if(!state)return
    const n=state.duration,plan=state.plans[n]
    if(!plan)return
    const day=plan.days[plan.day]
    if(action==='run'){
      if((value===0||value===1)&&day.blocks[value].length)practice23(day.blocks[value].slice())
      return
    }
    if(action==='length'&&lengths.includes(value))state.duration=value
    if(action==='day'&&Number.isInteger(value)&&value>=0&&value<n)plan.day=value
    if(action==='mark'&&Number.isInteger(value)&&value>=0&&value<4)day.done[value]=!day.done[value]
    if(action==='confirm'&&confirming)state.plans[n]=create(n)
    confirming=action==='reset'
    save()
    redraw23()
  }

  function sprint23(list){
    owners=new Map()
    skills=[]
    for(const s of list){
      if(!/^[1-9]\d*\.[1-9]\d*$/.test(s.key))continue
      const ids=[...new Set(s.ids)].filter(id=>Number.isInteger(id)&&Q[id]&&!owners.has(id))
      if(!ids.length)continue
      const skill={...s,ids,wrong:s.wrong.filter(id=>ids.includes(id))}
      skills.push(skill)
      ids.forEach(id=>owners.set(id,skill))
    }
    if(!skills.length)return '<p>Chưa có câu phù hợp để xếp lịch.</p>'
    if(!state)load()
    const n=state.duration
    if(!valid(state.plans[n],n)){
      state.plans[n]=create(n)
      save()
    }
    const {days,day}=state.plans[n],today=days[day]
    const doneCount=days.flatMap(d=>d.done).filter(Boolean).length
    const button=(action,i,label,pressed,cls='')=>
      `<button type="button" class="${cls}" onclick="sprint23Action('${action}',${i})"${pressed===undefined?'':' aria-pressed="'+pressed+'"'}>${label}</button>`
    const choice=(action,i,label,active)=>button(action,i,label,active,active?'primary':'')
    const mark=i=>button('mark',i,today.done[i]?'✓ Đã xong · Bỏ đánh dấu':'Đánh dấu hoàn thành',today.done[i])
    const lessonIds=[...new Set(today.blocks[0].map(id=>owners.get(id)))].slice(0,2)
    const lessons=lessonIds.map(s=>`<a href="#ly-thuyet/${s.key.replace('.','/')}">${esc(s.title)}</a>`).join(' · ')
    function block(i){
      const ids=today.blocks[i]
      const details=ids.map(id=>{
        const labels=[]
        if(today.repeats.includes(id))labels.push('ôn cách ngày')
        if(today.errors.includes(id))labels.push('từng trả lời sai')
        if(today.weak.includes(id))labels.push('kỹ năng cần củng cố')
        return `<li>#${id+1} · ${esc(owners.get(id).title)} · ${labels.join(', ')||'luyện xen kẽ'}</li>`
      })
      const duration=ids.length*2
      return `<section class="card"><h3>${i+2}. ${i?'Luyện xen kẽ':'Kiểm tra điểm yếu'} · ${duration||5} phút</h3>
        <p>${i?'Che lời giải, tự chọn công thức và kiểm tra lại đơn vị trước khi nộp.':'Làm độc lập. Ghi lại bước đầu tiên bạn thấy phân vân để kiểm tra sau khi nộp.'}</p>
        ${ids.length?'<details><summary>Vì sao chọn '+ids.length+' câu này?</summary><ul>'+details.join('')+'</ul></details>':'<p>Tự đổi một dữ kiện rồi giải lại một bài vừa làm.</p>'}
        <div class="row">${ids.length?button('run',i,'Luyện '+ids.length+' câu',undefined,'primary'):''}${mark(i+1)}</div></section>`
    }
    const minutes=20+today.blocks.reduce((sum,b)=>sum+(2*b.length||5),0)
    const status=day===n-1?'Chốt công thức và tự kiểm tra':day===0?'Xác định phần cần củng cố':'Ôn lại và mở rộng'
    return `<section class="card"><h2>Ôn cấp tốc</h2>
      <div class="row">${lengths.map(v=>choice('length',v,v+' ngày',v===n)).join('')}</div>
      <p>Mỗi lịch lưu riêng. Tự chọn ngày học và đánh dấu sau khi hoàn thành. Đổi lịch không xóa buổi trước.</p>
      <p><strong>${doneCount}/${4*n} nhiệm vụ đã đánh dấu</strong> · <a href="#ky-nang">Xem mức thành thạo</a></p>
      <div class="row">${days.map((d,j)=>choice('day',j,'Ngày '+(j+1)+(d.done.every(Boolean)?' ✓':''),j===day)).join('')}</div>
      <h3>Ngày ${day+1} · ${status}</h3>
      <p>Khoảng ${minutes} phút · ${today.blocks.flat().length} câu · ${today.errors.length} câu sai khi lập lịch · ${today.repeats.length} câu ôn lại.</p>
      <p>Ưu tiên lỗi chưa sửa và kỹ năng đúng dưới 60% trên ít nhất 3 nhóm dữ kiện độc lập. Khi chưa có kết quả, lịch xen kẽ các kỹ năng. ${n>1?'Ôn lại câu từ hôm trước và cách ba ngày nếu có.':''}</p>
      ${volatile?'<p role="alert">Không thể lưu vào trình duyệt. Tiến độ chỉ giữ trong tab này đến khi tải lại.</p>':''}
      ${repaired?'<p role="status">Một lịch cũ không hợp lệ đã được bỏ qua.</p>':''}
      ${confirming?'<p>Thay lịch '+n+' ngày và xóa các dấu hoàn thành của lịch này?</p><div class="row">'+button('confirm',0,'Đồng ý lập lại')+button('cancel',0,'Hủy')+'</div>':button('reset',0,'Lập lại theo kết quả mới')}
      </section>
      <section class="card"><h3>1. Tự nhớ lại · 8 phút</h3>
      <p>Viết quy tắc, điều kiện áp dụng và một nhầm lẫn dễ mắc. Sau đó đối chiếu với ${lessons}.</p>${mark(0)}</section>
      ${block(0)}${block(1)}
      <section class="card"><h3>4. Sửa lỗi · 12 phút</h3>
      <p>Mở <a href="#loi-sai">phân tích lỗi sai</a>. Tự giải thích lỗi bằng một câu, sau đó chọn <a href="#trong-tam/bai-tap">một bài tính ngược</a> để thử cách sửa.</p>
      <div class="row">${mark(3)}${day+1<n?button('day',day+1,'Ngày tiếp theo'):''}</div></section>`
  }
  return {sprint23,sprint23Action}
})()
