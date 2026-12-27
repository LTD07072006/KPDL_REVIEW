# P00 · Kiểm tra nền V14

Nguồn chuẩn là index.html ở gốc repo trên nhánh main, commit `aa7b1ecd46e218893eb38379b3ba5e53b6093a67`. Khi bắt đầu, cây làm việc sạch. Không có dist. [Kiểm kê 16 tệp](source-inventory.md) cho thấy bản Git cập nhật sơ đồ CRISP-DM và CSS so với ZIP. Không thay đổi website.

- SHA-256 nguồn chuẩn hóa LF `0642f772063ecc536bd12503fc3fd5cbc41c380a739dc4842001dc822a3ecf46`
- SHA-256 bank.json chuẩn hóa LF `057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6`
- [Manifest](manifest.json) và [8 khối dữ liệu](bank.json) giữ nguyên ID, thứ tự lựa chọn, Unicode, bảng và SVG. Dữ liệu đọc bằng JSON và ast.literal_eval.
- [Danh sách batch](batches.json) gồm 12 × 60 lý thuyết và 14 × 20 bài số. Sắp theo dạng, chủ đề rồi ID. Đã kiểm tra hợp đúng 0–999, mỗi ID một lần, cả khi xuất ẩn khóa. Số hiển thị = ID + 1.

## Ma trận ngân hàng

| Phạm vi | Một | Nhiều | Số | Tổng | Nâng cao | Thay V10 |
|---|---:|---:|---:|---:|---:|---:|
| Tất cả | 560 | 160 | 280 | 1000 | 400 | 90 |
| 1–600 | 336 | 96 | 168 | 600 | 0 | 54 |
| 601–1.000 | 224 | 64 | 112 | 400 | 400 | 36 |
| V10 | 51 | 15 | 24 | 90 | 36 | 90 |
| Hiểu dữ liệu | 39 | 11 | 19 | 69 | 26 | 7 |
| Khoảng cách và tương tự | 39 | 11 | 19 | 69 | 29 | 7 |
| Tiền xử lý | 39 | 11 | 19 | 69 | 27 | 7 |
| Mẫu phổ biến | 39 | 11 | 19 | 69 | 27 | 7 |
| Luật kết hợp | 39 | 11 | 19 | 69 | 27 | 7 |
| Cây quyết định | 39 | 12 | 19 | 70 | 28 | 8 |
| Bayes và phân lớp | 39 | 11 | 19 | 69 | 30 | 7 |
| K láng giềng gần nhất | 39 | 11 | 19 | 69 | 30 | 7 |
| Đánh giá mô hình | 39 | 12 | 20 | 71 | 27 | 8 |
| K-means và phân hoạch | 39 | 11 | 20 | 70 | 26 | 7 |
| Phân cụm phân cấp | 39 | 11 | 20 | 70 | 29 | 7 |
| DBSCAN | 39 | 11 | 20 | 70 | 28 | 7 |
| Phát hiện ngoại lai | 38 | 11 | 18 | 67 | 27 | 4 |
| Học sâu | 18 | 5 | 10 | 33 | 13 | 0 |
| Xử lý ngôn ngữ | 18 | 5 | 10 | 33 | 13 | 0 |
| Hệ gợi ý | 18 | 5 | 10 | 33 | 13 | 0 |

90 vị trí V10 nằm trong tổng, gồm 54 ở phần đầu và 36 nâng cao. Có 293 câu có bảng và 16 câu có trường hình. Hai chỉ số đo riêng, chưa phân loại mức cần đọc hình.

## Độ dài phương án

Đo bằng đơn vị UTF-16 như JavaScript. Chỉ tính khi cực đại nhóm đúng lớn hơn hẳn cực đại nhóm sai. Trung bình tính trên từng phương án. Chọn một đạt 140/560, chọn nhiều 87/160, tổng 227/720 (31,53%).

| Số đáp án đúng | Số câu | Đúng dài nhất | TB đúng | TB sai |
|---|---:|---:|---:|---:|
| 1 | 560 | 140 | 21.23 | 20.49 |
| 2 | 109 | 56 | 41.46 | 40.77 |
| 3 | 51 | 31 | 38.46 | 44.24 |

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
