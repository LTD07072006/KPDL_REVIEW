"""Exercise the final practice routes offline and check text extracted from printed PDFs."""
from pathlib import Path
import re
import sys
import zipfile

import pymupdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
URL = (ROOT/'dist-v23/index.html').as_uri()+'#cuoi-ky'
errors = []


def navigate(route, selector):
    page.goto(URL+route)
    page.wait_for_selector(selector)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), route


def test_interactive():
    navigate('', '#config26')
    page.locator('[name=size]').first.fill('7')
    page.locator('#config26 button').first.click()
    page.wait_for_selector('#print26')
    assert page.locator('.f26q').count()==43
    navigate('/cap-toc/1', '#quiz26')
    assert page.locator('.f26q').count()==12
    page.fill('[name=r0]', '1/2')
    page.locator('#quiz26 button').click()
    assert page.locator('#err26').inner_text()
    page.evaluate("""()=>paper26(0,[3,4,5]).forEach((r,j)=>{
      const el=document.querySelectorAll('[name=r'+j+']')
      if(r.kind==='num')el[0].value=String(r.key.toFixed(3)).replace('.',',')
      else el[r.key].checked=true
    })""")
    page.locator('#quiz26 button').click()
    assert '12/12' in page.locator('h2').first.inner_text()
    page.click('#retry26')
    assert page.locator('#quiz26').is_visible()
    for g in range(1,5):
        for k in range(1,5):
            navigate(f'/dung-sai/{g}/{k}', '#quiz26')
            assert page.locator('.f26q').count()==10
            assert page.locator('input[type=radio]').count()==20
            page.locator('#quiz26 button').click()
            assert '0/10' in page.locator('h2').first.inner_text()
            assert page.locator('.f26why').count()==10
    print('PASS interactive', page.viewport_size,flush=True)


def test_print():
    cases=[(i,[11,16,20]) for i in range(1,9)]+[(4,[20,16,20])]
    for i,sizes in cases:
        spec='-'.join(map(str,sizes))
        total=sum(sizes)
        for view in ('de','phieu','dap-an','loi-giai'):
            navigate(f'/{view}/{i}/{spec}','#print26')
            assert page.locator('.f26why').count()==(total if view=='loi-giai' else 0)
            if view=='de':
                rows=page.evaluate('([i,sizes])=>paper26(i,sizes)', [i-1,sizes])
                blanks={'num':'..............','one':'A B C D','tf':'□ Đ □ S'}
                expected=[]
                for r in rows:
                    if r['kind']=='num':
                        expected.append(f"{r['key']:.6f}".rstrip('0').rstrip('.').replace('.',','))
                    elif r['kind']=='one':
                        expected.append('ABCD'[r['key']])
                    else:
                        expected.append(r['options'][r['key']])
            blob=page.pdf(prefer_css_page_size=True)
            with pymupdf.open(stream=blob,filetype='pdf') as pdf:
                text='\n'.join(p.get_text() for p in pdf)
                assert all(p.get_text().strip() for p in pdf)
                assert 'CK0'+str(i) in text
                if view in ('de','loi-giai'):
                    ids=re.findall(r'Câu\s+(\d+)\.',text)
                    assert list(map(int,ids))==list(range(1,total+1)),(i,view,ids)
                    if view=='loi-giai':
                        assert re.findall(r'(?m)^Đáp án\s+(\S+)',text)==expected
                else:
                    values=[blanks[r['kind']] for r in rows] if view=='phieu' else expected
                    wanted=[f'{j}. {v}' for j,v in enumerate(values,1)]
                    cells=page.locator('.f26sheet div').all_inner_texts()
                    assert [' '.join(x.split()) for x in cells]==wanted
                    printed=[' '.join(x.split()) for x in text.splitlines() if re.match(r'^\d+\.',x)]
                    assert printed==wanted,(i,view,printed)
                    assert len(pdf)==1
                if view in ('de','phieu'):
                    assert 'Đáp án' not in text and 'Lời giải' not in text
                if archive and spec=='11-16-20':
                    archive.writestr(f'{view}/CK0{i}.pdf',blob)
                print('PASS',i,view,len(pdf),flush=True)


archive=zipfile.ZipFile(sys.argv[1],'w',compression=zipfile.ZIP_DEFLATED) if len(sys.argv)>1 else None
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome')
        for width in [360,1280]:
            page=browser.new_page(viewport={'width':width,'height':850},offline=True)
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.set_default_timeout(8000)
            test_interactive()
            if width==1280:
                test_print()
            page.close()
        browser.close()
    assert not errors,errors
finally:
    if archive:
        archive.close()
