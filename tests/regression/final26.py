"""Exercise the final practice routes offline, online full-paper mode, isolation, and A4 PDFs."""
from pathlib import Path
import json
import re
import sys
import zipfile

import pymupdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
URL = (ROOT / 'dist-v23/index.html').as_uri() + '#cuoi-ky'
HOME_URL = (ROOT / 'dist-v23/index.html').as_uri()
errors = []

LEGACY_KEYS = [
    'int3209.quiz.v18',
    'int3209.fixed19.five.1',
    'int3209.study.v18',
    'int3209.sprint.v23',
]


def navigate(page, route, selector):
    page.goto(URL + route)
    page.wait_for_selector(selector)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), (route, page.viewport_size)


def test_home(page):
    page.goto(HOME_URL)
    page.wait_for_selector('.homeActions')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), ('home', page.viewport_size)
    first = page.locator('.hero .homeActions > *').first
    assert first.get_attribute('href') == '#cuoi-ky'
    assert 'primary' in (first.get_attribute('class') or '')
    assert first.inner_text().strip() == 'Thi cuối kỳ'
    second = page.locator('.hero .homeActions > *').nth(1)
    assert second.inner_text().strip() in ('Bắt đầu thi thử', 'Tiếp tục làm bài')
    assert '192 câu Đúng/Sai' in page.locator('.hero p').inner_text()
    more_btn = page.get_by_role('button', name='Thêm lựa chọn', exact=True)
    more_btn.click()
    more_text = page.locator('#homeMore').inner_text()
    assert 'Ôn nhanh lỗi yếu' in more_text and 'Ôn cấp tốc' not in more_text
    assert 'Bộ đề cũ DM01–DM10 (có chọn nhiều)' in more_text
    more_btn.click()
    print('PASS home hero', page.viewport_size, flush=True)


def test_navigation(page):
    page.goto(HOME_URL)
    page.wait_for_selector('#nav .more20')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), ('nav-closed', page.viewport_size)
    primary_labels = page.locator('#nav > button').all_inner_texts()
    assert primary_labels == [
        'Tổng quan', 'Thi cuối kỳ', 'Lý thuyết', 'Bài tập mẫu',
        'GIF minh họa', 'Ngân hàng', 'Sổ lỗi sai',
    ], primary_labels
    summary = page.locator('#nav .more20 > summary')
    assert summary.inner_text().strip() == 'Luyện mở rộng'
    if page.viewport_size['width'] >= 1200:
        tops = page.evaluate("""() => {
          const items = [...document.querySelectorAll('#nav > button, #nav > .more20 > summary')]
          return items.map(el => Math.round(el.getBoundingClientRect().top))
        }""")
        assert max(tops) - min(tops) <= 6, ('nav wrapped on desktop', tops)
    summary.click()
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), ('nav-open', page.viewport_size)
    groups = page.evaluate("""() => [...document.querySelectorAll('#nav .moreGroup27')].map(g => ({
      title: g.querySelector('b').textContent.trim(),
      items: [...g.querySelectorAll('button')].map(b => b.textContent.trim()),
    }))""")
    assert groups == [
        {
            'title': 'Luyện nâng cao & Trực quan',
            'items': [
                'Ôn trọng tâm', 'Luyện chuyên sâu', 'Ôn nhanh lỗi yếu',
                'Kỹ năng tính toán', 'Mô phỏng tương tác', 'Đọc hình & biểu đồ', 'Thẻ học',
            ],
        },
        {
            'title': 'Bộ đề cũ & Theo dõi',
            'items': [
                'Đề cũ DM01–DM10 (chọn nhiều)', 'Lịch sử đề cũ',
                'Thống kê cá nhân', 'Lịch ôn',
            ],
        },
    ], groups
    nav_text = page.locator('#nav').inner_text()
    assert 'Ôn cấp tốc' not in nav_text
    assert 'GIF minh họa' in nav_text and 'Mô phỏng tương tác' in nav_text
    assert 'hasOn' not in (page.locator('#nav .more20').get_attribute('class') or '')
    for route, label in [
        ('#trong-tam', 'Ôn trọng tâm'),
        ('#chuyen-sau', 'Luyện chuyên sâu'),
        ('#cap-toc', 'Ôn nhanh lỗi yếu'),
        ('#ky-nang', 'Kỹ năng tính toán'),
        ('#phong-thi', 'Đề cũ DM01–DM10 (chọn nhiều)'),
    ]:
        page.goto(HOME_URL + route)
        page.wait_for_selector('#nav .more20.hasOn')
        assert page.locator('#nav .more20 .on').text_content().strip() == label
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), (route, page.viewport_size)
    page.goto(HOME_URL)
    page.wait_for_selector('#nav > button.on')
    assert page.locator('#nav > button.on').inner_text().strip() == 'Tổng quan'
    assert 'hasOn' not in (page.locator('#nav .more20').get_attribute('class') or '')
    print('PASS navigation', page.viewport_size, flush=True)


