"""Run from the repo root with python tests/regression/sim17.py."""
from pathlib import Path
import os, sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    executable = os.getenv("PLAYWRIGHT_CHROMIUM") or next(Path(os.getenv("LOCALAPPDATA", ".")).glob("ms-playwright/chromium-*/chrome-win64/chrome.exe"), None)
    browser = pw.chromium.launch(executable_path=executable)
    page = browser.new_page(viewport={"width":360,"height":800})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto((Path(sys.argv[1] if len(sys.argv)>1 else 'dist-v17') / 'index.html').resolve().as_uri())
    print(page.evaluate("""()=>{
        sim17();
        const root=document.querySelector('#sim17'), get=s=>root.querySelector(s);
        const act=k=>get('[data-act='+k+']');
        function select(key,j){
            const e=get('[data-key='+key+']');
            e.selectedIndex=j;
            e.dispatchEvent(new Event('change',{bubbles:true}));
        }
        let cases=0,steps=0;
        function check(){
            if(document.documentElement.scrollWidth>360) throw Error(root.innerText);
        }
        for(let m=0;m<get('select').length;m++){
            select('model',m);
            for(let d=0;d<3;d++){
                select('sample',d);
                check();
                if(!act('next').disabled)throw Error('missing prediction gate');
                act('guess').click();
                let n=0;
                while(!act('next').disabled){
                    if(++n>30)throw Error('step loop');
                    act('next').click();
                    check();
                }
                if(!get('.s17result'))throw Error('missing result');
                act('back').click();
                if(get('.s17result'))throw Error('back');
                select(root.querySelectorAll('select')[2].dataset.key,1);
                if(!act('next').disabled||!act('back').disabled) throw Error('stale state');
                act('guess').click();act('next').click();act('reset').click();
                if(!act('next').disabled||!act('back').disabled)throw Error('reset');
                cases++;steps+=n;
            }
        }
        return {cases,steps};
    }"""))
    assert not errors, errors
    browser.close()
