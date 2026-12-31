"""P39. Run with Python and Playwright Chrome, optionally passing the V23 release zip."""
import hashlib
import json
import sys
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / "dist-v23"
URL = "https://offline.invalid/KPDL_REVIEW/"
BASE = "107b0296c95b5f15261d9f043748485af91959c9f920fd92a9c3c2c3de4b06e2"
SEED = """let seed24=3209;Math.random=()=>((seed24=Math.imul(1664525,seed24)+1013904223>>>0)/4294967296)"""


def read(html, marker):
    return json.JSONDecoder().raw_decode(html.split(marker, 1)[1])[0]


def reference(old, new):
    marker = "const [Q,T,S,files]="
    base, bank = [read(html, marker)[0] for html in (old, new)]
    assert len(base) == 1000 and [q["id"] for q in bank] == list(range(1350))
    fixed = read(old, "const fixedData19=")
    for filename, prefix, questions in [("fifth", "", base), ("other", "D", fixed["original"])]:
        for line in (ROOT / "content/bank" / (filename + ".txt")).read_text("utf8").splitlines():
            code, option, _, chosen = line.split("|")
            if code.startswith(prefix):
                q = questions[int(code[len(prefix):]) - 1]
                assert len(q["o"]) == 4 and chosen in ("0", "1")
                q["o"].append(option)
                if chosen == "1":
                    q["a"].append(4)
    assert base[183]['o'][4].endswith('bằng 1.')
    base[183]['o'][4]='Nếu đổi quy tắc hòa để 4 vào cụm hai, tâm mới của cụm một sẽ bằng 1.'
    for q, current in zip(base, bank):
        assert all(q[k] == current[k] for k in ("id", "q", "o", "a")), q["id"]
    papers = []
    for n, paper in enumerate(fixed["sets"]):
        assert paper["code"] == f"DM{n+1:02}" and len({i["id"] for i in paper["items"]}) == 55
        rows = []
        for pos, item in enumerate(paper["items"]):
            q = (base if n else fixed["original"])[item["id"]]
            order = item["order"]
            if len(q["o"]) == 5:
                order.insert((n + pos) % 5, 4)
            rows.append([q["id"], order, q["a"], q["o"]])
        papers.append(rows)
    assert len(papers) == 10
    return papers


GRADE = r"""() => {
 const counts={single:0,multi:0,num:0,trials:0,errors:0,probes:0};
 const box=document.createElement('div');
 for(let id=0;id<1350;id++){
   const q=Q[id], eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
   const test=(ok,msg)=>{if(!ok)throw Error('#'+(id+1)+' '+msg)};
   test(q.id===id,'order');
   const order=q.o.map((_,i)=>i).reverse();
   function trial(ans,want){
     const x={id,ans,order};
     grade(x); counts.trials++;
     test(x.ok===want && db.log[id]===want,JSON.stringify(ans));
     const d=diagnose23(q,ans);
     if(want || !ans.length) test(d.kind===(want?'right':'blank'),'diagnostic');
     else if(order.length){
       const extra=ans.filter(i=>!q.a.includes(i)), missing=q.a.filter(i=>!ans.includes(i));
       test(eq(d.extra,extra)&&eq(d.missing,missing),'error indices');
       box.innerHTML=solution(x);
       test(eq([...box.querySelectorAll('.why23 li strong')].map(e=>e.textContent),
               [...extra,...missing].map(i=>q.o[i])),'feedback');
       const steps=box.querySelectorAll('.step');
       order.forEach((i,j)=>{
         const step=steps[j];
         test(step.querySelector('.optText').textContent===q.o[i] &&
           step.lastElementChild.textContent===q.why[i] &&
           step.querySelector('b').textContent.startsWith('ABCDE'[j]+'.') &&
           !!step.querySelector('small.no')===(extra.includes(i)||missing.includes(i)),'explanation '+i);
       });
       counts.errors++;
     } else test(d.kind!=='right','numeric diagnostic');
   }
   if(!order.length){
     counts.num++;
     const a=q.a;
     trial('',false);
     for(const delta of [0,.0005,-.0005,.00051,-.00051]){
       const value=(a+delta).toFixed(12);
       for(const sep of ['.',','])trial(value.replace('.',sep),Math.abs(delta)<=.0005);
     }
     for(const str of ['1/2',a+'%']){test(Number.isNaN(num(str)),'parser');trial(str,false)}
     if(q.probe){
       const ans=String(q.probe[0]);
       test(diagnose23(q,ans).kind==='formula','probe '+ans);counts.probes++;
     }
   }else{
     counts[q.a.length===1?'single':'multi']++;
     box.innerHTML=answerBox({id,order,ans:[]});
     const buttons=[...box.querySelectorAll('.opt')];
     test(eq(buttons.map(b=>b.querySelector('.grow').textContent),order.map(i=>q.o[i])),'shuffle');
     const key=order.filter(i=>q.a.includes(i));
     trial(key,true);trial([],false);
     for(const i of order){
       test(buttons[order.indexOf(i)].getAttribute('onclick')==='selectOpt('+i+')','binding');
       if(key.includes(i))trial(key.filter(j=>j!==i),false);
       else {trial([...key,i],false);if(key.length===1)trial([i],false)}
     }
   }
 }
 return counts
}"""

