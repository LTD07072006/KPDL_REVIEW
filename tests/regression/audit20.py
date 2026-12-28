"""python -B tests/regression/audit20.py SITE. No server, network or real profile."""
import hashlib
import json
import os
from pathlib import Path
import random
import sys
from time import perf_counter

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
SITE = Path(sys.argv[1]).resolve()
INDEX = (SITE / 'index.html').as_uri()
PREFIX = 'http://audit.invalid/study/sub/'
PAGES = 'index dm01 bo-cu bo-02 bo-03 bo-08 bo-09 bo-10 ly-thuyet'.split()
failures = []


def verify(ok, issue):
    if not ok:
        failures.append(issue)


def sample():
    def bank(path):
        text = path.read_text(encoding='utf-8')
        return json.JSONDecoder().raw_decode(text.split('const [Q,T,S,files]=', 1)[1])[0][0]

    old = bank(ROOT / 'dist-v18/index.html')
    questions = bank(SITE / 'index.html')
    rng = random.Random(3209)
    pool = [q for q in questions if q == old[q['id']]]
    chosen = [rng.choice([q for q in pool if q['t'] == t]) for t in range(16)]
    actual = [(q['id']+1, q['a']) for q in chosen]
    verify(actual == [(20,[0,2,3]), (627,[0]), (320,[0,1,3]), (687,[0]), (395,8),
                      (742,[0,2,3]), (765,[0,2]), (290,[3]), (808,[0]), (540,[0]),
                      (547,[0]), (233,[0]), (473,3), (279,[0]), (291,[0]), (301,[0])],
           'sample differs from independently reviewed set')
    print('unchanged', len(pool), 'seed 3209', actual, flush=True)


def tab_to(p, target):
    for _ in range(100):
        if target.evaluate("el => el === document.activeElement"):
            verify(target.evaluate("""el => {
              const s=getComputedStyle(el)
              return el.matches(':focus-visible') && (s.outlineStyle!='none' || s.boxShadow!='none')
            }"""), 'no focus ring ' + str(target))
            return
        p.keyboard.press('Tab')
    raise AssertionError('unreachable ' + str(target))


def button(p, name):
    return p.get_by_role('button', name=name, exact=True).first


def timed(p, act, selector):
    start = perf_counter()
    act()
    p.locator(selector).first.wait_for(state='visible')
    p.evaluate('() => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))')
    return round((perf_counter()-start)*1000, 1)


def layout(p, label):
    size = p.evaluate('[innerWidth, document.documentElement.scrollWidth]')
    verify(size[1] <= size[0]+1, f'{label} overflow {size}')
    verify('�' not in p.locator('body').inner_text(), label+' broken encoding')


def keyboard_exam(p, ms):
    tab_to(p, button(p, 'Bắt đầu thi thử'))
    p.keyboard.press('Enter')
    tab_to(p, p.locator('#entry'))
    p.keyboard.type('123')
    tab_to(p, button(p, 'Câu sau'))
    first = p.locator('.tag').first.inner_text()
    ms['switch'] = timed(p, lambda: p.keyboard.press('Enter'), '#entry')
    verify(first != p.locator('.tag').first.inner_text(), 'question unchanged')
    tab_to(p, p.locator('aside button[onclick="finish()"]'))
    p.keyboard.press('Enter')
    tab_to(p, p.locator('#yes'))
    p.keyboard.press('Enter')
    score = p.locator('.score').inner_text()
    verify('/ 70' in score, 'exam submission')
    layout(p, 'score')


