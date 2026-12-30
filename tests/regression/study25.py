"""P42–P45 integration against the offline release."""
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[2]/'dist-v23/index.html').as_uri()+'#chuyen-sau'
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    for width in (360, 1280):
        page = browser.new_page(viewport=dict(width=width, height=840))
        errors = []
        page.on('pageerror', lambda exc: errors.append(str(exc)))
        page.goto(url)
        page.set_default_timeout(4000)
        assert page.locator('details.card').count() == 15
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        for i in range(15):
            box = page.locator('details.card').nth(i)
            box.locator('summary').first.click()
            assert box.locator('li').count() >= 3
            assert box.locator('a').get_attribute('href').startswith('#bai-tap/')
        page.get_by_role('button', name='Naive Bayes', exact=True).click()
        assert page.locator('[data-key=model]').input_value()=='8'
        page.goto(url)
        page.evaluate('extraBank(4)')
        assert page.evaluate('pool.length===300&&pool.every(q=>core25.has(q.id))')
        page.evaluate('extraBank(5)')
        assert page.evaluate('pool.length===100&&pool.every(q=>q.phase===43)')
        page.goto(url)
        page.get_by_role('button', name='Lượt 4 · 25 bài').click()
        assert page.evaluate('s.items.length===25&&s.items[0].id===1325')
        page.evaluate("s.items[0].ans=String(Q[1325].probe[0]);check()")
        assert page.evaluate("db.log[1325]===false")
        page.goto(url)
        page.get_by_role('button',name='Ôn lại 1 câu sai').click()
        page.locator('#yes').click()
        assert page.evaluate('s.items.length===1&&s.items[0].id===1325')
        assert not errors, errors
        print('PASS V25', width)
        page.close()
    browser.close()
