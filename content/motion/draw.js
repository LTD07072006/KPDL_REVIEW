// Fast GIF89a encoder with exact theme palette + 6x6x6 cube (256 colors) and typed-array LZW.
// 6 steps x 6.5 s/step = 39.0 s per GIF (7 smooth motion frames x 280 ms + 4540 ms hold).
const MOTION_STEPS = 6
const MOTION_STEP_MS = 6500
let motionPalCache = null

function getMotionPalette() {
 if (motionPalCache) return motionPalCache
 const exact = [
  [11,35,51],[18,51,72],[9,29,43],[36,74,96],[244,251,255],[169,199,216],
  [92,230,184],[120,188,255],[201,155,255],[255,208,116],[255,135,119],
  [20,83,77],[25,69,105],[90,66,36],[42,90,110],[79,122,145],[26,56,76],
  [52,118,128],[38,148,126],[74,144,219],[160,118,220],[230,152,70],
  [214,96,90],[135,172,194],[64,104,126],[28,64,86],[16,44,62],[200,224,238],
  [136,240,206],[156,208,255],[222,188,255],[255,226,162],[255,172,160],
  [15,72,66],[36,112,98],[46,96,144],[108,82,156],[140,104,48],[146,64,62],[255,255,255]
 ]
 const pal = new Uint8Array(768)
 for (let i = 0; i < 40; i++) {
  pal[i*3] = exact[i][0]; pal[i*3+1] = exact[i][1]; pal[i*3+2] = exact[i][2]
 }
 let idx = 40
 for (let r = 0; r < 6; r++)
  for (let g = 0; g < 6; g++)
   for (let b = 0; b < 6; b++) {
    pal[idx*3] = r * 51; pal[idx*3+1] = g * 51; pal[idx*3+2] = b * 51; idx++
   }
 const lut = new Uint8Array(32768)
 for (let r5 = 0; r5 < 32; r5++) {
  const R = (r5 << 3) | (r5 >> 2)
  for (let g5 = 0; g5 < 32; g5++) {
   const G = (g5 << 3) | (g5 >> 2)
   for (let b5 = 0; b5 < 32; b5++) {
    const B = (b5 << 3) | (b5 >> 2)
    let best = 0, bestD = 1e9
    for (let k = 0; k < 256; k++) {
     const dr = R - pal[k*3], dg = G - pal[k*3+1], db = B - pal[k*3+2]
     const d = dr*dr + dg*dg + db*db
     if (d < bestD) { bestD = d; best = k; if (d === 0) break }
    }
    lut[(r5 << 10) | (g5 << 5) | b5] = best
   }
  }
 }
 motionPalCache = { pal, lut }
 return motionPalCache
}

function motionGif(width, height) {
 const { pal, lut } = getMotionPalette()
 const chunks = []
 let buf = new Uint8Array(65536), len = 0
 function ensure(n) {
  if (len + n > buf.length) {
   chunks.push(buf.subarray(0, len))
   buf = new Uint8Array(Math.max(65536, n * 2))
   len = 0
  }
 }
 function push(b) { ensure(1); buf[len++] = b }
 function word(n) { ensure(2); buf[len++] = n & 255; buf[len++] = (n >> 8) & 255 }
 function ascii(s) { ensure(s.length); for (let i = 0; i < s.length; i++) buf[len++] = s.charCodeAt(i) }

 ascii('GIF89a'); word(width); word(height)
 push(247); push(0); push(0)
 ensure(768); buf.set(pal, len); len += 768
 push(33); push(255); push(11); ascii('NETSCAPE2.0'); push(3); push(1); word(0); push(0)

 const tableKeys = new Int32Array(1024)
 const tableVals = new Int16Array(1024)
 const sub = new Uint8Array(256)

 function append(ctx, delay) {
  push(33); push(249); push(4); push(4); word(delay); push(0); push(0)
  push(44); word(0); word(0); word(width); word(height); push(0); push(8)
  const data = ctx.getImageData(0, 0, width, height).data
  const nPix = width * height
  tableKeys.fill(-1)
  let nextCode = 258, acc = 0, bits = 0, subLen = 0
  function emit(code) {
   acc |= code << bits
   bits += 9
   while (bits >= 8) {
    sub[subLen++] = acc & 255
    if (subLen === 255) {
     ensure(256); buf[len++] = 255; buf.set(sub.subarray(0, 255), len); len += 255
     subLen = 0
    }
    acc >>>= 8; bits -= 8
   }
  }
  emit(256)
  let prev = lut[((data[0] >> 3) << 10) | ((data[1] >> 3) << 5) | (data[2] >> 3)]
  for (let p = 1; p < nPix; p++) {
   const o = p << 2
   const val = lut[((data[o] >> 3) << 10) | ((data[o+1] >> 3) << 5) | (data[o+2] >> 3)]
   const key = (prev << 8) | val
   let h = ((key * 2654435761) >>> 22) & 1023
   let found = -1
   while (tableKeys[h] !== -1) {
    if (tableKeys[h] === key) { found = tableVals[h]; break }
    h = (h + 1) & 1023
   }
   if (found !== -1) { prev = found; continue }
   emit(prev)
   if (nextCode >= 508) {
    emit(256); tableKeys.fill(-1); nextCode = 258
   } else {
    tableKeys[h] = key; tableVals[h] = nextCode++
   }
   prev = val
  }
  emit(prev); emit(257)
  if (bits > 0) sub[subLen++] = acc & 255
  if (subLen > 0) {
   ensure(subLen + 1); buf[len++] = subLen; buf.set(sub.subarray(0, subLen), len); len += subLen
  }
  push(0)
 }

 return {
  append,
  finish() {
   push(59)
   chunks.push(buf.subarray(0, len))
   let total = 0
   for (const c of chunks) total += c.length
   const out = new Uint8Array(total)
   let off = 0
   for (const c of chunks) { out.set(c, off); off += c.length }
   let raw = ''
   for (let i = 0; i < out.length; i += 8192)
    raw += String.fromCharCode(...out.subarray(i, Math.min(i + 8192, out.length)))
   return btoa(raw)
  }
 }
}

