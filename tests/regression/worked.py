"""Run after build_v23.py with Playwright and Chrome installed."""
from pathlib import Path
from playwright.sync_api import sync_playwright

site = (Path(__file__).resolve().parents[2] / 'dist-v23/index.html').as_uri()
walk = """() => {
 const one = s => document.querySelector(s)
 const check = (ok, label) => {if (!ok) throw Error(label)}
 const fits = () => document.documentElement.scrollWidth <= innerWidth + 1
 let short=0, long=0, steps=0, traps=0
 for (const [idx, cards] of workedGroups.entries()) {
   const g=idx+1
   for (const [j, ex] of manualData[g].entries()) {
     manual(g,j)
     const link=one('.workLink a')
     check(link.hash===workedPath(g,workedMap[idx][j]-1) && one('.marticle .workLink') && one('.marticle .mrefs li'),ex.title)
     check(fits(),ex.title+' overflow')
     short++
   }
   for (const [j, c] of cards.entries()) {
     workedGuide(g,j)
     check(one('.worked h2').textContent===c.title && fits(),c.title+' width')
     check(document.querySelectorAll('#workSteps details').length===c.steps.length,c.title)
     one('#workToggle').click()
     check(!one('#workSteps').getClientRects().length,c.title+' hide')
     one('#workToggle').click()
     check(one('#workSteps').getClientRects().length,c.title+' show')
     const submit=x=>{one('#workValue').value=x;one('#workQuiz').requestSubmit();return one('#workResult').textContent}
     check(submit('1/0').includes('hữu hạn') && submit('').includes('hữu hạn'),c.title+' invalid')
     check(submit('99999999').startsWith('Chưa đúng'),c.title+' wrong')
     check(submit(String(c.quiz[1]).replace('.',',')).startsWith('Đúng.'),c.title+' correct')
     one('#workShow').click()
     check(one('#workResult').textContent.includes(c.quiz[2])&&fits(),c.title+' reveal')
     long++
     steps+=c.steps.length
     traps+=c.traps.length
   }
 }
 for(let j=1;j<=12;j++){
   focus22('#trong-tam/dang/'+j)
   const jump=one('.focus22 a[href^="#bai-tap/"]')
   check([5,6,12].includes(j)?!jump:!!jump,'focus '+j)
 }
 workedGuide(7,2)
 one('#workValue').value='28/37'
 one('#workQuiz').requestSubmit()
 check(one('#workResult').textContent.startsWith('Đúng.'),'fraction')
 manual(1,0)
 manualSearch('silhouette')
 check(one('#manualHits').innerText.includes('Giải chi tiết'),'search')
 return {short,long,steps,traps}
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    for width in (360, 1280):
        page = browser.new_page(viewport={'width':width,'height':850},offline=True)
        errors = []
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(site+'#huong-dan/1/1')
        page.locator('.workLink a').first.click(timeout=4000)
        page.locator('#workQuiz').wait_for(timeout=3000)
        page.reload()
        page.locator('.worked select').select_option('9',timeout=3000)
        page.wait_for_url('**#bai-tap/9/1',timeout=3000)
        result = page.evaluate(walk)
        assert result['short']==59 and result['long']==34 and not errors, (result,errors)
        print(width,result,'PASS')
        page.close()
    browser.close()
