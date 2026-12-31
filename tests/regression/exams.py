"""Run the browser exam regression test against local HTML and synthetic storage only."""
from pathlib import Path
import sys
from hashlib import sha256
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
SITE = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT
INDEX = SITE / "index.html"
REPORT = ROOT / "reports" / ("v26" if SITE.name=="dist-v23" else SITE.name[5:] if SITE.name in ("dist-v17", "dist-v18", "dist-v19", "dist-v20", "dist-v21", "dist-v22", "dist-v23") else "v16") / "EXAMS.md"

# A fresh context for each mode, identical seeded generator and an empty history.
CHECK = r"""
hard => {
    const check = (condition, msg) => {
        if (!condition) throw new Error('round '+ db.round + ': ' + msg)
    }
    const longest = q => {
        const lens = ok => q.o.flatMap((v,i)=> q.a.includes(i)===ok ? [v.length] : [])
        return Math.max(...lens(true)) > Math.max(...lens(false))
    }
    const submitted = []
    const negative = []
    const ranges = []
    const multiLong = []
    const covered = new Set()
    const overlaps = []
    const pool = Q.filter(q=>hard ? (q.id>=600 && q.id<1000) : q.id<1250)
    if(Q.length>1000){
        check(Q.length===1350,"V25 size")
        const fresh=[...Q.slice(1110,1125),...Q.slice(1000,1040)]
        check(fresh.filter(q=>q.o.length===4 && longest(q)).length===8,'new single length')
        check(fresh.slice(0,15).every(q=>!q.o.length) &&
              fresh.slice(15).filter(q=>q.a.length>1).length===8,'new format')
    }
    for (let i=0;i<330;i++) {
        exam(hard)
        if (Q.length===1350 && !i){
            check(!document.querySelector("button[onclick='check()']"),'premature hint')
            s.items[0].ans=String(Q[s.items[0].id].a)
            window.check()
            check(s.items[0].ok===undefined,'solution before submit')
        }
        const ids=s.items.map(x=>x.id)
        const questions=ids.map(id=>Q[id])
        check(new Set(ids).size===55 && ids.length===55,'IDs')
        check(!hard || ids.every(id=>id>=600 && id<1000),'advanced pool')
        if (i) overlaps.push(ids.filter(id=>submitted[0].includes(id)).length)
        ids.forEach(id=>covered.add(id))
        const single=questions.filter(q=>q.o.length && q.a.length===1)
        const multi=questions.filter(q=>q.o.length && q.a.length>1)
        check(questions.slice(0,15).every(q=>!q.o.length) &&
              single.length===32 && multi.length===8 && maxScore()===70,'structure')
        if (Q.length>1000) check(multi.every(q=>q.o.length>=5),'multi options')
        const groups=new Map()
        questions.slice(0,15).forEach(({g},pos)=>{
            check(g!=null && g!=='','missing numeric group')
            if (!groups.has(g)) groups.set(g,[])
            groups.get(g).push(pos)
        })
        const positions=[...groups.values()]
        check(positions.filter(p=>p.length===2 && p[1]===p[0]+1).length===7 &&
              positions.filter(p=>p.length===1).length===1,'numeric pairs and solo')
        const counts=Array(16).fill(0)
        for (const q of questions) counts[q.t]++
        const tail=counts.slice(13).reduce((a,b)=>a+b,0)
        check(counts.length===16 && counts.slice(0,13).every(x=>x===3||x===4) &&
              counts.slice(13).every(x=>x>=1 && x<=3) && [5,6].includes(tail),'topics '+counts)
        const n=single.filter(longest).length+multi.filter(longest).length
        check(single.filter(longest).length===8 && n>=10 && n<=14,'length')
        ranges.push(n)
        multiLong.push(multi.filter(longest).length)
        negative.push(questions.slice(15).filter(q=>/SAI|KHÔNG|NGOẠI TRỪ/.test(q.q)).length)
        for (const item of s.items) {
            const q=Q[item.id]
            item.ans=q.o.length ? q.a.slice().reverse() : String(q.a).replace('.',',')
        }
        finish()
        check(s.done && points()===70 && db.history[0].score===70,'grading')
        submitted.unshift(ids)
    }
    check(JSON.stringify(submitted.slice(0,50))===JSON.stringify(db.history.map(h=>h.ids)),'50 entries')
    let extras=0
    for (const q of Q) {
        if (q.o.length) {
            const wrong=q.o.findIndex((_,i)=>!q.a.includes(i))
            check(wrong>=0,'missing distractor '+q.id)
            const extra={id:q.id,ans:[...q.a,wrong]}
            grade(extra)
            check(!extra.ok,'extra choice accepted '+q.id)
            extras++
        }
        const x={id:q.id,ans:q.o.length?q.a.slice(1):String(q.a+0.001)}
        grade(x)
        check(!x.ok,'incorrect response accepted '+q.id)
    }
    const numeric=Q.find(q=>!q.o.length && q.a>0 && q.a<1)
    for (const [ans,expected] of [[String(numeric.a+0.0005),true],
        [String(numeric.a-0.0005),true],[String(numeric.a+0.00051),false],['1%',false],['',false]]) {
        const x={id:numeric.id,ans}
        grade(x)
        check(x.ok===expected,'numeric boundary '+ans)
    }
    start([numeric,...Q.filter(q=>q.o.length).slice(0,2)],false)
    s.items[0].ans='0,125'
    s.items[1].ans=[1]
    s.items[1].flag=true
    jump(1)
    theory(1,1,'test')
    thBook[1][0].key.forEach(thToggle)
    thCheck()
    check(JSON.parse(localStorage.getItem(thKey))['1.1']==='pass','theory')
    check(JSON.stringify(JSON.parse(localStorage.getItem(key)).session)===JSON.stringify(s),'session')
    return {state:JSON.stringify([s,db.history]),min:Math.min(...ranges),max:Math.max(...ranges),
            multiMin:Math.min(...multiLong),multiMax:Math.max(...multiLong),
            covered:covered.size,pool:pool.length,extras,
            meanOverlap:overlaps.reduce((a,b)=>a+b,0)/overlaps.length,maxOverlap:Math.max(...overlaps),
            low:Math.min(...negative),high:Math.max(...negative),outside:negative.filter(n=>n<9||n>14).length}
}
"""


