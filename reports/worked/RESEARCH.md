# Đối chiếu đề cương KPDL với bài giảng

**ISSUES** — Đã đối chiếu 9/9 nhóm phần I tại mốc `9405e1c28573c3b9165ce59b1d6b1c63627a9d1e`. Có lỗi số liệu và ký hiệu trong tài liệu nguồn. Các phép tính dưới đây cho phép kiểm tra lại từng trường hợp.

Đọc trực tiếp các đoạn văn trong `../Tai-lieu-KPDL/KPDL_On tap.docx` bằng python-docx. Giữ thứ tự đề cương. Dòng 4 bị ngắt ở “và n” nhưng phần tiếng Anh ghi đủ hai nội dung. Đọc PDF cùng thư mục bằng PyMuPDF, trích chữ và dựng ảnh để kiểm tra bảng, dấu và công thức. **Trang** tính từ 1 theo vị trí vật lý trong PDF. Chẳng hạn, hai trang 69–70 của bản Hiểu dữ liệu tiếng Việt cùng in số 065.

Các đoạn **Kiểm tra** là kết quả tính lại từ dữ liệu hoặc hệ quả của công thức. **Bổ sung** là quy ước đề xuất hay ví dụ tự đặt. Ưu tiên quy ước đề bài khi có chỉ định. Giữ phân số hoặc đủ chữ số đến bước cuối. Phạm vi kiểm tra là các mục và ví dụ dẫn dưới đây, không bao gồm rà soát toàn bộ giáo trình hay xác nhận đáp án chính thức.

## I. Tính toán và công thức

### 1. Xu hướng trung tâm

- `02-data-understanding.pdf`, tr. 51, 54–57 và `2. Hieu du lieu (2).pdf`, tr. 56–59. Mean = Σx/n. Sắp tăng trước khi lấy median, với n chẵn lấy trung bình hai số giữa. Mode gồm các giá trị có tần số lớn nhất, bản Việt quy ước không có mode nếu mỗi giá trị chỉ xuất hiện một lần. Midrange = (min + max)/2.
- **Kiểm tra** — `02-data-understanding.pdf`, tr. 57. Dãy lương có tổng 840 nghìn USD, n = 12. Mean = 70, median = (52 + 56)/2 = 54, mode = 52, midrange = 122.5. Đổi riêng số lớn nhất tăng 10 thì mean tăng 10/12 và midrange tăng 5, median và mode giữ nguyên.

### 2. Khoảng biến thiên, phân vị, tứ phân vị, IQR và biểu đồ hộp

- `02-data-understanding.pdf`, tr. 61–67, 69–70. Range = max − min. Có k−1 mốc chia thành k phần theo tần suất. Q1, Q2, Q3 ứng với 25%, 50%, 75%. IQR = Q3 − Q1. Với 17 số ở tr. 69, kết quả 31, 41, 53 khớp cách đưa trung vị vào cả hai nửa rồi lấy trung vị từng nửa. Đây là cách tái tạo ví dụ, slide không ấn định một thuật toán nội suy cho mọi n.
- **Kiểm tra** — `2. Hieu du lieu (2).pdf`, tr. 69, 72, 75–76. Với 12 mức lương, range = 185. Lấy trung vị hai nửa cho Q1 = (47 + 50)/2 = 48.5, Q2 = 54, Q3 = (62 + 70)/2 = 66. IQR = 17.5. Hai ngưỡng Q1 − 1.5 IQR và Q3 + 1.5 IQR là 22.25 và 92.25. Râu kết thúc ở quan sát trong ngưỡng xa nhất mỗi phía, tức 30 và 70. Vẽ riêng 110 và 215. Max của tóm tắt năm số vẫn là 215.
- **Lỗi đã kiểm tra** — `2. Hieu du lieu (2).pdf`, tr. 70 ghi Q1 = 47, Q2 = 52, Q3 = 32, IQR = 15. Số 32 không thuộc dãy và 32 − 47 = −15. Chọn trực tiếp vị trí 3, 6, 9 cho 47, 52, **62**, khớp Q1, Q3 và IQR = 15 của `02-data-understanding.pdf`, tr. 65. Phân biệt lỗi 32 với việc đổi cách lấy phân vị ở tr. 70 bản Anh.

### 3. Pearson, Spearman và kiểm định χ²