FIXED = """papers => {
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 if(fixed19.sets.length!==10) throw Error('paper count');
 papers.forEach((rows,n)=>{
   fixed19(n+1);
   const paper=fixed19.sets[n];
   if(paper.code!=='DM'+String(n+1).padStart(2,'0')||paper.items.length!==55||
      rows.length!==55||fixed19.score()!==0)throw Error(paper.code);
   rows.forEach(([id,order,a,o],j)=>{
     const item=paper.items[j],q=(n?Q:fixed19.original)[id];
     if(id!==item.id||!eq(order,item.order)||!eq(a,q.a)||!eq(o,q.o))
       throw Error(paper.code+' item '+j);
     fixed19.action('go',j);
     if(!o.length)fixed19.action('answer',String(a).replace('.',','));
     else {
       const opts=()=>[...document.querySelectorAll('[id^=fixedOpt]')];
       if(!eq(opts().map(b=>b.querySelector('.grow').textContent),order.map(i=>o[i])))
         throw Error(paper.code+' display '+j);
       for(const i of a)opts()[order.indexOf(i)].click();
     }
     if(!fixed19.correct(j))throw Error(paper.code+' grading '+j);
   });
   fixed19.action('submit');
   if(!fixed19.state.done||fixed19.score()!==70)throw Error(paper.code+' result');
 });
}"""


def migration(p, current):
    p.goto(URL)
    before = p.evaluate("""() => {
      const rows=[0,599,600,999,3].map(i=>Q[i]);
      start(rows,false);
      for(const x of s.items)x.ans=x.order.length?[...Q[x.id].a]:String(Q[x.id].a);
      submit();
      start(rows,false);
      for(const x of s.items){x.flag=true;x.ans=x.order.length?[...Q[x.id].a]:String(Q[x.id].a)}
      jump(2);save();
      return [s.items,db.history[0],study18.events];
    }""")
    current[0] = True
    p.reload()
    after = p.evaluate("() => [s.items,db.history[0],study18.events,db.log,s.pos,plan18().map(r=>r.id)]")
    items, history, events, log, pos, planned = after
    assert all(all(x[k]==v for k,v in prev.items()) for x,prev in zip(items[:4],before[0][:4]))
    assert events == before[2]
    assert all(history[k] == v for k, v in before[1].items()) and history["previousContent"]
    assert log == dict.fromkeys(["0", "599", "600", "999"], True)
    assert pos == 4 and items[4]["redo"] and not items[4]["ans"] and sorted(items[4]["order"]) == list(range(5))
    assert {0, 599, 600, 999}.issubset(planned)
    print("migration OK, planned IDs", planned)
    return planned


def layout(p):
    assert p.evaluate("document.documentElement.scrollWidth <= innerWidth"), p.url


def boundary(p, number):
    p.goto(URL)
    layout(p)
    button = lambda name: p.get_by_role("button", name=name, exact=True).first
    more = button("Thêm lựa chọn")
    panel = p.locator("#homeMore")
    assert more.get_attribute("aria-expanded") == "false" and panel.is_hidden()
    assert p.locator('.hero a[href="#cuoi-ky"]').is_visible()
    more.press("Space")
    assert more.get_attribute("aria-expanded") == "true" and panel.is_visible()
    layout(p)
    more.press("Enter")
    assert panel.is_hidden()
    more.press("Enter")
    button("250 câu mới").press("Enter")
    assert p.locator("#list b").first.inner_text() == "250 câu"
    p.get_by_placeholder("Từ khóa hoặc mã, ví dụ #905").fill(f"#{number}")
    assert p.evaluate("pool.map(q=>q.id)") == [number-1]
    layout(p)
    p.locator("#list .topic").press("Enter")
    button("☆ Đánh dấu").press("Space")
    positions = p.evaluate("s.items[0].order.map((i,j)=>Q[s.items[0].id].a.includes(i)?j:-1).filter(j=>j>=0)")
    for j in positions:
        p.locator(".opt").nth(j).press("Space")
    layout(p)
    saved = p.evaluate("s.items[0]")
    assert saved["id"] == number-1 and saved["flag"] and saved["ans"]
    p.reload()
    if not p.locator(".question").is_visible():
        button("Tiếp tục làm bài").press("Enter")
    restored = p.evaluate("s.items[0]")
    assert all(restored[k] == saved[k] for k in ("id", "flag", "ans", "order"))
    assert button("★ Đã đánh dấu").is_visible()
    button("Kiểm tra").press("Enter")
    assert p.locator("#why .chip.ok").is_visible()
    layout(p)
    button("Nộp bài").press("Enter")
    p.reload()
    assert p.evaluate("db.log[s.items[0].id] && s.done && s.items[0].flag")


