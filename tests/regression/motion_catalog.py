"""Validate all 30 curated inline 6-step slow GIFs, deep links and keyboard navigation."""
import base64
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageChops
from playwright.sync_api import expect, sync_playwright

SITE = (Path(__file__).resolve().parents[2] / 'dist-v23/index.html').as_uri()
STEPS = 6
FRAMES_PER_STEP = 8
STEP_MS = 6500


def check_gif(key, encoded):
    with Image.open(BytesIO(base64.b64decode(encoded[0]))) as gif, Image.open(
        BytesIO(base64.b64decode(encoded[1]))
    ) as sheet:
        assert gif.format == 'GIF' and gif.n_frames == STEPS * FRAMES_PER_STEP, (key, gif.n_frames)
        assert gif.size == (720, 480) and sheet.size == (720, 480 * STEPS)
        ms = 0
        for frame in range(STEPS * FRAMES_PER_STEP):
            gif.seek(frame)
            gif.load()
            ms += gif.info['duration']
            if frame % FRAMES_PER_STEP == FRAMES_PER_STEP - 1:
                step_idx = frame // FRAMES_PER_STEP
                assert ms == (step_idx + 1) * STEP_MS, (key, ms)
                y = 480 * step_idx
                still = sheet.crop((0, y, 720, y + 480)).convert('RGB')
                delta = ImageChops.difference(still, gif.convert('RGB'))
                # High-contrast theme palette + 6x6x6 cube keeps RGB channel error <= 45 (anti-aliased text edges).
                assert all(high <= 45 for (_, high) in delta.getextrema()), (key, delta.getextrema())


def main():
    errors = []
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel='chrome')
        page = b.new_page(offline=True, reduced_motion='reduce', viewport={'width': 320, 'height': 800})
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_default_timeout(8000)
        page.goto(SITE + '#minh-hoa')
        rows = page.evaluate('motionCatalog')
        ids = [row['id'] for row in rows]
        assert len(ids) == 30 and len(set(ids)) == 30, len(ids)
        expected = {
            'brute', 'join', 'fptree', 'fpgrowth', 'eclat', 'ruleval',
            'hunt', 'id3', 'cart', 'c45', 'ensemble', 'rulebased', 'c45rules', 'nb', 'svm', 'evalclass', 'roc',
            'distances', 'hierarchical', 'linkage', 'kmedoids', 'dbscan', 'gmm', 'silhouette', 'clusterval',
            'cotrain', 'sem', 'clusterlabel', 'tsvm', 'graphssl',
        }
        assert set(ids) == expected, set(ids) ^ expected
        page.locator('.motionBrowse summary').press('Enter')
        expect(page.locator('.motionBrowse input')).to_be_focused()
        page.locator('.motionBrowse input').fill('lan truyen nhan')
        expect(page.locator('.motionResults a')).to_have_count(1)
        page.locator('.motionResults a').press('Enter')
        expect(page.locator('[download]')).to_have_attribute('download', 'graphssl.gif')
        for i, row in enumerate(rows):
            key = row['id']
            page.evaluate("id=>location.hash='#minh-hoa/'+id", key)
            expect(page.locator('[download]')).to_have_attribute('download', key + '.gif')
            assert page.locator('.motionBrowse select').input_value() == key
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), key
            assert page.locator('.motionNotes button').count() == STEPS
            pair = page.evaluate("""() => {
              const img=document.querySelector('.motionView img')
              const still=img.src.split(',')[1]
              document.querySelector('.motionControls .primary').click()
              return [img.src.split(',')[1], still]
            }""")
            check_gif(key, pair)
            if (i + 1) % 10 == 0:
                print('Checked', i + 1, key, flush=True)
        for width in (390, 920, 1280):
            page.set_viewport_size({'width': width, 'height': 820})
            for key in ('fptree', 'nb', 'dbscan', 'tsvm'):
                page.goto(SITE + '#minh-hoa/' + key)
                expect(page.locator('[download]')).to_have_attribute('download', key + '.gif')
                page.locator('.motionNotes button').last.press('Space')
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), key
        b.close()
        assert not errors, errors
        print(len(rows), 'curated 6-step slow lessons PASS')


if __name__ == '__main__':
    main()
