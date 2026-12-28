"""Check compatibility, new example results and review navigation in the offline ZIP."""
import sys
from pathlib import Path
from zipfile import ZipFile
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT/'tools/audit'))
from extract import extract

site = ROOT/'dist-v17'
before = extract(ROOT/'dist-v16/index.html')
after = extract(site/'index.html')
for k, previous in before.items():
    if k in ('manualData','thBook'):
        for g, old in previous.items():
            assert after[k][g][:len(old)] == old
    else:
        assert after[k] == previous
with ZipFile(ROOT.parent/'INT3209-KPDL-1000-v17.zip') as z:
    assert len(z.namelist()) == 9 and not z.testzip()
    for name in z.namelist():
        assert z.read(name) == (site/name).read_bytes()
        if name != 'index.html':
            assert z.read(name) == (ROOT/name).read_bytes()

answers = [4*8-4-7-10, .2*8+.8*10, 120*12/30, (2+4+9)/3,
           20+60*1.4/2, 15*.5/1.5, (30*.8,30*.2,24/.6-24,100-30-40+24),
           (20*.5-20*.32)/100, .12/(.12+.06)]
expected = ['11','9,6','48','5','62','5','24, FN = 6, FP = 16, TN = 54','0,036','2/3']
assert answers == [11,9.6,48,5,62,5,(24,6,16,54),.036,2/3]
for i, result in enumerate(expected,1):
    assert result in after['manualData'][str(i)][-1]['result']

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page(viewport={'width':360,'height':800},offline=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    url = (site/'index.html').as_uri()
    for route, selector in [('#doc-hinh/24','.v17read select'),('#mo-phong','#sim17')]:
        page.goto('about:blank')
        page.goto(url+route)
        assert page.locator(selector).is_visible()
        if '24' in route:
            assert page.locator(selector).input_value() == '23'
    print(page.evaluate("""()=>{
      const assert=(value,label)=>{if(!value)throw Error(label)}
      let formulas=0
      for(const q of Q){
        const {L,M}=target17(q)
        const [g,n]=L.split('.')
        assert(thBook[g][n-1],L)
        if(M){
          const [a,b]=M.split('.')
          assert(manualData[a][b-1],M)
          formulas++
        }
        assert(links17(q).includes('Tự kiểm tra'),q.id)
      }
      theory(1,1)
      for(const v of ['nội suy phân vị','noi suy phan vi','quantile']){
        thSearch(v)
        assert($('thHits').innerText.includes('Nội suy phân vị'),v)
      }
      manual(1,0)
      for(const v of ['tìm số đo','tim so do','inverse mean']){
        manualSearch(v)
        assert($('manualHits').innerText.includes('Tìm số đo'),v)
      }
      start([Q[360]],false)
      s.items[0].ans='-987654'
      check()
      const snapshot=JSON.stringify(s)
      for(let i=0;i<3;i++){
        document.querySelectorAll('#why .review17 button')[i].click()
        assert(document.querySelector('article .review17 button'),i)
        document.querySelector('article .review17 button').click()
        assert(document.querySelector('#why'),i)
      }
      document.querySelectorAll('#nav button')[6].click()
      assert(location.hash==='#doc-hinh/1','visual')
      document.querySelectorAll('#nav button')[7].click()
      assert(location.hash==='#mo-phong','simulation')
      home()
      assert(!location.hash && JSON.stringify(s)===snapshot,'state')
      return {questions:Q.length,formulas}
    }"""))
    assert not errors, errors
    browser.close()
