"""Validate inline GIFs, deep links and keyboard navigation in the offline build."""
import base64
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageChops
from playwright.sync_api import expect, sync_playwright

SITE = (Path(__file__).resolve().parents[2]/'dist-v23/index.html').as_uri()


def check_gif(key, encoded):
    with Image.open(BytesIO(base64.b64decode(encoded[0]))) as gif, Image.open(
        BytesIO(base64.b64decode(encoded[1]))) as sheet:
        assert gif.format=='GIF' and gif.n_frames==16, key
        assert gif.size==(720,480) and sheet.size==(720,1920)
        ms=0
        for frame in range(16):
            gif.seek(frame)
            gif.load()
            ms+=gif.info['duration']
            if frame%4==3:
                assert ms==(frame//4+1)*4000
                y=480*(frame//4)
                still=sheet.crop((0,y,720,y+480)).convert('RGB')
                delta=ImageChops.difference(still,gif.convert('RGB'))
                # The in-browser encoder quantizes to 3 red, 3 green, 2 blue bits.
                assert all(high<=limit for (_,high),limit in zip(delta.getextrema(),(31,31,63))),key


def main():
    errors=[]
    with sync_playwright() as pw:
        b=pw.chromium.launch(channel='chrome')
        page=b.new_page(offline=True, reduced_motion='reduce',viewport={'width':320,'height':800})
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(5000)
        page.goto(SITE+'#minh-hoa')
        rows=page.evaluate('motionCatalog')
        ids=[row['id'] for row in rows]
        assert len(set(ids))==len(ids)
        assert set('eclat fpgrowth hmine dic lcm cart hunt c45 cn2 ripper forest nb svm pam dbscan optics em hcs cotrain tsvm graphssl sem'.split())<=set(ids)
        page.locator('.motionBrowse summary').press('Enter')
        page.locator('.motionBrowse input').fill('lan truyen nhan')
        page.locator('.motionResults a').press('Enter')
        expect(page.locator('[download]')).to_have_attribute('download','graphssl.gif')
        for i,row in enumerate(rows):
            key=row['id']
            page.evaluate("id=>location.hash='#minh-hoa/'+id",key)
            expect(page.locator('[download]')).to_have_attribute('download',key+'.gif')
            assert page.locator('.motionBrowse select').input_value()==key
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),key
            assert page.locator('.motionNotes button').count()==4
            pair=page.evaluate("""() => {
              const img=document.querySelector('.motionView img')
              const still=img.src.split(',')[1]
              document.querySelector('.motionControls .primary').click()
              return [img.src.split(',')[1],still]
            }""")
            check_gif(key,pair)
            if i%25==0:
                print('Checked',i+1,key,flush=True)
        for width in (390,920,1280):
            page.set_viewport_size({'width':width,'height':820})
            for key in ('tid','cart','dbscan','sem'):
                page.goto(SITE+'#minh-hoa/'+key)
                expect(page.locator('[download]')).to_have_attribute('download',key+'.gif')
                page.locator('.motionNotes button').last.press('Space')
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),key
        b.close()
        assert not errors,errors
        print(len(rows),'new lessons PASS')


if __name__=='__main__':
    main()
