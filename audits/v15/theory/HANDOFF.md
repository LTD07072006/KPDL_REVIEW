# P01 · Bàn giao

**BLOCKED một phần về nguồn.** Nhánh audit/p01-theory, nền P00 3395e55226efc4fd6f54d898baebd9289a8637a9. SHA-256 bank chuẩn LF 057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6.

Đã đọc 720/720 câu theo 12 batch, gồm 560 chọn một và 160 chọn nhiều. Mỗi câu có quyết định cho 4 phương án gốc, tổng cộng 2.880 lựa chọn. Kết luận cuối khớp 720/720 khóa. Không dùng số này làm tỷ lệ đúng lần đầu. Có 720 needs_source, 0 not_checked và 0 verified theo chuẩn đủ nguồn. Chưa xác nhận lỗi S0–S3 trong đối chiếu khóa. Các đề xuất về cách viết thuộc P03.

Chạy `python tools/audit/validate.py` rồi `python -X utf8 tools/audit/blind.py theory N` với N từ 1 đến 12. Từng batch-XX.jsonl ghi ID theo batches.json, display_id = id + 1. Trường options.select đánh dấu phương án cần chọn theo yêu cầu của đề, kể cả khi đề hỏi phát biểu sai. reason là lập luận chung, flags là gợi ý tìm kiếm. Chưa đối chiếu nội dung từng lời giải why với giáo trình. Cần lấy đúng tệp và trang ở sources, bổ sung bằng chứng cho từng lựa chọn, rà lại câu có điều kiện biên và các kết luận gây tranh luận.

Xem [nhật ký kiểm tra](THEORY_AUDIT.md) để biết các lượt phải làm lại. Không sửa web hay deploy.