def test_interactive(page):
    navigate(page, '', '#config26')
    assert page.locator('#startOnline26').is_visible()
    assert page.locator('#openPrint26').is_visible()
    assert 'chưa phải quy định thi chính thức' in page.locator('#config26').inner_text()
    page.locator('[name=size]').first.fill('7')
    page.locator('#openPrint26').click()
    page.wait_for_selector('#print26')
    assert page.locator('.f26q').count() == 50
    assert page.locator('.f26tools a[href="#cuoi-ky/lam/1/7-19-24"]').is_visible()

    navigate(page, '/cap-toc/1', '#quiz26')
    assert page.locator('.f26q').count() == 12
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

    for g in range(1, 6):
        want = 8 if g == 5 else 10
        for k in range(1, 5):
            navigate(page, f'/dung-sai/{g}/{k}', '#quiz26')
            assert page.locator('.f26q').count() == want
            assert page.locator('input[type=radio]').count() == want * 2
            page.locator('#quiz26 button').click()
            assert f'0/{want}' in page.locator('h2').first.inner_text()
            assert page.locator('.f26why').count() == want
    print('PASS interactive', page.viewport_size, flush=True)


def test_online_full_paper(page):
    # Seed legacy sentinel keys to prove strict byte-for-byte isolation.
    legacy_before = page.evaluate("""keys => {
      localStorage.clear()
      const snap = {}
      keys.forEach((k, idx) => {
        const val = JSON.stringify({sentinel: idx, keep: 'legacy-' + k})
        localStorage.setItem(k, val)
        snap[k] = val
      })
      return snap
    }""", LEGACY_KEYS)

    # Start CK01 online via #config26 with 60 minutes.
    navigate(page, '', '#config26')
    page.select_option('[name=code]', '1')
    page.select_option('[name=mins]', '60')
    page.click('#startOnline26')
    page.wait_for_selector('#lamBar26')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), ('lam/1', page.viewport_size)
    assert page.locator('.f26q').count() == 54
    assert page.locator('.f26why').count() == 0
    assert 'Đáp án' not in page.locator('#final26').inner_text()
    assert re.match(r'^\d{2}:\d{2}$', page.locator('#timer26').inner_text().strip())
    assert page.locator('#prog26').inner_text().strip() == 'Đã làm 0/54'

    # Toggle flag button and verify palette state.
    page.locator('[data-flag="0"]').click()
    assert page.locator('[data-flag="0"]').get_attribute('aria-pressed') == 'true'
    assert 'flag' in (page.locator('[data-go="0"]').get_attribute('class') or '')
    assert '★' in page.locator('[data-go="0"]').inner_text()

    # Invalid numeric input stops manual submit and focuses the field.
    page.fill('[name=r0]', '1/2')
    page.click('#submitBtn26')
    assert 'Câu 1' in page.locator('#err26').inner_text()
    assert page.evaluate('document.activeElement && document.activeElement.name === "r0"')

    # Valid answers with boundary precision + comma/dot + intentional errors + blanks.
    # For paper 0 (CK01), indices 0..10 are num, 11..29 are one, 30..53 are tf.
    plan = page.evaluate("""() => {
      const rows = paper26(0, [11, 19, 24])
      let expectNum = 0, expectOne = 0, expectTf = 0
      rows.forEach((r, j) => {
        const els = document.querySelectorAll('[name=r' + j + ']')
        if (r.kind === 'num') {
          if (j === 0) { els[0].value = String(r.key + 0.0005).replace('.', ','); expectNum++ }
          else if (j === 1) { els[0].value = String(r.key - 0.0005); expectNum++ }
          else if (j === 2) { els[0].value = String(r.key + 0.00051).replace('.', ',') }
          else if (j === 3) { els[0].value = String(r.key - 0.00051) }
          else if (j === 4) { els[0].value = '' }
          else { els[0].value = String(r.key).replace('.', j % 2 ? ',' : '.'); expectNum++ }
        } else if (r.kind === 'one') {
          if (j < 25) { els[r.key].checked = true; expectOne++ }
          else if (j === 25) { els[(r.key + 1) % 4].checked = true }
          // j 26..29 left blank
        } else {
          if (j < 45) { els[r.key].checked = true; expectTf++ }
          else if (j === 45) { els[1 - r.key].checked = true }
          // j 46..53 left blank
        }
      })
      return {expectNum, expectOne, expectTf, total: expectNum + expectOne + expectTf}
    }""")
    page.locator('[name=r0]').dispatch_event('input')
    assert page.locator('#prog26').inner_text().strip() == 'Đã làm 41/54'

    # Inline confirmation for remaining blank questions (no window.confirm).
    page.click('#submitBtn26')
    assert page.locator('#confirm26').is_visible()
    assert '13 câu chưa trả lời' in page.locator('#confirmText26').inner_text()
    page.click('#confirmNo26')
    assert not page.locator('#confirm26').is_visible()
    page.click('#submitBtn26')
    page.click('#confirmYes26')

    page.wait_for_selector('#fltWrong26')
    assert f"Kết quả · {plan['total']}/54" in page.locator('h2').first.inner_text()
    summary_text = page.locator('.f26summary').inner_text()
    assert f"{plan['expectNum']}/11" in summary_text
    assert f"{plan['expectOne']}/19" in summary_text
    assert f"{plan['expectTf']}/24" in summary_text
    assert page.locator('.f26why').count() == 54

    # Filter wrong & blank only, then toggle back.
    expected_wrong = 54 - plan['total']
    page.click('#fltWrong26')
    assert page.locator('.f26q[data-ok]:not([hidden])').count() == expected_wrong
    page.click('#fltAll26')
    assert page.locator('.f26q[data-ok]:not([hidden])').count() == 54

    # Check dedicated storage and byte-for-byte legacy isolation.
    storage = page.evaluate("""keys => {
      const legacy = {}
      keys.forEach(k => { legacy[k] = localStorage.getItem(k) })
      return {
        legacy,
        hist: JSON.parse(localStorage.getItem('int3209.final27.history') || '[]'),
        wrong: JSON.parse(localStorage.getItem('int3209.final27.wrong') || '[]'),
      }
    }""", LEGACY_KEYS)
    assert storage['legacy'] == legacy_before, 'LEGACY STORAGE MUTATED!'
    assert len(storage['hist']) == 1 and storage['hist'][0]['score'] == plan['total']
    assert len(storage['wrong']) == expected_wrong

    # Verify history card & wrong-item review & clear actions on #cuoi-ky.
    navigate(page, '', '#history26')
    assert 'CK01' in page.locator('#history26').inner_text()
    assert f'Ôn lại {expected_wrong} câu sai' in page.locator('#retryWrong26').inner_text()
    page.click('#retryWrong26')
    page.wait_for_selector('#quiz26')
    assert page.locator('.f26q').count() == expected_wrong
    navigate(page, '', '#history26')
    page.click('#clearWrong26')
    assert page.locator('#retryWrong26').count() == 0
    page.click('#clearHist26')
    assert 'Chưa có lượt làm trực tuyến' in page.locator('#history26').inner_text()
    assert page.evaluate("keys => Object.fromEntries(keys.map(k => [k, localStorage.getItem(k)]))", LEGACY_KEYS) == legacy_before
    print('PASS online full paper + isolation', page.viewport_size, plan, flush=True)


