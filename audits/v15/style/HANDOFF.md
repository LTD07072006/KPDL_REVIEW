# P03 · Bàn giao ngày 27/12/2026

**ISSUES** trên nhánh audit/p03-style. Mốc đầu 3395e55226efc4fd6f54d898baebd9289a8637a9. V14, bank_sha256 057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6 theo LF.

- **PASS** khi chạy `python tools/audit/validate.py` từ gốc. Đủ 8 khối, 1.000 ID duy nhất, 560/160/280, 12×60 + 14×20, nâng cao 400, V10 54+36.
- Máy quét ID 0–999 và DM01 0–54. Đọc 99/99 cặp đề cử trong 499.500 cặp, gồm 36/240.000 cặp xuyên hai phần. Xem [phương pháp và mã chạy lại](SEMANTIC_DUPLICATES.md), [quyết định từng cặp](pairs.csv) và [phân tích phong cách](EXAM_STYLE_AUDIT.md).
- S0 0, S1 0, S2 5, S3 0 trong phạm vi P03. Ba đề xuất thay ID 466, 720, 918 và hai đề xuất chỉnh phương án ID 287, 557. Trạng thái issue cho năm ID đích. Không cấp trạng thái học thuật cho các ID khác. Chưa có xung đột đã xác nhận. P05 cần đối chiếu P01 và P02 trước khi chuyển P08.
- **BLOCKED · needs_source** cho đối chiếu ngoài kho. Thiếu ảnh gốc Entropy/Gini chưa nêu tên tệp, INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh(1).md và bản cục bộ của hai Google Docs ở [mục 4](../../../docs/INT3209-KPDL-Context-V14.md). Chưa có thông tin trang cho các mẫu này, chưa kiểm quyền truy cập từ xa. Thiếu KPDL_On tap.docx và [24 PDF](../base/source-inventory.md). Các trang liên quan ghi trong hai báo cáo theo ref. Có dm01.html là đề tự luyện.
- Chỉ ghi bốn tệp trong thư mục này. Không đổi website, baseline hoặc tài liệu điều phối. Không merge, push hay deploy. Khi có nguồn, kiểm lại SHA rồi đối chiếu mẫu gốc và năm ID đích.
