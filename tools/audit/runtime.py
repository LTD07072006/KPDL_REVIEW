"""Run the V14 browser smoke test against local HTML and synthetic storage only."""
from pathlib import Path
import sys
from hashlib import sha256
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
SITE = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT
INDEX = SITE / "index.html"
REPORT = ROOT / "reports/v16/QA.md"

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
    for (let i=0;i<330;i++) {
        exam(hard)
        const ids=s.items.map(x=>x.id)
        const questions=ids.map(id=>Q[id])
        check(new Set(ids).size===55 && ids.length===55,'IDs')
        check(!hard || ids.every(id=>id>=600),'advanced pool')
        const single=questions.filter(q=>q.o.length && q.a.length===1)
        const multi=questions.filter(q=>q.o.length && q.a.length>1)
        check(questions.slice(0,15).every(q=>!q.o.length) &&
              single.length===32 && multi.length===8 && maxScore()===70,'structure')
        const counts=Array(16).fill(0)
        for (const q of questions) counts[q.t]++
        const tail=counts.slice(13).reduce((a,b)=>a+b,0)
        check(counts.length===16 && counts.slice(0,13).every(x=>x===3||x===4) &&
              counts.slice(13).every(x=>x>=1 && x<=3) && [5,6].includes(tail),'topics '+counts)
        const n=single.filter(longest).length+multi.filter(longest).length
        check(single.filter(longest).length===8 && n>=10 && n<=14,'length')
        ranges.push(n)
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
    for (const q of Q) {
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
    check(JSON.parse(localStorage.getItem('int3209.theory.reader.14'))['1.1']==='pass','theory')
    check(JSON.stringify(JSON.parse(localStorage.getItem('int3209.quiz.dm07')).session)===JSON.stringify(s),'session')
    return {state:JSON.stringify([s,db.history]),min:Math.min(...ranges),max:Math.max(...ranges),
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
        "# P09 · QA kiểm thử trình duyệt",
        "",
        "Chạy từ gốc repo bằng Python 3.11, Playwright và Chrome đã cài. "
        "Dùng `python -m pip install playwright` rồi `python tools/audit/runtime.py`.",
        "",
        "SHA-256 của index.html (chuẩn hóa LF) `" + sha256(INDEX.read_text(encoding="utf8").encode()).hexdigest() + "`.",
        "",
        "Mỗi mẫu là một lần gọi exam → draw → finish, nộp liên tục 330 đề thường rồi 330 đề nâng cao. "
        "Mỗi chế độ dùng một ngữ cảnh mới, seed 3209, giữ lịch sử trong chuỗi. "
        "Trang được cấp từ tệp cục bộ qua route giả, không truy cập hệ thống thật.",
        "",
        "| Chế độ | Đạt | Đúng dài nhất /40 | Phủ định /40 | Ngoài 9–14 phủ định |",
        "|---|---:|---:|---:|---:|",
    ]
    for label, result in zip(("Thường", "Nâng cao"), results):
        lines.append(f"| {label} | 330/330 | {result['min']}–{result['max']} | "
                     f"{result['low']}–{result['high']} | {result['outside']}/330 |")
    lines.extend([
        "",
        "- Mỗi đề có 55 ID riêng, 15 bài số đầu, 32 chọn một, 8 chọn nhiều, 70 điểm. "
        "13 nhóm đầu có 3–4 câu mỗi nhóm, 3 nhóm cuối có 1–3 câu mỗi nhóm và 5–6 câu gộp. "
        "Đề nâng cao chỉ có ID từ 600. So độ dài cực đại đúng > sai, gồm 8/32 chọn một và 10–14/40 lý thuyết.",
        "- Nộp theo khóa với dấu phẩy và đảo thứ tự chọn nhiều đạt 70/70. Mỗi chế độ thử một đáp án thiếu hoặc lệch 0,001 cho từng ID, "
        "kiểm thêm ±0,0005, +0,00051, chuỗi rỗng và ký hiệu %. Đây là test bộ chấm, chưa xác minh tính đúng học thuật.",
        "- Mỗi chế độ nạp lại phiên luyện dở, đối chiếu đáp án, cờ, vị trí, thứ tự, 50 lượt gần nhất "
        "(`int3209.quiz.dm07`) và kết quả tự kiểm tra 1.1 (`int3209.theory.reader.14`). "
        "Chưa thử di chuyển dữ liệu từ phiên bản cũ hay trình duyệt khác.",
        "",
        "Kết luận PASS cho các nhóm rút đề, cấu trúc, phủ định, độ dài, chấm điểm, tải lại và lịch sử. "
        "ISSUES là chưa có kiểm thử trình duyệt khác hoặc dữ liệu V14 di chuyển. BLOCKED không có. "
        "Release blocker còn lại là các hạng mục P09 ngoài phạm vi này như liên kết sâu và rà soát HTML toàn bộ.",
        "",
    ])
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_bytes("\n".join(lines).encode())
    print("PASS", results)


if __name__ == "__main__":
    main()