def test_timer_and_cleanup(browser):
    ctx = browser.new_context(viewport={'width': 1280, 'height': 850}, offline=True)
    page = ctx.new_page()
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(8000)
    page.clock.install()
    page.add_init_script("""
      window.__timerStats = {sets: 0, clears: 0, active: new Set()}
      const origSet = window.setInterval.bind(window)
      const origClear = window.clearInterval.bind(window)
      window.setInterval = (...args) => {
        const id = origSet(...args)
        window.__timerStats.sets++
        window.__timerStats.active.add(id)
        return id
      }
      window.clearInterval = (id) => {
        window.__timerStats.clears++
        window.__timerStats.active.delete(id)
        return origClear(id)
      }
    """)
    page.goto(URL + '/lam/1')
    page.wait_for_selector('#lamBar26')
    tid = page.evaluate('final27Timer')
    assert tid is not None and page.evaluate('id => window.__timerStats.active.has(id)', tid)
    base_active = page.evaluate('window.__timerStats.active.size') - 1

    # Leaving via hashchange must clear the interval immediately.
    page.evaluate("location.hash = '#cuoi-ky'")
    page.wait_for_selector('#config26')
    assert page.evaluate('final27Timer') is None
    assert page.evaluate('window.__timerStats.active.size') == base_active

    # Re-enter, type invalid syntax in r0, fast-forward to <=5 min warning and timeout auto-submit.
    page.click('#startOnline26')
    page.wait_for_selector('#lamBar26')
    assert page.evaluate('window.__timerStats.active.size') == base_active + 1
    page.fill('[name=r0]', '1/2')
    page.clock.fast_forward(56 * 60 * 1000)
    assert page.locator('#timerWarn26').is_visible()
    assert 'Sắp hết giờ' in page.locator('#timerWarn26').inner_text()
    assert page.locator('#timer26').inner_text().strip() == '04:00'
    page.clock.fast_forward(5 * 60 * 1000)
    page.wait_for_selector('#fltWrong26')
    assert page.evaluate('final27Timer') is None
    assert page.evaluate('window.__timerStats.active.size') == base_active
    assert 'tự động nộp bài khi hết giờ' in page.locator('#final26').inner_text()
    assert 'Lỗi định dạng' in page.locator('#final26').inner_text()
    hist = page.evaluate("JSON.parse(localStorage.getItem('int3209.final27.history') || '[]')")
    assert hist and hist[0]['auto'] is True
    ctx.close()
    print('PASS timer warning, auto-submit, and clearInterval cleanup', flush=True)


