"""Run after build_v23.py with Pillow, Chrome and Playwright installed."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[2]
DIST = ROOT / 'dist-v23'
SITE = (DIST / 'index.html').as_uri()
ART = ROOT / 'content/motion'
LESSONS = {'apriori': '4/2', 'knn': '6/5', 'kmeans': '5/4', 'self': '6/9'}
STEPS = 6
STEP_MS = 6500


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def check_http_downloads(browser):
    handler = partial(QuietHandler, directory=str(DIST))
    server = ThreadingHTTPServer(('127.0.0.1', 0), handler)
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        url = f'http://127.0.0.1:{server.server_address[1]}/index.html'
        page = browser.new_page(viewport={'width': 1280, 'height': 800}, reduced_motion='reduce')
        page.set_default_timeout(4000)
        errors = []
        page.on('pageerror', lambda exc: errors.append(str(exc)))
        for name in LESSONS:
            page.goto(url + '#minh-hoa/' + name)
            dl = page.locator('.motionControls a')
            expect(dl).to_have_attribute('href', f'./assets/motion/{name}.gif')
            expect(dl).to_have_attribute('download', name + '.gif')
            with page.expect_download() as event:
                dl.click()
            assert event.value.path().read_bytes() == (ART / (name + '.gif')).read_bytes(), name
        assert not errors, errors
        page.close()
        print('HTTP downloads PASS', flush=True)
    finally:
        server.shutdown()
        server.server_close()


def check_frames(name):
    with Image.open(ART / (name + '.gif')) as gif, Image.open(ART / (name + '.png')) as sheet:
        assert gif.format == 'GIF' and gif.n_frames >= 60, (name, gif.n_frames)
        assert gif.size == (840, 560) and sheet.size == (840, 560 * STEPS)
        ms = 0
        steps = []
        for i in range(gif.n_frames):
            gif.seek(i)
            ms += gif.info['duration']
            if ms % STEP_MS == 0:
                y = len(steps) * 560
                still = sheet.crop((0, y, 840, y + 560)).convert('RGB')
                assert not ImageChops.difference(still, gif.convert('RGB')).getbbox(), (name, i)
                steps.append(ms)
        assert steps == [STEP_MS * k for k in range(1, STEPS + 1)], (name, steps)


def check_ui(browser, width):
    page = browser.new_page(viewport={'width': width, 'height': 800}, offline=True, reduced_motion='reduce')
    page.set_default_timeout(4000)
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.goto(SITE)
    assert not page.evaluate('[...document.images].some(i=>i.src.includes("assets/motion/"))')
    page.get_by_role('button', name='GIF minh họa', exact=True).press('Enter')
    expect(page.locator('#nav .on')).to_have_text('GIF minh họa')
    for name, lesson in LESSONS.items():
        page.locator('.motionTopics a[href="#minh-hoa/' + name + '"]').click()
        expect(page.locator('.motionControls a')).to_have_attribute('download', name + '.gif')
        img = page.locator('.motionView img')
        assert img.get_attribute('src') == f'./assets/motion/{name}.png'
        notes = page.locator('.motionNotes button')
        assert notes.count() == STEPS
        for n in range(STEPS):
            notes.nth(n).press('Enter')
            expect(notes.nth(n)).to_have_attribute('aria-pressed', 'true')
            img.evaluate('e=>e.decode()')
            assert img.evaluate('e=>e.naturalHeight') == 560 * STEPS
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.get_by_role('button', name='Bước trước').click()
        expect(notes.nth(STEPS - 2)).to_have_attribute('aria-pressed', 'true')
        page.get_by_role('button', name='Bước sau').click()
        page.locator('.motionControls .primary').click()
        img.evaluate('e=>e.decode()')
        assert img.evaluate('e=>e.naturalHeight===560')
        assert img.get_attribute('src') == f'./assets/motion/{name}.gif'
        page.locator('.motionControls .primary').click()
        dl = page.locator('.motionControls a')
        expect(dl).to_have_attribute('href', f'./assets/motion/{name}.gif')
        assert (DIST / 'assets/motion' / (name + '.gif')).read_bytes() == (ART / (name + '.gif')).read_bytes()
        page.locator('.motionLab footer a').click()
        expect(page.locator('.thRead')).to_be_visible()
        assert '#ly-thuyet/' + lesson in page.url
        page.go_back()
        expect(page.locator('.motionTopics [aria-current]')).to_have_attribute('href', '#minh-hoa/' + name)
    assert not errors, errors
    page.close()
    print(width, 'PASS', flush=True)


if __name__ == '__main__':
    for key in LESSONS:
        check_frames(key)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        for width in (320, 390, 1280):
            check_ui(browser, width)
        check_http_downloads(browser)
        browser.close()
