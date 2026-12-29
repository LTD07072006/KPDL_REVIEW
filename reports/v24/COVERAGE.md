# V24 · P30–P32 · Kiểm tra kỹ năng, phạm vi slide và khóa đáp án

**ISSUES** tại `8baebd4f48af6f90b598a7c47d34843af05edf43`. Đo trên [bản V23](../../dist-v23/index.html). Chỉ mô phỏng các thay đổi, chưa sửa dữ liệu. Nên sửa nhãn trước khi giao chỉ tiêu viết câu.

## P30 · 1.000 câu đã chạy qua bộ phân loại

Chrome qua Playwright ở chế độ offline mở file cục bộ. Duyệt Q theo thứ tự, kiểm tra `q.id === i`, lấy `target17(q).L` thuộc thUnits và M nếu có trỏ tới bài mẫu tồn tại. Cả 1.000 bản ghi qua kiểm tra liên kết. Số câu ghi dưới đây luôn bằng id + 1. Phép kiểm tra liên kết không xác nhận ý nghĩa nhãn. Đọc lại đề, lựa chọn, bảng và khóa của các ca nghi vấn dưới đây.

Theo [review.js](../../content/review/review.js#L31) và [diagnose.js](../../content/review/diagnose.js), trong từng L, đếm mỗi câu có lựa chọn theo id, câu số cùng g có giá trị chỉ tính một mẫu, còn lại tính theo id. Tổng số mẫu cộng theo L là 870. Đây là số cơ hội tối đa theo quy tắc phần mềm trên ngân hàng Q, chưa lọc trùng ý hay tính bài tập ở nguồn khác. Để đạt “Vững theo mẫu” còn cần lịch sử làm độc lập, ít nhất 80% đúng trên từ 5 mẫu trong ít nhất hai ngày.

| Trạng thái | Mục có câu | 0 mẫu | 1–2 | 3–4 | ≥5 | Tổng thiếu để mỗi mục đủ 5 |
|---|---:|---:|---:|---:|---:|---:|
| V23 |57/77|20|8|9|40|145|
| Giả lập 11 chuyển nhãn |61/77|16|10|12|39|137|

Tổng thiếu là tổng phần dương của 5 trừ số mẫu từng mục. Trong 145 ban đầu, 100 thuộc 20 mục rỗng, 45 thuộc 57 mục đã có câu. Sau mô phỏng, 6.11 giảm xuống 3 mẫu vì đã bỏ ba ca không có điểm bằng nhau. 137 là cận dưới có điều kiện nếu giữ nguyên 77 mục, các nhãn còn lại và chỉ tăng bằng câu mới độc lập. Không lấy 137 làm chỉ tiêu viết tự động.

### Hồ sơ 11 chuyển nhãn đề xuất và kiểm tra khóa P32

| # giao diện | L cũ → mới | Đối chiếu nội dung và khóa | PDF/trang |
|---|---|---|---|
|60|3.1 → 3.2|Tích hợp hai nguồn khách hàng. A,C đúng vì quy đổi đơn vị và kiểm tra lịch giúp phát hiện mâu thuẫn. Khác mã chưa chứng minh khác người, trống chưa xác nhận số con bằng 0.|3/31–35|
|135, 768|6.4 → 6.6|SVM. #135 tích y·f lần lượt 1, −1, 0, 2 nên chỉ A nằm trên lề. #768 A,C đúng vì mẫu âm với f=−1 nằm trên lề, với f=0,2 bị phân sai. Mẫu dương f=0,5 thiếu lề và f=2 ngoài mặt phân cách.|9/67–70|
|136|6.4 → 6.9|A,B,D. Nhãn giả sai có thể lan truyền, hai khung nhìn có thể mô tả một trang và k-NN dùng phiếu từ mẫu có nhãn. SVM không bắt buộc có hai khung nhìn. Gắn phụ k-NN nếu hỗ trợ nhiều nhãn.|9/73–77, 65–70|
|187, 840|5.4 → 5.8|#187 A, trung bình có trọng số trách nhiệm. #840 chọn A vì tổng theo cột có thể khác 1, mỗi hàng xác suất lại có tổng 1 nên tổng toàn bảng bằng số mẫu và trọng số trộn chuẩn hóa.|19/89–97|
|847, 848|5.4 → 5.8|Cùng bảng x=(0,4,8), r₁=(0,75, 0,5, 0,25). #847 lấy phần bù, μ₂=8/1,5=16/3. #848 μ₁=4/1,5=8/3, phương sai ML=24/1,5−(8/3)²=80/9. Khớp cả hai khóa, cùng g nên cộng một mẫu.|19/89–97|
|171, 809, 982|6.11 → 6.7|#171 A, thứ tự + − + − cho đường từ (0,0) qua (0,½), (½,½), (½,1) tới (1,1). #809 A, tối đa TPR với FPR ≤ 0,02. #982 A, hoán đổi một cặp kề nhau làm mất đúng một cặp thuận trên PN. Nên mở rộng tên 6.7 bao gồm AUC tổng quát.|18/124–128|

Bốn mục **3.2, 5.8, 6.6, 6.9** đã có bài trực tiếp dù bộ phân loại báo rỗng. 16 mục còn lại là khoảng trống về nhãn cần kiểm tra nội dung. Ví dụ #933 dùng bất đẳng thức tam giác để tỉa láng giềng, chưa kiểm tra phản ví dụ cosine của 10.5. #188 so sánh medoid và EM, giữ 5.5 và cân nhắc nhãn phụ 5.8. Không ép chuyển chỉ vì một từ xuất hiện.

Trong [bộ luật](../../content/links/review.js) nhánh tiền xử lý xét mẫu “thieu|o trong” trước “tich hop”. Ở #60, cụm “đo trông khác nhau” trong lời gợi ý sau bỏ dấu chứa chuỗi “o trong” khiến khớp nhầm. SVM chỉ được bắt trong một nhánh, EM bị rơi vào K-means và ROC/AUC vào mục đồng điểm. Nên thêm ánh xạ tường minh theo id ổn định trước các luật chung, kiểm tra cả M để tránh giữ bài mẫu sai. Xem [targets.js](../../content/review/targets.js) và kiểm tra đường gọi thực tế cho câu chọn đáp án. Ghi nhãn phụ riêng, chỉ tính một kỹ năng chính cho mỗi lượt. Chạy lại lịch sử giả lập và xác nhận #822 có đồng điểm vẫn vào 6.11.

## P31 · Đối chiếu 13 nhóm trong chiến thuật

Nguồn cục bộ [chiến thuật §3–4](../../../Tai-lieu-KPDL/INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh.md) là dự đoán. Bảng quy đổi theo phần dư lớn nhất trên tổng chủ đề, phá hòa theo thứ tự gốc. Giữ [Context V14](../../docs/INT3209-KPDL-Context-V14.md#L218) với 55 câu gồm 32 chọn một, 8 chọn nhiều và 15 điền số. Cột 55 là một cấu hình luyện trọng tâm đề xuất. 19 bài tập của bản 60 không đồng nghĩa 19 câu số. Có thể dùng câu chọn đáp án để kiểm tra thao tác tính. Các nhóm bổ sung ở cuối ma trận vẫn cần luyện riêng và cân đối khi đã xác nhận phạm vi thi.

| §4 | Nhóm | 60 → 55 | Mục liên quan | PDF/trang | Cần đo hoặc bổ sung trước |
|---|---|---|---|---|---|
|1|Tổng quan, KDD|3 → 3|1.1–1.5|1/21–23|P0. Phân biệt mục tiêu, đầu ra, quay lại bước nào trong CRISP-DM. #286 đơn độc tại 1.2.|
|2|Hiểu dữ liệu, khoảng cách|4 → 4|2.*, 10.*|2/16–22, 64–76, 22/5–11, 18–24|P0. Nội suy có quy ước, chuẩn hóa từng biến hỗn hợp, phản ví dụ cosine.|
|3|Tiền xử lý|7 → 6|3.*|3/12–19, 25–28, 31–35, 51–55|P0. Sau #60 thêm xung đột đơn vị và định danh, phân biệt clipping với biến đổi ngoài miền.|
|4|Apriori, FP-Growth|6 → 5|4.1–3, 4.5, 4.7|5/29–37, 43–55|P0. Đọc đường tiền tố có số đếm, phân biệt ứng viên bị tỉa với không đủ support.|
|5|Luật kết hợp|5 → 5|4.4, 4.6, 1.5|5/16–18, 64–69|Đảo luật, đánh giá ích lợi khi confidence cao nhưng lift gần 1.|
|6|Cây quyết định|8 → 7|6.2–3|9/34–40, 18/52–54|P0. Tách IG, Gini, Gain Ratio khi có nhiều nhánh và mẫu số 0.|
|7|Naive Bayes|3 → 3|6.4|9/53–58|Loại câu gán nhầm, so sánh điểm chưa chuẩn hóa với hậu nghiệm.|
|8|KNN|3 → 3|6.5, 6.10|9/65–66, 18/82–85|Kiểm đồng hạng, khoảng cách bằng 0, bỏ phiếu có trọng số.|
|9|Đánh giá|6 → 5|6.1, 6.7–8, 6.11|18/112–118, 124–128|P0. Chia lại ROC, bổ sung ca đồng điểm, trục đảo, mẫu số 0.|
|10|K-means|5 → 4|5.1, 5.4–5|19/9–17, 55–61|P0. Dùng hình trước và sau đổi đơn vị, phân biệt bước gán với bước tính tâm.|
|11|Phân cấp|4 → 4|5.2–3|19/41–49|P0. Đọc cắt ngang cây, nêu quy ước khi ngưỡng bằng chiều cao gộp.|
|12|DBSCAN|4 → 4|5.6, 5.9|6/56–59, 19/106–110|Giữ ca cầu nối, nêu rõ có đếm chính điểm và có lấy biên epsilon.|
|13|Ngoại lai|2 → 2|11.*|3/24, 12/581–584, 602–604|Tách xử lý nhiễu khỏi phân loại ngoại lai. LOF chi tiết dựa sách, cần xác nhận phạm vi.|

### Ma trận chi tiết 77 mục

Mã PDF theo [slides.json](../../../Tai-lieu-KPDL/slides.json), trang vật lý bắt đầu từ 1, có thể lệch số in trên slide. Theo [lessons.txt](../../content/theory/lessons.txt), mỗi chỉ dẫn là nơi bắt đầu đối chiếu, chưa bảo đảm trang chứa mọi biến thể của câu. Cột sau chỉ mô phỏng 11 chuyển nhãn trên. Ưu tiên rà mục 0 mẫu rồi tới 1–2 và 3–4 trong từng nhóm trọng tâm. Không tự động lấp các mục mở rộng.

- 1 giới thiệu, 2 hiểu dữ liệu, 3 tiền xử lý, 5 luật kết hợp, 6 phân cụm, 8 Deep Learning, 9 phân lớp, 10 NLP, 11 gợi ý. Ưu tiên bộ bài giảng này.
- 18, 19, 21, 22, 24 tương ứng PDF tiếng Anh 04, 07, 02, 06, 01. 12 là Book1. Tra thêm khi slide chính thiếu chi tiết.
- Mã 24 đọc từ kho tài liệu cục bộ. Không tra mù theo mảng files V23 vì thiếu 24, đồng thời 0 và 4 không có PDF cùng tên trong kho nhận được.

| L | Kỹ năng | PDF/trang | Câu/mẫu V23 | Câu/mẫu sau | Lưu ý phạm vi |
|---|---|---|---:|---:|---|
|1.1|Từ dữ liệu đến tri thức|1/21–23|0/0|0/0|Quy trình, không đồng nhất KDD và CRISP-DM|
|1.2|Đọc quy trình CRISP-DM|1/21, 24/9–15|1/1|1/1||
|1.3|Đọc đầu ra để gọi tên bài toán|24/18–19|0/0|0/0||
|1.4|Đơn vị quan sát và cấu trúc|2/34–46|0/0|0/0|Phân biệt đơn vị quan sát với 2.2|
|1.5|Mẫu phổ biến và giá trị sử dụng|5/64–68|0/0|0/0||
|1.6|Chia tập theo khách hàng (GroupKFold)|18/133–137|0/0|0/0|Nguồn nền chia tập, chưa xác nhận tên GroupKFold|
|2.1|Thang đo và phép biến đổi|2/16–22|14/14|14/14||
|2.2|Quan sát độc lập và dữ liệu có cấu trúc|2/34–46|0/0|0/0|Quan hệ giữa các bản ghi|
|2.3|Biểu đồ hộp và phân phối lệch|2/70–76|37/33|37/33||
|2.4|Histogram và biểu đồ cột|12/91–94|5/4|5/4||
|2.5|Biểu đồ Q–Q và đường tham chiếu|12/90–92|0/0|0/0|Sách, xem thêm 21/62 về phân vị|
|2.6|Đám mây điểm và góc Pearson|2/85–93|7/5|7/5||
|2.7|Tương quan hạng và kiểm định độc lập|2/94–104|14/13|14/13||
|2.8|Nội suy phân vị (quantile)|2/64–70|2/2|2/2||
|3.1|Giá trị thiếu và thời điểm dự đoán|3/12–19|16/15|15/14||
|3.2|Tích hợp và xung đột dữ liệu|3/31–35|0/0|1/1||
|3.3|Chia khoảng, làm mịn và mã hóa|3/25–28|26/23|26/23||
|3.4|Đổi thang đo và láng giềng|3/51–55|11/9|11/9||
|3.5|PCA và phép chiếu trực giao|3/61–63|9/8|9/8||
|3.6|Lấy mẫu và mức đại diện|3/79–85|5/3|5/3||
|3.7|Cắt miền sau chuẩn hóa (min–max clipping)|3/52–55|4/3|4/3|Trang nền min–max, cần nêu quy tắc cắt|
|4.1|Giao dịch và mẫu phổ biến|5/13–17|13/12|13/12||
|4.2|Đọc dàn tập mục và mã giả Apriori|5/29–37|18/16|18/16||
|4.3|Phổ biến, đóng và cực đại|12/284–286|17/16|17/16||
|4.4|Sinh luật và đổi chiều|5/16–18|52/45|52/45||
|4.5|FP-tree và đường tiền tố|5/43–55|8/6|8/6||
|4.6|Luật mạnh và mức liên hệ|5/64–69|17/16|17/16||
|4.7|Ngưỡng đếm tối thiểu (minimum support)|5/13–17|13/12|13/12||
|5.1|Hình dạng cụm và thang đo|19/9–17|0/0|0/0||
|5.2|Cắt cây phân cấp|19/41–49|5/4|5/4||
|5.3|Linkage và hiệu ứng dây chuyền|19/43–45|65/55|65/55||
|5.4|K-means và đường phân chia|19/55–61|49/42|45/39||
|5.5|Chọn k và chọn đại diện|19/116–121|10/8|10/8||
|5.6|DBSCAN và hướng lan cụm|19/106–110|56/46|56/46||
|5.7|Silhouette và nhãn tham chiếu|6/73–76|11/9|11/9||
|5.8|Gán mềm và mô hình hỗn hợp|19/89–97|0/0|4/3||
|5.9|Điểm biên chung của DBSCAN (border point)|19/107–110|14/14|14/14||
|6.1|Huấn luyện, chọn mô hình và kiểm thử|18/132–137|16/15|16/15||
|6.2|Từ cây quyết định đến miền phẳng|9/28–34|32/28|32/28||
|6.3|Độ hỗn tạp và chọn nút|18/41–45|42/37|42/37||
|6.4|Naive Bayes và biến phụ thuộc|9/55–64|65/56|62/53||
|6.5|k-NN và đường biên địa phương|18/82–85|56/49|56/49||
|6.6|SVM và hai đường lề|9/67–70|0/0|2/2||
|6.7|Đọc ROC khi trượt ngưỡng|18/124–128|1/1|4/4||
|6.8|Ma trận nhầm lẫn và lớp hiếm|18/112–118|52/41|52/41||
|6.9|Học bán giám sát và vùng mật độ thấp|9/73–77|0/0|1/1||
|6.10|Bỏ phiếu theo khoảng cách (weighted k-NN)|18/82–85|13/11|13/11||
|6.11|Điểm số bằng nhau trên ROC (tied scores)|18/124–128|6/6|3/3||
|7.1|Học biểu diễn từ ảnh|8/19–25|0/0|0/0|Tách học đặc trưng khỏi tính tích chập|
|7.2|Nơron và biên quyết định|8/44–48|14/13|14/13||
|7.3|Đọc một vòng huấn luyện|8/34–43|5/5|5/5||
|7.4|Bộ lọc trượt trong CNN|8/55–57|4/3|4/3||
|7.5|Gộp vùng và thông tin vị trí|8/58|2/1|2/1||
|7.6|Đọc đường truyền bộ nhớ LSTM|8/70–77|3/2|3/2||
|7.7|Đọc một hàng của ma trận chú ý|8/79–81|1/1|1/1||
|7.8|Đếm cửa sổ CNN (stride và padding)|8/55–57|4/3|4/3||
|8.1|Tách tiếng, tách từ và gán nhãn|10/19–24|9/9|9/9||
|8.2|Thực thể, quan hệ và sự kiện|10/31–34|3/3|3/3||
|8.3|Túi từ và trọng số TF–IDF|10/37–42|15/12|15/12||
|8.4|Vị trí của từ trong không gian nhúng|10/43–47|3/3|3/3||
|8.5|Từ chuỗi sang đồ thị văn bản|2/45–46|0/0|0/0|Nguồn nền về đồ thị, cần định nghĩa cạnh văn bản|
|8.6|Đọc bảng kết quả tóm tắt|10/48|1/1|1/1||
|8.7|Cặp từ liên tiếp (bigram)|3/46|0/0|0/0|n-gram trực tiếp ở 3/46|
|9.1|Nguồn thông tin của hệ gợi ý|11/22–31|13/13|13/13||
|9.2|Đọc theo hàng hay theo cột|11/37–41|13/11|13/11||
|9.3|Hình học của nhân tử ẩn|11/41|0/0|0/0|Tích vô hướng user–item|
|9.4|Tín hiệu ngầm và thứ tự giỏ hàng|11/42–46|0/0|0/0|Kiểm tra giả định có thứ tự trước khi hỏi|
|9.5|Đúng món và đúng thứ hạng|11/55–58|7/4|7/4||
|9.6|Xếp hạng theo mức liên quan (NDCG)|11/57–58|0/0|0/0|Nêu công thức gain và discount|
|10.1|Quả cầu của một độ đo|22/5–9|27/25|27/25||
|10.2|Góc, độ dài và phần giao|22/10–11|30/28|30/28||
|10.3|Thuộc tính hỗn hợp|22/18–24|2/1|2/1||
|10.4|Phân phối và chuỗi ký tự|22/13–16, 28–29|11/10|11/10||
|10.5|Bất đẳng thức tam giác và khoảng cách cosine|22/5, 11|0/0|0/0|Ghép tiên đề trang 5 với định nghĩa trang 11|
|11.1|Ngoại lai theo bối cảnh|12/581–584|37/33|37/33||
|11.2|Mật độ cục bộ và LOF|12/602–604|14/11|14/11||
|11.3|Dấu của điểm ngoại lai (negative LOF)|12/602–604|0/0|0/0|Sách về LOF, chưa xác nhận quy ước dấu âm|

### Phân biệt thiếu nội dung và thiếu nguồn

Tìm không phân biệt hoa thường trong 1.000 thân câu với các từ NDCG, bigram, KDD và GroupKFold để lọc ứng viên. Chưa tìm thấy các tên này trong thân đề. Vẫn có thể có câu mô tả bằng lời, hình hoặc lựa chọn. Ưu tiên viết mới nếu đọc toàn văn theo khái niệm cũng không có câu tương ứng. NDCG và bigram có căn cứ trực tiếp ở 11/57 và 3/46. GroupKFold và negative LOF chưa thấy tên chính xác trong văn bản slide đã trích, cần đối chiếu hình gốc hoặc để ở phần mở rộng. Không coi một từ khóa trùng là chứng cứ đầy đủ cho một công thức.

## P32 · Điều kiện nghiệm thu đề nghị

1. Lập sổ 1.000 dòng theo id ổn định, kèm số giao diện, nội dung, khóa, lý giải từng lựa chọn, L/M cũ và mới, trang PDF, người kiểm, mức chắc chắn và trạng thái. Đối chiếu [hướng dẫn soạn câu](../../docs/INT3209-KPDL-Context-V14.md#L280) với đề toàn văn. Xét cả các ca mặc định, đặc biệt câu không nêu tên phương pháp và câu có nhiều thuật toán.
2. Hai lượt độc lập. Lượt thứ nhất giải khi ẩn khóa, ghi công thức, quy ước và các đáp án có thể. Lượt thứ hai so cả lời giải lẫn phương án nhiễu với nguồn. Với câu số, tính từ bảng gốc, giữ chính xác tới cuối và kiểm biên dung sai. Với hình, kiểm nhãn trục, đơn vị, khả năng đọc, điều kiện biên và đáp án sau đảo vị trí. Nếu có nhiều cách hiểu, tạm loại khỏi đề chờ xử lý.
3. Sau sửa chạy lại 1.000 liên kết, 11 ca trên, ca đối chứng, tổng theo mục và sinh đề 55 câu. Kiểm tra tác động lên phân tích sai P26 và thành thạo P28. Khi thêm câu, đo lại với 1.250 bản ghi, tách nhóm dùng chung bảng và kiểm trùng cách giải P37 trước khi công bố mức bao phủ.
4. Báo cáo này đã kiểm cấu trúc 1.000/1.000 và đối chiếu khóa cho 11 ca nêu trên. Chưa thẩm định độc lập toàn bộ 1.000 lời giải, chưa xác nhận mọi hình và chưa xác nhận ma trận đề thi chính thức. Không cộng số ca cũ ở [báo cáo V23](../v23/ACADEMIC.md) khi chưa loại phần giao.
