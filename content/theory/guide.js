function lesson21(id){
 const [source,concept,example]=lessons21[id]
 return '<section class="deep21"><h3>Hiểu sâu hơn</h3><p>'+esc(concept)+'</p><p><strong>Ví dụ và lưu ý</strong> · '+esc(example)+'</p><small>Đọc thêm về chủ đề này · '+esc(source)+'</small></section>'
}
function figure21(id,index){
 const [step,result]=figures21[id][index]
 return '<div class="steps21"><strong>'+esc(thFigs[id][index][0])+' · Cách đọc ví dụ</strong><ol><li>'+esc(step)+'</li><li>'+esc(result)+'</li></ol></div>'
}
function variant21(id,j,index,title){
 return `<button type="button" class="${index===j?'sel':''}" aria-pressed="${index===j}" onclick="thSwitch('${id}',${j})">${esc(title)}</button>`
}
