# V24 · Nghiệm thu kỹ thuật P37–P39

Bản dựng gồm 1.250 câu, trong đó 700 chọn một, 200 chọn nhiều với 5 phương án và 350 nhập số. Dùng lệnh `python -B tools/build/build_v23.py --zip ../INT3209-KPDL-1250-v24.zip`. Giữ tên thư mục dist-v23 cho tương thích quy trình Pages. Trang gốc trong repo là đầu vào của các bản dựng kế thừa.

## P37

[Quét trùng](DUPLICATES.md) trên 780.625 cặp. Đã viết lại 10 câu thuộc 11 cặp trùng ý hoặc thao tác và quét lại. 117 cặp đã có quyết định, gồm đủ 68 cặp có độ tương tự phần hỏi từ 0,90. Bộ sinh đề kiểm tra 45 cặp cần tách sau mọi lần đổi câu. Không tách theo tính bắc cầu. Bài thi chỉ hiện lời giải sau khi nộp. Luyện tập vẫn có thể kiểm tra ngay.

## P38

Độ khó dự kiến được lọc ở ngân hàng và hiển thị trên câu. [Lượt chấm ban đầu](RATINGS.md) chạy trên bản trước khi sửa trùng. Bộ quy tắc [calibrate24.py](../../tools/build/calibrate24.py) xét mục tiêu tối ưu, điều kiện biên, suy ngược, loại dữ kiện và các bước giải. Đối chiếu trên cùng vị trí với bản cuối có 769/1.250 nhãn khớp (61,52%). Đây là kiểm tra chéo hai cách gán nhãn có hỗ trợ tự động, chưa phải đồng thuận hai giảng viên. Khi khác nhau, ưu tiên đánh giá theo nội dung đã rà, nâng câu phải kiểm tra nhiều điều kiện lên mức 2 và xét lại riêng các câu đã sửa. Không suy ra xác suất làm đúng từ số lần rút đề.

| Tập | Cơ bản | Vận dụng | Suy luận |
|---|---:|---:|---:|
| Toàn bộ | 285 | 899 | 66 |
| Nâng cao kế thừa | 29 | 339 | 32 |

Tập nâng cao giữ 400 ID riêng trong advanced24.json. Nhãn mức 3 và tư cách thuộc tập này độc lập. Kiểm tra khả năng tạo đề theo nhóm trước khi rút. Ưu tiên câu ít dùng và giảm lặp họ, ép không trùng ID sát lượt và có ít nhất một câu mức 3. Họ được ước lượng theo khái niệm, kỹ năng hoặc nhóm dữ kiện khi thiếu dấu hiệu. Đây là ưu tiên mềm. Nếu sau 40 lần vẫn sai cấu trúc, hiển thị lỗi và không ghi đè phiên.

## P39

[Chi tiết 1.980 đề](draws.json) được tạo bằng `node tests/regression/draw24.cjs`. Mỗi dòng dưới là 330 lượt rút liên tiếp trong bộ nhớ mới. Mỗi mục topics trong JSON ghi min, trung vị và max lượt gặp mỗi ID theo thứ tự 16 nhóm. Số rút lại là số ứng viên bị loại trước khi nhận.

| Seed | Chế độ | Độ phủ | ID trùng sát lượt | Họ trùng trung vị | Rút lại |
|---|---|---:|---:|---:|---:|
| 3209 | Thường | 1250/1250 | 0 | 4 | 43 |
| 3209 | Nâng cao | 400/400 | 0 | 5 | 21 |
| 3210 | Thường | 1250/1250 | 0 | 4 | 39 |
| 3210 | Nâng cao | 400/400 | 0 | 4 | 18 |
| 3211 | Thường | 1250/1250 | 0 | 4 | 51 |
| 3211 | Nâng cao | 400/400 | 0 | 5 | 25 |

Không có cặp loại trừ cùng đề hoặc ngoại lệ chỉ tiêu 9–14 câu phủ định. [660 lượt trên Chrome](EXAMS.md) dùng lại seed 3209, gồm nộp và chấm. [Kiểm tra chuyển phiên](COMPAT.md) gồm 12.250 phép thử và 10 đề cố định. Đã chạy ở 360 và 1280 px, kiểm tra 59 bài ngắn, 34 hướng dẫn, 77 mục lý thuyết, 24 hình tương tác và 40 hình trong đề mới. release24.py kiểm bộ ZIP, đường dẫn và bốn đột biến dữ liệu. Bản dựng có SHA-256 HTML chuẩn hóa LF `b41e4a765493000d11626c4bd43c1180b789f7d3b4f0d44993d5be8fc6eb7da2`.

## Phạm vi kết luận

Đạt kiểm thử kỹ thuật. Chưa chứng nhận học thuật toàn bộ. Hai PDF lịch sử chưa có trong kho tài liệu, 18 lượt tham chiếu liên quan. Kiểm tra nguồn xác nhận giới hạn trang cho các tệp hiện có. Các phép thử khóa độc lập gồm 48 câu cũ và phép tính của 70 câu số mới. Các mẫu ngoài ngưỡng và 250 câu mới chưa qua hai người chấm độc lập. Xem [căn cứ và giới hạn](RESEARCH.md).
