# P18–P19 · Nghiệm thu V20

**PASS trong phạm vi thử** trên c17ebe87674ca22ada236d2d4c0e2cea45c11cdc. [Nhật ký](clean-run.txt) ghi 13 bài thử và SHA của bản sạch. Bản build và ZIP từ Git trùng từng byte với gói bàn giao.

## Giao diện và thời gian

So [V18](independent.md) với V20 trên cùng máy, Chrome 159.0.8154.109. Các cặp là V18 → V20, tính bằng mili giây. Mỗi ô một lượt cho từng phiên bản, mở bằng tệp, bấm chuyển câu bằng bàn phím, lọc “khoang cach” trong 1.000 câu, mở thư viện có 39 SVG. Đo đến khi phần tử xuất hiện và qua hai khung hình. Mẫu đơn lẻ có chi phí Playwright và chịu ảnh hưởng của tải máy nên không kết luận xu hướng tốc độ.

| Kích thước CSS | Mở trang | Chuyển câu | Lọc | Thư viện | V20 |
|---|---:|---:|---:|---:|---|
| 360 × 900 | 1411,9 → 928,5 | 115,3 → 43,9 | 100,4 → 100,5 | 364,6 → 309,0 | PASS |
| 390 × 900 | 500,9 → 421,4 | 36,2 → 51,6 | 105,0 → 79,9 | 279,2 → 204,5 | PASS |
| 768 × 900 | 465,9 → 407,9 | 59,6 → 43,6 | 93,5 → 71,2 | 283,0 → 182,1 | PASS |
| 1440 × 900 | 506,2 → 484,4 | 61,0 → 49,2 | 77,0 → 80,5 | 279,0 → 300,1 | PASS |
| 720 × 450, DPR 2 | 448,4 → 395,1 | 71,5 → 38,9 | 76,9 → 106,8 | 211,7 → 208,2 | PASS |

Không tràn ngang toàn trang trong các luồng đã thử. Bảng câu #894 rộng 369 px, cuộn riêng 75 và 45 px trên hai màn hình nhỏ nhất, có chú thích. Back trở về đúng hướng dẫn từ bài lý thuyết. Có ký hiệu ngoài màu cho tình trạng câu. Bài kiểm tra bàn phím trả lời một câu, chuyển câu, xác nhận bỏ trống 54 câu còn lại và nộp. Thử thêm đường dẫn sâu, tìm có dấu và không dấu, tải lại giữa câu, mạng ngắt, chặn lưu và bản ghi cũ thiếu trường.

Mức 200% dùng viewport tương đương, chưa kiểm trực tiếp thao tác zoom trình duyệt. HTTP thư mục con dùng phản hồi cục bộ do Playwright cung cấp. Không có máy chủ công khai trong bài thử. Không xác nhận toàn bộ WCAG.

## Kiểm tra từ bản sạch

| Phạm vi | Kết quả |
|---|---|
| Ngân hàng | 1.000 bản ghi khớp V18, [16 câu chọn theo seed 3209](independent.md) và [9 bài số cùng 4 biến thể vấn đáp](review.md) được đối chiếu riêng |
| Đề ngẫu nhiên | [330 thường và 330 nâng cao](EXAMS.md), mỗi chế độ phủ toàn bộ tập ID của mình |
| Đề cố định | [10 đề, 45 cặp đối chiếu](fixed.md). Trên Chrome mở 550 câu, kiểm tra giữ thứ tự sau tải lại và đạt 70/70. Node kiểm tra thêm bỏ trống và chọn thiếu |
| Vấn đáp | 24 chuỗi liên kết đúng bài, quay lại, mở gợi ý, ghi điểm và kiểm danh sách yếu sau tải lại |
| Hồi quy | 59 ví dụ, 77 bài học, 45 thẻ, PDF A4, 24 câu đọc hình, 8 mô phỏng, lịch ôn và sao lưu |
| Gói | 9 trang HTML đúng danh sách cho phép, giải nén và thử offline, đích tĩnh nội bộ tồn tại, không kèm báo cáo hay dữ liệu trình duyệt |
| Quay lui | V18 → V20 → V18 → V20 tại cùng URL giả lập, kiểm tra bản nháp, cờ, thẻ và điểm vấn đáp |
| Xung đột hai tab | [Đã khắc phục S0](recheck.md). Hai thứ tự 7 → 10 và 10 → 7 đều giữ cả hai điểm. DM02 cảnh báo trước bản nháp cũ, không tự gộp hai tab |

Không còn S0/S1 đã xác nhận chưa xử lý trong phạm vi này. Rủi ro còn lại gồm hai thao tác ghi đồng thời tuyệt đối, trình duyệt khác, tài liệu lớp còn thiếu và môi trường thật sau phát hành. Xem [hướng dẫn sử dụng và quay lui](RELEASE_NOTES.md).
