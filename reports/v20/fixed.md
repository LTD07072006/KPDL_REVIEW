# P16 · Đề cố định

**PASS** · Base SHA `455a207201841088566d03d61f51042d395b6021`

Chạy `node tools/build/fixed19.cjs` rồi `node tests/regression/fixed19.cjs --report` tại thư mục gốc. Bộ sinh dùng draw P09 trong dist-v18, seed 1916 và 120 ứng viên mỗi đề mới. Hàm chi phí ưu tiên giảm trùng ID, sau đó giảm lặp nhóm g, đưa tổng số bước giải bài số gần 45 và số câu ID từ 600 gần 22. Số bước là chỉ báo độ khó, chưa có dữ liệu thi thực tế.

Bài kiểm thử Node chạy mã giao diện trong VM với màn hình, xác nhận và localStorage giả lập. Tạo VM mới ở câu 21 để kiểm tra phục hồi trạng thái và thứ tự. Có kiểm tra cảnh báo bỏ trống, chấm từng câu, ẩn lời giải, duy trì đánh dấu khi hết dung lượng và đối chiếu Q trước sau. Mỗi đề có 55 ID riêng trong đề, 15 số, 32 chọn một, 8 chọn nhiều. DM02–DM10 đều có 7 cặp số liền nhau và 1 câu lẻ.

DM01 giữ nguyên trang gốc và nội dung 55 câu. Trang gốc xáo lựa chọn mỗi lần, bản trong bộ đề lưu một hoán vị cố định. DM01 không có mã nhóm g hay trường steps, không áp các ngưỡng P09 mới cho đề gốc.

| Đề | Số câu theo nhóm 1–16 | Ba nhóm cuối | Đúng dài nhất đơn/đa | Phủ định | Bước số | Đúng hết / trống / chọn thiếu | Tải lại |
|---|---|---|---|---|---|---|---|
| DM01 | 4 3 4 4 4 4 3 3 4 4 3 3 3 3 3 3 | 9 | 8/3 | 8 | — | 70 / 0 / 0 | PASS |
| DM02 | 4 3 4 4 4 4 4 4 3 4 4 4 4 2 2 1 | 5 | 8/2 | 11 | 46 | 70 / 0 / 0 | PASS |
| DM03 | 3 4 4 4 3 4 4 4 4 4 4 4 3 3 1 2 | 6 | 8/6 | 9 | 47 | 70 / 0 / 0 | PASS |
| DM04 | 4 4 4 3 4 4 4 3 4 4 4 4 4 1 2 2 | 5 | 8/3 | 12 | 48 | 70 / 0 / 0 | PASS |
| DM05 | 4 4 3 4 4 4 3 4 4 4 4 3 4 2 3 1 | 6 | 8/3 | 9 | 45 | 70 / 0 / 0 | PASS |
| DM06 | 4 4 4 3 4 4 4 4 4 3 4 4 4 2 1 2 | 5 | 8/3 | 9 | 48 | 70 / 0 / 0 | PASS |
| DM07 | 4 4 4 4 4 4 3 4 4 4 3 4 4 1 1 3 | 5 | 8/4 | 9 | 50 | 70 / 0 / 0 | PASS |
| DM08 | 4 3 4 3 4 4 4 4 3 4 4 4 4 2 3 1 | 6 | 8/3 | 12 | 46 | 70 / 0 / 0 | PASS |
| DM09 | 4 4 4 4 4 3 3 4 3 4 4 4 4 3 1 2 | 6 | 8/4 | 12 | 48 | 70 / 0 / 0 | PASS |
| DM10 | 4 4 4 4 4 4 3 4 4 4 3 4 4 1 1 3 | 5 | 8/2 | 10 | 51 | 70 / 0 / 0 | PASS |

## Độ trùng từng cặp

Đếm giao của các tập giá trị phân biệt. ID của DM01 thuộc ngân hàng riêng. Cột g dùng mã cụm của Q, cột bảng so sánh dữ kiện bảng giống hệt. Kỹ năng được ước lượng bằng chủ đề kết hợp dạng câu, không đo trùng ý nghĩa.

| Cặp | ID | g | Bảng | Kỹ năng |
|---|---|---|---|---|
| DM01–DM02 | 0 | — | 0 | 27 |
| DM01–DM03 | 0 | — | 0 | 26 |
| DM01–DM04 | 0 | — | 0 | 27 |
| DM01–DM05 | 0 | — | 0 | 25 |
| DM01–DM06 | 0 | — | 0 | 28 |
| DM01–DM07 | 0 | — | 0 | 25 |
| DM01–DM08 | 0 | — | 0 | 28 |
| DM01–DM09 | 0 | — | 0 | 26 |
| DM01–DM10 | 0 | — | 0 | 27 |
| DM02–DM03 | 0 | 0 | 0 | 19 |
| DM02–DM04 | 0 | 1 | 0 | 27 |
| DM02–DM05 | 0 | 2 | 0 | 23 |
| DM02–DM06 | 0 | 1 | 0 | 26 |
| DM02–DM07 | 0 | 2 | 0 | 23 |
| DM02–DM08 | 0 | 5 | 1 | 25 |
| DM02–DM09 | 0 | 2 | 0 | 25 |
| DM02–DM10 | 0 | 4 | 0 | 22 |
| DM03–DM04 | 0 | 2 | 0 | 18 |
| DM03–DM05 | 0 | 0 | 0 | 28 |
| DM03–DM06 | 0 | 3 | 0 | 22 |
| DM03–DM07 | 0 | 4 | 0 | 27 |
| DM03–DM08 | 0 | 2 | 1 | 22 |
| DM03–DM09 | 0 | 3 | 0 | 26 |
| DM03–DM10 | 0 | 3 | 0 | 24 |
| DM04–DM05 | 0 | 2 | 0 | 19 |
| DM04–DM06 | 0 | 1 | 0 | 27 |
| DM04–DM07 | 0 | 3 | 0 | 22 |
| DM04–DM08 | 0 | 0 | 0 | 25 |
| DM04–DM09 | 0 | 3 | 0 | 23 |
| DM04–DM10 | 0 | 3 | 1 | 25 |
| DM05–DM06 | 0 | 2 | 0 | 18 |
| DM05–DM07 | 0 | 2 | 0 | 28 |
| DM05–DM08 | 0 | 1 | 0 | 22 |
| DM05–DM09 | 0 | 3 | 0 | 26 |
| DM05–DM10 | 0 | 1 | 1 | 22 |
| DM06–DM07 | 0 | 0 | 0 | 20 |
| DM06–DM08 | 0 | 4 | 0 | 27 |
| DM06–DM09 | 0 | 1 | 0 | 23 |
| DM06–DM10 | 0 | 4 | 0 | 26 |
| DM07–DM08 | 0 | 0 | 0 | 19 |
| DM07–DM09 | 0 | 1 | 0 | 28 |
| DM07–DM10 | 0 | 2 | 0 | 23 |
| DM08–DM09 | 0 | 1 | 0 | 18 |
| DM08–DM10 | 0 | 2 | 0 | 28 |
| DM09–DM10 | 0 | 3 | 0 | 19 |
