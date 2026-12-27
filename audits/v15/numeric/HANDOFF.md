# P02 · Bàn giao

PASS 280/280 trên nhánh audit/p02-numeric xuất phát từ P00 3395e55226efc4fd6f54d898baebd9289a8637a9. Đã chạy validate và solve. Danh sách ID cùng số hiển thị trong blind.jsonl và cases.jsonl. S0–S3 đều 0 trong phạm vi tính số.

Tệp thay đổi thuộc tools/numeric/ và audits/v15/numeric/. Không có xung đột. Xem NUMERICAL_VERIFICATION.md để biết phương pháp và giới hạn. Nhóm tích hợp đối chiếu lại bằng công cụ riêng, kiểm tra biên chấm và xác minh nguồn PDF theo trường sources.

## Kiểm tra bổ sung của điều phối

Chạy `python -B tools/numeric/verify.py` tại gốc nhánh (Python 3.11 và Node). Kiểm tra 280 bản ghi với kết quả chạy lại, thay riêng từng khóa thêm 1 trong bộ nhớ và bắt đúng 280/280 thay đổi, 16 bài kiểm tra đã biết kết quả theo 16 nhóm cùng 9 ca biên của hàm chấm thực. Cột raw_error đo sai lệch trước làm tròn, absolute_error sau làm tròn. Các biểu thức được nhập thủ công cho bộ V14, không phải bộ giải tự đọc đề mới. Không tự động suy ra đã kiểm đủ từng họ công thức hay từng giả thiết từ việc khớp khóa.
