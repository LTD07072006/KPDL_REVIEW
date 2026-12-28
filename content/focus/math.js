function number22(raw){
 const s = String(raw).trim().replaceAll('−','-').replaceAll(',','.')
 if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:\s*\/\s*(?:\d+(?:\.\d+)?|\.\d+)|\s*%)?$/.test(s))return null
 const [a,b='1']=s.replace('%','').split('/').map(v=>v.trim())
 if(!Number.isFinite(+b)|| +b===0)return null
 const result=Number(a)/Number(b)/(s.endsWith('%')?100:1)
 return Number.isFinite(result)?result:null
}
function matches22(raw,value){
 const parsed=number22(raw)
 return parsed!==null && Math.abs(parsed-value)<=0.0005+1e-12
}
