# Rà soát nguồn lý thuyết KPDL

**ISSUES** · SHA cơ sở `9405e1c28573c3b9165ce59b1d6b1c63627a9d1e` · 77/77 mục, 11 chương.

## Sau khi tích hợp

Ma trận bên dưới lưu tình trạng trước chỉnh sửa. Bản đọc mới dùng cột đề nghị cho cả 77 mục trong lessons.txt và phần đối chiếu cuối bài. Các số trang là số trang vật lý tính từ 1. Bản gốc của ngân hàng được giữ nguyên.

Kiểm tra bổ sung tại mục 9.6 cho thấy hai số in trên hình khớp với log cơ số 10 sau làm tròn. Tính với log₂ như công thức trên hình cho hai tổng khác nhưng cùng tỷ số. Phần phân tích cũng đối chiếu định nghĩa KL tại biên với [SciPy](https://docs.scipy.org/doc/scipy/reference/generated/scipy.special.rel_entr.html) và quy ước điểm âm của [scikit-learn](https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.LocalOutlierFactor.html) tại 10.4 và 11.3.

## Kết quả trước khi cập nhật

- **Hai dẫn chiếu không có PDF tương ứng.** Trong 152 cặp tệp–dải trang của `thBook.refs`, 150 cặp nằm trong giới hạn tệp hiện có. Ở 2.3, thay `4/66–70` (3. data-understanding) bằng `2/69,72,77–78`. Ở 6.3, bỏ `0/33–36` (02-classification-decisiontree-202009), dùng `18/41–49,55–58`. Không gán mã theo thứ tự tệp trên đĩa.
- **Ba chuỗi dẫn trang khác V24.** 1.2 bổ sung 1/21 cho sơ đồ bên cạnh 24/9–15. 8.7 đổi nguồn chính từ 10/37–40 sang 3/46. 10.5 thu gọn 22/5–11 thành hai trang 5 và 11. Còn lại 74 chuỗi trùng. Ma trận V24 ghi SHA riêng `8baebd4f48af6f90b598a7c47d34843af05edf43`, các số câu và mô phỏng đổi nhãn ở đó không phải kết quả kiểm tra lần này.
- **Không chép hai tổng trên hình NDCG.** Tại 11/57, dãy [1,2,2,0,1] và dãy lý tưởng [2,2,1,1,0] cho DCG@5 ≈ 3,6487 và IDCG@5 ≈ 4,1925 theo tổng relᵢ/log₂(i+1) ngay trên hình. Cả hai phải ≤ CG = 6 vì mọi mẫu số ≥ 1. Hai số in 12,1 và 13,9 không thỏa điều kiện này. Tỉ số tính lại vẫn xấp xỉ 0,87. Trang 58 chuyển sang MRR.
- **Tách tài liệu đối chiếu khỏi căn cứ chính.** 1.5 dùng 2/106 để cảnh báo về nhân quả, 5/68 cho lift. 3.1 dùng 12/407–408 cho chia tập, 3/12–19 cho điền thiếu. 6.5 dùng 6/38–40 để so với K-means, 9/65–66 cho k-NN. 8.5 dùng 8/64–69 cho CNN/RNN, 10/63 cho câu hỏi về đồ thị. 10.3 nên chuyển phần sách từ 12/105–110 sang 12/112–114 để có công thức và chỉ báo thiếu.

## Phương pháp và phạm vi

Đọc [lessons.txt](../../content/theory/lessons.txt) theo từng dòng, ghép mã chương và vị trí bắt đầu từ 1 trong [bank.json](../../audits/v15/base/bank.json) rồi so tên với [ma trận P31](../v24/COVERAGE.md). Chương 4 nằm sau chương 9 trong thứ tự khóa JSON. Cả 65 tiêu đề có trong `thBook` đều khớp. Dấu **—** đánh dấu 12 mục bổ sung chưa có bài riêng ở bản nền, không hàm ý thiếu tài liệu.

Cột lessons giữ dữ liệu tại SHA cơ sở. Trong lúc rà soát, bản làm việc đã cập nhật 8.7 thành 3/46 và 10.2 thành 22/10–11, 26. Hai thay đổi này đã đáp ứng đề xuất về trang cho hai mục tương ứng.

Mở 23 PDF tại `../Tai-lieu-KPDL` bằng PyMuPDF, đọc văn bản theo trang vật lý (trang p ứng với chỉ mục p−1), dò các trang lân cận và đối chiếu hình chọn lọc, gồm 8/80–81, 10/48, 11/57 và 19/106,109. Ví dụ 3/46 in số 047/103. Tra mã bằng bảng cuối báo cáo. Sau dấu phẩy không có mã mới thì tiếp tục dùng cùng tệp. Mã 24 lấy theo P31 và tên PDF vì mảng `files` của bản nền dừng ở 23.

Phân loại theo việc cần làm với nguồn trong `lessons.txt`. **Giữ** (40) có căn cứ cho ý chính hoặc suy ra trực tiếp, có thể thu hẹp trang. **Bổ sung** (21) cần ghép thêm nguồn hoặc chỉ rõ giả thiết. **Sửa** (8) cần đổi điểm dẫn chính, khắc phục thiếu phần trọng tâm hoặc cảnh báo lỗi nguồn. **Mở rộng** (8) có kiến thức nền nhưng cần ghi rõ quy ước hay phép dựng thêm. Các nhận xét trong cột cuối là điểm cần kiểm tra khi biên soạn, không phải trích nguyên văn.

Giới hạn của kết quả là đối chiếu chủ đề, công thức trọng tâm và ví dụ có rủi ro. Không kiểm định từng câu trong ngân hàng, không OCR toàn bộ ảnh và không xác nhận mọi dẫn chiếu phụ chỉ vì số trang hợp lệ. Chưa thấy căn cứ trực tiếp trong các trang đã đọc không có nghĩa là toàn bộ thư mục không đề cập.

## 1. Tổng quan

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 1.1 Từ dữ liệu đến tri thức | 1/21–23 | 1/17–23, 12/43–47 | **Sửa** 1/18,22–23 + 12/43–45 | Trang 18 đặt khai phá trong KDD. Trang 21 là CRISP-DM. Đếm đơn theo điều kiện sẵn có chưa phải tìm mẫu. |
| 1.2 Đọc quy trình CRISP-DM | 24/9–15 | 1/20–23, 2/6–11 | **Giữ** 24/9–15 + 1/21 | Sáu pha lần lượt ở 10–15. Phân biệt đánh giá mục tiêu nghiệp vụ với triển khai. |
| 1.3 Đọc đầu ra để gọi tên bài toán | 24/18–19 | 1/31–32, 12/52–57, 12/61–62 | **Giữ** 24/18 + 1/31–32 | Trang 18 liệt kê bài toán. Phân biệt dự báo số với dự báo nhãn đã mã hóa bằng số. |
| 1.4 Đơn vị quan sát và cấu trúc | 2/34–46 | 1/28–29, 2/38–46, 12/49–51 | **Bổ sung** 2/45–46 + 5/13 | Đồ thị và bảng giao dịch là hai căn cứ riêng. Ví dụ khách–món do bài dựng, cần giữ mã giỏ để xét đồng mua. |
| 1.5 Mẫu phổ biến và giá trị sử dụng | 5/64–68 | 1/22, 12/54–55, 2/106 | **Bổ sung** 5/16–18,64,68 | Bổ sung định nghĩa trước ví dụ luật mạnh và lift. So confidence với P(Y), tránh suy nhân quả. |
| 1.6 Chia tập theo khách hàng (GroupKFold) | 18/133–137 | — | **Mở rộng** 18/133–135 + 2/32 | Holdout, k-fold và phân tầng không bảo đảm tách khách. Muốn đánh giá khách mới, giữ mọi dòng cùng khách ở cùng phía. |

## 2. Hiểu dữ liệu

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 2.1 Thang đo và phép biến đổi | 2/16–22 | 2/14–23 | **Giữ** 2/16–22 | Mã định danh chỉ biểu diễn bằng nhau hay khác nhau. Tỉ số cần mốc 0 có nghĩa. |
| 2.2 Quan sát độc lập và dữ liệu có cấu trúc | 2/34–46 | 2/25–32, 2/34–46 | **Bổ sung** 2/32,34–38,45–46 | Trang 32 nêu giả định i.i.d. Các dòng liên tiếp cùng chuỗi có thể phụ thuộc nhau. |
| 2.3 Biểu đồ hộp và phân phối lệch | 2/70–76 | 2/60–63, 2/69–81, 4/66–70 | **Bổ sung** 2/69,72,77–78 | Trang 72 có hai quy ước râu. Theo Tukey, râu kết thúc ở quan sát trong hàng rào. Trang 78 minh họa độ lệch. |
| 2.4 Histogram và biểu đồ cột | 12/91–94 | 3/68–69, 12/90–92 | **Mở rộng** 12/91–92 | Hình 2.6 dùng khoảng đều. Với khoảng rộng khác nhau, bài chọn diện tích bằng số đếm, nên chiều cao bằng số đếm chia độ rộng. |
| 2.5 Biểu đồ Q–Q và đường tham chiếu | 12/90–92 | 12/88–91 | **Bổ sung** 12/89–91 | Định nghĩa Q–Q bắt đầu ở 89. Ghép cùng xác suất, tách đường y=x khỏi đường thẳng biểu diễn đổi vị trí và tỉ lệ. |
| 2.6 Đám mây điểm và góc Pearson | 2/85–93 | 2/84–92, 12/91–93, 21/81–82 | **Giữ** 2/85,88–92 + 12/92 | Trang 89 diễn giải góc sau khi trừ trung bình. Cột hằng làm mẫu số bằng 0. Hình 2.8 minh họa xu hướng. |
| 2.7 Tương quan hạng và kiểm định độc lập | 2/94–104 | 2/84–89, 2/94–106, 21/87–88 | **Giữ** 2/94–95,97–104 | Trang 94 dùng hạng trung bình khi hòa. Kiểm định χ² dùng tần số kỳ vọng dưới giả thuyết độc lập. |
| 2.8 Nội suy phân vị (quantile) | 2/64–70 | — | **Mở rộng** 2/64–66,69 | Nguồn giới thiệu phân vị. Ghi rõ h=(n−1)p khi đánh số từ 0, cách lấy lower và cách xử lý p=1 trước khi tính. |

## 3. Tiền xử lý

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 3.1 Giá trị thiếu và thời điểm dự đoán | 3/12–19 | 3/12–19, 9/14, 12/407–408 | **Bổ sung** 3/12–19 + 9/14 | Trang 17 điền theo lớp, trang 19 bàn về thiếu có nghĩa. Nếu chính lớp là nhãn cần đoán, dùng nhãn thật để điền sẽ rò rỉ dữ liệu. |
| 3.2 Tích hợp và xung đột dữ liệu | 3/31–35 | 3/20–23, 3/30–34, 3/49 | **Giữ** 3/31–34 | Đối sánh thực thể ở 31, trùng bản ghi ở 33, xung đột giá trị ở 34. Kiểm tra đơn vị trước khi gộp. |
| 3.3 Chia khoảng, làm mịn và mã hóa | 3/25–28 | 3/24–28, 3/37–45, 3/48 | **Sửa** 3/25–26,37–45,48 | Trang 27–28 chuyển sang hồi quy và ngoại lệ. Dẫn 44–45 cho mã hóa nhị phân, phân biệt gán thùng với thay giá trị. |
| 3.4 Đổi thang đo và láng giềng | 3/51–55 | 3/51–56, 22/7–9 | **Bổ sung** 3/52–53 + 22/8 | Ghép min–max và z-score với Euclid. Nhân một trục với c làm phần đóng góp bình phương tăng theo c². |
| 3.5 PCA và phép chiếu trực giao | 3/61–63 | 3/59–67, 20/64–66 | **Giữ** 3/61–63 | Trang 62 nêu chuẩn hóa và cơ sở trực chuẩn. Nêu riêng giả thiết đã trừ trung bình, tránh coi đổi đơn vị là vô hại. |
| 3.6 Lấy mẫu và mức đại diện | 3/79–85 | 3/74–89, 3/90–97 | **Giữ** 3/79–85 | Bootstrap lấy có hoàn lại. Phân tầng lấy từ từng tầng, lấy mẫu cụm chọn cụm trước. |
| 3.7 Cắt miền sau chuẩn hóa (min–max clipping) | 3/52–55 | — | **Mở rộng** 3/52 | Cắt về [0,1] là bước tùy chọn sau min–max. Điểm mới có thể vượt miền học. Cần quy ước nếu max=min. |

## 4. Luật kết hợp

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 4.1 Giao dịch và mẫu phổ biến | 5/13–17 | 5/10–18, 14/219–225 | **Giữ** 5/13–15 | Đếm giao dịch chứa toàn bộ tập mục. Một giỏ có nhiều bản cùng món vẫn chỉ đóng góp một lần. |
| 4.2 Đọc dàn tập mục và mã giả Apriori | 5/29–37 | 5/23–37, 17/38–41, 14/227–230 | **Giữ** 5/29–31,35–37 | Nối rồi kiểm tra mọi tập con trực tiếp. Qua cắt tỉa mới là ứng viên, còn phải đếm. |
| 4.3 Phổ biến, đóng và cực đại | 12/284–286 | 12/284–285, 13/121–122, 15/276–279 | **Giữ** 12/284–285 | Đóng loại trường hợp có siêu tập thực sự cùng support. Cực đại loại mọi siêu tập thực sự còn phổ biến. |
| 4.4 Sinh luật và đổi chiều | 5/16–18 | 5/16–18, 5/38–39, 17/43–48 | **Bổ sung** 5/16–18,38–39 | Trang 38–39 sinh luật từ tập phổ biến. Đảo chiều giữ support nhưng đổi mẫu số confidence. |
| 4.5 FP-tree và đường tiền tố | 5/43–55 | 5/42–58, 17/51–61 | **Giữ** 5/43–55 | Giữ cùng thứ tự mục khi chèn. Khi lập cơ sở mẫu điều kiện, dùng số đếm ở nút hậu tố cho đường tiền tố. |
| 4.6 Luật mạnh và mức liên hệ | 5/64–69 | 5/63–70, 17/70–81, 15/347–349 | **Giữ** 5/64,68–69 | Trang 68 cho lift, trang 69 cho conviction. Confidence cao có thể đi cùng lift dưới 1. |
| 4.7 Ngưỡng đếm tối thiểu (minimum support) | 5/13–17 | — | **Giữ** 5/14–17 | Suy ra từ số đếm nguyên. Với ≥ lấy trần Ns, với > lấy phần nguyên dưới của Ns cộng 1. Hai cách khác khi Ns nguyên. |

## 5. Phân cụm

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 5.1 Hình dạng cụm và thang đo | 19/9–17 | 6/6–14, 19/15–17, 3/52–54 | **Bổ sung** 19/9–17 + 3/52–53 | Hình dạng và số chiều ảnh hưởng cách chọn thuật toán. Chuẩn hóa có thể thay đổi thứ tự gần xa. |
| 5.2 Cắt cây phân cấp | 19/41–49 | 6/26–33, 19/38–42, 19/47–50 | **Bổ sung** 19/38–42,47–50 | Trang 39–40 giải thích dendrogram. Cắt ngang và đếm nhánh bị cắt, chú ý các lần gộp đồng mức. |
| 5.3 Linkage và hiệu ứng dây chuyền | 19/43–45 | 6/32–33, 19/43–46, 15/417–418 | **Giữ** 19/44–45 | Single dùng min nên dễ nối dây chuyền, complete dùng max, average lấy trung bình mọi cặp chéo. |
| 5.4 K-means và đường phân chia | 19/55–61 | 6/37–45, 19/55–61, 19/63–66 | **Giữ** 19/55–61 | Tách bước gán theo tâm gần nhất và cập nhật trung bình. Trung trực là biên với hai tâm Euclid cố định, khác nhau. |
| 5.5 Chọn k và chọn đại diện | 19/116–121 | 6/44–48, 19/66–71, 19/117–121 | **Bổ sung** 19/117–121,66–71 | Elbow ở 118–119. Medoid là đối tượng thật ở 67. Trang 71 dùng trung vị từng tọa độ với L1. |
| 5.6 DBSCAN và hướng lan cụm | 19/106–110 | 6/50–59, 19/106–111 | **Bổ sung** 19/106–109 + 15/425–426 | Lan theo mật độ có hướng. Trang 109 tìm lõi trước. Việc đổi nhãn nhiễu tạm thời thuộc cách duyệt tuần tự. |
| 5.7 Silhouette và nhãn tham chiếu | 6/73–76 | 6/65–80, 19/126–132 | **Bổ sung** 6/65,73–76 | Trang 65 bổ sung nhãn chuẩn cho đánh giá ngoài. Với silhouette, b là trung bình nhỏ nhất tới một cụm khác, không phải khoảng cách tới điểm gần nhất. |
| 5.8 Gán mềm và mô hình hỗn hợp | 19/89–97 | 19/75–80, 19/88–95, 19/101–102 | **Giữ** 19/89–97 | Bước E tính trách nhiệm theo từng thành phần, bước M cập nhật tham số. Chuẩn hóa trên các thành phần cho cùng một điểm. |
| 5.9 Điểm biên chung của DBSCAN (border point) | 19/107–110 | — | **Bổ sung** 19/106–109 + 13/206 + 15/426 | Sách 13 dựng đồ thị lõi, sách 15 nói rõ biên chung. Biên không nối hai cụm lõi. Việc gán biên tùy quy tắc. |

## 6. Phân lớp

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 6.1 Huấn luyện, chọn mô hình và kiểm thử | 18/132–137 | 9/5–14, 18/132–136, 3/52–53 | **Bổ sung** 18/132–137 + 9/14 | Holdout ở 133 chỉ tách train/test. Ghi riêng nguyên tắc dùng validation để chọn mô hình và giữ test tới cuối. |
| 6.2 Từ cây quyết định đến miền phẳng | 9/28–34 | 9/25–32, 7/12–14, 18/33–37, 18/68–71 | **Giữ** 9/28–32 | Trang 29 minh họa miền hai chiều. Các điều kiện cùng đường đi được nối bằng VÀ, nhiều lá cùng lớp được nối bằng HOẶC. |
| 6.3 Độ hỗn tạp và chọn nút | 18/41–45 | 9/32–42, 7/33–46, 18/41–58, 0/33–36 | **Sửa** 18/41–49,55–58 | Dải cũ chỉ có information gain. Gini ở 55–58. Cả hai phải tính phần còn lại theo tỉ lệ số mẫu của từng con. |
| 6.4 Naive Bayes và biến phụ thuộc | 9/55–64 | 9/53–64, 18/10–23 | **Giữ** 9/55–64 | Giả thiết độc lập có điều kiện theo lớp. Hai đặc trưng trùng thông tin có thể làm bằng chứng bị tính hai lần. |
| 6.5 k-NN và đường biên địa phương | 18/82–85 | 9/65–66, 18/82–85, 6/38–40 | **Giữ** 18/83–85 | Gần theo độ đo đã chọn. Ghi cách chuẩn hóa, chọn k và xử lý hòa trước khi vẽ biên. |
| 6.6 SVM và hai đường lề | 9/67–70 | 9/67–70 | **Giữ** 9/68–70 | Dấu f xác định phía. Với chuẩn hóa lề cứng, hai lề f=±1 cách nhau 2/‖w‖, gấp đôi khoảng cách từ mặt phân cách đến một lề. |
| 6.7 Đọc ROC khi trượt ngưỡng | 18/124–128 | 9/22, 18/124–130 | **Giữ** 18/124–127 | Trang 124 dùng điểm ≥ ngưỡng, trục ngang FPR và trục dọc TPR. Trang 128 chuyển sang precision–recall. |
| 6.8 Ma trận nhầm lẫn và lớp hiếm | 18/112–118 | 9/15–21, 18/113–121, 18/128–130 | **Giữ** 18/112–118 | Chốt lớp dương và hướng bảng. Precision chia cho số dự đoán dương, recall chia cho số dương thật. |
| 6.9 Học bán giám sát và vùng mật độ thấp | 9/73–77 | 9/71–77, 9/82–87 | **Bổ sung** 9/73–77,87 | Trang 87 bổ sung S3VM và miền dày đặc. Giả định biên đi qua vùng thưa có thể sai nếu hai lớp chồng nhau. |
| 6.10 Bỏ phiếu theo khoảng cách (weighted k-NN) | 18/82–85 | — | **Mở rộng** 18/85 + 13/353 | Có bỏ phiếu trọng số. Sách minh họa hàm mũ giảm theo khoảng cách. 1/d và cách xử lý d=0 là lựa chọn của bài. |
| 6.11 Điểm số bằng nhau trên ROC (tied scores) | 18/124–128 | — | **Giữ** 18/124–125 | Suy từ điều kiện ≥ trên cùng một ngưỡng, mọi mẫu đồng điểm đổi phía cùng lúc. Không tạo điểm ROC trung gian bằng thứ tự dòng. |

## 7. Học sâu

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 7.1 Học biểu diễn từ ảnh | 8/19–25 | 8/14–22, 8/24–26 | **Giữ** 8/19–25 | Đối chiếu đặc trưng thiết kế thủ công với biểu diễn học từ dữ liệu. Học đặc trưng vẫn cần mục tiêu huấn luyện. |
| 7.2 Nơron và biên quyết định | 8/44–48 | 8/31–33, 8/44–49 | **Bổ sung** 8/31–33,44–48 | Bổ sung perceptron trước các hàm kích hoạt. Phân biệt tổng có trọng số, đầu ra kích hoạt và ngưỡng phân lớp. |
| 7.3 Đọc một vòng huấn luyện | 8/34–43 | 8/34–43, 8/49–51 | **Bổ sung** 8/34–43,49–51 | Trang 42–43 phân biệt batch, iteration và epoch. Trang 49–51 bổ sung truyền sai số. Tính gradient và cập nhật tham số là hai bước. |
| 7.4 Bộ lọc trượt trong CNN | 8/55–57 | 8/53–57 | **Giữ** 8/55–56 | Trang 56 dùng cùng bốn trọng số ở hai vị trí. Nhân đúng thứ tự ô như hình khi đề không yêu cầu lật kernel. |
| 7.5 Gộp vùng và thông tin vị trí | 8/58 | 8/58–60 | **Giữ** 8/58 | Ví dụ max pooling 2×2 bước 2. Cùng cực đại có thể đến từ nhiều vị trí khác nhau. |
| 7.6 Đọc đường truyền bộ nhớ LSTM | 8/70–77 | 8/65–78 | **Giữ** 8/70–77 | Trang 71–72 nêu tiêu biến gradient, 73–77 minh họa LSTM. Phân biệt trạng thái ô nhớ với đầu ra ẩn. |
| 7.7 Đọc một hàng của ma trận chú ý | 8/79–81 | 8/79–81, 8/85–89 | **Mở rộng** 8/80–81,85 | Trang 80 minh họa các trọng số 0,5 và 0,3 và hai lần 0,1. Cách tính Q/K/V, softmax theo hàng và bất biến khi cộng hằng cần ghi là diễn giải thêm. |
| 7.8 Đếm cửa sổ CNN (stride và padding) | 8/55–57 | — | **Mở rộng** 8/56,58,60 | Trang 56 minh họa trượt, 58 dùng stride cho pooling, 60 nhắc padding đầu vào. Công thức sàn là suy luận đếm vị trí hợp lệ với dilation 1. |

## 8. Xử lý ngôn ngữ tự nhiên

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 8.1 Tách tiếng, tách từ và gán nhãn | 10/19–24 | 10/4–5, 10/18–24 | **Giữ** 10/19–24 | Trang 21–22 tách từ, 23–24 gán nhãn từ loại. Một từ tiếng Việt có thể gồm nhiều tiếng cách nhau bằng khoảng trắng. |
| 8.2 Thực thể, quan hệ và sự kiện | 10/31–34 | 10/28–35 | **Giữ** 10/31–34 | Trang 31–32 xác định thực thể, 33 quan hệ, 34 sự kiện. Cần phân biệt vai trò tham gia với loại thực thể. |
| 8.3 Túi từ và trọng số TF–IDF | 10/37–42 | 10/36–42 | **Giữ** 10/37–42 | Trang 40–41 có nhiều cách tính. Chốt TF, cơ số log và làm trơn. DF đếm tài liệu chứa từ. |
| 8.4 Vị trí của từ trong không gian nhúng | 10/43–47 | 10/43–47, 8/86–88 | **Giữ** 10/43–47 | Phân biệt vectơ tĩnh của mục từ và biểu diễn theo ngữ cảnh. Gần nhau trong không gian nhúng chưa đủ kết luận đồng nghĩa. |
| 8.5 Từ chuỗi sang đồ thị văn bản | 2/45–46 | 10/60–63, 8/64–69 | **Bổ sung** 10/63 + 2/45–46 | Trang 63 đặt câu hỏi biểu diễn văn bản cho GNN. Quy ước nút là từ hay lần xuất hiện, chiều cạnh và cửa sổ đều phải do đề xác định. |
| 8.6 Đọc bảng kết quả tóm tắt | 10/48 | 10/48 | **Giữ** 10/48 | Đọc đúng cột ROUGE-n F1. COSINE hơn DICE ở ROUGE-1 (71,72 so với 71,25%), thứ tự đảo ở ROUGE-2 (49,74 so với 50,00%). |
| 8.7 Cặp từ liên tiếp (bigram) | 10/37–40 | — | **Sửa** 3/46 + 10/37–40 | Dùng 3/46 như V24 cho n-gram liên tiếp. Dải NLP làm nền túi từ. Đếm cặp có thứ tự và xác định ranh giới câu. |

## 9. Hệ gợi ý

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 9.1 Nguồn thông tin của hệ gợi ý | 11/22–31 | 11/16–26, 11/29–33, 23/24–25 | **Giữ** 11/22–31 | Trang 24–25 dùng nội dung, 26–27 dùng cộng tác, 29–31 dùng tri thức. Xét tín hiệu thực sự được sử dụng. |
| 9.2 Đọc theo hàng hay theo cột | 11/37–41 | 11/37–40, 23/43–47, 23/55–56, 16/55–56 | **Sửa** 11/40 + 23/42–43,55–56 | Trang 40 chỉ minh họa người tương tự, 41 chuyển sang phân rã. Dẫn 23/55–56 cho lọc theo món. Nêu số đánh giá chung. |
| 9.3 Hình học của nhân tử ẩn | 11/41 | 11/41, 23/118–123, 16/137 | **Bổ sung** 11/41 + 16/116,137 | Trang 116 nêu tích vô hướng, 137 thêm độ chệch. Không tự cộng bias khi đề chỉ cho hai vectơ. |
| 9.4 Tín hiệu ngầm và thứ tự giỏ hàng | 11/42–46 | 11/37–38, 11/42–49, 11/53 | **Sửa** 11/42–46,48–49 | Trang 48 nói thứ tự thời gian, 49 phân biệt cùng giỏ và chuỗi giỏ. Không suy thứ tự mua từ một tập mục. |
| 9.5 Đúng món và đúng thứ hạng | 11/55–58 | 11/52–58 | **Giữ** 11/55–58 | Precision@K và recall@K dùng mẫu số khác nhau. MRR dựa trên hạng đúng đầu tiên, NDCG có thể tính nhiều mức liên quan. |
| 9.6 Xếp hạng theo mức liên quan (NDCG) | 11/57–58 | — | **Sửa** 11/57 | Trang 58 là MRR. Dùng công thức tuyến tính trên trang 57 và tính lại hai tổng như bên dưới. Gain mũ và IDCG=0 cần quy ước riêng. |

## 10. Khoảng cách và độ tương tự

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 10.1 Quả cầu của một độ đo | 22/5–9 | 22/5–9, 6/12–13 | **Giữ** 22/5,7–9 | Phân biệt quả cầu đóng với đường biên. Trong hai chiều, L1 cho hình thoi, L2 cho hình tròn. |
| 10.2 Góc, độ dài và phần giao | 22/10–11 | 22/10–11, 22/26, 12/110–115 | **Sửa** 22/10–11,26 | Trang 10 là Hamming, 11 là cosine, 26 mới là Jaccard. Nêu quy ước khi vectơ bằng 0 hoặc hợp rỗng. |
| 10.3 Thuộc tính hỗn hợp | 22/18–24 | 22/18–24, 12/105–110 | **Bổ sung** 22/18,20–21,24 + 12/112–114 | Trang 24 dùng chỉ báo so được. Bỏ thuộc tính thiếu khỏi cả tử và mẫu. Trọng số tùy ý là mở rộng. Mẫu số 0 cần xử lý riêng. |
| 10.4 Phân phối và chuỗi ký tự | 22/13–16, 28–29 | 22/13–16, 22/28–30 | **Giữ** 22/13–16,28–30 | KL có hướng, có thể vô hạn khi P dương còn Q bằng 0. Trang 30 minh họa quy hoạch động Levenshtein với chèn, xóa, thay. |
| 10.5 Bất đẳng thức tam giác và khoảng cách cosine | 22/5–11 | — | **Giữ** 22/5,11 | Trang 11 bác đồng nhất bằng hai vectơ cùng hướng. Phản ví dụ tam giác là phép suy riêng của bài, 1,5 > 0,5 + 0,5. |

## 11. Ngoại lai

| Mục | lessons | thBook.refs | Đề nghị và trang PDF | Điểm dễ sai |
|---|---|---|---|---|
| 11.1 Ngoại lai theo bối cảnh | 12/581–584 | 12/581–585, 13/272–273 | **Giữ** 12/581–584 | Trang 583–584 tách thuộc tính bối cảnh và hành vi. Cùng nhiệt độ có thể bất thường vào mùa này và bình thường vào mùa khác. |
| 11.2 Mật độ cục bộ và LOF | 12/602–604 | 12/597–603, 13/272–277 | **Giữ** 12/602–603 | Công thức 12.12 dùng k-distance của láng giềng. Công thức 12.14 lấy mật độ láng giềng chia mật độ điểm xét rồi lấy trung bình. |
| 11.3 Dấu của điểm ngoại lai (negative LOF) | 12/602–604 | — | **Mở rộng** 12/602–604 | Sách định nghĩa LOF gốc. Nếu lưu âm LOF thì LOF > 1,5 tương đương điểm < −1,5. Đảo chiều và giữ điều kiện nghiêm ngặt. |

## Tệp PDF đã đối chiếu

| Mã | Tên tệp trong Tai-lieu-KPDL | Số trang |
|---:|---|---:|
| 1 | `1.KPDL - Gioi thieu (1).pdf` | 65 |
| 2 | `2. Hieu du lieu (2).pdf` | 114 |
| 3 | `3. Tien xu ly du lieu (1).pdf` | 100 |
| 5 | `4. Luat ket hop (1).pdf` | 93 |
| 6 | `5. Phan cum (1).pdf` | 84 |
| 7 | `6. Phan lop - Doc them (1).pdf` | 49 |
| 8 | `7. Deep learning.pdf` | 95 |
| 9 | `7. Phan lop (3).pdf` | 93 |
| 10 | `8. NLP.pdf` | 66 |
| 11 | `9. Recommendation system.pdf` | 62 |
| 12 | `Book1-DataMining-ConceptsAndTechniques(3rdEd).pdf` | 740 |
| 13 | `Book2-DataMiningTheTextbook.pdf` | 746 |
| 14 | `Book4-MiningOfMassiveDatasets.pdf` | 513 |
| 15 | `Book5-Data Mining and Analysis - Fundamental Concepts and Algorithms.pdf` | 659 |
| 16 | `Book6-Charu C. Aggarwal (auth.) - Recommender Systems_ The Textbook (2016, Springer).pdf` | 518 |
| 17 | `08-association-pattern-mining.pdf` | 93 |
| 18 | `04-data-classification.pdf` | 159 |
| 19 | `07-data-clustering.pdf` | 135 |
| 20 | `03-data-preprocessing-and-preparation.pdf` | 103 |
| 21 | `02-data-understanding.pdf` | 106 |
| 22 | `06-distance-and-similarity.pdf` | 33 |
| 23 | `09-recommender-systems.pdf` | 202 |
| 24 | `01-course-introduction.pdf` | 38 |
