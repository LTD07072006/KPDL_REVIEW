"""Exercise the actual offline routes, controls and scoring of V22."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[2]/(sys.argv[1] if len(sys.argv)>1 else 'dist-v22')/'index.html').as_uri()
walk = """() => {
 const pick=s=>document.querySelector(s)
 const check=(ok,reason)=>{if(!ok) throw Error(location.hash+' '+reason)}
 const open=path=>{
   history.replaceState(null,'','#trong-tam/'+path)
   route20()
   check(document.documentElement.scrollWidth<=innerWidth+1,'overflow')
 }
 let traps=0, steps=0
 for(const c of chapters22){
   open('chuong/'+c.g)
   check(document.querySelectorAll('.points22 li').length===c.points.length,'points')
   open('bay/'+c.g)
   for(const [i,b] of [...document.querySelectorAll('.trap22')].entries()){
     const response=b.querySelector('[role=status]')
     check(!response.textContent,'premature feedback')
     b.querySelectorAll('button')[c.traps[i].correct?0:1].click()
     check(response.textContent.includes(c.traps[i].why)&&response.textContent.includes('Chính xác'),'feedback')
     traps++
   }
   pick('#retry22').click()
   check(!pick('.trap22 [role=status]').textContent,'retry')
 }
 for(const [j,s] of [...setsA22,...setsB22].entries()){
   open('dang/'+(j+1))
   check(pick('.points22').innerText.includes(s.make(0,false).steps[0][0]),'example')
   for(const mode of [0,1]){
     const path='tap/'+(j+1)+'/'+mode+'/19'
     open(path)
     const row=s.make(19,!!mode)
     check(pick('.lead22').innerText.includes(row.given),'prompt')
     for(const [i,step] of row.steps.entries()){
       check(!pick('#feedback22').textContent && !pick('#help22').textContent,'leak')
       check(pick('#form22 label').innerText.includes(step[0]),'label')
       pick('#value22').value=step[1].toFixed(3).replace('.',',')
       pick('#form22').requestSubmit()
       check(pick('#feedback22').innerText.includes(step[3]),'explanation '+i)
       check(document.documentElement.scrollWidth<=innerWidth+1,'step overflow')
       pick('#next22').click()
       steps++
     }
     check(pick('#work22').innerText.includes('gợi ý '+row.steps.length+'/'+row.steps.length),'scoring')
     open(path)
     check(!pick('#value22'),'resume')
     pick('#reset22').click()
   }
 }
 return {traps,steps}
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    for width in [360,1280]:
        page=browser.new_page(viewport={'width':width,'height':820},offline=True)
        page.set_default_timeout(5000)
        errors=[]
        page.on('pageerror',lambda error: errors.append(str(error)))
        page.goto(url)
        page.get_by_role('button',name='Ôn trọng tâm',exact=True).click()
        page.locator('#node22-1').wait_for()
        assert page.locator('.grid22 article').count()==11
        page.locator('.bar22 a').last.click()
        page.locator('.grid22 a[href="#trong-tam/tap/1/0/1"]').click()
        value=page.locator('#value22')
        for raw in ['1/0','-999']:
            value.fill(raw)
            value.press('Enter')
            assert not page.locator('#next22').is_visible()
        value.fill('72')
        page.reload()
        assert value.input_value()=='72'
        page.locator('#hint22').click()
        page.locator('#show22').click()
        page.locator('#next22').click()
        assert 'gợi ý 0/3' in page.locator('#work22').inner_text()
        print(width,page.evaluate(walk),flush=True)
        assert not errors,errors
        page.close()
    browser.close()