def flow(p):
    ms = {}
    ms['open'] = timed(p, lambda: p.goto(INDEX), 'h1')
    layout(p, 'home')
    keyboard_exam(p, ms)
    button(p, 'Ngân hàng').click()
    count = p.locator('#list b').first
    verify(count.inner_text() == '1000 câu', 'initial count')
    query = p.get_by_placeholder('Từ khóa', exact=False)
    ms['filter'] = timed(p, lambda: query.fill('khoang cach'), '#list .topic')
    found = count.inner_text()
    query.fill('khoảng cách')
    verify(found == count.inner_text() and 0 < int(found.split()[0]) < 1000, 'accent search')
    layout(p, 'bank')
    query.fill('#894')
    p.locator('#list .topic').click()
    table = p.locator('table').first.evaluate("""el => {
      const box = el.closest('.scroll') || el.parentElement
      box.scrollLeft = 100
      return [box.scrollWidth, box.clientWidth, box.scrollLeft, !!(el.caption?.innerText.trim()
        || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')
        || el.closest('figure')?.querySelector('figcaption'))]
    }""")
    verify(table[3], 'table #894 lacks caption')
    verify(table[0] <= table[1] or table[2] > 0, 'table not scrollable')
    layout(p, 'table')
    p.locator('#entry').fill('123')
    p.reload()
    if not p.locator('#entry').count():
        p.locator('button[onclick="play()"]').first.click()
    verify(p.locator('#entry').input_value() == '123', 'lost draft')
    button(p, 'Kiểm tra').click()
    verify('Chưa đúng' in p.locator('#why').inner_text(), 'missing text feedback')
    layout(p, 'solution')
    button(p, 'Ôn tập lý thuyết').click()
    ms['gallery'] = timed(p, button(p, 'Luyện đọc hình').click, '.thGallery svg')
    layout(p, 'gallery')
    print('ms', ms, 'filter', found, 'table', table, 'svg', p.locator('.thGallery svg').count(), flush=True)
    for name in PAGES[1:]:
        p.goto((SITE / (name + '.html')).as_uri())
        verify(len(p.locator('body').inner_text()) > 80, name)
        layout(p, name)
    for route, selector in [('#ly-thuyet/2/2', '.thRead'), ('#huong-dan/9/3', '.mformula')]:
        p.goto('about:blank')
        p.goto(INDEX + route)
        p.locator(selector).first.wait_for()
        verify(p.url == INDEX + route, 'deep link '+route)
        layout(p, route)
    button(p, 'Ôn tập lý thuyết').click()
    p.locator('.thRead').first.wait_for()
    p.go_back()
    verify(p.url == INDEX + '#huong-dan/9/3' and p.locator('.mformula').count(), 'Back manual')


def subpath(p):
    files = {PREFIX + n + '.html': SITE / (n + '.html') for n in PAGES}

    def serve(route):
        if route.request.url in files:
            route.fulfill(path=files[route.request.url], content_type='text/html; charset=utf-8')
        else:
            failures.append('unexpected URL '+route.request.url)
            route.abort()

    p.route('**/*', serve)
    p.goto(PREFIX + 'index.html#ly-thuyet/1/1/test')
    p.locator('#thTask').wait_for()
    button(p, 'Tổng quan').click()
    p.locator('a[href$="dm01.html"]').first.click()
    verify(p.url == PREFIX+'dm01.html' and len(p.locator('body').inner_text()) > 80, 'DM01 subpath')
    p.go_back()
    p.locator('#nav').wait_for()


def storage(p, blocked):
    p.add_init_script("""Object.defineProperty(window,'localStorage',{get(){
        throw new DOMException('blocked','SecurityError')}})""" if blocked else
        """localStorage.setItem('int3209.quiz.v18', '{"log":{"0":true}}')""")
    p.goto(INDEX)
    button(p,'Bắt đầu thi thử').click()
    p.locator('#entry').fill('42')
    button(p,'Câu sau').click()
    button(p,'Trước').click()
    verify(p.locator('#entry').input_value() == '42', 'in-memory draft')
    if blocked:
        verify('chặn' in p.locator('#foot').inner_text(), 'storage warning')


def blocked_storage(p):
    storage(p, True)


def incomplete_storage(p):
    storage(p, False)


def run(browser, width, test, scale=1):
    name = f'{test.__name__} {width}px @{scale}x'
    ctx = browser.new_context(offline=test != subpath, viewport={'width':width,'height':900//scale},
                              device_scale_factor=scale)
    p = ctx.new_page()
    p.set_default_timeout(7000)
    p.on('pageerror', lambda e: failures.append(name+' '+str(e)))
    p.on('requestfailed', lambda r: failures.append(name+' '+r.url))
    before = len(failures)
    try:
        test(p)
    except Exception as exc:
        failures.append(str(exc)[:420])
    finally:
        ctx.close()
    print(name, failures[before:] or 'PASS', flush=True)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    print('index SHA256', hashlib.sha256((SITE/'index.html').read_bytes()).hexdigest())
    sample()
    with sync_playwright() as pw:
        exe = os.getenv('PLAYWRIGHT_CHROMIUM')
        options = {'executable_path':exe} if exe else {'channel':'chrome'} if os.name == 'nt' else {}
        browser = pw.chromium.launch(**options)
        print(browser.version, flush=True)
        for width in (360,390,768,1440):
            run(browser, width, flow)
        run(browser, 720, flow, 2)  # 1440x900 at 200% equivalent CSS viewport
        run(browser, 390, subpath)
        run(browser, 390, blocked_storage)
        run(browser, 390, incomplete_storage)
        browser.close()
    print('ISSUES' if failures else 'PASS', len(failures))
    sys.exit(bool(failures))
