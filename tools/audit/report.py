"""Rebuild the V14 baseline from the checked-in web source, offline."""
import sys
sys.dont_write_bytecode = True
from extract import OUT, products, encode, kind
from validate import validate, check
from blind import rows
from statistics import mean

result = products()
bank, batches, meta = (result[k + ".json"] for k in ("bank", "batches", "manifest"))
validate(bank, batches)
Q = bank["Q"]
units = [u for group in bank["thBook"].values() for u in group]
figs = bank["thFigs"]
links = [n for _, _, numbers in bank["manualTopics"] for n in numbers]
check(all(1 <= n <= len(Q) for n in links), "Guide link")
metrics = (
    sum(bool(q["b"]) for q in Q), sum(bool(q["image"]) for q in Q),
    len(bank["manualData"]), sum(map(len, bank["manualData"].values())),
    len(links), len(set(links)), len(bank["thBook"]), len(units),
    sum(len(u["key"]) == 1 for u in units), sum(len(u["key"]) > 1 for u in units),
    len(figs), sum(len(f) > 1 for f in figs.values()), sum(map(len, figs.values())))
check(metrics == (293,16,9,50,81,78,11,65,48,17,39,21,68), str(metrics))

def lengths(q, correct):
    return [len(v.encode("utf-16-le"))//2 for i,v in enumerate(q["o"])
            if (i in q["a"]) == correct]

stats = []
for n in (1,2,3):
    group = [q for q in Q if q["o"] and len(q["a"]) == n]
    count = sum(max(lengths(q,True)) > max(lengths(q,False)) for q in group)
    averages = [mean(x for q in group for x in lengths(q,c)) for c in (True,False)]
    stats.append((n,len(group),count,*averages))
check(stats[0][2] == 140 and sum(r[2] for r in stats[1:]) == 87, "Longest choice")
for file, value in result.items():
    (OUT / file).write_bytes(encode(value))

seen = []
for family in ("theory", "numeric"):
    for batch in batches[family]:
        for row in rows(family, batch["index"]):
            check(set(row) == {"id","q","o","b","image","ref"}, "Blind export")
            seen.append(row["id"])
check(sorted(seen) == list(range(1000)), "Blind IDs")

lines = [f"""# P00 · Kiểm tra nền V14

Nguồn chuẩn là index.html ở gốc repo trên nhánh main, commit `{meta['source']['commit']}`. Khi bắt đầu, cây làm việc sạch. Không có dist. [Kiểm kê 16 tệp](source-inventory.md) cho thấy bản Git cập nhật sơ đồ CRISP-DM và CSS so với ZIP. Không thay đổi website.

- SHA-256 nguồn chuẩn hóa LF `{meta['source']['sha256']}`
- SHA-256 bank.json chuẩn hóa LF `{meta['bank_sha256']}`
- [Manifest](manifest.json) và [8 khối dữ liệu](bank.json) giữ nguyên ID, thứ tự lựa chọn, Unicode, bảng và SVG. Dữ liệu đọc bằng JSON và ast.literal_eval.
- [Danh sách batch](batches.json) gồm 12 × 60 lý thuyết và 14 × 20 bài số. Sắp theo dạng, chủ đề rồi ID. Đã kiểm tra hợp đúng 0–999, mỗi ID một lần, cả khi xuất ẩn khóa. Số hiển thị = ID + 1.

## Ma trận ngân hàng

| Phạm vi | Một | Nhiều | Số | Tổng | Nâng cao | Thay V10 |
|---|---:|---:|---:|---:|---:|---:|"""]
for label,group in [("Tất cả",Q),("1–600",Q[:600]),("601–1.000",Q[600:]),
                    ("V10",[Q[i] for i in batches["v10_ids"]])] + [
                    (title,[q for q in Q if q["t"]==t]) for t,title in enumerate(bank["T"])]:
    counts = [sum(kind(q)==k for q in group) for k in ("single","multi","numeric")]
    counts.extend([len(group),sum(q["id"]>=600 for q in group),
                   sum(q["id"] in batches["v10_ids"] for q in group)])
    lines.append("| "+label+" | "+" | ".join(map(str,counts))+" |")
lines.append("""
90 vị trí V10 nằm trong tổng, gồm 54 ở phần đầu và 36 nâng cao. Có 293 câu có bảng và 16 câu có trường hình. Hai chỉ số đo riêng, chưa phân loại mức cần đọc hình.

## Độ dài phương án

Đo bằng đơn vị UTF-16 như JavaScript. Chỉ tính khi cực đại nhóm đúng lớn hơn hẳn cực đại nhóm sai. Trung bình tính trên từng phương án. Chọn một đạt 140/560, chọn nhiều 87/160, tổng 227/720 (31,53%).

| Số đáp án đúng | Số câu | Đúng dài nhất | TB đúng | TB sai |
|---|---:|---:|---:|---:|""")
for n,total,count,a,b in stats:
    lines.append(f"| {n} | {total} | {count} | {a:.2f} | {b:.2f} |")
lines.append("""
## Học liệu và giới hạn

9 dạng có 50 ví dụ, 81 liên kết đến 78 câu riêng biệt. 9 bài và 2 chuyên đề có 65 mục tự kiểm tra riêng (48 chọn một, 17 chọn nhiều), 39 mục có hình, 21 mục chuyển trường hợp, 68 trạng thái. Không cộng vào ngân hàng.

[Kiểm thử Chrome](runtime.md) dùng 100 đề thường và 100 đề nâng cao. Chấm theo khóa chỉ kiểm tra hành vi phần mềm. Chưa kiểm chứng học thuật. 24 nhãn nguồn không chứng minh đã đọc PDF. [Danh sách thiếu](source-inventory.md) gồm PDF, DOCX, Markdown chiến thuật và ảnh mẫu. Hai Google Docs chưa xác minh.

## Tái tạo từ checkout sạch có lịch sử Git

Từ gốc repo, dùng Python 3.11. Hai lệnh đầu chỉ cần thư viện chuẩn và Git. Lệnh cuối cần Chrome và Playwright đã cài bằng `python -m pip install playwright`.

```sh
python tools/audit/report.py
python tools/audit/validate.py
python tools/audit/runtime.py
git diff --exit-code -- '*.html' audits/v15/base
```

Chạy validate trước report khi tiếp nhận checkpoint để phát hiện dữ liệu cũ. Report sinh lại ba JSON và baseline.md, runtime sinh runtime.md. Kiểm kê ZIP và prompt là tài liệu bàn giao tĩnh. Không push main vì workflow hiện đóng gói toàn repo.
""")
(OUT / "baseline.md").write_bytes("\n".join(lines).encode("utf8"))
print("PASS baseline, materials, length, 1000 blind exports")
