// Keep dm07 untouched for rollback. Never reuse an answer for a changed item.
const revisions = __REVISIONS__
db.log = db.log || {}
db.history = Array.isArray(db.history) ? db.history.slice(0,50) : []
const stale = id => revisions[id] && db.revisions?.[id] !== revisions[id]
for (const h of db.history) {
  h.ids = Array.isArray(h.ids) ? h.ids.filter(i=>Q[i]) : []
  h.miss = Array.isArray(h.miss) ? h.miss.filter(i=>Q[i]) : []
  if (h.ids.some(stale)) h.previousContent = true
}
for (const id in revisions) if (stale(id)) {
  delete db.log[id]
  if (db.usage) delete db.usage[id]
}
const items = db.session?.items
if (!Array.isArray(items) || !items.length || items.some(x=>!x || !Q[x.id])) {
  db.session = null
} else {
  const redo = items.filter(x=>stale(x.id))
  if (redo.length && db.session.done) db.session = null
  else {
    for (const x of items) {
      const q = Q[x.id]
      if (stale(x.id)) {
        delete x.ok
        x.ans = q.o.length ? [] : ''
        x.order = shuffle(q.o.map((_,i)=>i))
        x.redo = true
      }
      x.order ??= q.o.map((_,i)=>i)
      x.ans ??= q.o.length ? [] : ''
    }
    if (redo.length) db.session.pos = items.indexOf(redo[0])
    else if (!items[db.session.pos]) db.session.pos = 0
    db.session.start ??= Date.now()
  }
}
db.revisions = revisions
