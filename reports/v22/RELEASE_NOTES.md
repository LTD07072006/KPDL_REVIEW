# INT3209 V22 · Ôn trọng tâm

Từ trang chủ chọn **Ôn trọng tâm**. Bản đồ và các đường dẫn đều chạy được trong tệp index.html ngoại tuyến. Phiên bản này bổ sung công cụ luyện tập và giữ dữ liệu học, ngân hàng cùng quy tắc chấm thi của V21.

| Mục | Cách thử | Kết quả mong đợi |
|---|---|---|
| P20 | Mở `#trong-tam`, chọn Phân cụm | Truy ngược được chuyên đề khoảng cách, đi tiếp được ngoại lai |
| P21 | Mở `#trong-tam/chuong/6` | Chọn chương và mở bài chi tiết từ từng ý |
| P22 | Mở `#trong-tam/bay/6` | Chọn đúng hoặc sai trước khi đọc phản hồi, làm lại từng chủ đề |
| P23 | Mở `#trong-tam/bai-tap` | Mỗi dạng có dấu hiệu nhận biết, công thức, bài mẫu, diễn giải từng phép tính và lỗi dễ mắc |
| P24 | Mở `#trong-tam/tap/1/0/1` | Chấm riêng từng bước, thử lại, dùng gợi ý, mở lời giải và xem số bước tự làm đúng lần đầu |
| P25 | Đổi dữ kiện hoặc đổi chiều tính | Mỗi dạng có 20 bộ theo chỉ số 0–19. Bấm tiếp sau bộ 20 quay về bộ 1. URL giữ nguyên bài đã chọn |

## Nội dung và quy ước

Chín chương cùng hai chuyên đề có 60 ý và 44 nhận định kèm giải thích. Lộ trình là gợi ý dựa trên quan hệ kiến thức. Đây không phải dự đoán tần suất ra thi.

12 dạng được chọn từ nội dung V21 và các bài tính có thể kiểm tra ngược. Gồm trung bình và khuyết dữ liệu, min–max, Euclid, cosine, support/confidence/lift, K-means và SSE, linkage, silhouette, Gini, Naive Bayes, precision/recall/F1 và NDCG. Bài mẫu dùng bộ 1 chiều xuôi. Nút tự làm bắt đầu ở bộ 2.

- Sai số tuyệt đối tối đa 0,0005, dấu phẩy hoặc chấm thập phân, cho phép phân số và phần trăm. Giữ độ chính xác khi thay số ở bước sau. Chấm kết quả số từng bước theo dữ kiện chuẩn, chưa chấm lập luận tự luận hoặc chuyển tiếp kết quả sai.
- Điểm lần đầu được tính theo từng bước. Nhập sai định dạng không tính lượt. Nếu đã trả lời sai, dùng gợi ý hoặc mở lời giải của bước đó thì bước ấy không được tính độc lập. Làm lại sẽ khởi tạo lượt mới. Không dùng chỉ số này làm điểm thi.
- Tiến độ riêng trong sessionStorage của tab. Khi trình duyệt chặn lưu trữ, dữ liệu tạm chỉ tồn tại trong trang đang mở. Không yêu cầu tài khoản.

## Kiểm tra từ gốc kho mã

```powershell
python -B tools/build/build_v22.py --zip ../INT3209-KPDL-1000-v22.zip
node tests/regression/focus22.cjs
python -B tests/regression/focus22.py
```

Node kiểm tra cú pháp số, đáp án mẫu đối chiếu riêng cho 24 trường hợp, tính xác định và khả năng chấm 480 đề với 1.760 bước. Playwright kiểm tra 44 nhận định và 88 bước ở bộ 20 cả hai chiều trên 360 và 1280 px. Kiểm thử tự động không thay thế thẩm định học thuật từng câu.

Xem [nghiên cứu](RESEARCH.md), [kiểm tra ngân hàng](DISTRIBUTION.md) và [660 lượt thi mô phỏng](EXAMS.md). Các đề xuất nghiên cứu là hướng thiết kế. Chưa đo mức tăng điểm trên lớp INT3209.
