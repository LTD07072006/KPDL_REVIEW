# P02 · Kiểm chứng bài số V14

PASS về phép tính trên 280/280 ID thuộc 14 batch. Cả 280 phép tính chạy bằng Python với dữ kiện chép thủ công từ bản ẩn khóa. Kiểm tay riêng 0, chưa tính 0. S0 0, S1 0, S2 0, S3 0 trong phạm vi so số.

Mốc P00 3395e55226efc4fd6f54d898baebd9289a8637a9 trên nhánh audit/p02-numeric. SHA-256 bank chuẩn LF 057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6.

Chạy python tools/audit/validate.py rồi python -B -X utf8 tools/numeric/solve.py từ gốc. blind.jsonl lưu batch, ID gốc, dữ kiện, tham chiếu, công thức, số trước làm tròn và số nhập. cases.jsonl ghép theo ID. Sai lệch tuyệt đối lớn nhất trước làm tròn 7,11 × 10⁻¹⁵. Cả 280 kết quả làm tròn đến ba chữ số đều lệch khóa không quá 0,0005.

Một số biểu thức dùng số đếm đã rút ra bằng tay từ bảng. Ví dụ ở ID 872, sau khi ghép ab và cd, hai khoảng cách complete-link đều bằng 9 nên chọn cụm trái. ID 895 cần e nối d với f, lân cận e kể cả chính nó có ba điểm. ID 945 cho h₃ lần lượt bằng 3 và 4.

Có một tệp tạm ghép khóa trước khi hoàn tất mọi công thức. Người tính không đọc giá trị khóa của các ID chưa tính. Để tái lập, chỉ dùng blind.py và solve.py trước bước đối chiếu. Không chứng nhận nguồn PDF, cách diễn đạt hay bộ chấm trình duyệt.

## Kiểm tra bổ sung của điều phối

Chạy `python -B tools/numeric/verify.py` tại gốc nhánh (Python 3.11 và Node). Kiểm tra 280 bản ghi với kết quả chạy lại, thay riêng từng khóa thêm 1 trong bộ nhớ và bắt đúng 280/280 thay đổi, 16 bài kiểm tra đã biết kết quả theo 16 nhóm cùng 9 ca biên của hàm chấm thực. Cột raw_error đo sai lệch trước làm tròn, absolute_error sau làm tròn. Các biểu thức được nhập thủ công cho bộ V14, không phải bộ giải tự đọc đề mới. Không tự động suy ra đã kiểm đủ từng họ công thức hay từng giả thiết từ việc khớp khóa.
