# P04 · Bàn giao

**BLOCKED một phần** · Nhánh audit/p04-coverage. SHA xuất phát 3395e55226efc4fd6f54d898baebd9289a8637a9. SHA-256 bank.json chuẩn LF 057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6.

Chạy `python tools/audit/validate.py` rồi `python audits/v15/coverage/coverage_matrix.py`. Đọc Q theo ID 0–999, sau đó nhóm ví dụ và mục lý thuyết theo thứ tự nhóm, cuối cùng duyệt từng trạng thái SVG. Kết quả khớp số liệu của 24/24 tệp theo context. [Ma trận](SLIDE_COVERAGE.csv) có 1.898 hàng dữ liệu. [Hướng dẫn](GUIDE_AUDIT.md) liệt kê 50 ví dụ, 81 liên kết tới 78 câu, 65 câu tự kiểm. [Trạng thái hình](states.csv) có 68 hàng trong 39 mục. [Đọc hình](VISUAL_COVERAGE.md) phân loại riêng 16/16 câu theo tiêu chí bỏ hình. [Nghiên cứu](RESEARCH_NOTES.md) ghi nguồn ngoài.

Chưa xác nhận lỗi S0–S3. Trạng thái đối chiếu PDF là needs_source cho toàn bộ ma trận, 0/24 PDF tại chỗ. Thiếu đề cương DOCX, tài liệu chiến thuật và ảnh mẫu gốc. Chi tiết từng tên tệp ở [kiểm kê](../base/source-inventory.md). Khi có nguồn, đối chiếu từng trang và hợp nhất ưu tiên theo lỗi P01/P02. Không thay đổi website.