- `02-data-understanding.pdf`, tr. 81, 85. Đặt u = x − x̄, v = y − ȳ trên từng cặp. Pearson r = Σuv/√(Σu² × Σv²). **Kiểm tra** 15 cặp giờ học và GPA cho 0.731459, khớp 0.7315. Nếu một cột hằng, mẫu số bằng 0 và r không xác định.
- `02-data-understanding.pdf`, tr. 87–88 và `2. Hieu du lieu (2).pdf`, tr. 95. Spearman là Pearson của hai cột hạng, giữ nguyên cặp. Đồng hạng nhận hạng trung bình. **Kiểm tra** hai mùa có 50 trận đều nhận 9.5, tổng hạng mỗi cột bằng 153, tính lại được 0.869245. **Bổ sung** chỉ dùng dạng rút gọn 1 − 6Σd²/[n(n²−1)] khi không đồng hạng, d là hiệu hai hạng.
- `02-data-understanding.pdf`, tr. 90–96 và `2. Hieu du lieu (2).pdf`, tr. 99–103. H₀ giả định độc lập. Eᵢⱼ = tổng hàng × tổng cột/N, χ² = Σ(O−E)²/E trên mọi ô, df = (r−1)(c−1). Bác bỏ khi vượt mốc đuôi phải. **Kiểm tra** E = [[90,360],[210,840]] giữ đúng tổng biên. Bốn độ lệch có trị tuyệt đối 160, nên χ² = 25600(1/90 + 1/360 + 1/210 + 1/840) = 507.9365… > 10.828 tại α = 0.001, df = 1. Số 507.93 do cộng các số đã làm tròn. Kết luận có liên hệ, chưa suy ra nhân quả.

### 4. Làm sạch dữ liệu thiếu và nhiễu

- `03-data-preprocessing-and-preparation.pdf`, tr. 14–21. Có thể bỏ bản ghi, điền thủ công, dùng hằng, mean/median chung hoặc theo lớp, hay dự đoán từ thuộc tính khác. Dữ liệu lệch ưu tiên median. **Bổ sung** chỉ tính thống kê từ các giá trị quan sát trên tập học. Khi dự báo chưa biết nhãn, tránh dùng nhãn thật của mẫu kiểm thử để điền theo lớp. Đếm lại số ô thiếu và số dòng sau xử lý.
- `03-data-preprocessing-and-preparation.pdf`, tr. 27–30, 49. Làm trơn bằng chia thùng, hồi quy hoặc dùng phân cụm để tìm điểm nghi nhiễu. **Kiểm tra** tr. 28 chia 9 số thành 3 thùng cùng số phần tử. Thùng [4,8,15] thay bằng [9,9,9] theo mean hoặc [4,4,15] theo biên gần nhất vì 8 cách 4 và 15 lần lượt 4 và 7. Tổng theo mean giữ nguyên khi chưa làm tròn. **Bổ sung** nếu hai biên cách đều, nêu rõ cách phá hòa.

### 5. Chuyển đổi, rời rạc hóa, làm trơn và chuẩn hóa

- `03-data-preprocessing-and-preparation.pdf`, tr. 38–44, 49. Số sang nhóm bằng rời rạc hóa, danh mục sang số bằng mã nhị phân. Chia đều độ rộng dùng h = (max−min)/k, chia đều theo log dùng các biên dương có cùng tỷ số, chia đều tần suất dựa trên số bản ghi sau sắp xếp. Làm trơn thay số trong thùng như nhóm 4. **Bổ sung** dùng khoảng đóng trái mở phải, đóng cả đầu phải của khoảng cuối. Kiểm tra mỗi mẫu thuộc đúng một khoảng và ghi cách xử lý phần dư, giá trị trùng.
- `03-data-preprocessing-and-preparation.pdf`, tr. 53–58. Min–max về [L,U] dùng L + (x−min)(U−L)/(max−min). Z-score = (x−μ)/σ. Co thập phân dùng x/10ʲ với j nhỏ nhất để max |x′| < 1. **Kiểm tra** tuổi 18 về [0,1] cho 6/28. Hai cực trị phải về 0 và 1. Cột hằng khiến min–max và z-score chia cho 0.
- **Quy ước và lỗi dấu** — `03-data-preprocessing-and-preparation.pdf`, tr. 54, 56–59 và `3. Tien xu ly du lieu (1).pdf`, tr. 53, 55–56. Tr. 54 bản Anh dùng từ “sample”, nhưng tính từ 10 dòng theo mẫu số n cho σ tuổi = 9.76524 và σ thu nhập = 1726.15179, khớp tr. 58. Chia n−1 cho 10.29347 và 1819.52375. Tuổi 14 cho (14−27.2)/9.76524 ≈ **−1.35**, tr. 59 bản Anh thiếu dấu âm. Khoảng cách z giữa hai dòng đầu từ số gốc là √[(2/9.76524)² + (200/1726.15179)²] ≈ 0.23531. Dùng tọa độ đã làm tròn của slide cho √(0.21² + 0.12²) ≈ 0.242.

