"""Run after build_v21.py with Playwright Chromium installed."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[2]/(sys.argv[1] if len(sys.argv)>1 else 'dist-v21')/'index.html').as_uri()
walk = """() => {
 const one = s => document.querySelector(s)
 const check = (ok,id) => {if(!ok) throw Error(id)}
 const fits = () => document.documentElement.scrollWidth <= innerWidth+1
 let count = 0
 for (const {id,g,n} of thUnits) {
   theory(g,n,'test')
   check(one('.deep21').closest('details:not([open])') && !one('.deep21').checkVisibility({contentVisibilityAuto:true}),id+' hidden')
   theory(g,n)
   check(one('.deep21').innerText.includes(lessons21[id][1]) && fits(),id)
   for (const [i,row] of (figures21[id]||[]).entries()){
     const buttons = document.querySelectorAll('.thFig button')
     if(buttons.length){
       buttons[i].click()
       check(document.activeElement===one('.thFig [aria-pressed=true]'),id+' focus')
     }
     check(row.every(s=>one('.steps21').innerText.includes(s)) && fits(),id+' '+i)
     count++
   }
 }
 thSearch('cổng ra đóng')
 check(one('#thHits .thLink'), 'search')
 for(let i=0;i<24;i++){
   visual17(i)
   check(!one('.steps21'),'premature feedback')
   one('.v17read [role=group] button').click()
   check(one('.steps21').innerText.includes(practice21[i][1]) && fits(),'practice '+i)
 }
 return [thUnits.length,count,practice21.length]
}"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    for width in [360,1280]:
        page = browser.new_page(viewport={'width':width,'height':850},offline=True)
        errors = []
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(url+'#ly-thuyet/7/4')
        page.locator('.thFig button').nth(2).press('Enter')
        assert '3×1' in page.locator('.steps21').inner_text()
        result = page.evaluate(walk)
        assert result == [77,68,24], result
        page.locator('.steps21 a').click()
        page.locator('.deep21').wait_for(timeout=3000)
        assert page.url.endswith('#ly-thuyet/9/2') and not errors, errors
        print(width,result,'PASS')
        page.close()
    browser.close()
