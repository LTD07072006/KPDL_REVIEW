from pathlib import Path
from playwright.sync_api import sync_playwright
import pymupdf, re, json, sys, zipfile
root=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(root/'tools/audit'))
from extract import extract
release=sys.argv[1] if len(sys.argv)>1 else 'dist-v18'
site=root/release/'index.html'
assert extract(site)==extract(root/('dist-v18' if release in ('dist-v20','dist-v21','dist-v22','dist-v23') else 'dist-v17')/'index.html')
with zipfile.ZipFile(root.parent/('INT3209-KPDL-1000-'+release[5:]+'.zip')) as z:
    assert len(z.namelist())==9 and not z.testzip()
    for f in z.namelist():
        assert z.read(f)==(site.parent/f).read_bytes()
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    page=browser.new_page(viewport={'width':360,'height':800},offline=True)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(5000)
    page.goto(site.as_uri())
    print(page.evaluate("""()=>{
        const check=(v,k)=>{if(!v)throw Error(k)}
        for(const fn of [stats18,schedule18,cards18]){
          fn()
          check(document.documentElement.scrollWidth<=361,fn.name)
        }
        stats18()
        document.querySelector('button[onclick^="start(["]').click()
        check(!s.exam&&new Set(s.items.map(x=>x.id)).size===15,'15')
        const item=s.items[0],q=Q[item.id]
        item.ans=q.o.length?[q.o.findIndex((_,i)=>!q.a.includes(i))]:'-98989'
        checkWrong()
        function checkWrong(){window.check()}
        check(study18.events[0].viewed&&study18.events[0].result==='wrong','wrong')
        document.querySelector('#why button[onclick^="cards18"]').click()
        check(document.querySelector('#cards18 h1').textContent==='Tờ công thức','sheet')
        submit()
        check(study18.events.length===15&&study18.events.filter(e=>e.result==='blank').length===14,'blanks')
        start([q],false)
        s.items[0].ans=q.o.length?q.a.slice():String(q.a)
        window.check()
        submit()
        check(!study18.events.at(-1).independent,'same day')
        theory(1,1,'test')
        thBook[1][0].key.forEach(thToggle)
        thCheck()
        check(study18.events.at(-1).mode==='self','self')
        cards18(0)
        const visited=new Set()
        for(let i=0;i<45;i++){
          const a=document.querySelector('#cards18 article')
          visited.add(a.dataset.id)
          a.querySelector('[data-flip]').click()
          const b=document.querySelector('#answer18')
          check(b.querySelector('a').hash.startsWith('#huong-dan/')&&!b.innerText.includes('undefined'),i)
          check(document.documentElement.scrollWidth<=361,'width '+i)
          document.querySelector('[data-next]').click()
        }
        check(visited.size===45,'45')
        return visited.size
    }"""),'cards',flush=True)
    page.locator('[data-flip]').press('Enter')
    page.locator('[data-star]').press('Space')
    page.locator('[data-rate=right]').click()
    assert page.evaluate("study18.events.length===18&&study18.stars.length===1&&points()===maxScore()")
    page.reload()
    assert page.evaluate("""()=>{
      const json=export18()
      if(preview18(json).duplicates!==18)return false
      merge18(json)
      if(study18.events.length!==18)return false
      const before=JSON.stringify(db)
      study18={events:[],stars:[]}
      merge18(json)
      return JSON.stringify(db)===before&&study18.events.length===18&&study18.stars.length===1
    }""")
    page.evaluate("cards18(0,true)")
    assert page.locator('#cards18 article').count()==59
    pdf=pymupdf.open(stream=page.pdf(format='A4',prefer_css_page_size=True),filetype='pdf')
    ids=[]
    for p in pdf:
        assert abs(p.rect.width-595)<2 and abs(p.rect.height-842)<2
        ids.extend(re.findall(r'(?m)^([1-9][.][0-9]+) · ',p.get_text()))
        for x,y,r,b,*rest in p.get_text('words'):
            assert x>=0 and r<=p.rect.width+1 and b<=p.rect.height+1
    print(len(pdf),'A4 pages',len(set(ids)),'units',errors,flush=True)
    assert len(set(ids))==59 and not errors
    browser.close()