function drawMotion(item, animate) {
 const W = 720, H = 480
 const canvas = document.createElement('canvas')
 canvas.width = W; canvas.height = H
 const ctx = canvas.getContext('2d', { willReadFrequently: true })
 const sheet = document.createElement('canvas')
 sheet.width = W; sheet.height = H * MOTION_STEPS
 const gif = animate ? motionGif(W, H) : null

 const BG = '#0b2333', PANEL = '#123348', DARK = '#091d2b', GRID = '#244a60'
 const WHITE = '#f4fbff', FADE = '#a9c7d8'
 const A = '#5ce6b8', B = '#78bcff', C = '#c99bff', GOLD = '#ffd074', RED = '#ff8777'
 const COLS = [A, B, C, GOLD]

 const ease = t => { const u = Math.max(0, Math.min(1, t)); return u * u * (3 - 2 * u) }
 const lerp = (a, b, f) => a + (b - a) * f

 function box(x, y, w, h, fill, r = 10, stroke = null, lw = 2) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r)
  if (fill) { ctx.fillStyle = fill; ctx.fill() }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke() }
 }
 function txt(s, x, y, c = WHITE, size = 18, align = 'center', max = 660) {
  ctx.fillStyle = c
  ctx.font = '600 ' + size + 'px system-ui, "Segoe UI", sans-serif'
  ctx.textAlign = align; ctx.textBaseline = 'middle'
  ctx.fillText(String(s), x, y, max)
 }
 function line(x1, y1, x2, y2, c = GRID, w = 2, dash = null) {
  ctx.save()
  if (dash) ctx.setLineDash(dash)
  ctx.strokeStyle = c; ctx.lineWidth = w
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
  ctx.restore()
 }
 function arrow(x1, y1, x2, y2, c = GOLD, w = 2.5) {
  line(x1, y1, x2, y2, c, w)
  const ang = Math.atan2(y2 - y1, x2 - x1), sz = 9
  ctx.fillStyle = c; ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(x2 - sz * Math.cos(ang - 0.45), y2 - sz * Math.sin(ang - 0.45))
  ctx.lineTo(x2 - sz * Math.cos(ang + 0.45), y2 - sz * Math.sin(ang + 0.45))
  ctx.closePath(); ctx.fill()
 }
 function dot(x, y, r, fill, stroke = null, w = 2) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2)
  if (fill) { ctx.fillStyle = fill; ctx.fill() }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.stroke() }
 }
 function mark(x, y, cls, r = 10) {
  if (cls === 0) dot(x, y, r, A)
  else if (cls === 1) {
   ctx.fillStyle = B; ctx.beginPath()
   ctx.moveTo(x - r, y + r); ctx.lineTo(x + r, y + r); ctx.lineTo(x, y - r - 2); ctx.closePath(); ctx.fill()
  } else {
   ctx.fillStyle = C; ctx.beginPath()
   ctx.moveTo(x, y - r - 2); ctx.lineTo(x + r + 1, y); ctx.lineTo(x, y + r + 2); ctx.lineTo(x - r - 1, y); ctx.closePath(); ctx.fill()
  }
 }
 function pill(x, y, w, h, label, fill, tc = BG, sz = 16, stroke = null) {
  box(x - w/2, y - h/2, w, h, fill, 9, stroke)
  txt(label, x, y, tc, sz, 'center', w - 12)
 }
 function bar(x, y, w, h, frac, col, bg = BG) {
  box(x, y, w, h, bg, h/2)
  if (frac > 0.01) box(x, y, Math.max(h, w * Math.min(1, frac)), h, col, h/2)
 }

 // ---- 30 BESPOKE VISUAL RENDERERS (one per curated slide lesson) ----
 const scenes = {
  // === 1. LUAT KET HOP ===
  brute(i, et) {
   const levels = [
    [{x:360,y:90,s:'∅'}],
    [{x:135,y:152,s:'A'},{x:285,y:152,s:'B'},{x:435,y:152,s:'C'},{x:585,y:152,s:'D'}],
    [{x:95,y:222,s:'AB'},{x:201,y:222,s:'AC'},{x:307,y:222,s:'AD'},{x:413,y:222,s:'BC'},{x:519,y:222,s:'BD'},{x:625,y:222,s:'CD'}],
    [{x:165,y:292,s:'ABC'},{x:295,y:292,s:'ABD'},{x:425,y:292,s:'ACD'},{x:555,y:292,s:'BCD'}],
    [{x:360,y:354,s:'ABCD'}]
   ]
   if (i < 5) {
    box(24, 68, 672, 314, DARK, 12, GRID)
    for (let lv = 0; lv < 4; lv++) {
     for (const p of levels[lv]) {
      for (const c of levels[lv+1]) {
       if (p.s === '∅' || [...p.s].every(ch => c.s.includes(ch))) {
        line(p.x, p.y+15, c.x, c.y-15, lv < i ? '#2a5a6e' : '#163547', 1.5)
       }
      }
     }
    }
    levels.forEach((row, lv) => {
     row.forEach((n, idx) => {
      const active = lv === i
      const done = lv < i
      const reveal = active ? et * row.length > idx : done || lv === 0
      const fill = active && reveal ? GOLD : done ? '#14534d' : PANEL
      const stroke = active && reveal ? WHITE : done ? A : GRID
      pill(n.x, n.y, lv === 4 ? 76 : lv === 3 ? 62 : 52, 30, n.s, fill, active && reveal ? BG : WHITE, 15, stroke)
     })
    })
   } else {
    // Exponential explosion bar chart
    box(24, 68, 672, 314, DARK, 12, GRID)
    txt('Số tập ứng viên 2^d − 1 tăng bùng nổ theo số món d', 360, 96, GOLD, 18)
    const bars = [['d = 4','15',0.06,A],['d = 6','63',0.14,A],['d = 10','1.023',0.36,B],['d = 15','32.767',0.66,GOLD],['d = 20','1.048.575',1.0,RED]]
    bars.forEach(([lbl, val, f, col], idx) => {
     const y = 136 + idx * 46
     txt(lbl, 94, y + 12, WHITE, 16, 'right')
     bar(112, y, 420, 24, f * et, col, PANEL)
     txt(val, 548, y + 12, col, 16, 'left')
    })
   }
  },

  join(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   const l2 = ['AB','AC','AD','BC']
   txt('L₂ (phổ biến)', 110, 98, A, 17)
   l2.forEach((s, j) => pill(110, 146 + j*54, 88, 36, s, '#14534d', WHITE, 17, A))
   if (i >= 1) {
    txt('Bước nối → C₃', 325, 98, GOLD, 17)
    const c3 = [
     {s:'ABC', subs:['AB','AC','BC'], ok:true},
     {s:'ABD', subs:['AB','AD','BD'], ok:false, bad:'BD'},
     {s:'ACD', subs:['AC','AD','CD'], ok:false, bad:'CD'}
    ]
    c3.forEach((item, j) => {
     const y = 160 + j * 76
     if (i === 1 && et * 3 < j) return
     line(156, 146 + (j < 2 ? 0 : 1)*54, 268, y, GRID, 2)
     const pruned = (i >= 3 && !item.ok)
     const kept = (i >= 2 && item.ok)
     pill(325, y, 108, 42, item.s, pruned ? '#4d2326' : kept ? '#14534d' : PANEL, pruned ? RED : WHITE, 18, pruned ? RED : kept ? A : GOLD)
     if (pruned) line(276, y - 16, 374, y + 16, RED, 3)
     if (i >= 2) {
      const showSub = (i === 2 && j === 0) || (i >= 3)
      if (showSub) {
       item.subs.forEach((sb, k) => {
        const sx = 450 + k * 76
        const bad = sb === item.bad
        pill(sx, y, 64, 32, sb, bad ? '#5a2428' : '#14534d', bad ? RED : A, 15, bad ? RED : A)
       })
      }
     }
    })
    if (i >= 4) {
     box(428, 300, 246, 62, PANEL, 10, A)
     txt(i === 4 ? 'C₃ sau tỉa: chỉ còn ABC' : 'Quét CSDL 1 lần đếm ABC!', 551, 331, A, 16)
    }
   }
  },

  fptree(i, et) {
   // Left: transactions + header table; Right: FP-Tree
   box(24, 68, 252, 314, PANEL, 12, GRID)
   box(292, 68, 404, 314, DARK, 12, GRID)
   const txs = ['1: A, B, C', '2: A, B', '3: A, C', '4: B, C']
   txt(i === 0 ? 'Quét 1: Lọc ≥ 2' : 'Giỏ đã sắp (A>B>C)', 150, 96, GOLD, 17)
   if (i === 0) {
    [['A',4,A],['B',3,B],['C',3,C],['D',1,RED]].forEach(([k,n,col], j) => {
     const y = 148 + j * 54
     txt(k + ' : ' + n, 76, y, col, 18)
     bar(116, y - 10, 134, 20, (n/4)*et, col)
     if (k === 'D' && et > 0.5) line(44, y, 252, y, RED, 3)
    })
    txt('Cây FP-Tree sẽ dựng ở quét 2', 494, 224, FADE, 18)
    return
   }
   txs.forEach((s, j) => {
    const cur = i === j + 2
    const done = i > j + 2
    box(40, 122 + j*48, 220, 38, cur ? '#14534d' : done ? '#153a4e' : BG, 8, cur ? GOLD : GRID)
    txt(s, 150, 141 + j*48, cur ? GOLD : WHITE, 16)
   })
   // Header table mini box
   box(40, 322, 220, 46, BG, 8, GRID)
   txt('Bảng đầu mục: A · B · C', 150, 345, FADE, 15)

   // FP-Tree nodes on right
   const root = {x:494, y:108}
   pill(root.x, root.y, 92, 34, 'Root {}', PANEL, WHITE, 15, FADE)
   const nA = {x:412, y:194}, nB1 = {x:362, y:276}, nC1 = {x:362, y:346}, nC2 = {x:468, y:276}
   const nB2 = {x:586, y:194}, nC3 = {x:586, y:276}
   const cA = i <= 1 ? 0 : i === 2 ? 1 : i === 3 ? 2 : 3
   const cB1 = i <= 1 ? 0 : i === 2 ? 1 : 2
   const cC1 = i >= 2 ? 1 : 0
   const cC2 = i >= 4 ? 1 : 0
   const cB2 = i >= 5 ? 1 : 0
   const cC3 = i >= 5 ? 1 : 0
   if (cA) {
    line(root.x, root.y+17, nA.x, nA.y-17, A, 3)
    pill(nA.x, nA.y, 82, 36, 'A : ' + cA, '#14534d', WHITE, 17, i === 2 || i === 3 || i === 4 ? GOLD : A)
   }
   if (cB1) {
    line(nA.x, nA.y+18, nB1.x, nB1.y-18, B, 3)
    pill(nB1.x, nB1.y, 82, 36, 'B : ' + cB1, '#194569', WHITE, 17, i === 2 || i === 3 ? GOLD : B)
   }
   if (cC1) {
    line(nB1.x, nB1.y+18, nC1.x, nC1.y-18, C, 3)
    pill(nC1.x, nC1.y, 82, 36, 'C : ' + cC1, '#3b2b58', WHITE, 17, i === 2 ? GOLD : C)
   }
   if (cC2 && (i > 4 || et > 0.3)) {
    line(nA.x, nA.y+18, nC2.x, nC2.y-18, C, 3)
    pill(nC2.x, nC2.y, 82, 36, 'C : ' + cC2, '#3b2b58', WHITE, 17, i === 4 ? GOLD : C)
   }
   if (cB2 && et > 0.25) {
    line(root.x, root.y+17, nB2.x, nB2.y-17, B, 3)
    pill(nB2.x, nB2.y, 82, 36, 'B : 1', '#194569', WHITE, 17, GOLD)
    line(nB1.x+42, nB1.y, nB2.x-42, nB2.y, GOLD, 2, [6,5])
   }
   if (cC3 && et > 0.55) {
    line(nB2.x, nB2.y+18, nC3.x, nC3.y-18, C, 3)
    pill(nC3.x, nC3.y, 82, 36, 'C : 1', '#3b2b58', WHITE, 17, GOLD)
    line(nC2.x+42, nC2.y, nC3.x-42, nC3.y, GOLD, 2, [6,5])
   }
  },

  fpgrowth(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   // 3 columns: Original tree paths -> Conditional base -> Conditional FP-tree & mined patterns
   box(40, 88, 196, 274, PANEL, 10, i === 0 ? GOLD : GRID)
   txt('1. Đường tới nút C', 138, 114, C, 16)
   pill(138, 168, 152, 40, 'A → B → C:1', '#14534d', WHITE, 15, i === 0 ? GOLD : A)
   pill(138, 224, 152, 40, 'A → C:1', '#194569', WHITE, 15, i === 0 ? GOLD : B)
   pill(138, 280, 152, 40, 'B → C:1', '#3b2b58', WHITE, 15, i === 0 ? GOLD : C)
   txt('Tổng hỗ trợ C = 3', 138, 336, GOLD, 15)

   if (i >= 1) {
    arrow(238, 224, 268, 224, GOLD)
    box(270, 88, 188, 274, PANEL, 10, i === 1 || i === 2 ? GOLD : GRID)
    txt('2. Cơ sở mẫu ĐK', 364, 114, GOLD, 16)
    pill(364, 168, 146, 38, '{A, B} : 1', BG, WHITE, 16, A)
    pill(364, 220, 146, 38, '{A} : 1', BG, WHITE, 16, B)
    pill(364, 272, 146, 38, '{B} : 1', BG, WHITE, 16, C)
    if (i >= 2) txt('Đếm cục bộ: A=2, B=2', 364, 334, A, 15)
   }
   if (i >= 3) {
    arrow(460, 224, 490, 224, GOLD)
    box(492, 88, 188, 274, PANEL, 10, i >= 3 ? A : GRID)
    txt(i === 3 ? '3. Cây điều kiện C' : '3. Ghép hậu tố C', 586, 114, A, 16)
    if (i === 3) {
     pill(586, 164, 90, 32, 'Root', BG, FADE, 14, GRID)
     line(586, 180, 540, 232, A, 3); line(586, 180, 632, 232, B, 3)
     pill(540, 248, 72, 36, 'A:2', '#14534d', WHITE, 16, A)
     pill(632, 248, 72, 36, 'B:2', '#194569', WHITE, 16, B)
     txt('Đều ≥ minsup (2)', 586, 324, GOLD, 15)
    } else {
     const res = [['C : 3', C], ['A, C : 2', A], ['B, C : 2', B]]
     res.forEach(([s, col], j) => {
      if (i === 4 && et * 3 < j) return
      pill(586, 168 + j*54, 142, 38, s, BG, col, 17, col)
     })
     if (i === 5) txt('Đệ quy B, A — 0 ứng viên!', 586, 336, GOLD, 14)
    }
   }
  },

  eclat(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   const sets = [
    {lbl:'Bánh mì (M)', tids:[1,2,3,4], col:A, y:120},
    {lbl:'Sữa (S)', tids:[1,2,4,5], col:B, y:182},
    {lbl:'Bơ (B)', tids:[1,3,4], col:C, y:244},
   ]
   txt('Biểu diễn dữ liệu dọc (Vertical TID-sets)', 360, 88, FADE, 16)
   sets.forEach((row, idx) => {
    const show = i >= idx + 1 || i === 0
    if (!show) return
    txt(row.lbl, 142, row.y, row.col, 16, 'right')
    for (let id = 1; id <= 6; id++) {
     const x = 188 + (id - 1) * 76
     const has = row.tids.includes(id)
     const interMS = i === 4 && [1,2,4].includes(id) && idx < 2
     const interMSB = i === 5 && [1,4].includes(id)
     if (has) {
      dot(x, row.y, 19, interMS || interMSB ? GOLD : row.col, WHITE, interMS || interMSB ? 2.5 : 1)
      txt('T' + id, x, row.y, BG, 15)
     } else {
      dot(x, row.y, 5, GRID)
     }
    }
   })
   if (i >= 4) {
    const activeTids = i === 4 ? [1,2,4] : [1,4]
    activeTids.forEach(id => {
     const x = 188 + (id - 1) * 76
     line(x, 120, x, i === 4 ? 182 : 244, GOLD, 3)
    })
    box(64, 294, 592, 68, PANEL, 10, i === 4 ? A : RED)
    txt(i === 4 ? 'M ∩ S = {T1, T2, T4}  →  Support = 3/6 = 50% (đạt!)' : '(M ∩ S) ∩ B = {T1, T4}  →  Support = 2/6 = 33% (loại!)',
        360, 328, i === 4 ? A : RED, 18)
   }
  },

  ruleval(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   // Left: Rule A -> B (misleading strong rule); Right: Rule C -> D (truly interesting)
   box(44, 88, 304, 274, PANEL, 12, i <= 2 ? GOLD : GRID)
   txt('Luật A → B (dễ lầm!)', 196, 114, RED, 18)
   const barsA = [
    ['Support', 0.40, '40%', B, 0],
    ['Confidence', 0.80, '80%', A, 1],
    ['P(B) nền', 0.80, '80%', FADE, 2],
    ['Lift = 0,8/0,8', 0.50, '1,00 (độc lập)', RED, 2],
   ]
   barsA.forEach(([l, f, v, col, minI], j) => {
    const y = 152 + j * 50
    txt(l, 60, y, WHITE, 14, 'left')
    if (i >= minI) {
     bar(162, y - 9, 100, 18, f * (i === minI ? et : 1), col)
     txt(v, 336, y, col, 13, 'right')
    }
   })

   box(372, 88, 304, 274, PANEL, 12, i >= 3 ? A : GRID)
   txt('Luật C → D (thú vị thật)', 524, 114, A, 18)
   if (i >= 3) {
    const barsB = [
     ['Confidence', 0.80, '80%', A, 3],
     ['P(D) nền', 0.40, '40%', FADE, 3],
     ['Lift = 0,8/0,4', 1.00, '2,00 (tốt!)', GOLD, 3],
     ['Conviction', 0.90, '3,00 (mạnh)', B, 4],
     ['Improve', 0.65, '+10 đpt', C, 5],
    ]
    barsB.forEach(([l, f, v, col, minI], j) => {
     const y = 148 + j * 42
     if (i < minI) return
     txt(l, 388, y, WHITE, 14, 'left')
     bar(488, y - 8, 92, 16, f * (i === minI ? et : 1), col)
     txt(v, 664, y, col, 13, 'right')
    })
   } else {
    txt('Cả hai đều có Conf = 80%', 524, 208, FADE, 16)
    txt('nhưng P(vế phải) khác hẳn!', 524, 238, GOLD, 16)
   }
  },

  // === 2. PHAN LOP ===
  hunt(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   // Root
   pill(360, 108, 194, 38, i === 0 ? 'Gốc: 7 Không · 3 Có' : 'Hoàn thuế ?', i === 0 ? PANEL : GOLD, i === 0 ? WHITE : BG, 16, GOLD)
   if (i >= 1) {
    line(300, 127, 175, 192, A, 3); txt('Có (3)', 210, 152, A, 14)
    line(420, 127, 515, 192, GOLD, 3); txt('Không (7)', 500, 152, FADE, 14)
    pill(175, 210, 164, 38, i >= 2 ? 'Lá: KHÔNG (3/3)' : '3 Không · 0 Có', '#14534d', A, 15, A)
    pill(515, 210, 184, 38, i >= 4 ? 'Hôn nhân ?' : '4 Không · 3 Có', i >= 4 ? GOLD : PANEL, i >= 4 ? BG : WHITE, 15, i === 3 ? RED : GOLD)
   }
   if (i >= 4) {
    line(465, 229, 360, 290, A, 3); txt('Kết hôn', 385, 256, A, 13)
    line(565, 229, 595, 290, GOLD, 3); txt('Độc thân', 612, 256, FADE, 13)
    pill(360, 308, 144, 36, 'Lá: KHÔNG (3/3)', '#14534d', A, 14, A)
    pill(595, 308, 168, 36, i === 5 ? 'Thu nhập ≥ 80K?' : '1 Không · 3 Có', i === 5 ? B : PANEL, i === 5 ? BG : WHITE, 14, B)
   }
   if (i === 5) {
    line(550, 326, 480, 356, A, 2); line(640, 326, 650, 356, RED, 2)
    txt('<80K → KHÔNG', 450, 366, A, 13); txt('≥80K → CÓ', 640, 366, RED, 13)
   }
  },

  id3(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   // Top root entropy
   box(200, 82, 320, 62, PANEL, 10, i <= 1 ? GOLD : GRID)
   txt('Nút gốc: 4 (+) · 4 (−)  →  H(D) = 1,000 bit', 360, 104, WHITE, 15)
   bar(236, 122, 248, 12, i === 0 ? 0.5 : 1.0, GOLD)
   // Left: Attribute A
   box(44, 166, 296, 198, PANEL, 12, i === 2 || i === 5 ? A : GRID)
   txt('Thử thuộc tính A', 192, 190, A, 17)
   if (i >= 2) {
    pill(120, 236, 114, 34, '[4+, 0−] H=0', '#14534d', A, 14, A)
    pill(264, 236, 114, 34, '[0+, 4−] H=0', '#14534d', A, 14, A)
    txt('H_sau(A) = 0,000 bit', 192, 286, WHITE, 15)
    if (i >= 4) {
     txt('Gain(A) = 1,000 bit (CHỌN!)', 192, 330, A, 16)
    }
   }
   // Right: Attribute B
   box(380, 166, 296, 198, PANEL, 12, i === 3 ? GOLD : GRID)
   txt('Thử thuộc tính B', 528, 190, B, 17)
   if (i >= 3) {
    pill(456, 236, 116, 34, '[3+, 1−] 0,81', '#194569', WHITE, 14, B)
    pill(600, 236, 116, 34, '[1+, 3−] 0,81', '#194569', WHITE, 14, B)
    txt('H_sau(B) = 0,811 bit', 528, 286, WHITE, 15)
    if (i >= 4) {
     txt('Gain(B) = 0,189 bit (thấp)', 528, 330, FADE, 16)
    }
   }
  },

  cart(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   txt('Gini(t) = 1 − Σ p(j|t)²   ·   Gốc: 7 Không, 3 Có → Gini = 0,420', 360, 96, GOLD, 16)
   const splits = [
    {nm:'Hoàn thuế (Có / Không)', left:'3/10 × 0,00', right:'7/10 × 0,49', val:0.343, col:B, step:1},
    {nm:'Hôn nhân (KH / ĐT+LT)', left:'4/10 × 0,00', right:'6/10 × 0,50', val:0.300, col:A, step:2},
    {nm:'Thu nhập (≥80K / <80K)', left:'4/10 × 0,38', right:'6/10 × 0,30', val:0.333, col:C, step:3},
   ]
   splits.forEach((sp, idx) => {
    const y = 148 + idx * 74
    const active = i >= sp.step
    const winner = i >= 4 && idx === 1
    box(46, y - 24, 628, 58, winner ? '#14534d' : PANEL, 10, winner ? A : active ? sp.col : GRID)
    txt(sp.nm, 64, y - 4, winner ? A : WHITE, 16, 'left')
    if (active) {
     txt(sp.left + ' + ' + sp.right, 64, y + 18, FADE, 13, 'left')
     bar(386, y - 8, 176, 20, (sp.val / 0.5) * (i === sp.step ? et : 1), sp.col)
     txt(sp.val.toFixed(3).replace('.', ',') + (winner ? ' ★' : ''), 658, y + 2, winner ? GOLD : WHITE, 17, 'right')
    }
   })
   if (i === 5) txt('CART chọn Hôn nhân (0,300 thấp nhất) rồi tiếp tục tách nhị phân nhánh còn lẫn', 360, 366, A, 15)
  },

  c45(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   if (i <= 3) {
    txt('C4.5 khắc phục bẫy thiên vị thuộc tính nhiều nhánh bằng Gain Ratio', 360, 96, GOLD, 16)
    const rows = [
     {nm:'Mã KH (6 nhánh vụn)', gain:1.00, si:2.585, gr:0.387, col:RED},
     {nm:'Tuổi (2 nhánh gọn)', gain:0.68, si:1.000, gr:0.680, col:A},
    ]
    rows.forEach((r, idx) => {
     const y = 174 + idx * 112
     box(48, y - 44, 624, 92, PANEL, 12, i === 3 && idx === 1 ? A : GRID)
     txt(r.nm, 68, y - 20, r.col, 17, 'left')
     txt('Gain = ' + r.gain.toFixed(2).replace('.', ','), 68, y + 16, WHITE, 15, 'left')
     if (i >= 1) txt('SplitInfo = ' + r.si.toFixed(2).replace('.', ','), 228, y + 16, GOLD, 15, 'left')
     if (i >= 2) {
      bar(404, y - 2, 160, 22, r.gr * (i === 2 ? et : 1), r.col)
      txt('GR = ' + r.gr.toFixed(2).replace('.', ','), 656, y + 9, r.col, 17, 'right')
     }
    })
   } else {
    // Post-pruning visual
    txt('Hậu cắt tỉa (Post-pruning) trên tập xác thực', 360, 96, GOLD, 17)
    // Left unpruned tree
    box(46, 124, 290, 240, PANEL, 12, i === 4 ? RED : GRID)
    txt('Cây quá khớp (4 lá)', 191, 148, RED, 16)
    line(191, 184, 128, 242, FADE, 2); line(191, 184, 254, 242, FADE, 2)
    line(128, 242, 92, 294, FADE, 2); line(128, 242, 162, 294, FADE, 2)
    line(254, 242, 220, 294, FADE, 2); line(254, 242, 288, 294, FADE, 2)
    dot(191, 184, 12, GOLD); dot(128, 242, 10, B); dot(254, 242, 10, B)
    ;[92,162,220,288].forEach(x => dot(x, 294, 8, RED))
    txt('Lỗi tập Val: 4/20 (20%)', 191, 340, RED, 15)
    // Arrow
    arrow(342, 244, 380, 244, A, 3)
    // Right pruned tree
    box(386, 124, 290, 240, PANEL, 12, i === 5 ? A : GRID)
    txt('Sau cắt tỉa (1 lá đa số)', 531, 148, A, 16)
    pill(531, 240, 146, 48, 'Lá đa số (+)', '#14534d', A, 18, A)
    txt('Lỗi tập Val: 2/20 (10%) ↓', 531, 340, A, 16)
   }
  },

  ensemble(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   if (i <= 3) {
    txt('Random Forest · Bagging song song + chọn ngẫu nhiên tập đặc trưng', 360, 94, A, 16)
    const trees = [
     {x:148, sample:'Mẫu 1 (AC)', vote:'A', col:A},
     {x:360, sample:'Mẫu 2 (BC)', vote:'B', col:B},
     {x:572, sample:'Mẫu 3 (AB)', vote:'A', col:A},
    ]
    trees.forEach((tr, j) => {
     if (i === 0 && j > 0) return
     pill(tr.x, 144, 144, 34, i === 0 ? '1 cây đơn lẻ' : tr.sample, PANEL, WHITE, 14, B)
     if (i >= 2 || i === 0) {
      line(tr.x, 162, tr.x - 36, 218, A, 2); line(tr.x, 162, tr.x + 36, 218, A, 2)
      dot(tr.x, 162, 7, GOLD); dot(tr.x - 36, 218, 9, A); dot(tr.x + 36, 218, 9, B)
      pill(tr.x, 260, 108, 34, 'Dự đoán: ' + tr.vote, BG, tr.col, 15, tr.col)
     }
    })
    if (i === 3) {
     box(170, 310, 380, 52, '#14534d', 10, A)
     txt('Bỏ phiếu đa số: 2 A vs 1 B  →  Chọn A!', 360, 336, WHITE, 17)
    }
   } else {
    txt('Boosting · Huấn luyện tuần tự, tăng trọng số mẫu bị đoán sai', 360, 94, GOLD, 16)
    const rounds = [
     {x:140, lbl:'Vòng 1 (h₁)', pts:[['✓',A,10],['✓',A,10],['✗',RED,10],['✓',A,10]], w:'α₁'},
     {x:360, lbl:'Vòng 2 (h₂)', pts:[['✓',A,9],['✓',A,9],['✓',GOLD,18],['✗',RED,9]], w:'α₂'},
     {x:580, lbl:'Tổng hợp', pts:null, w:'Σ αₘhₘ'},
    ]
    rounds.forEach((rd, j) => {
     if (i === 4 && j === 2) return
     box(rd.x - 94, 126, 188, 224, PANEL, 12, j === 2 ? A : GOLD)
     txt(rd.lbl, rd.x, 152, j === 2 ? A : GOLD, 16)
     if (rd.pts) {
      rd.pts.forEach(([ch, col, r], k) => {
       const px = rd.x - 56 + k * 37
       dot(px, 232, r, BG, col, 2.5)
       txt(ch, px, 232, col, 15)
      })
      txt(j === 0 ? 'Mẫu 3 đoán sai!' : 'Phóng to trọng số mẫu 3!', rd.x, 300, j === 0 ? RED : GOLD, 14)
     } else {
      txt('Kết hợp có trọng số:', rd.x, 214, WHITE, 15)
      txt('α₁h₁ + α₂h₂ + α₃h₃', rd.x, 252, A, 17)
      txt('Giảm mạnh sai lệch!', rd.x, 298, FADE, 14)
     }
     if (j < 2 && (i === 5 || j === 0)) arrow(rd.x + 96, 238, rd.x + 124, 238, GOLD)
    })
   }
  },

  rulebased(i, et) {
   // 2D 3-class covering animation
   box(24, 68, 412, 314, DARK, 12, GRID)
   box(452, 68, 244, 314, PANEL, 12, GRID)
   const pts = [
    // Class A (top-left)
    [82,126,0],[124,114,0],[158,154,0],[104,174,0],
    // Class B (top-right)
    [292,124,1],[346,118,1],[378,162,1],[322,172,1],
    // Class C (bottom)
    [136,286,2],[214,312,2],[288,288,2],[358,326,2],[218,224,2]
   ]
   if (i >= 2) {
    const w = 148 * (i === 2 ? et : 1), h = 114 * (i === 2 ? et : 1)
    box(56, 88, w, h, 'rgba(92,230,184,0.16)', 10, A, 2.5)
    txt('R₁ → A', 130, 102, A, 14)
   }
   if (i >= 4) {
    const w = 148 * (i === 4 ? et : 1), h = 114 * (i === 4 ? et : 1)
    box(264, 88, w, h, 'rgba(120,188,255,0.16)', 10, B, 2.5)
    txt('R₂ → B', 338, 102, B, 14)
   }
   pts.forEach(([x, y, cls]) => {
    const removed = (cls === 0 && i >= 3) || (cls === 1 && i >= 5)
    if (removed) dot(x, y, 6, GRID)
    else mark(x, y, cls, 9)
   })
   // Right rule list
   txt('Tập luật tuần tự', 574, 96, GOLD, 17)
   const rules = [
    {s:'R₁: x ≤ 3 ∧ y ≥ 4 → A', show:i >= 2, col:A},
    {s:'(Xóa 4 mẫu A đã phủ)', show:i >= 3, col:FADE},
    {s:'R₂: x ≥ 6 ∧ y ≥ 4 → B', show:i >= 4, col:B},
    {s:'Mặc định → Lớp C', show:i >= 5, col:C},
   ]
   rules.forEach((r, idx) => {
    if (!r.show) return
    box(468, 128 + idx*54, 212, 42, BG, 8, r.col === FADE ? GRID : r.col)
    txt(r.s, 574, 149 + idx*54, r.col, 14)
   })
   if (i <= 1) txt(i === 0 ? 'Bắt đầu với tập luật rỗng' : 'Luật {} phủ 100% (còn lẫn)', 574, 224, FADE, 15)
  },

  c45rules(i, et) {
   box(24, 68, 306, 314, DARK, 12, GRID)
   box(346, 68, 350, 314, PANEL, 12, GRID)
   // Mini tree on left
   txt('Cây quyết định gốc', 177, 94, FADE, 15)
   line(177, 136, 98, 214, i === 1 ? A : GRID, 3)
   line(177, 136, 256, 214, i === 2 ? B : GRID, 3)
   line(256, 214, 206, 304, i === 2 ? B : GRID, 3)
   line(256, 214, 294, 304, GRID, 2)
   pill(177, 136, 114, 32, 'Đẻ con?', GOLD, BG, 14)
   pill(98, 214, 92, 32, 'Thú', '#14534d', A, 14, A)
   pill(256, 214, 92, 32, 'Bay?', PANEL, WHITE, 14, B)
   pill(206, 304, 80, 30, 'Chim', '#194569', B, 14, B)
   pill(294, 304, 70, 30, 'Bò sát', '#3b2b58', C, 13, C)

   // Right: Rules extraction -> pruning -> ordering
   txt('Rút & rút gọn luật C4.5rules', 521, 96, GOLD, 16)
   const items = [
    {s:'R₁: Đẻ con=Có ⇒ Thú (98%)', col:A, min:1},
    {s:i >= 3 ? 'R₂: Bay=Có ⇒ Chim (bỏ Đẻ=K!)' : 'R₂: Đẻ=K ∧ Bay=Có ⇒ Chim', col:B, min:2},
    {s:'R₃: Đẻ=K ∧ Bay=K ⇒ Bò sát', col:C, min:2},
    {s:'Xếp giảm dần theo độ chính xác', col:GOLD, min:4},
    {s:'Mẫu mới: khớp luật đầu tiên!', col:WHITE, min:5},
   ]
   items.forEach((it, idx) => {
    if (i < it.min) return
    const y = 132 + idx * 48
    box(362, y, 318, 38, BG, 8, i === it.min ? GOLD : it.col)
    txt(it.s, 521, y + 19, it.col, 14)
   })
  },

  nb(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   txt('Mẫu mới X = (Nắng, Nóng)  ·  3 lớp: Đi, Ở nhà, Chờ', 360, 94, GOLD, 16)
   const classes = [
    {nm:'Lớp Đi', prior:0.5, p1:'3/5', p2:'3/5', raw:'0,180', lap:'0,164', post:0.64, col:A},
    {nm:'Lớp Ở nhà', prior:0.3, p1:'1/3', p2:'0/3!', raw:'0,000', lap:'0,055', post:0.21, col:B},
    {nm:'Lớp Chờ', prior:0.2, p1:'1/2', p2:'1/2', raw:'0,050', lap:'0,038', post:0.15, col:C},
   ]
   classes.forEach((cl, idx) => {
    const x = 44 + idx * 218
    const winner = i === 5 && idx === 0
    box(x, 118, 200, 246, winner ? '#14534d' : PANEL, 12, winner ? A : cl.col)
    txt(cl.nm, x + 100, 144, cl.col, 17)
    if (i >= 1) txt('P(C) = ' + cl.prior.toFixed(1).replace('.', ','), x + 100, 178, WHITE, 15)
    if (i >= 2) {
     txt('P(Nắng|C) = ' + cl.p1, x + 100, 208, FADE, 14)
     txt('P(Nóng|C) = ' + cl.p2, x + 100, 232, idx === 1 && i === 3 ? RED : FADE, 14)
    }
    if (i === 3) {
     txt('Tích = ' + cl.raw, x + 100, 272, idx === 1 ? RED : WHITE, 16)
     if (idx === 1) txt('Bẫy 0 triệt tiêu!', x + 100, 304, RED, 14)
    } else if (i === 4) {
     txt('Laplace (+1 mỗi ô)', x + 100, 270, GOLD, 14)
     txt('Tích mới ≈ ' + cl.lap, x + 100, 300, A, 16)
    } else if (i === 5) {
     bar(x + 20, 270, 160, 20, cl.post * et, cl.col)
     txt('P(C|X) = ' + Math.round(cl.post * 100) + '%', x + 100, 314, winner ? GOLD : WHITE, 17)
    }
   })
  },

  svm(i, et) {
   box(24, 68, 456, 314, DARK, 12, GRID)
   box(496, 68, 200, 314, PANEL, 12, GRID)
   const posP = [[102,130],[146,166],[172,118],[204,198],[124,218]]
   const negP = [[306,246],[362,216],[394,284],[334,322],[418,242]]
   // Candidate bad lines in step 1
   if (i === 1) {
    line(180, 84, 340, 368, FADE, 2, [6,5]); txt('H₁', 194, 102, FADE, 14)
    line(268, 84, 210, 368, FADE, 2, [6,5]); txt('H₂', 284, 102, FADE, 14)
   }
   // Optimal hyperplane & margin lines in step >= 2
   if (i >= 2) {
    const f = i === 2 ? et : 1
    // Margin corridor
    ctx.save(); ctx.fillStyle = 'rgba(255,208,116,0.10)'
    ctx.beginPath(); ctx.moveTo(298,84); ctx.lineTo(400,84); ctx.lineTo(240,368); ctx.lineTo(138,368); ctx.closePath(); ctx.fill(); ctx.restore()
    line(349, 84, lerp(349, 189, f), lerp(84, 368, f), GOLD, 3.5)
    if (i >= 3) {
     line(298, 84, 138, 368, A, 2, [6,5])
     line(400, 84, 240, 368, B, 2, [6,5])
    }
   }
   // Support vectors highlighted
   if (i >= 3) {
    dot(204, 198, 17, BG, GOLD, 2.5)
    dot(306, 246, 17, BG, GOLD, 2.5)
   }
   if (i === 4) {
    arrow(204, 198, 306, 246, GOLD, 2.5)
    txt('2 / ‖w‖', 274, 188, GOLD, 15)
   }
   posP.forEach(([x,y]) => mark(x, y, 0, 9))
   negP.forEach(([x,y]) => mark(x, y, 1, 9))
   // Soft margin slack violation in step 5
   if (i === 5) {
    dot(276, 210, 14, BG, RED, 2.5)
    mark(276, 210, 0, 8)
    arrow(238, 190, 276, 210, RED, 2.5)
    txt('ξᵢ > 0', 308, 178, RED, 16)
   }
   // Right info
   txt('Thông số SVM', 596, 98, GOLD, 17)
   const notes = [
    'Phân tách 2 lớp\ntrong không gian 2D',
    'Vô số đường chia\nđúng tập huấn luyện',
    'Chọn siêu phẳng\nw·x + b = 0 tối ưu',
    'Chỉ các Vector\nhỗ trợ (vòng vàng)\nquyết định biên!',
    'Cực đại hóa lề\nMargin = 2 / ‖w‖',
    'Lề mềm thêm ξᵢ\nvà phạt C · Σξᵢ',
   ][i].split('\n')
   notes.forEach((ln, k) => txt(ln, 596, 178 + k * 28, WHITE, 15))
  },

  evalclass(i, et) {
   box(24, 68, 360, 314, DARK, 12, GRID)
   box(400, 68, 296, 314, PANEL, 12, GRID)
   txt('Ma trận nhầm lẫn 3 lớp (30 mẫu)', 204, 94, GOLD, 15)
   const mat = [[8,1,0],[1,9,2],[1,1,7]]
   const hdr = ['A','B','C']
   hdr.forEach((h, k) => {
    txt('Đoán ' + h, 136 + k*78, 126, COLS[k], 14)
    txt('Thật ' + h, 62, 176 + k*64, COLS[k], 14)
   })
   for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
     const x = 102 + c*78, y = 148 + r*64
     let bg = PANEL, st = GRID
     if (i === 1 || i === 2) {
      if (r === 0 && c === 0) { bg = '#14534d'; st = A }
      else if (c === 0 && r > 0) { bg = '#5a2428'; st = RED }
      else if (r === 0 && c > 0) { bg = '#5a4224'; st = GOLD }
     } else if (i >= 3 && r === c) {
      bg = '#14534d'; st = COLS[r]
     }
     box(x, y, 68, 52, bg, 8, st)
     txt(mat[r][c], x + 34, y + 26, WHITE, 20)
    }
   }
   // Right metrics panel
   txt('Chỉ số đánh giá', 548, 96, WHITE, 17)
   if (i === 0) {
    txt('Đường chéo chính = đoán đúng', 548, 180, A, 15)
    txt('Tổng đúng = 8 + 9 + 7 = 24/30', 548, 218, GOLD, 16)
   } else if (i <= 2) {
    txt('Lớp A: TP=8 · FP=2 · FN=1', 548, 156, A, 15)
    if (i === 2) {
     txt('Precision = 8/10 = 80%', 548, 204, B, 16)
     txt('Recall = 8/9 = 89%', 548, 240, C, 16)
     txt('F₁(A) = 0,842', 548, 282, GOLD, 18)
    }
   } else {
    const f1s = [['F₁(A)', 0.842, A], ['F₁(B)', 0.783, B], ['F₁(C)', 0.737, C]]
    f1s.forEach(([l, v, col], k) => {
     const y = 148 + k * 42
     txt(l, 422, y, col, 15, 'left')
     bar(480, y - 8, 134, 16, v * (i === 3 ? et : 1), col)
     txt(v.toFixed(2).replace('.', ','), 678, y, WHITE, 14, 'right')
    })
    if (i >= 4) {
     box(416, 272, 264, 42, BG, 8, GOLD)
     txt('Macro-F₁ = TB 3 lớp = 0,787', 548, 293, GOLD, 15)
    }
    if (i === 5) {
     box(416, 322, 264, 42, '#14534d', 8, A)
     txt('Micro-F₁ = 24/30 = 0,800', 548, 343, A, 15)
    }
   }
  },

  roc(i, et) {
   box(24, 68, 412, 314, DARK, 12, GRID)
   box(452, 68, 244, 314, PANEL, 12, GRID)
   // Axes
   const ox = 84, oy = 342, sw = 300, sh = 236
   line(ox, oy, ox + sw, oy, FADE, 2); line(ox, oy, ox, oy - sh, FADE, 2)
   line(ox, oy, ox + sw, oy - sh, GRID, 2, [6,5]) // random diagonal
   txt('TPR', 54, 114, A, 15); txt('FPR', 398, 360, RED, 15)
   txt('Ngẫu nhiên (0,5)', 282, 286, GRID, 13)
   const pts = [[0,0],[0,1/3],[0,2/3],[1/3,2/3],[1/3,1],[2/3,1],[1,1]]
   const count = [1, 1, 3, 4, 7, 7][i]
   // Shaded AUC in step 5
   if (i === 5) {
    ctx.save(); ctx.fillStyle = 'rgba(92,230,184,0.18)'
    ctx.beginPath(); ctx.moveTo(ox, oy)
    pts.forEach(([x,y]) => ctx.lineTo(ox + x*sw, oy - y*sh))
    ctx.lineTo(ox + sw, oy); ctx.closePath(); ctx.fill(); ctx.restore()
    txt('AUC = 8/9 ≈ 0,89', ox + 175, oy - 92, GOLD, 20)
   }
   for (let k = 0; k < count - 1; k++) {
    const [x1,y1] = pts[k], [x2,y2] = pts[k+1]
    const f = k === count - 2 && i < 5 ? et : 1
    line(ox + x1*sw, oy - y1*sh, ox + lerp(x1,x2,f)*sw, oy - lerp(y1,y2,f)*sh, A, 3.5)
   }
   for (let k = 0; k < count; k++) {
    dot(ox + pts[k][0]*sw, oy - pts[k][1]*sh, 6, GOLD, WHITE, 1.5)
   }
   // Right ranked samples
   txt('Điểm dự đoán giảm dần', 574, 96, GOLD, 15)
   const samples = [['0,90','+',A],['0,80','+',A],['0,60','−',RED],['0,50','+',A],['0,30','−',RED],['0,10','−',RED]]
   const cut = [0, 0, 2, 3, 6, 6][i]
   samples.forEach(([sc, lbl, col], idx) => {
    const y = 136 + idx * 36
    const passed = idx < cut
    box(470, y - 14, 208, 28, passed ? '#14534d' : BG, 7, passed ? col : GRID)
    txt('Điểm ' + sc, 524, y, WHITE, 14)
    txt('Thật: ' + lbl, 636, y, col, 15)
   })
  },

  // === 3. PHAN CUM ===
  distances(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   if (i <= 3) {
    // 2D vector plot
    const ox = 110, oy = 330, sx = 86, sy = 44
    line(ox, oy, 620, oy, GRID, 2); line(ox, oy, ox, 98, GRID, 2)
    const p1 = [ox + 1*sx, oy - 1*sy], p2 = [ox + 4*sx, oy - 5*sy]
    if (i === 1) {
     line(p1[0], p1[1], lerp(p1[0], p2[0], et), lerp(p1[1], p2[1], et), A, 4)
     txt('Euclid L₂ = √(3²+4²) = 5', 388, 174, A, 19)
    } else if (i === 2) {
     line(p1[0], p1[1], p2[0], p1[1], B, 4)
     line(p2[0], p1[1], p2[0], lerp(p1[1], p2[1], et), B, 4)
     txt('Δx = 3', (p1[0]+p2[0])/2, p1[1] + 22, B, 16)
     txt('Δy = 4', p2[0] + 42, (p1[1]+p2[1])/2, B, 16)
     txt('Manhattan L₁ = 3 + 4 = 7', 506, 134, B, 18)
    } else if (i === 3) {
     arrow(ox, oy, p1[0], p1[1], A, 3); arrow(ox, oy, p2[0], p2[1], GOLD, 3)
     txt('Góc θ giữa 2 hướng', 494, 152, GOLD, 18)
     txt('cos θ = (x·y)/(‖x‖‖y‖) ≈ 0,994', 494, 190, WHITE, 17)
    }
    dot(p1[0], p1[1], 10, A, WHITE, 2); txt('x(1,1)', p1[0], p1[1] + 24, A, 15)
    dot(p2[0], p2[1], 10, GOLD, WHITE, 2); txt('y(4,5)', p2[0], p2[1] - 24, GOLD, 15)
   } else if (i === 4) {
    // Jaccard Venn diagram
    txt('Độ tương tự & Khoảng cách Jaccard cho tập hợp', 360, 102, GOLD, 18)
    dot(280, 232, 92, 'rgba(92,230,184,0.20)', A, 3)
    dot(440, 232, 92, 'rgba(120,188,255,0.20)', B, 3)
    txt('A: {1}', 224, 232, A, 18); txt('Giao: {2,3}', 360, 232, GOLD, 18); txt('B: {4}', 496, 232, B, 18)
    txt('J = |A∩B| / |A∪B| = 2/4 = 0,50  ·  d_J = 1 − 0,50 = 0,50', 360, 352, WHITE, 17)
   } else {
    // Hamming bit strings
    txt('Khoảng cách Hamming · Đếm số vị trí bit khác nhau', 360, 104, GOLD, 18)
    const s1 = ['1','0','1','1','0'], s2 = ['1','1','0','1','0']
    s1.forEach((b, k) => {
     const x = 180 + k * 90, diff = b !== s2[k]
     pill(x, 182, 62, 46, b, diff ? '#5a2428' : PANEL, diff ? RED : WHITE, 22, diff ? RED : GRID)
     pill(x, 256, 62, 46, s2[k], diff ? '#5a2428' : PANEL, diff ? RED : WHITE, 22, diff ? RED : GRID)
     if (diff) txt('≠', x, 314, RED, 20)
    })
    txt('Khác tại 2 vị trí → d_Hamming = 2', 360, 354, A, 18)
   }
  },

  hierarchical(i, et) {
   // Left: 2D clusters; Right: Dendrogram
   box(24, 68, 304, 314, DARK, 12, GRID)
   box(344, 68, 352, 314, PANEL, 12, GRID)
   const pts = [{x:88,y:284,s:'A'},{x:138,y:266,s:'B'},{x:228,y:168,s:'C'},{x:274,y:134,s:'D'}]
   if (i >= 1 && i < 5) dot(113, 275, 52, 'rgba(92,230,184,0.16)', A, 2.5)
   if (i >= 2 && i < 5) dot(251, 151, 56, 'rgba(120,188,255,0.16)', B, 2.5)
   if (i === 3) dot(182, 212, 134, 'rgba(255,208,116,0.08)', GOLD, 2)
   pts.forEach((p, k) => {
    dot(p.x, p.y, 13, k < 2 ? A : B, WHITE, 2); txt(p.s, p.x, p.y, BG, 15)
   })
   // Dendrogram on right
   txt(i === 5 ? 'Divisive: Tách từ trên xuống' : 'Cây Dendrogram (Agglomerative)', 520, 96, GOLD, 16)
   const lx = [408, 474, 566, 632], baseY = 338
   lx.forEach((x, k) => { dot(x, baseY, 10, k < 2 ? A : B); txt(['A','B','C','D'][k], x, baseY + 22, WHITE, 15) })
   if (i >= 1) { // merge AB at y=280
    const y = lerp(baseY, 280, i === 1 ? et : 1)
    line(lx[0], baseY-10, lx[0], y, A, 3); line(lx[1], baseY-10, lx[1], y, A, 3); line(lx[0], y, lx[1], y, A, 3)
   }
   if (i >= 2) { // merge CD at y=252
    const y = lerp(baseY, 252, i === 2 ? et : 1)
    line(lx[2], baseY-10, lx[2], y, B, 3); line(lx[3], baseY-10, lx[3], y, B, 3); line(lx[2], y, lx[3], y, B, 3)
   }
   if (i >= 3) { // merge root at y=156
    const y = lerp(252, 156, i === 3 ? et : 1)
    line(441, 280, 441, y, GOLD, 3); line(599, 252, 599, y, GOLD, 3); line(441, y, 599, y, GOLD, 3)
   }
   if (i === 4) {
    line(362, 208, 678, 208, RED, 3, [8,5])
    txt('Cắt ở d = 3,0 → 2 cụm {A,B} & {C,D}', 520, 190, RED, 14)
   }
   if (i === 5) {
    arrow(520, 130, 441, 180, RED, 2.5); arrow(520, 130, 599, 180, RED, 2.5)
    txt('Tách dần từ 1 cụm lớn!', 520, 212, RED, 15)
   }
  },

  linkage(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   const c1 = [[124,254],[228,220]], c2 = [[440,210],[588,162]]
   dot(176, 237, 86, 'rgba(92,230,184,0.12)', A, 2)
   dot(514, 186, 102, 'rgba(120,188,255,0.12)', B, 2)
   if (i === 1) { // Single: B <-> C
    line(228, 220, lerp(228, 440, et), lerp(220, 210, et), GOLD, 4)
    txt('Single-linkage (gần nhất) = 2,0', 360, 110, GOLD, 19)
   } else if (i === 2) { // Complete: A <-> D
    line(124, 254, lerp(124, 588, et), lerp(254, 162, et), RED, 4)
    txt('Complete-linkage (xa nhất) = 7,2', 360, 110, RED, 19)
   } else if (i === 3) { // Average: all 4 pairs
    c1.forEach(p => c2.forEach(q => line(p[0], p[1], q[0], q[1], C, 2.5)))
    txt('Average-linkage (TB 4 cặp) = 4,6', 360, 110, C, 19)
   } else if (i === 4) { // Centroid
    dot(176, 237, 9, GOLD, WHITE, 2); dot(514, 186, 9, GOLD, WHITE, 2)
    line(176, 237, lerp(176, 514, et), lerp(237, 186, et), GOLD, 4)
    txt('Centroid-linkage (μ₁ ↔ μ₂) = 4,5', 360, 110, GOLD, 19)
   } else if (i === 5) {
    txt('Single: dễ tạo chuỗi kéo dài  ·  Complete: cụm tròn đặc', 360, 110, A, 17)
    line(228, 220, 440, 210, GOLD, 3); line(124, 254, 588, 162, RED, 2, [6,5])
   } else {
    txt('So sánh 4 tiêu chí đo khoảng cách giữa 2 cụm', 360, 110, WHITE, 18)
   }
   c1.forEach(([x,y], k) => { dot(x, y, 13, A, WHITE, 2); txt(k ? 'B' : 'A', x, y, BG, 15) })
   c2.forEach(([x,y], k) => { dot(x, y, 13, B, WHITE, 2); txt(k ? 'D' : 'C', x, y, BG, 15) })
   txt('Cụm 1', 176, 344, A, 16); txt('Cụm 2', 514, 344, B, 16)
  },

  kmedoids(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   const X = v => 66 + (v / 21) * 580, y = 216
   line(52, y, 668, y, GRID, 3)
   const pts = [1, 2, 3, 20]
   pts.forEach(v => {
    const out = v === 20
    dot(X(v), y, 15, out ? RED : A, WHITE, 2)
    txt(v, X(v), y + 34, out ? RED : WHITE, 16)
    if (out) txt('Ngoại lệ!', X(v), y - 34, RED, 15)
   })
   if (i === 1) {
    const mx = lerp(X(2), X(6.5), et)
    dot(mx, y, 12, BG, RED, 3)
    txt('K-means = 6,5 (bị kéo lệch!)', mx + 52, y - 54, RED, 17)
    arrow(X(2), y - 24, mx, y - 24, RED, 2.5)
   } else if (i >= 2) {
    const cand = [2, 2, 2, 3, 1, 2][i]
    dot(X(cand), y, 22, null, GOLD, 3)
    txt('▼ Medoid m = ' + cand, X(cand) + 38, y - 48, GOLD, 17)
    box(64, 294, 592, 66, PANEL, 10, i === 5 ? A : GOLD)
    const summary = [
     '', '',
     'Thử m = 2 (điểm thật): tổng chi phí |1−2|+|2−2|+|3−2|+|20−2| = 20',
     'Hoán đổi sang m = 3: tổng chi phí = 2 + 1 + 0 + 17 = 20 (không giảm)',
     'Thử m = 1 (chi phí 22) và m = 20 (chi phí 54) → đều tệ hơn!',
     'Chốt Medoid m = 2: nằm đúng giữa cụm, miễn nhiễm với ngoại lệ 20!',
    ][i]
    txt(summary, 360, 327, i === 5 ? A : WHITE, 16)
   }
  },

  dbscan(i, et) {
   box(24, 68, 464, 314, DARK, 12, GRID)
   box(504, 68, 192, 314, PANEL, 12, GRID)
   // Curved moon cluster A + cluster B + noise
   const coreA = [[104,244],[144,200],[194,174],[248,176],[296,204]]
   const bordA = [[74,284],[332,240]]
   const coreB = [[254,308],[308,324],[366,312]]
   const noise = [[426,126],[134,334]]
   // Epsilon circles
   if (i >= 1) {
    const r = 56 * (i === 1 ? et : 1)
    coreA.forEach(([x,y], idx) => {
     if (i === 1 && idx > 1) return
     dot(x, y, r, 'rgba(92,230,184,0.10)', '#2b6b64', 1.5)
    })
    if (i >= 3) coreB.forEach(([x,y]) => dot(x, y, 54, 'rgba(120,188,255,0.10)', '#2c5b82', 1.5))
   }
   // Density-reachable chain
   if (i >= 3) {
    for (let k = 0; k < coreA.length - 1; k++) arrow(coreA[k][0], coreA[k][1], coreA[k+1][0], coreA[k+1][1], GOLD, 2.5)
    for (let k = 0; k < coreB.length - 1; k++) arrow(coreB[k][0], coreB[k][1], coreB[k+1][0], coreB[k+1][1], B, 2.5)
   }
   // Points
   coreA.forEach(([x,y]) => dot(x, y, 10, i >= 2 ? A : FADE, WHITE, 1.5))
   coreB.forEach(([x,y]) => dot(x, y, 10, i >= 3 ? B : FADE, WHITE, 1.5))
   bordA.forEach(([x,y]) => {
    if (i >= 4) { dot(x, y, 13, BG, GOLD, 2.5); dot(x, y, 7, A) }
    else dot(x, y, 9, FADE)
   })
   noise.forEach(([x,y]) => {
    if (i === 5) {
     dot(x, y, 12, '#5a2428', RED, 2.5); txt('×', x, y, RED, 16)
    } else dot(x, y, 9, FADE)
   })
   // Right legend
   txt('Phân loại điểm', 600, 98, GOLD, 16)
   const leg = [
    ['Điểm lõi (Core)', '≥ MinPts (3)', A, i >= 2],
    ['Điểm biên (Border)', 'trong ε của lõi', GOLD, i >= 4],
    ['Điểm nhiễu (Noise)', 'bị cô lập', RED, i >= 5],
   ]
   leg.forEach(([t1, t2, col, on], k) => {
    const y = 158 + k * 74
    box(518, y - 22, 164, 56, BG, 8, on ? col : GRID)
    txt(t1, 600, y - 4, on ? col : FADE, 14)
    txt(t2, 600, y + 18, on ? WHITE : GRID, 13)
   })
  },

  gmm(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   const baseY = 330
   line(54, baseY, 666, baseY, FADE, 2)
   // Sample data ticks along x-axis
   const xs = [110,142,168,196,232,272,330,368,420,468,512,548,584]
   xs.forEach(x => dot(x, baseY, 6, x < 300 ? A : x > 400 ? B : GOLD))
   function bell(mu, sig, amp, col) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.beginPath()
    for (let x = 60; x <= 660; x += 6) {
     const z = (x - mu) / sig
     const y = baseY - amp * Math.exp(-0.5 * z * z)
     if (x === 60) ctx.moveTo(x, y); else ctx.lineTo(x, y)
    }
    ctx.stroke(); ctx.restore()
   }
   if (i >= 1) {
    const mu1 = i < 3 ? 235 : i === 3 ? lerp(235, 195, et) : 195
    const mu2 = i < 3 ? 445 : i === 3 ? lerp(445, 500, et) : 500
    bell(mu1, 66, 178, A); bell(mu2, 74, 170, B)
    txt('N(μ₁, σ₁²)', mu1, 130, A, 16); txt('N(μ₂, σ₂²)', mu2, 136, B, 16)
   }
   if (i === 2) {
    line(330, baseY, 330, 166, GOLD, 2.5, [5,4])
    box(238, 102, 232, 62, PANEL, 10, GOLD)
    txt('Bước E tại điểm x ở giữa:', 354, 122, GOLD, 14)
    txt('P(A|x) = 75%  ·  P(B|x) = 25%', 354, 146, WHITE, 14)
   } else if (i === 5) {
    box(114, 96, 492, 50, PANEL, 10, A)
    txt('Gán mềm (GMM): 75% A + 25% B  ≠  K-means ép cứng 100%!', 360, 121, A, 15)
   }
  },

  silhouette(i, et) {
   box(24, 68, 434, 314, DARK, 12, GRID)
   box(474, 68, 222, 314, PANEL, 12, GRID)
   const cA = [[104,164],[144,128],[156,204],[92,220]]
   const cB = [[332,144],[384,124],[396,192],[344,210]]
   const cC = [[230,312],[288,334],[328,292]]
   const target = cA[2] // point i
   dot(124, 178, 72, 'rgba(92,230,184,0.12)', A, 2)
   dot(364, 168, 66, 'rgba(120,188,255,0.12)', B, 2)
   dot(282, 314, 64, 'rgba(201,155,255,0.12)', C, 2)
   if (i >= 1) { // intra-cluster a(i)
    cA.forEach((p, idx) => { if (idx !== 2) line(target[0], target[1], lerp(target[0], p[0], i === 1 ? et : 1), lerp(target[1], p[1], i === 1 ? et : 1), A, 2.5) })
   }
   if (i >= 2) { // nearest other cluster b(i) -> cluster C
    cC.forEach(p => line(target[0], target[1], lerp(target[0], p[0], i === 2 ? et : 1), lerp(target[1], p[1], i === 2 ? et : 1), GOLD, 2, [5,4]))
   }
   cA.forEach(([x,y], idx) => dot(x, y, idx === 2 ? 12 : 9, idx === 2 ? GOLD : A, WHITE, 2))
   cB.forEach(([x,y]) => mark(x, y, 1, 9))
   cC.forEach(([x,y]) => mark(x, y, 2, 9))
   txt('i', target[0], target[1], BG, 14)

   // Right meter
   txt('Hệ số Silhouette s(i)', 585, 96, GOLD, 16)
   if (i <= 3) {
    if (i >= 1) txt('a(i) nội cụm = 1,2', 585, 152, A, 16)
    if (i >= 2) txt('b(i) cụm gần = 4,8', 585, 188, GOLD, 16)
    if (i >= 3) {
     txt('s(i) = (4,8−1,2) / 4,8', 585, 238, WHITE, 15)
     box(500, 266, 170, 48, '#14534d', 10, A)
     txt('s(i) = +0,75', 585, 290, A, 21)
    }
   } else {
    const cases = [['Tốt (+0,75)', 0.88, A], ['Biên (≈ 0)', 0.50, GOLD], ['Nhầm (−0,35)', 0.32, RED]]
    cases.forEach(([l, f, col], k) => {
     const y = 160 + k * 66
     txt(l, 585, y - 16, col, 15)
     bar(498, y, 174, 18, f, col)
     line(585, y - 4, 585, y + 22, WHITE, 2)
    })
   }
  },

  clusterval(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   if (i <= 2) {
    // Hopkins: left clustered vs right uniform random
    txt('Kiểm tra xu hướng cụm · Chỉ số Hopkins H', 360, 94, GOLD, 17)
    box(46, 120, 294, 240, PANEL, 12, A)
    txt('Dữ liệu có cụm (H → 1)', 193, 144, A, 16)
    ;[[106,204],[124,224],[112,240],[244,274],[266,288],[252,306]].forEach(([x,y]) => dot(x, y, 7, A))
    if (i >= 1) dot(246, 194, 8, GOLD, WHITE, 2)
    box(380, 120, 294, 240, PANEL, 12, FADE)
    txt('Phân bố đều (H ≈ 0,5)', 527, 144, FADE, 16)
    ;[[420,188],[496,210],[584,182],[448,274],[532,308],[618,272]].forEach(([x,y]) => dot(x, y, 7, B))
    if (i === 2) txt('H ≈ 0,85 → nên phân cụm!', 193, 336, GOLD, 15)
   } else {
    // Extrinsic BCubed & Homogeneity/Completeness
    txt('Đánh giá ngoại tại (có nhãn chuẩn) · BCubed Precision & Recall', 360, 96, GOLD, 16)
    box(52, 128, 286, 224, PANEL, 12, A)
    txt('Cùng cụm với x (3 điểm)', 195, 156, A, 16)
    pill(120, 226, 56, 40, 'x (A)', '#14534d', A, 15, GOLD)
    pill(195, 226, 56, 40, 'a (A)', '#14534d', A, 15, A)
    pill(270, 226, 56, 40, 'b (B)', '#194569', B, 15, RED)
    if (i >= 4) txt('BCubed Precision(x) = 2 / 3', 195, 310, GOLD, 17)

    box(382, 128, 286, 224, PANEL, 12, C)
    txt('Cùng lớp thật A (4 điểm)', 525, 156, C, 16)
    pill(428, 226, 52, 40, 'x', '#14534d', A, 15, GOLD)
    pill(492, 226, 52, 40, 'a', '#14534d', A, 15, A)
    pill(556, 226, 52, 40, 'c', BG, FADE, 15, GRID)
    pill(620, 226, 52, 40, 'd', BG, FADE, 15, GRID)
    if (i === 5) txt('BCubed Recall(x) = 2 / 4', 525, 310, GOLD, 17)
   }
  },

  // === 4. BAN GIAM SAT ===
  cotrain(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   // Two views side by side
   box(48, 114, 240, 214, PANEL, 12, A)
   txt('Khung nhìn 1: Tiêu đề', 168, 142, A, 17)
   pill(168, 200, 154, 42, i >= 1 ? 'Bộ phân lớp h₁' : 'Đặc trưng V₁', '#14534d', WHITE, 16, A)
   if (i >= 2) txt('Tự tin gán: x⁺ (95%)', 168, 266, GOLD, 15)

   box(432, 114, 240, 214, PANEL, 12, B)
   txt('Khung nhìn 2: Nội dung', 552, 142, B, 17)
   pill(552, 200, 154, 42, i >= 1 ? 'Bộ phân lớp h₂' : 'Đặc trưng V₂', '#194569', WHITE, 16, B)
   if (i >= 2) txt('Tự tin gán: y⁻ (94%)', 552, 266, GOLD, 15)

   if (i >= 3) {
    const f = i === 3 ? et : 1
    arrow(290, 178, lerp(290, 428, f), 178, A, 3)
    txt('gửi x⁺ →', 360, 160, A, 15)
    arrow(430, 250, lerp(430, 292, f), 250, B, 3)
    txt('← gửi y⁻', 360, 270, B, 15)
   }
   if (i >= 4) {
    box(152, 336, 416, 36, BG, 8, GOLD)
    txt(i === 4 ? 'Cả h₁ và h₂ học lại với mẫu chéo nhau!' : 'Lặp tới khi hết U → Kết hợp h₁ + h₂ dự đoán', 360, 354, GOLD, 15)
   }
  },

  sem(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   // Top: Labeled D_K (clamped) + Unlabeled D_U (soft)
   box(44, 88, 292, 114, PANEL, 10, A)
   txt('Tập có nhãn D_K (giữ cứng = 1)', 190, 112, A, 15)
   pill(104, 158, 66, 36, 'A (1)', '#14534d', A, 15, A)
   pill(190, 158, 66, 36, 'B (1)', '#194569', B, 15, B)
   pill(276, 158, 66, 36, 'C (1)', '#3b2b58', C, 15, C)

   box(360, 88, 316, 114, PANEL, 10, i >= 2 ? GOLD : GRID)
   txt('Tập chưa nhãn D_U (gán xác suất mềm)', 518, 112, GOLD, 15)
   if (i >= 2) {
    pill(426, 158, 106, 36, 'u₁: 0,8A 0,2B', BG, A, 13, A)
    pill(586, 158, 132, 36, 'u₂: 0,1A 0,2B 0,7C', BG, C, 13, C)
   } else {
    pill(450, 158, 86, 36, 'u₁ (?)', BG, FADE, 15, GRID)
    pill(580, 158, 86, 36, 'u₂ (?)', BG, FADE, 15, GRID)
   }

   // Bottom: M-step parameter bar update
   box(44, 224, 632, 140, PANEL, 12, i >= 4 ? A : GRID)
   txt(i < 4 ? 'Ước lượng tham số mô hình sinh Θ = {P(Cₖ), P(w|Cₖ)}' : 'Bước M: Cập nhật tỷ trọng lớp từ D_K ∪ D_U', 360, 250, WHITE, 16)
   const priors = i < 4 ? [0.33, 0.33, 0.33] : [0.38, 0.28, 0.34]
   priors.forEach((p, k) => {
    const x = 90 + k * 204
    txt(['P(A)','P(B)','P(C)'][k] + ' = ' + Math.round(p*100) + '%', x + 76, 286, COLS[k], 16)
    bar(x, 304, 152, 20, p * (i === 4 ? et : 1) * 1.6, COLS[k])
   })
   if (i === 5) txt('Lặp E → M tới hội tụ · Hiệu quả khi giả thiết mô hình trộn đúng!', 360, 346, GOLD, 14)
  },

  clusterlabel(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   const clusters = [
    {cx:154, cy:224, col:A, lbl:'A', pts:[[116,204,true],[178,194,false],[152,256,false],[126,262,false]]},
    {cx:360, cy:190, col:B, lbl:'B', pts:[[344,162,true],[392,188,false],[336,222,false]]},
    {cx:564, cy:234, col:C, lbl:'C', pts:[[588,214,true],[526,216,false],[554,268,false]]},
   ]
   clusters.forEach((cl, idx) => {
    if (i >= 2) {
     const r = 74 * (i === 2 ? et : 1)
     dot(cl.cx, cl.cy, r, 'rgba(255,255,255,0.05)', cl.col, 2.5)
     if (i >= 3) txt('Nhãn cụm: ' + cl.lbl, cl.cx, cl.cy - 88, cl.col, 16)
    }
    cl.pts.forEach(([x, y, real]) => {
     if (i === 1) { // ignore labels during clustering
      dot(x, y, 11, FADE, WHITE, 1.5)
     } else if (real) {
      dot(x, y, 15, BG, cl.col, 3); mark(x, y, idx, 8)
     } else if (i >= 4) {
      dot(x, y, 14, BG, cl.col, 2); dot(x, y, 19, null, cl.col, 1.5); mark(x, y, idx, 7)
     } else {
      dot(x, y, 13, PANEL, FADE, 2); txt('?', x, y, WHITE, 15)
     }
    })
   })
   if (i === 5) {
    box(92, 328, 536, 40, '#5a2428', 8, RED)
    txt('Cảnh báo: Cụm không có nhãn thật hoặc gộp nhầm → lan sai toàn cụm!', 360, 348, RED, 15)
   }
  },

  tsvm(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   // Two slanted unlabeled clouds that overlap in X so vertical SVM cuts right through them!
   const cloudA = [[150,152],[192,130],[234,158],[282,132],[326,156],[368,128],[242,196]]
   const cloudB = [[306,294],[348,272],[394,296],[442,262],[488,286],[532,256],[422,318]]
   const anchorA = [174, 218], anchorB = [516, 192]
   // Supervised SVM boundary (vertical line cutting right through both dense clouds!)
   if (i >= 1) {
    if (i <= 2) {
     line(345, 84, 345, 366, RED, 3, [8,5])
     txt('SVM chỉ nhìn L (cắt vùng dày!)', 345, 98, RED, 15)
    } else {
     // TSVM rotates hyperplane into the diagonal low-density gap!
     const f = i === 3 ? et : 1
     const x1 = lerp(345, 114, f), y1 = lerp(84, 326, f)
     const x2 = lerp(345, 588, f), y2 = lerp(366, 108, f)
     line(x1, y1, x2, y2, GOLD, 4)
     if (i >= 4) txt('Biên TSVM đi qua khe mật độ thưa!', 238, 354, GOLD, 16)
    }
   }
   cloudA.forEach(([x,y]) => {
    if (i >= 5) mark(x, y, 0, 9)
    else { dot(x, y, 9, PANEL, FADE, 1.5); txt('?', x, y, FADE, 12) }
   })
   cloudB.forEach(([x,y]) => {
    if (i >= 5) mark(x, y, 1, 9)
    else { dot(x, y, 9, PANEL, FADE, 1.5); txt('?', x, y, FADE, 12) }
   })
   dot(anchorA[0], anchorA[1], 16, BG, A, 3); mark(anchorA[0], anchorA[1], 0, 9)
   dot(anchorB[0], anchorB[1], 16, BG, B, 3); mark(anchorB[0], anchorB[1], 1, 9)
  },

  graphssl(i, et) {
   box(24, 68, 672, 314, DARK, 12, GRID)
   // 3-class graph: anchors A (left), B (top-right), C (bottom-right) + unlabeled nodes
   const nodes = [
    {x:108, y:224, cls:0, real:true, lbl:'A'},
    {x:224, y:172, cls:0, real:false, lbl:'u₁'},
    {x:228, y:278, cls:0, real:false, lbl:'u₂'},
    {x:368, y:222, cls:1, real:false, lbl:'u₃'},
    {x:506, y:142, cls:1, real:false, lbl:'u₄'},
    {x:612, y:146, cls:1, real:true, lbl:'B'},
    {x:504, y:304, cls:2, real:false, lbl:'u₅'},
    {x:612, y:300, cls:2, real:true, lbl:'C'},
   ]
   const edges = [[0,1,3],[0,2,3],[1,2,2],[1,3,1],[2,3,1],[3,4,2],[4,5,3],[3,6,1],[6,7,3]]
   if (i >= 1) {
    edges.forEach(([u, v, w]) => {
     const a = nodes[u], b = nodes[v]
     const active = (i === 3 && (u === 0 || v === 5 || v === 7)) || i >= 4
     line(a.x, a.y, lerp(a.x, b.x, i === 1 ? et : 1), lerp(a.y, b.y, i === 1 ? et : 1), active ? GOLD : GRID, w + 1)
    })
   }
   nodes.forEach((n, idx) => {
    const col = COLS[n.cls]
    if (n.real) {
     dot(n.x, n.y, 22, col, WHITE, 3)
     txt(n.lbl, n.x, n.y, BG, 18)
    } else {
     const nearAnchor = idx === 1 || idx === 2 || idx === 4 || idx === 6
     const colored = (i === 3 && nearAnchor) || i >= 4
     dot(n.x, n.y, 20, colored ? BG : PANEL, colored ? col : FADE, colored ? 3 : 2)
     if (i === 5) {
      mark(n.x, n.y, n.cls, 9)
     } else {
      txt(i === 2 ? '⅓' : n.lbl, n.x, n.y, colored ? col : WHITE, 15)
     }
    }
   })
  },
 }

 const drawScene = scenes[item.id]
 // 7 smooth motion frames (280 ms each = 1960 ms) + 1 final hold frame (4540 ms) = 6500 ms/step
 const ts = animate ? [0.14, 0.29, 0.44, 0.59, 0.74, 0.88, 0.96, 1] : [1]
 for (let step = 0; step < MOTION_STEPS; step++) {
  for (const rawT of ts) {
   const et = ease(rawT)
   box(0, 0, W, H, BG, 0)
   // Header
   box(24, 14, 86, 36, PANEL, 9, GOLD, 2)
   txt((step + 1) + ' / ' + MOTION_STEPS, 67, 32, GOLD, 19)
   txt(item.title, 126, 32, WHITE, 20, 'left', 570)
   line(24, 58, W - 24, 58, GRID, 2)
   // Bespoke visual scene
   if (drawScene) drawScene(step, et)
   // Footer banner with current step label & key formula/detail
   line(24, 392, W - 24, 392, GRID, 2)
   txt(item.steps[step][0], W / 2, 414, GOLD, 18, 'center', 672)
   txt(item.steps[step][1], W / 2, 440, WHITE, 16, 'center', 672)
   // 6-segment progress bar
   const segW = (W - 48 - 5 * 8) / MOTION_STEPS
   for (let s = 0; s < MOTION_STEPS; s++) {
    const sx = 24 + s * (segW + 8)
    box(sx, 462, segW, 7, GRID, 3.5)
    if (s < step) box(sx, 462, segW, 7, A, 3.5)
    else if (s === step) box(sx, 462, Math.max(8, segW * Math.max(0.08, rawT)), 7, GOLD, 3.5)
   }
   if (rawT === 1) sheet.getContext('2d').drawImage(canvas, 0, step * H)
   if (gif) gif.append(ctx, rawT === 1 ? 454 : 28)
  }
 }
 return [gif ? gif.finish() : null, sheet.toDataURL().split(',')[1]]
}
