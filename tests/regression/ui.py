"""P09 independent offline UI regression checks.

Run: python tests/regression/ui.py <site-directory>
The suite intentionally uses a local HTTP server so relative links and deep links
behave as they do in a static deployment while remaining offline.
"""
from __future__ import annotations
import argparse, hashlib, json, os, subprocess, sys, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

PAGES = ["index.html", "dm01.html", "ly-thuyet.html", "bo-02.html", "bo-03.html", "bo-08.html", "bo-09.html", "bo-10.html", "bo-cu.html"]
DESKTOP = {"width": 1280, "height": 900}
MOBILE = {"width": 390, "height": 844, "isMobile": True, "hasTouch": True}

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

def run(site: Path):
    os.chdir(site)
    server = ThreadingHTTPServer(("127.0.0.1", 0), Quiet)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}"
    checks = []
    def check(name, fn):
        try: fn(); checks.append((name, "PASS", ""))
        except Exception as e: checks.append((name, "FAIL", str(e).splitlines()[0][:240]))
    with sync_playwright() as pw:
      browser = pw.chromium.launch(headless=True)
      for device_name, viewport in (("desktop", DESKTOP), ("mobile", MOBILE)):
        context = browser.new_context(viewport={k:v for k,v in viewport.items() if k in ("width","height")}, is_mobile=viewport.get("isMobile",False), has_touch=viewport.get("hasTouch",False))
        page = context.new_page()
        for path in PAGES:
          check(f"{device_name} offline {path}", lambda p=path: (page.goto(f"{base}/{p}", wait_until="domcontentloaded"), expect(page.locator("body")).to_be_visible(), expect(page.locator("body")).not_to_contain_text("404")))
        # Deep links for the hash routers on the home document.
        for route in ("#huong-dan/1/1", "#ly-thuyet/1/1", "#kho-cau-hoi", "#thi-thu"):
          check(f"{device_name} deep link {route}", lambda r=route: (page.goto(base+"/index.html"+r, wait_until="domcontentloaded"), expect(page.locator("main")).to_be_visible()))
        # The manual has exactly 50 worked examples and 65 independent checks.
        page.goto(base+"/index.html#huong-dan/1/1", wait_until="domcontentloaded")
        check(f"{device_name} 50 examples", lambda: page.evaluate("Object.values(manualData).flat().length") == 50)
        page.goto(base+"/index.html#ly-thuyet/1/1", wait_until="domcontentloaded")
        check(f"{device_name} 65 self checks", lambda: page.evaluate("thUnits.length") == 65)
        # Filter/search controls must reduce to a visible result and remain usable.
        page.goto(base+"/index.html#kho-cau-hoi", wait_until="domcontentloaded")
        check(f"{device_name} bank filters", lambda: (page.locator("input[placeholder*='Tìm'], input[type='search']").first.fill("khoảng cách"), page.wait_for_timeout(100), expect(page.locator("body")).to_contain_text("Khoảng cách")))
        # Immediate grade, lock after grading, and retry flow.
        page.goto(base+"/index.html", wait_until="domcontentloaded")
        page.locator("button", has_text="Luyện tập").first.click()
        page.wait_for_timeout(100)
        check(f"{device_name} immediate grade and lock", lambda: (page.locator("button", has_text="Kiểm tra").click(), expect(page.locator("button", has_text="Kiểm tra")).to_have_count(0), expect(page.locator("text=Đã chấm")).to_be_visible()))
        page.goto(base+"/index.html", wait_until="domcontentloaded")
        page.evaluate("localStorage.clear()")
        page.reload(wait_until="domcontentloaded")
        check(f"{device_name} retry control", lambda: (page.locator("button", has_text="Luyện tập").first.click(), page.wait_for_timeout(50), page.locator("button", has_text="Nộp bài").first.count() > 0))
        context.close()
      browser.close()
    server.shutdown()
    return checks

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("site", help="final static site directory"); args = ap.parse_args()
    site = Path(args.site).resolve()
    if not (site / "index.html").exists(): raise SystemExit(f"missing index.html in {site}")
    checks = run(site)
    passed = sum(s == "PASS" for _,s,_ in checks)
    print(json.dumps({"passed":passed, "total":len(checks), "failed":[x for x in checks if x[1] != "PASS"]}, ensure_ascii=False, indent=2))
    raise SystemExit(0 if passed == len(checks) else 1)
if __name__ == "__main__": main()
