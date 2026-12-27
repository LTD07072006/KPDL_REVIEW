# P04 · Kiểm tra học liệu

Mã M và L dùng chỉ số nhóm.mục từ 1, trùng với vị trí trong trang. Mã Q trong CSV từ 0. Kiểm tra cấu trúc, đường dẫn và giới hạn trang theo bảng mục 4 của context. Chưa so nội dung với PDF hoặc chấm lại bài.

## Chín dạng bài tập

| Dạng | Ví dụ | Số câu hiển thị được liên kết |
|---|---|---|
| Xu hướng trung tâm | 5 | 361, 362, 477, 478, 573 |
| Độ phân tán và biểu đồ hộp | 4 | 363, 364, 469, 470 |
| Tương quan và kiểm định | 4 | 367, 368, 619, 620, 623, 624, 625 |
| Làm sạch dữ liệu | 3 | 383, 384, 381, 382, 669 |
| Biến đổi dữ liệu | 10 | 379, 380, 381, 382, 385, 386, 387, 669, 670 |
| Khoảng cách | 10 | 370, 371, 372, 373, 374, 375, 451, 452, 453, 458, 999, 1000, 644, 646, 377, 869 |
| Đánh giá phân cụm và phân lớp | 5 | 584, 583, 433, 434, 438, 439, 440, 441, 581, 582 |
| Cây quyết định | 6 | 406, 407, 408, 409, 410, 411, 412, 414, 578, 744, 745, 746, 747 |
| Naive Bayes | 3 | 415, 416, 417, 418, 419, 420, 421, 422, 423, 579, 769, 770 |

81 lượt dẫn đến 78 câu. Số câu xuất hiện ở nhiều dạng gồm 381, 382, 669. Liên kết lặp giữa các dạng được giữ nguyên.

## 50 ví dụ

