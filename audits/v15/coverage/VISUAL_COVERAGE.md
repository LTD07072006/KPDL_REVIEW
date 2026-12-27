# P04 · Dữ kiện cần đọc từ hình

Trên 1.000 câu, trường bảng có 293 câu, hình có 16 câu và giao bằng 0. Có 309 câu thuộc ít nhất một nhóm. 16 câu có hình đều thuộc 600 câu đầu và đều là lý thuyết. Không có hình ở 400 câu nâng cao hoặc 280 bài điền số. Đã kiểm tra kích thước hàng của 293 bảng. Chưa đánh giá tính bắt buộc của từng bảng.

## Thử bỏ hình

Đọc cả 16 lời dẫn và phương án, đối chiếu SVG nhúng trong [bank.json](../base/bank.json). Bỏ cả ảnh và văn bản thay thế, giữ nguyên đề và lựa chọn. Nếu cần lấy dữ kiện riêng trong hình để xác định đầy đủ đáp án thì tính là cần hình. Đây là phân loại theo dữ kiện, không yêu cầu học viên phải sử dụng thị giác khi đã có mô tả tương đương.

| ID từ 0 | Cần dữ kiện trong hình | Dữ kiện phải đọc | Có thể bỏ hình |
|---|---|---|---|
| 16–19 | 16, 17, 19 | Vị trí trung vị, hai mép hộp A và B, so độ dài IQR sau tịnh tiến | 18 chỉ hỏi đại lượng không được biểu diễn theo quy ước boxplot |
| 68–71 | 68, 70, 71 | Đường tới từng nút c và số đếm từng tiền tố | 69 suy ra đường a → c khi chèn giỏ, không tăng b |
| 108–111 | 108, 110, 111 | Nhánh tuổi, phép thử sinh viên và nhãn lá | 109 đã cho thay đổi ≤ thành < ở tuổi 30 |
| 200–203 | 200–203 | AB gộp ở 2, CD ở 4 và hai nhánh gặp nhau ở 8 | Không có |

Kết quả 13/16 cần dữ kiện từ hình, tức 13/1.000 toàn kho. Các hình có aria-label. Số câu này không đo khả năng tự đọc đồ thị trên thiết bị cụ thể.

## Phần lý thuyết

[Danh sách từng trạng thái](states.csv) ghi mục, tên, dữ kiện theo chú thích, viewBox và nhãn truy cập. Đã phân tích XML của 68/68 trạng thái trên 39 mục, trong đó 21 mục có nhiều trạng thái. Theo nhánh test trong [index.html](../../../index.html), mục 5.7, 7.4, 7.5 và 9.5 không chèn hình ban đầu phía trước câu hỏi. Không suy ra rằng 39 câu tự kiểm tra đều phụ thuộc hình. Chưa đối chiếu hình với slide gốc.

## Ưu tiên cho P10

- Thêm bài đọc số ở nhóm nâng cao. Có thể lấy dữ kiện từ một điểm trên ROC (L6.7) hoặc vị trí cửa sổ tích chập (L7.4). So lại trang nguồn ghi trong ma trận trước khi biên soạn.
- Phân biệt học khái niệm ở ID 18, 69, 109 với kiểm tra đọc hình. Giữ nếu mục tiêu là kiểm tra quy tắc. Nếu đổi mục tiêu, cần yêu cầu đọc tọa độ hoặc nhãn nút cụ thể.
- Không kết luận ba nhóm này sai chỉ vì giải được khi ẩn ảnh. Chưa có cơ sở xếp lỗi học thuật cho chúng.
