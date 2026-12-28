"""Run with python tests/regression/visual17.py. Test the integrated build."""
from pathlib import Path
import os, sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "content/visual"
# Independently worked key and a figure datum for each exercise.
KEY = "BDC ADB CCA DBC BAD BCD CAB CDB".replace(" ", "")
DATA = ["10","1","4","A","B","C","C","60","Cả hai","AC · 3","B · 5","1",
        "y ≤ 2","x ≥ 3","C","18","0,2","0,6","Q","5","B","3","sâu","0"]
assert len(KEY) == len(DATA) == 24
CHECK = """svg=>{
  const r = svg.viewBox.baseVal;
  const boxes = [...svg.querySelectorAll('text')].map(n=>[n.textContent,n.getBBox()]);
  const errors=[];
  for(const [name,b] of boxes) {
    if (b.x<0 || b.y<0 || b.x+b.width>r.width || b.y+b.height>r.height) errors.push(name+' clipped');
    for(const [other,q] of boxes) if (q!==b &&
        Math.min(b.right,q.right)-Math.max(b.left,q.left)>1 &&
        Math.min(b.bottom,q.bottom)-Math.max(b.top,q.top)>1) errors.push(name+' + '+other);
  }
  return errors;
}"""
with sync_playwright() as pw:
    executable = os.getenv("PLAYWRIGHT_CHROMIUM")
    if not executable and os.name == "nt" and not Path(pw.chromium.executable_path).exists():
        executable = next(Path(os.environ["LOCALAPPDATA"]).glob("ms-playwright/chromium-*/chrome-win64/chrome.exe"), None)
    browser = pw.chromium.launch(executable_path=executable)
    for width in (360,1280):
        page = browser.new_page(viewport={"width":width,"height":820})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        site = ROOT / (sys.argv[1] if len(sys.argv)>1 else 'dist-v17')
        page.goto((site / 'index.html').as_uri())
        bank = page.evaluate("JSON.stringify(Q)")
        page.evaluate("visual17()")
        root = page.locator(".v17read")
        for i,key in enumerate(KEY):
            assert root.locator("select").input_value() == str(i)
            assert root.locator("h2:focus").count() == 1
            svg = root.locator("svg")
            assert DATA[i] in svg.locator("text").all_text_contents(), i
            for error in svg.evaluate(CHECK):
                errors.append((i+1,error))
            assert root.locator("[role=status]").inner_text() == ""
            page.keyboard.press("Tab")
            page.keyboard.press("Enter")
            assert root.locator("table").is_visible(), i
            page.keyboard.press("Tab")
            answers = root.locator("[role=group] button")
            assert answers.first.evaluate("e=>e===document.activeElement"), i
            for j in range(answers.count()):
                page.keyboard.press("Space")
                msg = root.locator("[role=status]").inner_text()
                assert msg.startswith(("Đúng" if "ABCD"[j]==key else "Chưa đúng")+" · "+key+"."), (i+1,msg)
                assert "Trường hợp biên" in msg
                page.keyboard.press("Tab")
            assert root.evaluate("e=>e.scrollWidth<=e.clientWidth+1 && e.getBoundingClientRect().right<=innerWidth+1"), i
            if site.name in ("dist-v21", "dist-v22", "dist-v23"):
                link = root.locator("[role=status] a:focus")
                assert link.count() == 1, (i+1, "theory link focus")
                assert link.get_attribute("href").startswith("#ly-thuyet/"), i+1
                page.keyboard.press("Tab")
            if i:
                assert root.locator("footer button:first-child:focus").count() == 1, i+1
                page.keyboard.press("Tab")
            assert root.locator("footer button:last-child:focus").count() == 1, i+1
            page.keyboard.press("Enter")
        assert root.locator("select").input_value() == "0"
        assert bank == page.evaluate("JSON.stringify(Q)")
        assert not errors, errors
        print(width, "PASS 24/24")
        page.close()
    browser.close()
