# P19 · Rà soát độc lập V20

**ĐÃ SỬA** trong commit `c17ebe87674ca22ada236d2d4c0e2cea45c11cdc`. Báo cáo ban đầu bên dưới ghi S0 trên SHA cũ. Bản hiện tại tách điểm theo từng ID và kiểm thử hai tab trong `release20.py`.

## S0 đã khắc phục · Mất điểm đã lưu khi chấm hai chuỗi ở hai tab

Theo bảng mức độ trong `docs/INT3209-T3-Phases.md`, mất tiến độ là S0. Trong Chrome offline cùng hồ sơ tạm, mở **cả hai** tab A ở `#van-dap/7` và B ở `#van-dap/10` trước khi chấm. Chấm 1 tại A, rồi 1 tại B. Khóa `int3209.oral19.v1` đổi từ `{"7":1}` sang `{"10":1}`. Tải lại A hiện “Chưa tự chấm”. Kỳ vọng còn cả hai điểm. Hàm `oral19Rate` trong `content/oral/oral.js` ghi đè toàn bộ đối tượng đã đọc lúc mở tab. Cần giữ điểm các ID khác khi ghi và kiểm lại bằng hai tab trước khi phát hành.

## Phương pháp và kết quả

Đọc P16–P19, dùng `git diff --stat 455a207 28057e4` và `git show 28057e4:<tệp>` để đọc nguồn tại commit, gồm mã tạo đề, chấm, vấn đáp, điều hướng và tích hợp V20. Dùng Python đọc JSON trong sets.js và index.html. Khi rà soát đã chạy nhầm build_v20.py một lần dù phạm vi chỉ đọc. Đã đối chiếu nội dung giải nén trong bộ nhớ của ZIP có sẵn với dist-v20, cả 9 tệp giống từng byte. SHA256 index là `80c046aa23092ebde071aa88ab8fb13fcb9cbe51c4f3d2ae4478dde54e76fc26`.

- **PASS ma trận cơ bản.** Mỗi đề DM02–10 có 55 ID riêng, 15 số × 2 điểm và 32 chọn một + 8 chọn nhiều × 1 điểm, tổng 70. Đủ 16 nhóm, mỗi nhóm đầu có 3–4 câu, ba nhóm cuối cộng 5–6. Các hoán vị lựa chọn hợp lệ và topic/group khớp. Khóa chọn nhiều yêu cầu cùng số phần tử và đủ mọi chỉ số đúng. Số dùng sai số 0,000500000001. Đề lưu riêng theo mã, kiểm phiên bản 19.1, DM01 dùng ngân hàng riêng và vẫn có dm01.html.
- **PASS kiểm thử giao diện trong phạm vi audit.** Chạy `python tests/regression/audit20.py dist-v20` với Chrome 159.0.8154.109, kết thúc PASS 0. Qua 360, 390, 768, 1440 px, mô phỏng 720 px @2x, thư mục con, chặn lưu và dữ liệu thiếu. Bộ định tuyến giữ đường dẫn lý thuyết, hướng dẫn, đọc hình, mô phỏng qua openManualLink. Cả 1.000 câu khớp V18, gồm khóa và công thức. Kiểm mẫu tự động seed 3209 một câu mỗi nhóm chỉ xác nhận khóa không đổi.

## PASS · Giải từ đề và bảng rồi mới so khóa

Mỗi hàng là câu đầu đề, ID nội bộ từ 0. Cả chín kết quả khớp.

| Đề | ID | Phép tính |
|---|---:|---|
| DM02 | 362 | Trung vị nửa dưới (3 + 4)/2 = 3,5 |
| DM03 | 871 | Khoảng trống lớn nhất max(2,3,4,5) = 5 |
| DM04 | 366 | Pearson với độ lệch (−1,0,1) và (−2,3,−1) cho 1/√28 ≈ 0,189 |
| DM05 | 893 | e không là lõi, hai nhóm lõi có 4 × 4 = 16 cặp chéo |
| DM06 | 482 | 1 − 3 + 2 × 2 + 0 = 2 |
| DM07 | 485 | Giao bằng 115/(1/0,6 + 1/0,8 − 1) = 60, còn 55 giỏ |
| DM08 | 489 | (30 + 24 + 15 + 9)/50 = 1,56 |
| DM09 | 620 | 3(4 + 2²) + 2(1 + 7²) = 124 |
| DM10 | 993 | (1/2 + 1 + 0)/3 = 0,5 |

## PASS · Kiểm lại bốn biến thể vấn đáp

1. ID 7. Với L1, chọn trung vị từng chiều. Trên 0, 4, 7, các ranh giới 2,75 và 4,5 giữ nguyên hai cách chia. SSE lần lượt bằng 2 × 1,5² = 4,5 và 2 × 2² = 8.
2. ID 10. DBSCAN đếm 2, 3, 2, 1 điểm kể cả chính nó. Khi MinPts tăng từ 3 lên 4, không còn lõi, cả bốn là nhiễu.
3. ID 18. TP/FP/FN/TN = 1/4/1/94. Bỏ cảnh báo làm precision không xác định, recall bằng 0, accuracy tăng từ 95% lên 98%.
4. ID 21. Bước 2 cho cạnh đầu ra ⌊(5−3)/2⌋ + 1 = 2. Vẫn có 9 trọng số và 1 chệch dù tăng ảnh lên 7 × 7.

## Giới hạn

Đã đọc đáp án mẫu vấn đáp cùng mã rồi kiểm lại phép tính. Chưa đối chiếu trực tiếp PDF, giải toàn bộ ngân hàng, tự chạy lại toàn bộ P09, thử rollback hay xác minh website công khai trong lượt này. Cần kiểm tra lại SHA mới sau khi sửa S0.

## Kiểm tra sau sửa

`node tests/regression/oral19.cjs` và `python tests/regression/release20.py` đạt kiểm tra hai tab. Điểm ID 7 và ID 10 được lưu ở các khóa riêng, không còn ghi đè snapshot toàn bộ.
Xem [bằng chứng kiểm tra lại độc lập](recheck.md).
