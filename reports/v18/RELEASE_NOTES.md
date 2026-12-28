# V18 · Ôn tập theo điểm yếu

Giải nén INT3209-KPDL-1000-v18.zip và mở index.html. Không triển khai production. Dữ liệu 1.000 câu, 77 bài lý thuyết và 59 ví dụ khớp V17. [Nguồn và giới hạn](RESEARCH.md).

- [Ôn cá nhân](stats.md) ưu tiên 7 câu kỹ năng yếu, 5 câu cần ôn và 3 câu mới, bù khi thiếu. Cần 3 câu có đáp án lần đầu để hiện tỷ lệ. Dưới 70% được ưu tiên. Thời gian chỉ là ước lượng khi câu đang hiện, dừng khi mất tiêu điểm, ẩn trang hoặc sau 60 giây không thao tác. Lượt cũ thiếu chi tiết được tách riêng.
- [Lịch ôn](schedule.md) có xuất và nhập thử JSON. Khi mở từ ổ đĩa, trình duyệt có thể tách bộ nhớ theo đường dẫn. V18 chỉ đọc được dữ liệu cũ nếu trình duyệt cho phép truy cập cùng vùng lưu.
- [Thẻ học](cards.md) tách tự đánh giá khỏi điểm thi. Nút tra công thức có trong lời giải sai.
- [660 đề thử](EXAMS.md) đạt 330 lượt thường và 330 lượt nâng cao. Giao diện đạt ở 360 và 1280 px. Không suy ra điểm thi thật.

## Tái lập từ thư mục repo

Dùng Python với Playwright, Chrome, Chromium, PyMuPDF và Node. Kiểm thử so sánh cần dist-v17 đã dựng.

    python -B tools/build/build_v18.py --zip ../INT3209-KPDL-1000-v18.zip
    node tests/regression/stats18.cjs
    node tests/regression/schedule18.cjs
    python -B tests/regression/study18.py
    python -B tests/regression/ui.py dist-v18
    python -B tests/regression/exams.py dist-v18

SHA-256 ZIP 2F68F75AA4E8EEA0518831F2A13A178571DB9F8D86183D1A94A93E68FDD124CF
