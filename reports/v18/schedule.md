# P14 · Lịch ôn và sao lưu

Nền 35225c647696cec66a55331624699237e0d4e4d1. Chạy node tests/regression/schedule18.cjs với đồng hồ giả tại Asia/Ho_Chi_Minh và America/New_York. Đạt các ca đổi ngày, quá hạn, khôi phục offline, nhập lặp, ID cũ, xung đột và lỗi ghi bộ nhớ.

Tính lại bậc từ nhật ký đã lưu theo ngày trên thiết bị. Các khoảng là 1, 3, 7, 14 và 30 ngày. Trả lời sai về bậc 0 và được luyện lại sau ba lượt cùng loại hoặc sang ngày mới. Đúng sau khi xem lời giải trong ngày không lên bậc.

Xuất JSON gồm nhật ký học V18 và thẻ đã lưu. Không chuyển bảng điểm và bài đang làm. Nhập thử kiểm tra cấu trúc, ID, phiên bản và mã sự kiện. Trước khi hợp nhất, lưu bản sao cục bộ. Khi hết dung lượng, giữ dữ liệu cũ. Nên xuất định kỳ trước khi đổi đường dẫn hoặc trình duyệt.
