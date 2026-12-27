# P09 · QA kiểm thử trình duyệt

Chạy từ gốc repo bằng Python 3.11, Playwright và Chrome đã cài. Dùng `python -m pip install playwright` rồi `python tools/audit/runtime.py`.

SHA-256 của index.html (chuẩn hóa LF) `0642f772063ecc536bd12503fc3fd5cbc41c380a739dc4842001dc822a3ecf46`.

Mỗi mẫu là một lần gọi exam → draw → finish, nộp liên tục 330 đề thường rồi 330 đề nâng cao. Mỗi chế độ dùng một ngữ cảnh mới, seed 3209, giữ lịch sử trong chuỗi. Trang được cấp từ tệp cục bộ qua route giả, không truy cập hệ thống thật.

| Chế độ | Đạt | Đúng dài nhất /40 | Phủ định /40 | Ngoài 9–14 phủ định |
|---|---:|---:|---:|---:|
| Thường | 330/330 | 10–14 | 9–14 | 0/330 |
| Nâng cao | 330/330 | 10–14 | 9–14 | 0/330 |

- Mỗi đề có 55 ID riêng, 15 bài số đầu, 32 chọn một, 8 chọn nhiều, 70 điểm. 13 nhóm đầu có 3–4 câu mỗi nhóm, 3 nhóm cuối có 1–3 câu mỗi nhóm và 5–6 câu gộp. Đề nâng cao chỉ có ID từ 600. So độ dài cực đại đúng > sai, gồm 8/32 chọn một và 10–14/40 lý thuyết.
- Nộp theo khóa với dấu phẩy và đảo thứ tự chọn nhiều đạt 70/70. Mỗi chế độ thử một đáp án thiếu hoặc lệch 0,001 cho từng ID, kiểm thêm ±0,0005, +0,00051, chuỗi rỗng và ký hiệu %. Đây là test bộ chấm, chưa xác minh tính đúng học thuật.
- Mỗi chế độ nạp lại phiên luyện dở, đối chiếu đáp án, cờ, vị trí, thứ tự, 50 lượt gần nhất (`int3209.quiz.dm07`) và kết quả tự kiểm tra 1.1 (`int3209.theory.reader.14`). Chưa thử di chuyển dữ liệu từ phiên bản cũ hay trình duyệt khác.

Kết luận PASS cho các nhóm rút đề, cấu trúc, phủ định, độ dài, chấm điểm, tải lại và lịch sử. ISSUES là chưa có kiểm thử trình duyệt khác hoặc dữ liệu V14 di chuyển. BLOCKED không có. Release blocker còn lại là các hạng mục P09 ngoài phạm vi này như liên kết sâu và rà soát HTML toàn bộ.