def sample(browser, hard):
    context = browser.new_context(service_workers="block")
    context.route("**/*", lambda r: r.fulfill(path=INDEX, content_type="text/html; charset=utf-8")
                  if r.request.url == "https://audit.invalid/index.html" else r.abort())
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.add_init_script("let auditSeed=3209;Math.random=()=>((auditSeed=Math.imul(auditSeed,1664525)+1013904223>>>0)/4294967296)")
    page.goto("https://audit.invalid/index.html")
    result = page.evaluate(CHECK, hard)
    page.reload()
    resumed = page.evaluate("""() => {
        room()
        if (!active() || thState['1.1']!=='pass' || db.history.length!==50) return ''
        return JSON.stringify([s,db.history])
    }""")
    context.close()
    if errors or resumed != result.pop("state"):
        raise RuntimeError(f"Reload mismatch or JS errors: {errors}")
    return result


def main():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        results = [sample(browser, hard) for hard in (False, True)]
        browser.close()
    lines = [
        "# Kiểm thử rút đề và chấm điểm",
        "",
        "Từ gốc repo, dùng Python 3.11, Playwright và Chrome với "
        f"`python tests/regression/exams.py {SITE.name if SITE != ROOT else '.'}`.",
        "",
        "SHA-256 của index.html (chuẩn hóa LF) `" + sha256(INDEX.read_text(encoding="utf8").encode()).hexdigest() + "`.",
        "",
        "Mỗi chế độ bắt đầu với lịch sử trống và seed 3209 trong ngữ cảnh riêng. "
        "Chạy liên tục 330 lượt exam → draw → finish trên HTML cục bộ, giữ lịch sử giữa các lượt.",
        "",
        "| Chế độ | Đạt | ID đã gặp / tổng | Trùng TB | Trùng tối đa | Dài nhất /8 chọn nhiều | Dài nhất /40 | Phủ định /40 | Ngoài 9–14 phủ định |",
        "|---|---:|---:|---:|---:|---:|---:|---:|---:|",
    ]
    for label, result in zip(("Thường", "Nâng cao"), results):
        lines.append(f"| {label} | 330/330 | {result['covered']}/{result['pool']} | "
                     f"{result['meanOverlap']:.3f} | {result['maxOverlap']} | "
                     f"{result['multiMin']}–{result['multiMax']} | {result['min']}–{result['max']} | "
                     f"{result['low']}–{result['high']} | {result['outside']}/330 |")
    lines.extend([
        "",
        "Số trùng là số ID chung trên từng cặp trong 329 cặp đề liên tiếp. "
        "Các khoảng là cực tiểu và cực đại theo đề. Phủ định tính theo mẫu `SAI|KHÔNG|NGOẠI TRỪ` trên câu hỏi. "
        "Dài nhất tính khi phương án đúng dài nhất dài hơn mọi phương án sai.",
        "",
        "- Mỗi đề có 55 ID riêng, 15 câu số đầu gồm 7 cặp liền nhau cùng `g` và 1 câu lẻ, "
        "32 câu chọn một, 8 câu chọn nhiều và 70 điểm. Đề nâng cao chỉ dùng ID 600–999. "
        "13 nhóm đầu có 3–4 câu mỗi nhóm, 3 nhóm cuối có 1–3 câu mỗi nhóm và 5–6 câu gộp. "
        "Đáp án đúng dài nhất ở 8/32 câu chọn một và 10–14/40 câu lý thuyết.",
        "- Nộp theo khóa với dấu phẩy và đảo thứ tự chọn nhiều đạt 70/70. "
        "Mỗi chế độ thử thiếu lựa chọn hoặc lệch 0,001 cho từng ID toàn ngân hàng, "
        f"thêm một lựa chọn sai vào bộ đúng cho cả {results[0]['extras']} câu trắc nghiệm, "
        "kiểm thêm ±0,0005, +0,00051, chuỗi rỗng và ký hiệu %. Chưa xác minh tính đúng học thuật.",
        "- Nạp lại phiên luyện dở, đối chiếu đáp án, cờ, vị trí, thứ tự, 50 lượt gần nhất "
        "và kết quả tự kiểm tra 1.1. Chỉ thử trên Chrome với dữ liệu giả.",
        "",
    ])
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_bytes("\n".join(lines).encode())
    print("PASS", results)


if __name__ == "__main__":
    main()
