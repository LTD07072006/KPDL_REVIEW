// P13. Build a read-only view over the local event history.
const analytics18 = (() => {
  const minimum = 3
  function group(rows, key) {
    const groups = new Map()
    for (const row of rows) {
      const k = key(row)
      if (!groups.has(k)) groups.set(k, [])
      groups.get(k).push(row)
    }
    return groups
  }

  function current(events) {
    return events.filter(e => e.mode === 'self'
      ? thUnits[e.id] && e.version === 'lesson1'
      : ['exam','practice'].includes(e.mode) && Q[e.id] && version18(Q[e.id]) === e.version)
      .sort((a,b) => a.at - b.at)
  }

  // Caller passes one mode, or both bank modes for choosing a practice set.
  function summarize(rows) {
    const questions = group(rows, e => e.id)
    const repeated = []
    let right = 0, wrong = 0, points = 0, possible = 0
    for (const attempts of questions.values()) {
      const first = attempts[0]
      const value = first.mode === 'self' ? 1 : weight(Q[first.id])
      possible += value
      if (first.result === 'right') { right++; points += value }
      if (first.result === 'wrong') wrong++
      if (attempts.filter(e => e.result === 'wrong').length >= 2) repeated.push(first.id)
    }
    const sample = right + wrong
    return {
      distinct: questions.size, right, wrong, sample, points, possible, repeated,
      rate: sample < minimum ? null : right / sample,
      firstBlank: questions.size - sample,
      retries: rows.length - questions.size,
      retryRight: rows.filter(e => e.result === 'right').length - right,
      blanks: rows.filter(e => e.result === 'blank').length,
      errors: rows.filter(e => e.result === 'wrong').length,
      viewed: rows.filter(e => e.viewed).length,
      ms: rows.reduce((sum,e) => sum + e.ms, 0)
    }
  }

  function propose(rows, log, due) {
    const bank = rows.filter(e => e.mode !== 'self')
    const latest = new Map(bank.map(e => [e.id,e]))
    const seen = new Set([...Object.keys(log).map(Number), ...latest.keys(), ...due])
    const skills = new Map()
    for (const [skill, attempts] of group(bank, e => e.skill)) {
      const s = summarize(attempts)
      if (s.rate !== null && s.rate < 0.7) skills.set(skill,s)
    }
    const picked = new Map()
    function take(pool, n, label) {
      for (const q of pool) {
        if (!n || picked.size === 15) break
        if (!q || picked.has(q.id)) continue
        picked.set(q.id,{q,label})
        n--
      }
    }
    // Reserve due IDs first. Keep scarce weak-skill questions for their quota.
    const review = due.map(id => Q[id])
    take(review,5,'Cần ôn')
    // The bank is sorted by topic. Interleave new items for a varied first set.
    const fresh = []
    const buckets = [...group(Q.filter(q => !seen.has(q.id)), q => q.t).values()]
    for (let i=0; buckets.some(list => list[i]); i++) {
      for (const list of buckets) if (list[i]) fresh.push(list[i])
    }
    const available = Q.filter(q => !latest.has(q.id) || latest.get(q.id).result === 'right' || due.includes(q.id))
    const weak = available.filter(q => skills.has(q.t)).sort((a,b) =>
      skills.get(a.t).rate - skills.get(b.t).rate ||
      Number(seen.has(a.id)) - Number(seen.has(b.id)))
    take([...fresh.filter(q => !skills.has(q.t)), ...fresh],3,'Chưa gặp')
    take(weak,7,'Kỹ năng yếu')
    take(review,15,'Bù · cần ôn')
    take(fresh,15,'Bù · chưa gặp')
    take(available.sort((a,b) => (latest.get(a.id)?.at||0) - (latest.get(b.id)?.at||0)),15,'Bù · ôn lại')
    return {items:[...picked.values()], skills}
  }

  function accuracy(s) {
    return (s.rate === null ? 'Chưa đủ dữ liệu' : Math.round(s.rate * 100)+'%') +
      ' ('+s.right+'/'+s.sample+')'
  }
  function panel(rows, self) {
    const all = summarize(rows)
    const lesson = e => self ? thUnits[e.id].g - 1 : Q[e.id].lesson
    const sections = self ? group(rows,lesson) : group(rows,e => e.skill)
    const skills = [...sections].map(([i,list]) => {
      const s = summarize(list)
      const ids = s.repeated.map(id => self ? thUnits[id].id : '#'+(id+1))
      return `<div class="line"><div class="row spread"><strong>${esc(self ? lessons[i] : T[i])}</strong>
        <span class="chip">${accuracy(s)}</span></div>
        <small>${s.distinct} câu · ${s.wrong} sai và ${s.firstBlank} trống lần đầu · ${s.retryRight}/${s.retries} lượt làm lại đúng</small>
        ${ids.length ? '<div class="no">Sai lặp · '+ids.map(esc).join(', ')+'</div>' : ''}</div>`
    }).join('')
    const points = [...group(rows,lesson)].sort(([a],[b]) => a-b).map(([i,list]) => {
      const s = summarize(list)
      return `<div class="line row spread"><span>${esc(lessonTitle(i))}</span><strong>${s.points}/${s.possible} điểm</strong></div>`
    }).join('')
    return `<p><strong>Đúng lần đầu · ${accuracy(all)}</strong></p>
      <p>${all.distinct} câu khác nhau · ${all.repeated.length} câu sai lặp · ${all.retryRight}/${all.retries} lượt làm lại đúng</p>
      <p class="muted">Trong ${rows.length} lượt có ${all.errors} lượt sai, ${all.blanks} lượt bỏ trống và ${all.viewed} lượt xem lời giải. Thời gian chủ động ${Math.round(all.ms/1000)} giây.</p>
      ${rows.length ? '<h3>'+(self ? 'Nhóm tự kiểm tra' : 'Kỹ năng đã luyện')+'</h3>'+skills+
        '<details><summary>Điểm theo bài ở lần đầu</summary><p class="muted">Bỏ trống tính 0 điểm. '+(self ? 'Mỗi câu 1 điểm.' : 'Điền số 2 điểm, câu khác 1 điểm.')+'</p>'+points+'</details>' : ''}`
  }

  function render(mode) {
    const events = current(study18.events)
    const recorded = new Set(study18.events.filter(e => ['exam','practice'].includes(e.mode)).map(e => e.id))
    const legacy = Object.keys(db.log).filter(id => Q[id] && !recorded.has(Number(id)))
    const {items,skills} = propose(events,db.log,due18())
    const ids = items.map(x => x.q.id)
    const counts = [...group(items,x => x.label)].map(([name,list]) => list.length+' '+name.toLowerCase())
    const reasons = items.map(({q,label}) => {
      const s = skills.get(q.t)
      return `<li>#${q.id+1} · ${esc(T[q.t])} · ${label}${label==='Kỹ năng yếu' ? ' ('+s.right+'/'+s.sample+' đúng)' : ''}</li>`
    }).join('')
    const tabs = ['Thi thử','Luyện tập','Tự kiểm tra'].map((name,i) =>
      btn(name,'stats18('+i+')',mode===i?'on':'')).join('')
    screen(8,`<div class="stats18"><div class="row spread"><h2>Ôn cá nhân</h2>
      <div class="row">${btn('Lịch ôn','schedule18()')}${btn('Thẻ nhớ','cards18()')}</div></div>
      <section class="card"><div class="eyebrow">Buổi luyện đề xuất</div>
      <div class="row spread"><strong>${counts.join(' · ')}</strong>
      ${ids.length ? btn('Luyện '+ids.length+' câu','start(['+ids.join(',')+'].map(id=>Q[id]),false)','primary') : 'Chưa có câu phù hợp. Hãy kiểm tra lịch ôn.'}</div>
      <details><summary>Vì sao chọn các câu này?</summary>
      <p>Mục tiêu là 7 câu thuộc kỹ năng yếu, 5 câu cần ôn và 3 câu chưa gặp. Giữ chỗ cho câu cần ôn và câu mới trước. Nếu thiếu, bù lần lượt bằng câu cần ôn, câu mới rồi câu lâu chưa làm.</p>
      <p>Gộp thi và luyện riêng cho đề xuất, chỉ tính lần đầu gặp mỗi câu. Kỹ năng có ít nhất ${minimum} câu đã trả lời lần đầu và đúng dưới 70% được ưu tiên.</p>
      <ol>${reasons}</ol></details></section>
      <section class="card"><h3>Kết quả theo chế độ</h3><div class="row studyTabs">${tabs}</div>
      ${panel(events.filter(e => e.mode === ['exam','practice','self'][mode]),mode===2)}
      ${legacy.length ? '<p class="notice">Tiến độ cũ của ngân hàng · '+legacy.length+' câu chỉ có kết quả cuối, không tính vào tỷ lệ đúng lần đầu.</p>' : ''}
      <details><summary>Cách đọc kết quả</summary>
      <p>Mỗi chế độ tính riêng. Tỷ lệ đúng dùng lần đầu của mỗi câu, bỏ qua lượt đầu để trống và không thay bằng lần làm lại. Cần ít nhất ${minimum} câu trả lời lần đầu để hiện tỷ lệ. Sai lặp là trả lời sai cùng câu từ hai lần.</p>
      <p>Chỉ tính lượt có nhật ký chi tiết của phiên bản câu hiện tại. Tiến độ cũ thiếu thời gian hoặc thứ tự làm nên không dùng để tính tỷ lệ. Câu có trong nhật ký cũ vẫn được coi là đã gặp.</p></details></section></div>`)
  }
  return {current,summarize,propose,render}
})()

function stats18(mode=0) { analytics18.render(mode) }