| Mã | Tên | Tệp và trang được dẫn | Kiểm tra cấu trúc |
|---|---|---|---|
| M1.1 | Trung bình cộng (mean) | P03 tr. 52–55, P05 tr. 51–53 | 3 bước, có công thức và kết quả |
| M1.2 | Trung bình có trọng số và bảng tần số | P03 tr. 54, P22 tr. 52 | 3 bước, có công thức và kết quả |
| M1.3 | Trung vị (median) với số phần tử chẵn hoặc lẻ | P03 tr. 56–57, P05 tr. 54–55 | 4 bước, có công thức và kết quả |
| M1.4 | Mốt (mode) và trường hợp có nhiều mốt | P03 tr. 58, P22 tr. 56 | 3 bước, có công thức và kết quả |
| M1.5 | Trung điểm khoảng biến thiên (midrange) | P03 tr. 59, P05 tr. 57 | 3 bước, có công thức và kết quả |
| M2.1 | Khoảng biến thiên (range) | P03 tr. 63, P22 tr. 61 | 3 bước, có công thức và kết quả |
| M2.2 | Phân vị, thập phân vị và bách phân vị (quantiles) | P03 tr. 64–68, P05 tr. 62–65 | 4 bước, có công thức và kết quả |
| M2.3 | Tứ phân vị và khoảng tứ phân vị (quartiles, IQR) | P03 tr. 69, P03 tr. 75, P05 tr. 64–65, P05 tr. 70 | 4 bước, có công thức và kết quả |
| M2.4 | Biểu đồ hộp, râu và ngoại lai (box-plot) | P03 tr. 71–75, P22 tr. 66–70 | 5 bước, có công thức và kết quả |
| M3.1 | Tương quan tuyến tính Pearson | P03 tr. 86–92, P05 tr. 81–82, P03 tr. 106 | 5 bước, có công thức và kết quả |
| M3.2 | Spearman khi không có đồng hạng | P03 tr. 94–95, P22 tr. 87–88, P24 tr. 190 | 4 bước, có công thức và kết quả |
| M3.3 | Tương quan hạng Spearman khi có giá trị trùng | P03 tr. 94–95, P22 tr. 81–82, P22 tr. 87–88 | 6 bước, có công thức và kết quả |
| M3.4 | Kiểm định độc lập chi bình phương (χ², chi-square test) | P03 tr. 97–103, P05 tr. 90–96, P03 tr. 106 | 6 bước, có công thức và kết quả |
| M4.1 | Điền giá trị thiếu bằng trung bình hoặc trung vị | P04 tr. 12–19, P21 tr. 18–21 | 4 bước, có công thức và kết quả |
| M4.2 | Dùng hồi quy để điền thiếu và kiểm tra nhiễu | P04 tr. 18, P04 tr. 27, P13 tr. 142–143 | 4 bước, có công thức và kết quả |
| M4.3 | Nhận diện điểm nhiễu bằng mật độ | P04 tr. 28, P07 tr. 50–55, P20 tr. 106–107 | 4 bước, có công thức và kết quả |
| M5.1 | Chuyển thuộc tính định danh thành các cột nhị phân | P04 tr. 44–45, P21 tr. 46 | 3 bước, có công thức và kết quả |
| M5.2 | Đổi văn bản thành vectơ tần suất | P04 tr. 46, P21 tr. 47 | 4 bước, có công thức và kết quả |
| M5.3 | Rời rạc hóa theo độ rộng hoặc số phần tử bằng nhau | P04 tr. 38–42, P21 tr. 42–44 | 4 bước, có công thức và kết quả |
| M5.4 | Rời rạc hóa theo thang logarit | P04 tr. 41, P21 tr. 43 | 4 bước, có công thức và kết quả |
| M5.5 | Rời rạc hóa bằng phân cụm K-means | P04 tr. 43, P20 tr. 55–58 | 4 bước, có công thức và kết quả |
| M5.6 | Chuyển chuỗi thời gian thành ký hiệu bằng SAX | P04 tr. 47, P21 tr. 48 | 3 bước, có công thức và kết quả |
| M5.7 | Làm mịn bằng trung bình, trung vị hoặc biên thùng | P04 tr. 25–26, P04 tr. 48, P21 tr. 27–28 | 5 bước, có công thức và kết quả |
| M5.8 | Chuẩn hóa min–max sang một miền mới | P04 tr. 52, P21 tr. 53, P21 tr. 57 | 3 bước, có công thức và kết quả |
| M5.9 | Chuẩn hóa điểm z và chọn mẫu số | P04 tr. 53, P03 tr. 79–81, P21 tr. 54, P21 tr. 58 | 4 bước, có công thức và kết quả |
| M5.10 | Chuẩn hóa bằng dịch dấu thập phân | P04 tr. 54, P21 tr. 55 | 3 bước, có công thức và kết quả |
| M6.1 | Khoảng cách Manhattan, Euclid, Minkowski và Chebyshev | P07 tr. 12–13, P23 tr. 7–9, P13 tr. 110–111 | 4 bước, có công thức và kết quả |
| M6.2 | Độ tương tự cosine và khoảng cách cosine | P07 tr. 14, P23 tr. 11 | 3 bước, có công thức và kết quả |
| M6.3 | Hamming, độ khác biệt định danh và Jaccard | P07 tr. 15–16, P23 tr. 10, P23 tr. 18, P23 tr. 26 | 4 bước, có công thức và kết quả |
| M6.4 | Khoảng cách khi có nhiều kiểu thuộc tính | P23 tr. 18–24 | 4 bước, có công thức và kết quả |
| M6.5 | Độ phân kỳ Kullback–Leibler có hướng | P23 tr. 13–16, P07 tr. 17 | 4 bước, có công thức và kết quả |
| M6.6 | Khoảng cách chỉnh sửa Levenshtein | P23 tr. 28–30 | 4 bước, có công thức và kết quả |
| M6.7 | Single, complete, average và centroid linkage | P07 tr. 32, P20 tr. 43–45 | 5 bước, có công thức và kết quả |
| M6.8 | Chọn cặp cụm để gộp và cập nhật khoảng cách | P07 tr. 32–33, P20 tr. 43–46, P16 tr. 417–419 | 4 bước, có công thức và kết quả |
| M6.9 | Bán kính và đường kính của cụm sau khi gộp | P07 tr. 32, P20 tr. 46 | 3 bước, có công thức và kết quả |
| M6.10 | Mức tăng sai số khi gộp theo Ward | P16 tr. 416–417 | 4 bước, có công thức và kết quả |
| M7.1 | Silhouette của một điểm | P07 tr. 73–75, P20 tr. 126–127, P13 tr. 526–527 | 5 bước, có công thức và kết quả |
| M7.2 | Silhouette toàn bộ dữ liệu | P07 tr. 73–75, P20 tr. 126–127, P13 tr. 526–527 | 5 bước, có công thức và kết quả |
| M7.3 | Ma trận nhị phân và F₁ | P10 tr. 15–18, P19 tr. 117–119, P16 tr. 614–615 | 5 bước, có công thức và kết quả |
| M7.4 | Micro P, R và F₁ | P10 tr. 19–21, P19 tr. 117–121, P16 tr. 612–614 | 6 bước, có công thức và kết quả |
| M7.5 | Macro P, R và F₁ | P10 tr. 19–21, P19 tr. 117–121, P16 tr. 612–614 | 6 bước, có công thức và kết quả |
| M8.1 | Gini và entropy của một nút | P10 tr. 35, P10 tr. 39, P08 tr. 33–34 | 5 bước, có công thức và kết quả |
| M8.2 | Chọn phép chia theo Gini của CART | P10 tr. 35–38, P19 tr. 55–61 | 5 bước, có công thức và kết quả |
| M8.3 | Chọn thuộc tính bằng Information Gain của ID3 | P10 tr. 39–40, P01 tr. 23–25, P19 tr. 41–49 | 5 bước, có công thức và kết quả |
| M8.4 | Tính SplitInfo và Gain Ratio của C4.5 | P10 tr. 40, P01 tr. 33–36, P13 tr. 377–378 | 5 bước, có công thức và kết quả |
| M8.5 | Tìm ngưỡng chia một thuộc tính số | P19 tr. 51, P19 tr. 57–58, P08 tr. 38 | 5 bước, có công thức và kết quả |
| M8.6 | Tính tiếp ở nút con và dự đoán tại lá | P01 tr. 23–25, P01 tr. 29–31, P19 tr. 30–32 | 5 bước, có công thức và kết quả |
| M9.1 | Naive Bayes với thuộc tính rời rạc | P10 tr. 55–58, P19 tr. 15–17, P19 tr. 20–22 | 5 bước, có công thức và kết quả |
| M9.2 | Làm trơn Laplace khi có số đếm bằng 0 | P19 tr. 17, P19 tr. 19, P13 tr. 391–392 | 5 bước, có công thức và kết quả |
| M9.3 | Naive Bayes với thuộc tính số có phân phối chuẩn | P19 tr. 15–16, P22 tr. 73–74, P13 tr. 389–390 | 6 bước, có công thức và kết quả |

