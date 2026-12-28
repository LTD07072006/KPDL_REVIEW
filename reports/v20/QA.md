# P18–P19 · Kiểm tra độc lập trước khi tích hợp V20

**ISSUES · V18** tại commit `455a207201841088566d03d61f51042d395b6021`. Thư mục `dist-v18` sạch khi kiểm tra. SHA-256 của `index.html` là `4e97fea389d52f1c0dda14f13bdf2dfcf3fe3143b21f5f62dfeab71d177e4011`. Biên bản này chỉ xác nhận kết quả V18. Chưa kiểm tra gói ZIP, quay lui, máy chủ thật hoặc bản công bố trong lượt này.

Chạy `python -B tests/regression/audit20.py dist-v18` với Python 3.11, Playwright 1.64.1 và Chrome 159.0.8154.109 trên Windows. Mỗi dòng dùng ngữ cảnh mới, mở tệp cục bộ khi trình duyệt ngoại tuyến. Chạy lại với đường dẫn thư mục bản cần đối chiếu. Mã thoát 1 tương ứng với 10 lần phát hiện hai vấn đề ở cả năm kích thước.

## Kết quả giao diện

Thời gian tính bằng ms, một mẫu mỗi ô, theo đồng hồ máy chạy từ trước thao tác tới khi phần tử hiện và qua hai khung hình. Bao gồm chi phí Playwright. Cột mở trang bắt đầu từ lệnh goto, chưa tính khởi động Chrome. Cột chuyển câu đo từ Enter ở nút Câu sau. Lọc trên 1.000 câu bằng “khoang cach”. Thư viện lý thuyết có 39 SVG. Đây là số đo tham khảo, không đủ để kết luận mức cải thiện.

| CSS px | Mở | Chuyển | Lọc | Thư viện | Bảng #894 rộng / khung / dịch ngang (px) | Tràn toàn trang |
|---|---:|---:|---:|---:|---|---|
| 360 × 900 | 1411,9 | 115,3 | 100,4 | 364,6 | 369 / 294 / 75 | Không |
| 390 × 900 | 500,9 | 36,2 | 105,0 | 279,2 | 369 / 324 / 45 | Không |
| 768 × 900 | 465,9 | 59,6 | 93,5 | 283,0 | 660 / 660 / 0 | Không |
| 1440 × 900 | 506,2 | 61,0 | 77,0 | 279,0 | 692 / 692 / 0 | Không |
| 720 × 450, DPR 2 | 448,4 | 71,5 | 76,9 | 211,7 | 612 / 612 / 0 | Không |

Dòng cuối mô phỏng vùng hiển thị CSS tương đương 1440 × 900 ở 200%. Không thao tác trực tiếp menu zoom. Không suy rộng thành chứng nhận WCAG, kiểm tra trình đọc màn hình hay đánh giá thị giác từng ký hiệu.

- **PASS** ở cả năm kích thước. Dùng Tab, Enter và gõ 123 vào câu đầu của đề 55 câu, chuyển câu, nộp với 54 câu trống và xác nhận, thấy điểm trên 70. Kiểm tra focus-visible và outline hoặc shadow tại các nút, ô đi qua đích. “khoảng cách” và “khoang cach” đều trả 274 câu. Tải lại giữa câu #894, mở tiếp và còn 123, chấm có chữ “Chưa đúng”. Mở đủ chín trang HTML. Liên kết trực tiếp `#ly-thuyet/2/2` và `#huong-dan/9/3` hiện đúng phần đọc và công thức.
- **PASS** ở 390 px. HTTP giả lập với route.fulfill tại `http://audit.invalid/study/sub/index.html#ly-thuyet/1/1/test`, về Tổng quan, mở DM01 cùng thư mục rồi Back. Hai ngữ cảnh tệp riêng lần lượt chặn getter localStorage và nạp dữ liệu V18 chỉ có log của câu 1. Cả hai giữ giá trị 42 khi chuyển qua câu sau rồi trở lại trong tab. Trường hợp chặn có cảnh báo ở chân trang.
- **ISSUES** bảng #894 cuộn riêng được nhưng thiếu caption, nhãn ARIA hoặc figcaption. Từ `#huong-dan/9/3`, mở Ôn tập lý thuyết rồi Back bỏ qua bài hướng dẫn. Hai hàm hiển thị ghi đè mục lịch sử bằng replaceState. Ngoài hai lỗi tự động, đọc mã refresh và result cho thấy nút số câu sử dụng lớp ok/bad, thiếu chữ thông báo trạng thái riêng từng nút.