def test_print(page):
    cases = [(i, [11, 19, 24]) for i in range(1, 9)] + [(4, [20, 19, 24])]
    for i, sizes in cases:
        spec = '-'.join(map(str, sizes))
        total = sum(sizes)
        for view in ('de', 'phieu', 'dap-an', 'loi-giai'):
            navigate(page, f'/{view}/{i}/{spec}', '#print26')
            assert page.locator('.f26why').count() == (total if view == 'loi-giai' else 0)
            if view == 'de':
                rows = page.evaluate('([i,sizes])=>paper26(i,sizes)', [i - 1, sizes])
                blanks = {'num': '..............', 'one': 'A B C D', 'tf': '□ Đ □ S'}
                expected = []
                for r in rows:
                    if r['kind'] == 'num':
                        expected.append(f"{r['key']:.6f}".rstrip('0').rstrip('.').replace('.', ','))
                    elif r['kind'] == 'one':
                        expected.append('ABCD'[r['key']])
                    else:
                        expected.append(r['options'][r['key']])
            blob = page.pdf(prefer_css_page_size=True)
            with pymupdf.open(stream=blob, filetype='pdf') as pdf:
                text = '\n'.join(p.get_text() for p in pdf)
                assert all(p.get_text().strip() for p in pdf)
                assert 'CK0' + str(i) in text
                if view in ('de', 'loi-giai'):
                    ids = re.findall(r'Câu\s+(\d+)\.', text)
                    assert list(map(int, ids)) == list(range(1, total + 1)), (i, view, ids)
                    if view == 'loi-giai':
                        assert re.findall(r'(?m)^Đáp án\s+(\S+)', text) == expected
                else:
                    values = [blanks[r['kind']] for r in rows] if view == 'phieu' else expected
                    wanted = [f'{j}. {v}' for j, v in enumerate(values, 1)]
                    cells = page.locator('.f26sheet div').all_inner_texts()
                    assert [' '.join(x.split()) for x in cells] == wanted
                    printed = [' '.join(x.split()) for x in text.splitlines() if re.match(r'^\d+\.', x)]
                    assert printed == wanted, (i, view, printed)
                    assert len(pdf) == 1, (i, view, len(pdf))
                if view in ('de', 'phieu'):
                    assert 'Đáp án' not in text and 'Lời giải' not in text
                if archive and spec == '11-19-24':
                    archive.writestr(f'{view}/CK0{i}.pdf', blob)
                print('PASS', i, view, len(pdf), flush=True)


archive = zipfile.ZipFile(sys.argv[1], 'w', compression=zipfile.ZIP_DEFLATED) if len(sys.argv) > 1 else None
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        for width in [360, 1280]:
            page = browser.new_page(viewport={'width': width, 'height': 850}, offline=True)
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.set_default_timeout(8000)
            test_home(page)
            test_navigation(page)
            test_interactive(page)
            test_online_full_paper(page)
            if width == 1280:
                test_print(page)
            page.close()
        test_timer_and_cleanup(browser)
        browser.close()
    assert not errors, errors
finally:
    if archive:
        archive.close()