def transfer(p):
    events = p.evaluate("study18.events")
    assert [e["id"] for e in events] == [1000, 1249]
    p.evaluate("schedule18()")
    with p.expect_download() as download:
        p.locator("#exportStudy18").click()
    data = download.value.path().read_bytes()
    assert json.loads(data)["events"] == events
    p.evaluate("localStorage.clear()")
    p.reload()
    assert p.evaluate("study18.events") == []
    p.evaluate("schedule18()")
    upload = {"name": "study.json", "mimeType": "application/json", "buffer": data}
    p.locator("#file18").set_input_files(upload)
    p.locator("#mergeStudy18").click()
    p.reload()
    assert p.evaluate("study18.events") == events
    p.evaluate("schedule18()")
    p.locator("#file18").set_input_files(upload)
    p.wait_for_function("document.querySelector('#notice18').textContent.includes('2 trùng')")
    assert p.locator("#mergeStudy18").is_disabled()
    assert p.evaluate("""() => {
      const events=study18.events, first=Date.UTC(2026,0,1,5),day=86400000;
      study18.events=[];
      return [0,1,4].every((start,i)=>{
        const at=first+start*day,due=at+day*[1,3,7][i];
        study18.events.push({...events[0],id:1000,uid:String(i),at,independent:true,viewed:false,result:'right'});
        return !due18(due-day).includes(1000)&&due18(due).includes(1000);
      })
    }""")


def main():
    path = Path(sys.argv[1]) if len(sys.argv)>1 else ROOT.parent / "INT3209-KPDL-1000-v23.zip"
    with zipfile.ZipFile(path) as z:
        old = z.read("index.html").decode().replace("\r\n", "\n")
    assert hashlib.sha256(old.encode()).hexdigest() == BASE
    new = (SITE / "index.html").read_text("utf8")
    print("SHA256 LF", hashlib.sha256(new.encode()).hexdigest(), flush=True)
    papers = reference(old, new)
    current = [False]
    errors = []
    assets = {URL+f.name: f for f in SITE.glob("*.html")}

    def route(r):
        url = r.request.url
        if url in (URL, URL+"index.html"):
            r.fulfill(body=new if current[0] else old, content_type="text/html; charset=utf-8")
        elif url in assets:
            r.fulfill(path=assets[url], content_type="text/html; charset=utf-8")
        else:
            errors.append(url)
            r.abort()

    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome")
        print("Chrome", browser.version)
        for width in (1280, 360):
            ctx = browser.new_context(viewport={"width":width,"height":800}, offline=True,
                                      service_workers="block", timezone_id="Asia/Ho_Chi_Minh")
            ctx.route("**/*", route)
            ctx.add_init_script(SEED)
            p = ctx.new_page()
            p.set_default_timeout(20000)
            p.on("pageerror", lambda exc: errors.append(str(exc)))
            if width == 1280:
                planned = migration(p, current)
                p.evaluate("localStorage.clear()")
                p.reload()
                assert p.evaluate("!navigator.onLine && typeof oral19==='undefined' && !document.body.innerText.includes('Vấn đáp')")
                print("grading", p.evaluate(GRADE))
                p.reload()
                p.evaluate(FIXED, papers)
                print("fixed OK")
                p.evaluate("localStorage.clear()")
            for number in [1001, 1250]:
                boundary(p, number)
            transfer(p)
            print(width, "boundary and transfer OK")
            if width == 1280:
                for url in sorted(assets):
                    assert p.goto(url).ok and p.evaluate("document.body.innerText.trim().length>0"), url
                    assert all(link in assets or link==URL for link in p.evaluate(
                        """[...document.links].filter(a=>a.pathname.endsWith('.html')).map(a=>a.href.split('#')[0])""")), url
            ctx.close()
        browser.close()
    print("unexpected requests or page errors",errors)
    assert not errors, errors
    assert 3 not in planned, "V23 #4 still scheduled after key change"
    print("PASS")


if __name__ == "__main__":
    main()