## Đối chiếu nội dung

**PASS** 16/16 mẫu. So sánh nguyên bản từng bản ghi Q cùng ID với dist-v17, có 1.000 bản ghi giống nhau. Dùng một bộ sinh Python random.Random(3209), duyệt t từ 0 đến 15, chọn một bản ghi theo choice trên danh sách của nhóm theo thứ tự gốc. Số câu là id + 1. Chữ A–D theo thứ tự lựa chọn chưa đảo. Các phép tính dưới đây độc lập với hàm chấm của trang.

| Nhóm | Câu | Đáp án | Kiểm tra |
|---|---:|---|---|
| Hiểu dữ liệu | 20 | A,C,D | SVG cho A (2,3,6), B (4,6,8). Hai IQR đều 4, nửa trên A dài 3 so với 1. Trung vị B là 6, không có cỡ mẫu. |
| Khoảng cách | 627 | A | Tổng có trọng số dương bảo toàn các tiên đề metric. Lấy hai metric giống nhau cho hiệu bằng 0 và tích là bình phương khoảng cách, có thể vi phạm tam giác. Cộng 1 làm sai đường chéo. |
| Tiền xử lý | 320 | A,B,D | Điền trung bình giữ nguyên trung bình, tổng bình phương lệch và hai cực trị. Độ lệch chuẩn nhân căn bậc hai của n/(n+m). |
| Mẫu phổ biến | 687 | A | Bao đóng của X giữ nguyên số đếm và thuộc các tập đóng chứa X, nên lấy max(9,7,4) = 9. |
| Luật kết hợp | 395 | 8 | Bảng có 24 giỏ XY và 8 giỏ X thiếu Y. (24+k)/(32+k) ≥ 0,8 khi k ≥ 8. |
| Cây quyết định | 742 | A,C,D | Nhân đôi số mẫu giữ tỷ lệ lớp và nhánh nên giữ Gini, gain và gain ratio xác định. Số lỗi ở lá hỗn hợp tăng gấp đôi. |
| Bayes | 765 | A,C | Độc lập có điều kiện cho phép nhân trong lớp. Tỷ lệ hậu nghiệm nhân thêm tỷ số likelihood. Trộn hai lớp có phân phối khác nhau có thể gây phụ thuộc. |
| K láng giềng | 290 | D (sai) | Khoảng cách từ truy vấn tới các mẫu cũ không đổi. Chỉ Q mới thay được P. |
| Đánh giá | 808 | A | Một dương và một âm chuyển sang dự đoán dương làm cả TPR và FPR tăng. |
| K-means | 540 | A | SSE nhỏ nhất tại trung bình (1+2+3+4)/4 = 2,5. |
| Phân cấp | 547 | A | Gộp A và B trước. Khoảng cách trung bình AB tới C là (5+3)/2 = 4 bằng CD, nên dùng quy tắc hòa. |
| DBSCAN | 233 | A | Điểm chưa đủ MinPts là nhiễu tạm thời, vẫn có thể trở thành điểm biên. |
| Ngoại lai | 473 | 3 | Từ 4 đến 0,2,3,7,12 được dãy khoảng cách đã sắp 1,2,3,4,8. |
| Học sâu | 279 | A | Nút đầu ra mới nhận ba trọng số từ ba nút ẩn và một bias. |
| Ngôn ngữ | 291 | A | df bằng 0 khiến N/df không xác định khi không làm trơn. |
| Gợi ý | 301 | A | So sánh thể loại và đạo diễn là so đặc trưng nội dung phim. |