## 65 mục tự kiểm tra

| Mã | Tên | Tệp và trang được dẫn | Kiểm tra cấu trúc |
|---|---|---|---|
| L1.1 | Từ dữ liệu đến tri thức | P02 tr. 17–23, P13 tr. 43–47 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L1.2 | Đọc quy trình CRISP-DM | P02 tr. 20–23, P03 tr. 6–11 | 2 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L1.3 | Đọc đầu ra để gọi tên bài toán | P02 tr. 31–32, P13 tr. 52–57, P13 tr. 61–62 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L1.4 | Đơn vị quan sát và cấu trúc | P02 tr. 28–29, P03 tr. 38–46, P13 tr. 49–51 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L1.5 | Mẫu phổ biến và giá trị sử dụng | P02 tr. 22, P13 tr. 54–55, P03 tr. 106 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L2.1 | Thang đo và phép biến đổi | P03 tr. 14–23 | 2 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L2.2 | Quan sát độc lập và dữ liệu có cấu trúc | P03 tr. 25–32, P03 tr. 34–46 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L2.3 | Biểu đồ hộp và phân phối lệch | P03 tr. 60–63, P03 tr. 69–81, P05 tr. 66–70 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L2.4 | Histogram và biểu đồ cột | P04 tr. 68–69, P13 tr. 90–92 | 2 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L2.5 | Biểu đồ Q–Q và đường tham chiếu | P13 tr. 88–91 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L2.6 | Đám mây điểm và góc Pearson | P03 tr. 84–92, P13 tr. 91–93, P22 tr. 81–82 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L2.7 | Tương quan hạng và kiểm định độc lập | P03 tr. 84–89, P03 tr. 94–106, P22 tr. 87–88 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L3.1 | Giá trị thiếu và thời điểm dự đoán | P04 tr. 12–19, P10 tr. 14, P13 tr. 407–408 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L3.2 | Tích hợp và xung đột dữ liệu | P04 tr. 20–23, P04 tr. 30–34, P04 tr. 49 | 2 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L3.3 | Chia khoảng, làm mịn và mã hóa | P04 tr. 24–28, P04 tr. 37–45, P04 tr. 48 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L3.4 | Đổi thang đo và láng giềng | P04 tr. 51–56, P23 tr. 7–9 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L3.5 | PCA và phép chiếu trực giao | P04 tr. 59–67, P21 tr. 64–66 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L3.6 | Lấy mẫu và mức đại diện | P04 tr. 74–89, P04 tr. 90–97 | 2 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L4.1 | Giao dịch và mẫu phổ biến | P06 tr. 10–18, P15 tr. 219–225 | 2 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L4.2 | Đọc dàn tập mục và mã giả Apriori | P06 tr. 23–37, P18 tr. 38–41, P15 tr. 227–230 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L4.3 | Phổ biến, đóng và cực đại | P13 tr. 284–285, P14 tr. 121–122, P16 tr. 276–279 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L4.4 | Sinh luật và đổi chiều | P06 tr. 16–18, P06 tr. 38–39, P18 tr. 43–48 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L4.5 | FP-tree và đường tiền tố | P06 tr. 42–58, P18 tr. 51–61 | 2 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L4.6 | Luật mạnh và mức liên hệ | P06 tr. 63–70, P18 tr. 70–81, P16 tr. 347–349 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L5.1 | Hình dạng cụm và thang đo | P07 tr. 6–14, P20 tr. 15–17, P04 tr. 52–54 | 1 lựa chọn đúng theo khóa, 3 trạng thái hình |
| L5.2 | Cắt cây phân cấp | P07 tr. 26–33, P20 tr. 38–42, P20 tr. 47–50 | 2 lựa chọn đúng theo khóa, 3 trạng thái hình |
| L5.3 | Linkage và hiệu ứng dây chuyền | P07 tr. 32–33, P20 tr. 43–46, P16 tr. 417–418 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L5.4 | K-means và đường phân chia | P07 tr. 37–45, P20 tr. 55–61, P20 tr. 63–66 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L5.5 | Chọn k và chọn đại diện | P07 tr. 44–48, P20 tr. 66–71, P20 tr. 117–121 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L5.6 | DBSCAN và hướng lan cụm | P07 tr. 50–59, P20 tr. 106–111 | 2 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L5.7 | Silhouette và nhãn tham chiếu | P07 tr. 65–80, P20 tr. 126–132 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L5.8 | Gán mềm và mô hình hỗn hợp | P20 tr. 75–80, P20 tr. 88–95, P20 tr. 101–102 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L6.1 | Huấn luyện, chọn mô hình và kiểm thử | P10 tr. 5–14, P19 tr. 132–136, P04 tr. 52–53 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L6.2 | Từ cây quyết định đến miền phẳng | P10 tr. 25–32, P08 tr. 12–14, P19 tr. 33–37, P19 tr. 68–71 | 2 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L6.3 | Độ hỗn tạp và chọn nút | P10 tr. 32–42, P08 tr. 33–46, P19 tr. 41–58, P01 tr. 33–36 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L6.4 | Naive Bayes và biến phụ thuộc | P10 tr. 53–64, P19 tr. 10–23 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L6.5 | k-NN và đường biên địa phương | P10 tr. 65–66, P19 tr. 82–85, P07 tr. 38–40 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L6.6 | SVM và hai đường lề | P10 tr. 67–70 | 2 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L6.7 | Đọc ROC khi trượt ngưỡng | P10 tr. 22, P19 tr. 124–130 | 1 lựa chọn đúng theo khóa, 5 trạng thái hình |
| L6.8 | Ma trận nhầm lẫn và lớp hiếm | P10 tr. 15–21, P19 tr. 113–121, P19 tr. 128–130 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L6.9 | Học bán giám sát và vùng mật độ thấp | P10 tr. 71–77, P10 tr. 82–87 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L7.1 | Học biểu diễn từ ảnh | P09 tr. 14–22, P09 tr. 24–26 | 2 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L7.2 | Nơron và biên quyết định | P09 tr. 31–33, P09 tr. 44–49 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L7.3 | Đọc một vòng huấn luyện | P09 tr. 34–43, P09 tr. 49–51 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L7.4 | Bộ lọc trượt trong CNN | P09 tr. 53–57 | 2 lựa chọn đúng theo khóa, 4 trạng thái hình |
| L7.5 | Gộp vùng và thông tin vị trí | P09 tr. 58–60 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L7.6 | Đọc đường truyền bộ nhớ LSTM | P09 tr. 65–78 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L7.7 | Đọc một hàng của ma trận chú ý | P09 tr. 79–81, P09 tr. 85–89 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L8.1 | Tách tiếng, tách từ và gán nhãn | P11 tr. 4–5, P11 tr. 18–24 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L8.2 | Thực thể, quan hệ và sự kiện | P11 tr. 28–35 | 2 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L8.3 | Túi từ và trọng số TF–IDF | P11 tr. 36–42 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L8.4 | Vị trí của từ trong không gian nhúng | P11 tr. 43–47, P09 tr. 86–88 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L8.5 | Từ chuỗi sang đồ thị văn bản | P11 tr. 60–63, P09 tr. 64–69 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L8.6 | Đọc bảng kết quả tóm tắt | P11 tr. 48 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L9.1 | Nguồn thông tin của hệ gợi ý | P12 tr. 16–26, P12 tr. 29–33, P24 tr. 24–25 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L9.2 | Đọc theo hàng hay theo cột | P12 tr. 37–40, P24 tr. 43–47, P24 tr. 55–56, P17 tr. 55–56 | 1 lựa chọn đúng theo khóa, 2 trạng thái hình |
| L9.3 | Hình học của nhân tử ẩn | P12 tr. 41, P24 tr. 118–123, P17 tr. 137 | 2 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L9.4 | Tín hiệu ngầm và thứ tự giỏ hàng | P12 tr. 37–38, P12 tr. 42–49, P12 tr. 53 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L9.5 | Đúng món và đúng thứ hạng | P12 tr. 52–58 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L10.1 | Quả cầu của một độ đo | P23 tr. 5–9, P07 tr. 12–13 | 2 lựa chọn đúng theo khóa, 3 trạng thái hình |
| L10.2 | Góc, độ dài và phần giao | P23 tr. 10–11, P23 tr. 26, P13 tr. 110–115 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L10.3 | Thuộc tính hỗn hợp | P23 tr. 18–24, P13 tr. 105–110 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L10.4 | Phân phối và chuỗi ký tự | P23 tr. 13–16, P23 tr. 28–30 | 1 lựa chọn đúng theo khóa, 0 trạng thái hình |
| L11.1 | Ngoại lai theo bối cảnh | P13 tr. 581–585, P14 tr. 272–273 | 1 lựa chọn đúng theo khóa, 1 trạng thái hình |
| L11.2 | Mật độ cục bộ và LOF | P13 tr. 597–603, P14 tr. 272–277 | 2 lựa chọn đúng theo khóa, 0 trạng thái hình |

## Giới hạn và việc cần làm

Các tổng theo 24 tệp trùng bảng trong context. Một hàng CSV ứng với một lần dẫn, kể cả khi một câu dẫn nhiều khoảng trang cùng tệp. Cột formula trống nếu không có trường công thức riêng. Cờ mã giả chỉ xét cụm từ “mã giả”. Không suy ra slide có hoặc thiếu nội dung từ các trường này.
Khi có DOCX, đối chiếu từng dạng với đề cương. Khi có PDF, xem trang được dẫn, kiểm tra điều kiện công thức và ký hiệu, ghi phạm vi đọc riêng. Ưu tiên các mục liên quan phát hiện S0/S1 từ P01 và P02.