### 6. Khoảng cách giữa điểm và giữa cụm

- `06-distance-and-similarity.pdf`, tr. 7–11. Minkowski dₚ = (Σ|xᵢ−yᵢ|ᵖ)^(1/p), p ≥ 1. Manhattan dùng p = 1, Euclid dùng p = 2. Hamming đếm tọa độ khác nhau. Khoảng cách cosine = 1 − (x·y)/(‖x‖‖y‖), cần hai véc-tơ khác 0. **Bổ sung** với chênh lệch (3,4), Manhattan = 7, Euclid = 5, Hamming = 2.
- `5. Phan cum (1).pdf`, tr. 32. Lập bảng mọi cặp chéo A × B. Single lấy min, complete lấy max, average lấy tổng chia cho |A|×|B|, centroid đo giữa hai tâm. Khi gộp chọn cặp cụm có tiêu chí nhỏ nhất. Radius và diameter xét trên hợp sau gộp. **Bổ sung** A = {0,6}, B = {2,3} cho bảng khoảng cách [[2,3],[4,3]]. Single = 2 ≤ average = 3 ≤ complete = 4. Centroid = |3−2.5| = 0.5, không chịu bất đẳng thức này.

### 7. Đánh giá phân cụm và phân lớp

- `5. Phan cum (1).pdf`, tr. 74–75 và `07-data-clustering.pdf`, tr. 126–127. a là trung bình khoảng cách đến các điểm cùng cụm trừ chính nó, mẫu số |C|−1. Tính trung bình riêng từng cụm khác rồi lấy nhỏ nhất làm b. Silhouette s = (b−a)/max(a,b). Lấy trung bình trên **các điểm**. **Kiểm tra** −1 ≤ s ≤ 1, s âm khi a > b. **Bổ sung** nêu rõ nếu quy ước s = 0 cho cụm đơn hoặc a = b = 0. Với một cụm duy nhất không tính được b.
- `7. Phan lop (3).pdf`, tr. 16, 18, 21 và `04-data-classification.pdf`, tr. 117–123. Tr. 16 bản Việt đặt dự đoán theo hàng, nhãn thật theo cột. P = TP/(TP+FP), R = TP/(TP+FN), F1 = 2TP/(2TP+FP+FN). Micro cộng các số đếm trước khi chia. Macro-P, macro-R lấy trung bình đều theo lớp. **Lỗi ký hiệu** ở tr. 21 bản Việt, lời dẫn gán ρ cho recall nhưng công thức ρ dùng FP, còn π dùng FN. Bám mẫu số. Tr. 18 có TP = 1, FP = 0, FN = 9 nên P = 1, R = 0.1, F1 = 2/11.
- **Kiểm tra macro-F1** — `04-data-classification.pdf`, tr. 119–121. Theo thứ tự (thật, dự đoán, đúng), bốn lớp là (6,6,4), (3,2,1), (14,15,10), (7,7,4). Đơn nhãn đủ lớp nên micro-P = micro-R = micro-F1 = accuracy = 19/30. Macro-P = 0.601190, macro-R = 0.571429. Trung bình F1 từng lớp = (8/12 + 2/5 + 20/29 + 8/14)/4 = **0.581938**. Trung bình điều hòa của macro-P và macro-R = **0.585932**, gần số 0.585 in trên slide khi cắt chữ số. Tr. 120 chỉ định nghĩa tường minh macro-P và macro-R. Ghi cách tính macro-F1, tránh suy diễn một quy ước duy nhất. Tr. 121 gọi c3 là lớp thiểu số nhưng c3 có 14 mẫu, c2 mới ít nhất với 3 mẫu.

### 8. Cây quyết định

