"""Check the actual extracted ZIP in an offline context, then swap V18/V20 at one URL."""
import hashlib
import re
import sys
import tempfile
from pathlib import Path
from zipfile import ZipFile
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(root/'tools/build'))
from build_v20 import base
target = sys.argv[1] if len(sys.argv)>1 else 'dist-v20'
archive=root.parent/f'INT3209-KPDL-1000-{target[5:]}.zip'


def check_files(site):
    with ZipFile(archive) as z:
        assert z.namelist()==base.PAGES and not z.testzip()
        z.extractall(site)
    assert base.extract(site/'index.html')==base.extract(root/'dist-v18/index.html')
    for file in site.iterdir():
        assert file.read_bytes()==(root/target/file.name).read_bytes()
        text=file.read_text(encoding='utf8')
        assert not re.search(r'file:///|[a-zA-Z]:\\Users\\|github_pat_|BEGIN PRIVATE KEY',text)
        for path in re.findall(r"""(?:href|src)=['"]((?:\./)?[\w.-]+\.html)['"]""",text):
            assert (site/path).is_file(),path
        if file.name!='index.html':
            original=(root/file.name).read_text(encoding='utf8')
            assert text==original.replace('href="./"','href="./index.html"').replace(
                "location.href='./'","location.href='./index.html'")
    print('ZIP',hashlib.sha256(archive.read_bytes()).hexdigest(),flush=True)


def papers(page,url):
    for num in range(1,11):
        page.goto('about:blank')
        page.goto(url+f'#dm{num:02}')
        page.locator('#fixedMark').click()
        page.locator('.fixed19 input.num').fill('2,5')
        page.locator('#fixedCell20').click()
        assert not page.locator('#fixedWhy,#fixedCheck').count()
        state=page.evaluate('[fixed19.state,document.querySelector("#fixedQuestion").innerText,[...document.querySelectorAll(".fixed19 .opt")].map(b=>b.innerText)]')
        assert state[0]['exam']==num and state[0]['marked'][0] and state[0]['answers'][0]=='2,5'
        page.reload()
        assert state==page.evaluate('[fixed19.state,document.querySelector("#fixedQuestion").innerText,[...document.querySelectorAll(".fixed19 .opt")].map(b=>b.innerText)]')
        result=page.evaluate("""()=>{
          const f=fixed19,call=f.action, questions=f.sets[f.state.exam-1].items.map(x=>(f.state.exam===1?f.original:Q)[x.id])
          for(const [i,q] of questions.entries()){
            call('go',i)
            if(document.documentElement.scrollWidth>innerWidth+1||$('fixedWhy'))throw Error('layout or leak '+i)
            if(q.o.length)q.a.forEach(a=>call('answer',a))
            else call('answer',String(q.a).replace('.',','))
          }
          call('submit')
          return $('fixedResult').textContent
        }""")
        assert result=='Điểm 70/70',result
    print('10 fixed exams, 550 question views, reload and full score PASS',flush=True)


def oral(page,url):
    page.goto('about:blank')
    page.goto(url+'#van-dap/1')
    for i in range(1,25):
        page.locator('.oral19 article h2').filter(has_text=re.compile('^'+str(i)+r'\.')).wait_for()
        page.evaluate("document.querySelectorAll('.oral19 details').forEach(x=>x.open=true)")
        page.locator('.oral19 input[value="1"]').check()
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        page.locator('.oral19 a[href^="#ly-thuyet/"]').click()
        page.locator('.return20').click()
        page.locator('.oral19 input:checked').wait_for()
        if i<24:
            page.get_by_text('Chuỗi tiếp',exact=True).click()
    page.reload()
    assert page.locator('#oralWeak19 a').count()==24
    assert page.evaluate('!s&&!db.history.length&&!study18.events.length')
    print('24 oral chains, weak list, source links, return, score isolation PASS',flush=True)


def two_tabs(browser,site):
    ctx=browser.new_context()
    url='https://audit.invalid/KPDL_REVIEW/index.html'
    ctx.route('**/*',lambda r:r.fulfill(path=site/'index.html',content_type='text/html; charset=utf-8')
              if r.request.url==url else r.abort())
    a,b=ctx.new_page(),ctx.new_page()
    if target!='dist-v23':
        for page,n in [(a,7),(b,10)]:
            page.goto(url+'#van-dap/'+str(n))
        for page in (a,b):
            page.locator('.oral19 input[value="1"]').check()
        for page in (a,b):
            page.reload()
            assert page.locator('#oralWeak19 a').count()==2
            assert page.locator('.oral19 input:checked').input_value()=='1'
    for page in (a,b):
        page.goto(url+'#dm02')
        page.locator('#fixedMark').wait_for()
    a.locator('.fixed19 input.num').fill('42')
    b.locator('#fixedMark').click()
    assert 'tab' in b.locator('#fixedError').inner_text()
    a.reload()
    assert a.locator('.fixed19 input.num').input_value()=='42'
    ctx.close()
    print('Two tabs: stale DM02 tab cannot replace draft PASS',flush=True)


def rollback(browser):
    ctx=browser.new_context()
    page=ctx.new_page()
    origin='https://audit.invalid/KPDL_REVIEW/index.html'
    version='dist-v18'
    page.route('**/*',lambda r:r.fulfill(path=root/version/'index.html',content_type='text/html; charset=utf-8')
               if r.request.url==origin else r.abort())
    page.goto(origin)
    page.evaluate("""()=>{
      start([Q[360]],false)
      s.items[0].ans='12,345'
      s.items[0].flag=true
      save()
      rateCard18(0,0,true)
    }""")
    state=page.evaluate("[s.items,study18]")
    for version in (target,'dist-v18',target):
        page.goto('about:blank')
        page.goto(origin+'#dm03' if version==target else origin)
        page.reload()
        actual=page.evaluate('[s.items,study18]')
        assert actual==state,(version,actual,state)
        if version==target:
            page.locator('#fixedMark').click()
            if target!='dist-v23':
                page.evaluate('oral19(0);oral19Rate(1,2)')
        else:
            assert page.evaluate("typeof fixed19==='undefined'")
            page.evaluate("room()")
            assert page.locator('#entry').input_value()=='12,345'
            page.evaluate('home()')
            updated=page.evaluate('[s.items,study18]')
            assert updated[0][0].get('ms18',0)>=state[0][0].get('ms18',0)
            state=updated
    assert page.evaluate("!fixed19.state.marked[0]")
    if target!="dist-v23":
        assert page.evaluate("oral19Scores[1]===2")
    ctx.close()
    print(f'V18 -> {target} -> V18 -> {target} same origin synthetic storage PASS')


with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
    site=Path(temp)
    check_files(site)
    browser=pw.chromium.launch(channel='chrome')
    page=browser.new_page(offline=True,viewport={'width':360,'height':800})
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    url=(site/'index.html').as_uri()
    papers(page,url)
    if target=="dist-v23":
        assert page.evaluate("typeof oral19==='undefined'")
        assert "van-dap" not in (site/"index.html").read_text(encoding="utf8")
    else:
        oral(page,url)
    assert not errors,errors
    two_tabs(browser,site)
    rollback(browser)
    browser.close()
