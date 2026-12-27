"""Build guardrails and migration on the same synthetic origin."""
import json,sys,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.dont_write_bytecode=True
root=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(root/'tools/build'))
import build_v16 as b

def test_build():
    with tempfile.TemporaryDirectory() as d:
        site=Path(d)/'site'
        assert not b.build(site,True)
        assert all((site/n).read_bytes()==(root/n).read_bytes() for n in b.PAGES)
        b.build(site)
        saved=(site/'index.html').read_bytes()
        b.build(site)
        assert (site/'index.html').read_bytes()==saved
        original=b.PATCH
        try:
            b.PATCH=Path(d)
            m=json.loads((original/'manifest.json').read_bytes())
            c=json.loads((original/m['changes'][0]).read_bytes())
            c['before']['q']='drift'
            (b.PATCH/'manifest.json').write_text(json.dumps(dict(m,changes=['stale.json'])))
            (b.PATCH/'stale.json').write_text(json.dumps(c))
            try:
                b.build(site)
                raise AssertionError('Accepted stale patch')
            except ValueError as exc:
                assert 'Stale' in str(exc)
        finally:
            b.PATCH=original
        b.build(site,True)
        assert (site/'index.html').read_bytes()==(root/'index.html').read_bytes()

def test_migration():
    with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
        b.build(Path(tmp))
        browser=pw.chromium.launch(channel='chrome')
        for case in ('draft','submitted','missing'):
            page=browser.new_page()
            old=root/'index.html'
            page.route('**/*',lambda route:route.fulfill(path=old,content_type='text/html; charset=utf-8'))
            page.goto('https://offline.invalid/index.html')
            legacy=page.evaluate("""which=>{
              start([Q[287],Q[466],Q[19],Q[360]],false)
              const [a,b,c,d]=s.items
              a.ans=[0,1,3];a.ok=true;b.ans='4';b.ok=true
              c.order=[3,2,1,0];c.ans=[2];c.flag=true;d.ans='7,4'
              db.log={287:true,466:false,19:false,360:true}
              if(which==='submitted')submit()
              if(which==='missing'){delete db.history;delete db.log;delete c.order;delete s.pos}
              save();return localStorage.getItem(key)
            }""",case)
            old=Path(tmp)/'index.html'
            page.reload()
            assert page.evaluate("localStorage.getItem('int3209.quiz.dm07')")==legacy
            assert page.evaluate("key==='int3209.quiz.v16' && !('287' in db.log) && !('466' in db.log)")
            if case=='submitted':
                assert page.evaluate("!s && db.history[0].previousContent && db.history[0].score===JSON.parse(localStorage.getItem('int3209.quiz.dm07')).history[0].score")
                page.evaluate('historyView()')
                assert 'Điểm bản cũ' in page.locator('body').inner_text()
                page.evaluate('replay(0,false)')
                assert page.evaluate("s.items.every(x=>!filled(x))")
            else:
                assert page.evaluate("""s.pos===0 && s.items[0].redo && !filled(s.items[0]) &&
                  s.items[1].ans==='' && s.items[1].ok===undefined &&
                  s.items[2].ans[0]===2 && s.items[2].flag && s.items[3].ans==='7,4'""")
                if case=='draft':
                    assert page.evaluate("s.items[2].order.join('')==='3210' && wrong().map(q=>q.id).join()==='19'")
                page.evaluate("s.items[1].ans='3';grade(s.items[1]);save()")
                page.reload()
                assert page.evaluate("s.items[1].ok && !s.items[1].redo && db.log[466]")
            page.close()
        browser.close()

if __name__=='__main__':
    test_build()
    test_migration()
    print('PASS noop, repeat build, stale patch, rollback, V14 draft/submitted/missing')