- `7. Phan lop (3).pdf`, tr. 35–40 và `04-data-classification.pdf`, tr. 44–45, 55–58. Tính pᵢ trong từng nút. Gini = 1 − Σpᵢ², entropy H = −Σpᵢ log₂ pᵢ với 0 log₂ 0 = 0. Độ hỗn tạp sau chia là Σ(nⱼ/n)Iⱼ. Chọn Gini sau chia nhỏ nhất hoặc độ giảm Gini lớn nhất. Information gain = H cha − H sau chia, chọn lớn nhất. Nút thuần có cả hai độ đo bằng 0.
- **Kiểm tra** — `7. Phan lop (3).pdf`, tr. 37–38. Đếm bảng được 7 No, 3 Yes, Gini cha = 0.42. Married có 4 No, nhóm còn lại 3 No và 3 Yes, nên Gini sau chia = 0.6 × 0.5 = 0.30, giảm 0.12. Refund và ngưỡng 80K cùng cho 24/70 > 0.30. Với Marital Status, H cha ≈ 0.88129 bit, H sau chia = 0.6 bit, gain ≈ 0.28129 bit.

### 9. Naive Bayes

- `7. Phan lop (3).pdf`, tr. 55–58 và `04-data-classification.pdf`, tr. 20–23. Giả định các thuộc tính độc lập có điều kiện theo lớp. Điểm w_c = (n_c/N) × ∏ⱼ P(xⱼ|c). Chọn lớp có điểm lớn nhất nếu cần một nhãn. Hậu nghiệm = w_c/Σw khi tổng dương, dùng hậu nghiệm nếu đề có ngưỡng. Tần suất thô là nⱼ_c/n_c. Laplace cộng một ở tr. 57 dùng (nⱼ_c+1)/(n_c+|Fⱼ|) cho thuộc tính đủ dữ liệu. |Fⱼ| đếm giá trị có thể của thuộc tính j. Kiểm tra tổng xác suất trên miền từng thuộc tính trong mỗi lớp bằng 1.
- **Lỗi số học** — `7. Phan lop (3).pdf`, tr. 59–63. Với (nắng, nóng), bảng 6 dòng có 2 Ra ngoài đều nắng và nóng. Trong 4 Không ra ngoài có 1 nắng và 1 nóng. Tr. 61 dùng tần suất thô. Điểm hai lớp là (2/6)×1×1 = 1/3 và (4/6)×(1/4)² = 1/24. Do đó **P(X) = 3/8 = 0.375**, hậu nghiệm **8/9 và 1/9**. Số 0.1528 ở tr. 62 nhỏ hơn riêng 1/3, vô lý với tổng hai số không âm. Cặp 0.651 và 0.347 ở tr. 63 cũng sai tỷ lệ 8:1.
- **Bổ sung để phân biệt hai cách** — `7. Phan lop (3).pdf`, tr. 57, 61. Áp dụng Laplace cho cùng bảng, mỗi thuộc tính có hai giá trị. Điểm lần lượt là (1/3)(3/4)² = 3/16 và (2/3)(2/6)² = 2/27. Hậu nghiệm là 81/113 và 32/113. Cả hai cách đều chọn Ra ngoài.

## II. Phạm vi trắc nghiệm

Theo phần II của `KPDL_On tap.docx`, có đúng năm mục. Các trang dưới đây là điểm bắt đầu ôn, không giới hạn câu hỏi vào các trang đó.

1. Kiến thức chung — `1.KPDL - Gioi thieu (1).pdf`, tr. 2.
2. Hiểu và tiền xử lý dữ liệu — `02-data-understanding.pdf`, tr. 2–3 và `03-data-preprocessing-and-preparation.pdf`, tr. 38.
3. Phân cụm — `5. Phan cum (1).pdf`, tr. 32–33, 71–75.
4. Phân lớp — `7. Phan lop (3).pdf`, tr. 14–24, 35–41, 55–58.
5. Học sâu — `7. Deep learning.pdf`, tr. 2, gồm mạng nơ-ron, tối ưu, lan truyền, CNN, RNN, attention, biểu diễn dữ liệu và framework.

DOCX không tách luật kết hợp thành mục riêng trong phần II. Phần III khuyến khích dùng NLP, hệ tư vấn, phân lớp web hoặc vòng đời khách hàng để mở rộng vấn đáp, không bắt buộc. Đề cương không nêu trọng số hay số câu từng mục.
