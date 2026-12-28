// Distinguish observable differences, plausible explanations and self-reported causes.
function diagnose23(q,ans,original=false){
 if(ans==null)return {kind:'unknown',title:'Thiếu đáp án đã chọn',fix:'Lượt cũ chỉ lưu kết quả. Hãy làm một câu khác cùng kỹ năng để tìm bước vướng.'}
 if(Array.isArray(ans)?!ans.length:!String(ans).trim())return {kind:'blank',title:'Bỏ trống',fix:'Thử viết dữ kiện và đại lượng cần tìm trước khi tra lời giải.'}
 if(q.o.length){
   const extra=ans.filter(i=>!q.a.includes(i)),missing=q.a.filter(i=>!ans.includes(i))
   if(!extra.length&&!missing.length)return {kind:'right'}
   const negative=/\b(?:SAI|KHÔNG)\b|NGOẠI TRỪ|không đúng|không phải/u.test(q.q)
   const one=q.a.length===1
   const kind=one?'choice':extra.length&&missing.length?'mixed':extra.length?'extra':'missing'
   const title={choice:'Chọn nhầm phương án',mixed:'Vừa chọn thừa vừa bỏ sót',extra:'Chọn thừa',missing:'Bỏ sót ý đúng'}[kind]
   const fix=negative?'Đọc lại từ phủ định trong yêu cầu. Thử diễn đạt lại điều đề muốn tìm rồi mới so từng ý.':
     one?'Nêu điều kiện để phương án bạn chọn đúng, rồi đối chiếu với dữ kiện thực tế.':
     extra.length?'Với mỗi ý đã chọn, tìm một dữ kiện chứng minh nó. Loại ý cần thêm giả thiết.':'Xét riêng từng ý còn lại kể cả khi đã tìm được một đáp án đúng.'
   return {kind,title,negative,extra,missing,fix}
 }
 const x=Number(String(ans).trim().replace(',','.')),a=q.a
 const near=v=>Number.isFinite(v)&&Math.abs(x-v)<=.000500000001
 if(near(a))return {kind:'right'}
 const hit=!original&&Number.isFinite(x)&&numeric23(q,x)
 if(hit)return {kind:'formula',title:hit.cause,evidence:hit.evidence,fix:hit.fix}
 const delta='Bạn nhập '+ans+' · Đáp án '+a+'. '
 if(a!==0&&x!==0&&near(-a))return {kind:'sign',title:'Có thể đảo dấu',evidence:delta+'Hai giá trị đối nhau.',fix:'Kiểm tra thứ tự phép trừ và dấu của từng thành phần.'}
 if(a!==0&&x!==0&&(near(a*100)||near(a/100)))return {kind:'scale',title:'Kiểm tra hệ số 100',evidence:delta+'Hai giá trị lệch khoảng 100 lần.',fix:'Đọc lại đơn vị cần trả lời. Tỉ lệ 0,25 tương ứng 25%, chỉ đổi thang một lần.'}
 return {kind:'number',title:'Lệch kết quả số',evidence:delta+'Chưa đủ dữ kiện để suy ra bước sai.',fix:'So lần lượt công thức, số thay vào và kết quả trung gian. Chỉ làm tròn ở bước cuối.'}
}

// One first independent response per evidence unit. Later attempts show recovery separately.
function mastery23(rows){
 const used=new Set(),days=new Set(),uids=new Set()
 let right=0
 for(const e of [...rows].sort((a,b)=>a.at-b.at)){
   if(uids.has(e.uid)||!e.independent||!['right','wrong'].includes(e.result))continue
   uids.add(e.uid)
   const unit=e.group??('id'+e.id)
   if(used.has(unit))continue
   used.add(unit)
   days.add(new Date(e.at).toDateString())
   if(e.result==='right')right++
 }
 const sample=used.size,rate=sample<3?null:right/sample
 const level=rate===null?'Chưa đủ mẫu':rate<.6?'Cần củng cố':rate<.8?'Đang tiến bộ':
   sample>=5&&days.size>=2?'Vững theo mẫu':'Cần kiểm tra lại'
 return {right,sample,rate,days:days.size,level}
}
