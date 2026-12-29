function lessonReading(id){
 const sources={
  '10.4':['SciPy · rel_entr','https://docs.scipy.org/doc/scipy/reference/generated/scipy.special.rel_entr.html'],
  '11.3':['scikit-learn · LocalOutlierFactor','https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.LocalOutlierFactor.html']
 }
 const ref=sources[id]
 const link=ref?'<br><a target="_blank" rel="noopener noreferrer" href="'+ref[1]+'">'+esc(ref[0])+' ↗</a>':''
 const sections=readingNotes[id].map(([heading,...text])=>{
  if(heading==='?')return '<details><summary><span>Thử trả lời trước khi mở lời giải</span>'+esc(text[0])+'</summary><p>'+esc(text[1])+'</p></details>'
  if(heading==='Nguồn')return '<footer><strong>Đối chiếu PDF</strong> · '+esc(text[0])+link+'</footer>'
  return '<h3>'+esc(heading)+'</h3>'+text.map(p=>'<p>'+esc(p)+'</p>').join('')
 }).join('')
 return '<section class="lessonReading"><div class="readingLinks">'+
  '<button type="button" class="bare" onclick="jumpReading(this,false)">Đến câu hỏi tự kiểm tra ↓</button>'+
  '<button type="button" class="bare" onclick="jumpReading(this,true)">Đến bảng dữ kiện ↓</button>'+
  '</div>'+sections+'</section>'
}

function jumpReading(button,table){
 const article=button.closest('.thArticle')
 const target=article.querySelector(table?'.thData':'.lessonReading summary')
 if(table)target.tabIndex=-1
 target.focus({preventScroll:true})
 target.scrollIntoView({block:'center'})
}
