# P01 · Kiểm tra lý thuyết

**ISSUES · P01 đang làm.** Nhánh audit/p01-theory, nền P00 3395e55226efc4fd6f54d898baebd9289a8637a9. V14 bank_sha256 057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6.

Đã xuất 720 ID duy nhất (560 single, 160 multiple). Đã đọc bốn phương án, ghi lập luận và so khóa 540/720, tất cả 540 khớp theo chỉ số gốc. 540 needs_source, 180 not_checked, 0 verified. Chưa phát hiện S0, S1, S2 hay S3 (0 mỗi mức trong phần đã so). Chưa có bằng chứng PDF cho 720/720, tên và trang cần đọc nằm ở sources từng ID. Chưa hoàn tất rà nghĩa từng lời giải.

python tools/audit/validate.py PASS. Chạy python -X utf8 tools/audit/blind.py theory N (1–12). Tệp batch-01.jsonl đến batch-12.jsonl giữ thứ tự ID của batches.json, display_id = id + 1. Tiếp tục từ batch 10, ID 962. Chỉ thay tệp trong audits/v15/theory gồm 12 batch, THEORY_AUDIT.md và HANDOFF.md. Chưa có xung đột Git.

## Cách đọc bằng chứng

options.select cho biết có chọn theo yêu cầu đề, kể cả đề hỏi phát biểu sai. reason là lập luận chung cho bốn phương án theo thứ tự gốc. flags chỉ là gợi ý bằng từ khóa. Trước khi so, đã lưu lựa chọn và lập luận từ bản ẩn khóa. Sau đó kiểm tra tập chỉ số và sự hiện diện bốn lời giải why. Chưa xác nhận lời giải đúng về nội dung hay trích dẫn. Thiếu PDF là giới hạn kiểm chứng, không tự tính là lỗi S1.

Checkpoint trung gian 4b068ee đã sao chép khóa tự động vào các dòng chưa làm, không hiển thị nội dung cho người giải. Các dòng đó được tạo lại từ bản ẩn khóa trước khi đọc. Không dùng số liệu tạm ở commit đó.
