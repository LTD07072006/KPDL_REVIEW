"""Offline P26–P29 end-to-end checks against real bank and fixed paper data."""
from pathlib import Path
from playwright.sync_api import sync_playwright

site=Path(__file__).resolve().parents[2]/'dist-v23/index.html'
url=site.as_uri()
walk="""()=>{
 const assert=(ok,what)=>{if(!ok)throw Error(what)}
 const fits=()=>document.documentElement.scrollWidth<=innerWidth+1
 assert(typeof oral19==='undefined','oral module')
 assert(skills23().flatMap(v=>v.ids).length===1000,'coverage')
 for(const q of Q){
   const {L,M}=target17(q)
   assert(thUnits.some(u=>u.id===L),'lesson '+q.id)
   if(M)assert(manualData[M.split('.')[0]][+M.split('.')[1]-1],'manual '+q.id)
   if(q.o.length){
     const wrong=q.o.findIndex((_,i)=>!q.a.includes(i))
     const markup=feedback23(q,[wrong],'q'+q.id)
     assert(markup.includes(esc(q.why[wrong])),'why '+q.id)
     assert(!feedback23(q,q.a,'q'+q.id),'correct '+q.id)
   }
 }
 const multi=Q.find(q=>q.o.length&&q.a.length>1)
 const wrong=multi.o.findIndex((_,i)=>!multi.a.includes(i))
 start([Q[360],multi,Q[20]],false)
 assert(!document.querySelector('.why23'),'premature')
 s.items[0].ans='9,5'
 check()
 assert($('why').innerText.includes('bốn mức')&&fits(),'hypothesis')
 jump(1)
 s.items[1].ans=[wrong]
 check()
 assert($('why').innerText.includes('Vừa chọn thừa vừa bỏ sót')&&fits(),'selection')
 submit()
 assert(document.querySelector('.brief23').innerText.includes('1 câu trống'),'blank count')
 assert(notes23.errors(notes23.bank()).length===3,'journal count')
 result()
 assert(notes23.bank().length===3,'duplicate')
 return skillIndex23.size
}"""
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    for width in (360,1280):
        p=browser.new_page(viewport={'width':width,'height':820},offline=True)
        p.set_default_timeout(6000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('dialog',lambda d:d.accept())
        p.goto(url)
        print(width,p.evaluate(walk),'skills',flush=True)
        p.locator('.brief23 a[href="#loi-sai"]').click()
        p.locator('#state23').wait_for()
        assert p.locator('.item23').count()==2
        p.locator('.item23 summary').first.click()
        p.locator('.item23[open] select').select_option(index=3)
        p.reload()
        p.locator('#cause23').select_option('3')
        assert p.locator('.item23').count()==1
        p.locator('#cause23').select_option('')
        p.locator('#state23').select_option('blank')
        assert p.locator('.item23').count()==1
        p.locator('.bar22 a[href="#ky-nang"]').click()
        p.locator('.skills23').wait_for()
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        p.locator('.bar22 a[href="#cap-toc"]').click()
        for days in (1,3,7):
            p.get_by_role('button',name=str(days)+' ngày',exact=True).click()
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        p.get_by_role('button',name='Đánh dấu hoàn thành').first.click()
        p.reload()
        p.get_by_text('✓ Đã xong',exact=False).first.wait_for()
        p.evaluate("""()=>{start([Q[360]],false);s.items[0].ans='7,4';submit()}""")
        p.goto(url+'#loi-sai')
        p.locator('#state23').select_option('fixed')
        assert p.locator('.item23').count()==1
        p.goto(url+'#dm01')
        p.locator('#fixedMark').wait_for()
        assert p.locator('.why23').count()==0
        p.locator('.fixed19 input.num').fill('9.5')
        assert p.evaluate('notes23.papers().length')==0
        p.locator('#fixedSubmit').click()
        p.locator('#fixedResult').wait_for()
        assert p.locator('#fixedWhy .why23').count()==1
        assert p.evaluate('notes23.papers().length')==55
        assert 'bốn mức' not in p.locator('#fixedWhy').inner_text()
        p.reload()
        assert p.evaluate('notes23.papers().length')==55
        assert not errors,errors
        p.close()
    browser.close()
    print('PASS journal, DM01 isolation, graded feedback, sprint, mastery and routes')
