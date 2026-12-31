# Kiểm thử rút đề và chấm điểm

Từ gốc repo, dùng Python 3.11, Playwright và Chrome với `python tests/regression/exams.py dist-v23`.

SHA-256 của index.html (chuẩn hóa LF) `fe6eba533337d352a68e9361e4ff69ab7ff04777789d99ff324f4d6e6016d06b`.

Mỗi chế độ bắt đầu với lịch sử trống và seed 3209 trong ngữ cảnh riêng. Chạy liên tục 330 lượt exam → draw → finish trên HTML cục bộ, giữ lịch sử giữa các lượt.

| Chế độ | Đạt | ID đã gặp / tổng | Trùng TB | Trùng tối đa | Dài nhất /8 chọn nhiều | Dài nhất /40 | Phủ định /40 | Ngoài 9–14 phủ định |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Thường | 330/330 | 1250/1250 | 0.000 | 0 | 2–6 | 10–14 | 9–13 | 0/330 |
| Nâng cao | 330/330 | 400/400 | 0.000 | 0 | 2–6 | 10–14 | 9–14 | 0/330 |

Số trùng là số ID chung trên từng cặp trong 329 cặp đề liên tiếp. Các khoảng là cực tiểu và cực đại theo đề. Phủ định tính theo mẫu `SAI|KHÔNG|NGOẠI TRỪ` trên câu hỏi. Dài nhất tính khi phương án đúng dài nhất dài hơn mọi phương án sai.

- Mỗi đề có 55 ID riêng, 15 câu số đầu gồm 7 cặp liền nhau cùng `g` và 1 câu lẻ, 32 câu chọn một, 8 câu chọn nhiều và 70 điểm. Đề nâng cao chỉ dùng ID 600–999. 13 nhóm đầu có 3–4 câu mỗi nhóm, 3 nhóm cuối có 1–3 câu mỗi nhóm và 5–6 câu gộp. Đáp án đúng dài nhất ở 8/32 câu chọn một và 10–14/40 câu lý thuyết.
- Nộp theo khóa với dấu phẩy và đảo thứ tự chọn nhiều đạt 70/70. Mỗi chế độ thử thiếu lựa chọn hoặc lệch 0,001 cho từng ID toàn ngân hàng, thêm một lựa chọn sai vào bộ đúng cho cả 900 câu trắc nghiệm, kiểm thêm ±0,0005, +0,00051, chuỗi rỗng và ký hiệu %. Chưa xác minh tính đúng học thuật.
- Nạp lại phiên luyện dở, đối chiếu đáp án, cờ, vị trí, thứ tự, 50 lượt gần nhất và kết quả tự kiểm tra 1.1. Chỉ thử trên Chrome với dữ liệu giả.
