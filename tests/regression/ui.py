"""Run python tests/regression/ui.py SITE after installing Playwright and Chromium."""
import hashlib
import json
import os
import sys
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

PAGES = "bo-cu bo-02 bo-03 bo-08 bo-09 bo-10 dm01 ly-thuyet index".split()

# Traverse the public Next controls. Compare rendered text with the current
# record, never using the application's grading functions as the test driver.
WALK = r"""kind => {
    const el = selector => document.querySelector(selector);
    const require = (ok, message) => {
        if (!ok) throw Error(location.hash + ' ' + message);
    };
    const visible = selector => {
        const node = el(selector);
        require(node && node.getClientRects().length && node.innerText.trim(), selector);
        return node;
    };
    const manualPage = kind === 'manual';
    const rows = manualPage
        ? Object.entries(manualData).flatMap(([g, units]) =>
            units.map((unit,i) => ({g, n:i+1, unit})))
        : thUnits;
    require(rows.length === (manualPage ? 50 : 65), 'record count');
    const seen = new Set();
    for (const [index,{g,n,unit}] of rows.entries()) {
        const hash = manualPage ? '#huong-dan/'+g+'/'+n : '#ly-thuyet/'+g+'/'+n+'/test';
        require(location.hash === hash && !seen.has(hash), 'expected '+hash);
        seen.add(hash);
        require(visible('article h2').textContent === unit.title, 'title');
        visible('article .mrefs li');
        if (manualPage) {
            visible('.mformula p');
            visible('.mcalc li p');
            require(visible('.mresult').textContent.endsWith(unit.result), 'result');
            require(el('#miniVal') && el('#miniDetail li'), 'practice');
        } else {
            require(visible('#thTask strong').textContent === unit.ask, 'prompt');
            const options = () => [...document.querySelectorAll('.thChoice button')];
            require(options().length === unit.options.length && el('#thTask .primary').disabled, 'blank');
            const answer = indices => {
                for (const i of indices) {
                    const button = options().find(b => b.querySelector('span').textContent === unit.options[i]);
                    require(button && !button.disabled, 'choice '+i);
                    button.click();
                }
                el('#thTask .primary').click();
                require(options().every(b => b.disabled) &&
                    document.querySelectorAll('.thChoice p').length === unit.options.length, 'lock/explanations');
            };
            answer([unit.options.map((_,i)=>i).find(i => !unit.key.includes(i))]);
            visible('.thVerdict.badTh');
            visible('#thTask .row:last-child button').click();
            require(!el('.thVerdict') && !el('.thChoice [aria-pressed=true]'), 'reset');
            answer([...unit.key].reverse());
            visible('.thVerdict.yesTh');
        }
        require(document.documentElement.scrollWidth <= innerWidth + 1, 'horizontal overflow');
        if (index+1 < rows.length) visible(manualPage ? '.mnext .primary' : '.thNext .primary').click();
    }
    return seen.size;
}"""


def practice(page, total):
    button = lambda name: page.get_by_role("button", name=name, exact=True)
    button("Ngân hàng").click()
    count = page.locator("#list b").first
    expect(count).to_have_text(f"{total} câu")
    for control in ["#knowledge", "#lessonChoice", "#fileChoice", 'select[aria-label="Dạng câu"]']:
        select = page.locator(control)
        select.select_option(index=1)
        if not 0 < int(count.inner_text().split()[0]) < total:
            raise AssertionError(control)
        select.select_option(index=0)
        expect(count).to_have_text(f"{total} câu")
    page.locator("#status").select_option("wrong")
    expect(count).to_have_text("0 câu")
    page.locator("#status").select_option("new")
    expect(count).to_have_text(f"{total} câu")
    page.get_by_placeholder("Từ khóa", exact=False).fill("#1")
    expect(count).to_have_text("1 câu")
    page.locator("#list .topic").click()
    button("Kiểm tra").click()
    expect(page.locator("#hint")).not_to_be_empty()
    page.locator(".opt", has_text="Thân nhiệt").click()
    button("Kiểm tra").click()
    expect(page.locator("#why")).to_contain_text("Chưa đúng")
    expect(page.locator(".opt:disabled")).to_have_count(4)
    page.reload()
    if not page.locator("#why").count():
        page.locator('button[onclick="play()"]').first.click()
    expect(page.locator(".opt:disabled")).to_have_count(4)
    page.locator("aside").get_by_text("Nộp bài", exact=True).click()
    expect(page.locator(".score")).to_have_text("0 / 1 điểm")
    button("Luyện lại câu sai").click()
    expect(page.locator(".opt:enabled")).to_have_count(4)
    expect(page.locator(".opt.chosen")).to_have_count(0)
    page.locator(".opt", has_text="ABO").click()
    button("Kiểm tra").click()
    expect(page.locator("#why")).to_contain_text("Chính xác")
    page.locator("aside").get_by_text("Nộp bài", exact=True).click()
    expect(page.locator(".score")).to_have_text("1 / 1 điểm")


def run(browser, site, mobile):
    v17 = site.name in ("dist-v17", "dist-v18", "dist-v19", "dist-v20", "dist-v21", "dist-v22", "dist-v23")
    walk = WALK.replace("50 : 65", "59 : 77") if v17 else WALK
    total = 77 if v17 else 65
    width, height = (360 if v17 else 390, 844) if mobile else (1280, 900)
    context = browser.new_context(viewport=dict(width=width, height=height),
                                  is_mobile=mobile, has_touch=mobile, offline=True)
    page = context.new_page()
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("requestfailed", lambda req: errors.append(req.url))
    for name in PAGES:
        url = (site / (name + ".html")).as_uri()
        page.goto(url)
        if len(page.locator("body").inner_text().strip()) < 100 or not page.title():
            raise AssertionError(name)
        if page.evaluate("document.documentElement.scrollWidth > innerWidth + 1"):
            raise AssertionError(f"{name} overflow {width}")
    for route, selector in [("#huong-dan/9/3", ".marticle h2"),
                            ("#ly-thuyet/2/2", ".thRead"), ("#ly-thuyet/1/1/figs", ".thGallery")]:
        page.goto("about:blank")
        page.goto(url + route)
        expect(page.locator(selector).first).to_be_visible()
        expect(page).to_have_url(url + route)
    for kind, route in [("manual", "#huong-dan/1/1"), ("theory", "#ly-thuyet/1/1/test")]:
        page.goto("about:blank")
        page.goto(url + route)
        print(width, kind, page.evaluate(walk, kind), flush=True)
    page.reload()
    expect(page.locator("#thProgress")).to_contain_text(f"{total} / {total} đã làm · {total} đúng")
    practice(page, 1250 if site.name=="dist-v23" else 1000)
    if errors:
        raise AssertionError(errors)
    context.close()
    print(width, "PASS", flush=True)


if __name__ == "__main__":
    site = Path(sys.argv[1]).resolve()
    print(json.dumps({name: hashlib.sha256((site / (name + ".html")).read_bytes()).hexdigest()
                      for name in PAGES}))
    with sync_playwright() as pw:
        executable = os.getenv("PLAYWRIGHT_CHROMIUM")
        if not executable and os.name == "nt" and not Path(pw.chromium.executable_path).exists():
            executable = next(Path(os.environ["LOCALAPPDATA"]).glob("ms-playwright/chromium-*/chrome-win64/chrome.exe"), None)
        browser = pw.chromium.launch(executable_path=executable, channel='chrome' if not executable and os.name=='nt' else None)
        print(browser.version)
        for mobile in (False, True):
            run(browser, site, mobile)
        browser.close()
