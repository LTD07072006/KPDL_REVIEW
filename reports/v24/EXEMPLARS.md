# V24 · Tám câu mô phỏng để duyệt trước khi biên soạn P33–P36

Bản đối chiếu 8baebd4f48af6f90b598a7c47d34843af05edf43. Đây là câu tự soạn. Chưa có căn cứ gọi chúng là đề thi thật, dự báo tần suất ra thi hoặc coi tám câu là mẫu đại diện cho 250 câu dự kiến. Giữ nguyên toàn bộ 55 câu DM01. Số câu dưới đây tính từ 1 trong từng bộ, theo thứ tự gốc trước khi trộn. Trang PDF tính từ trang đầu tệp, kể cả trang bìa.

## Cách chuyển tài liệu thành câu mới

Đối chiếu INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh.md trong thư mục Tai-lieu-KPDL với docs/INT3209-KPDL-Context-V14.md dòng 262–305. Mẫu Entropy/Gini trong context gợi ý cách tách các nhận định để xét từng vế. Những quy ước số học và dữ liệu dưới đây do người soạn đặt và ghi ngay trong đề.

- §2 dòng 64–73 gợi ý hỏi trạng thái trung gian, thay một điều kiện và xét trường hợp bằng ngưỡng. P33 dùng hai bước thời gian và một trường hợp hòa.
- §5 dòng 291–297 yêu cầu đọc trục, nhãn và tác động của thay đổi ngưỡng. P35 buộc dùng tọa độ trong hình.
- §6 dòng 364–400 và 456–478 minh họa việc giữ bảng, đổi đại lượng cần tìm. P34 chuyển cách này sang xếp hạng, tách phép hoán vị khỏi phép tìm ngưỡng.
- §7 dòng 539–548 dùng nhiễu đúng đại lượng khác, sai điều kiện, đảo chiều suy luận hoặc chỉ đúng một vế. §8 dòng 647–661 cho mẫu ghi điều kiện ngay trước câu hỏi và đánh dấu chọn nhiều.
- §9 dòng 693–715 cho mẫu giải thích lỗi theo phương án và hướng sửa. Khi đưa vào luyện tập, chỉ hiện phần giải sau khi nộp.

## P33 · Lý thuyết và kiến thức dễ nhầm

### P33-01 · Dấu vết trong ô nhớ

Một nhóm quan sát một ô LSTM vô hướng có c₀ = 0. Tại bước t, ô cập nhật cₜ = fₜcₜ₋₁ + iₜuₜ và xuất hₜ = oₜ tanh(cₜ). Trong mô phỏng, nhóm đặt các cổng theo bảng. Giá trị u₁ khác 0 và u₂ hữu hạn.

| Bước | f | i | o |
|---|---|---|---|
| 1 | 0 | 1 | 0 |
| 2 | 1 | 0 | 1 |

**Chọn tất cả phát biểu ĐÚNG** về kết quả của hai bước.

- A. Quan sát h₁ = 0 đủ để kết luận c₁ = 0.
- B. Thay riêng u₂ bằng giá trị hữu hạn khác vẫn cho cùng h₂.
- C. Vì h₁ = 0 nên h₂ cũng phải bằng 0.
- D. Hai lần chạy với u₁ trái dấu sẽ có h₂ trái dấu.

**Đáp án B, D.** Bước 1 ghi c₁ = u₁ nhưng h₁ = 0. Bước 2 giữ c₂ = u₁ và cho h₂ = tanh(u₁). A nhầm đầu ra với bộ nhớ. B đúng vì i₂ = 0. C sai vì cổng ra đã mở và u₁ khác 0. D đúng vì tanh giữ dấu của đối số khác 0. Khi sai, hãy viết riêng hai dòng c và h.

Nguồn học phần *7. Deep learning.pdf*, tr. 73–77. V23 câu 938 tìm bộ cổng thỏa yêu cầu một bước. Ở đây cổng đã biết, cần lần theo thông tin qua hai bước.

### P33-02 · Hai cách ghi điểm trong bước E

Tại một điểm x, mô hình hỗn hợp có đúng hai thành phần với điểm chưa chuẩn hóa s₁ = π₁f₁(x) và s₂ = π₂f₂(x), đều dương. Trọng số thuộc thành phần j bằng sⱼ/(s₁+s₂). Ban đầu s₁ = 2s₂. Trước khi chuẩn hóa, người lập trình thử từng thay đổi dưới đây một cách độc lập.

**Chọn tất cả phát biểu ĐÚNG.**

- A. Nhân cả hai điểm với 3 giữ nguyên hai trọng số.
- B. Cộng cùng một số dương vào hai điểm giữ nguyên hai trọng số.
- C. Nhân riêng s₂ với 2 làm thành phần 2 có trọng số lớn hơn thành phần 1.
- D. Nhân riêng s₂ với một hệ số lớn hơn 2 làm thành phần 2 có trọng số lớn hơn 1/2.

**Đáp án A, D.** A đúng vì thừa số chung triệt tiêu. B sai, chẳng hạn (2,1) thành (3,2) làm trọng số đầu từ 2/3 xuống 3/5. C chỉ tạo hòa. D đúng vì khi đó điểm thứ hai lớn hơn điểm thứ nhất. Khi sai, hãy kiểm tra cả thứ tự và tỷ lệ.

Nguồn *07-data-clustering.pdf*, tr. 91, bước E. V23 câu 839 so sánh trực tiếp hai tích. Câu mới xét tính bất biến và ngưỡng đổi thứ tự.

## P34 · Hai phép tính độc lập trên một bảng

Một hệ gợi ý trả về ba sản phẩm. Quy ước điểm DCG@3 là tổng các tích giữa mức liên quan và trọng số ở từng hạng. Dùng mức liên quan nguyên từ 0 đến 3, trọng số chính xác theo bảng, không chuẩn hóa theo danh sách lý tưởng. Mỗi câu bắt đầu từ bảng gốc.

| Hạng | Sản phẩm | Mức liên quan | Trọng số |
|---|---|---|---|
| 1 | M | 1 | 1,000 |
| 2 | N | 3 | 0,631 |
| 3 | P | 0 | 0,500 |

### P34-01 · Lợi ích của đổi hạng

Nếu chỉ đổi chỗ M và N, DCG@3 **tăng thêm** bao nhiêu điểm so với bảng gốc? **Chọn một đáp án**, ghi đến ba chữ số sau dấu phẩy.

- A. 0,369
- B. 3,631
- C. 0,738
- D. 2,893

**Đáp án C.** Điểm ban đầu là 1 + 3 × 0,631 = 2,893. Sau đổi là 3 + 0,631 = 3,631. A chỉ lấy chênh lệch trọng số và bỏ qua chênh lệch mức liên quan bằng 2. B là tổng mới. C bằng 3,631 − 2,893. D là tổng cũ. Khi sai, hãy ghi rõ đơn vị là điểm tăng thêm.

Nguồn *9. Recommendation system.pdf*, tr. 57, chủ đề nDCG. Câu này chỉ dùng phần DCG với trọng số đã cho. DM01 câu 55 xét định tính nhiều chỉ số khi hoán vị nhãn nhị phân. Câu mới tính độ tăng với mức liên quan phân bậc.

### P34-02 · Mức liên quan tối thiểu

Giữ M ở hạng 1 và N ở hạng 2 như bảng gốc. Hệ thống thay P bằng một sản phẩm Q ở hạng 3. Để DCG@3 đạt ít nhất 4,300 điểm, mức liên quan nhỏ nhất của Q là bao nhiêu? **Chọn một đáp án.**

- A. 2
- B. 3
- C. 1
- D. Không có mức hợp lệ.

**Đáp án B.** Cần 2,893 + 0,500q ≥ 4,300, tức q ≥ 2,814. A cho 3,893 điểm, chưa đủ. B cho 4,393 điểm, vừa đủ vượt ngưỡng và là mức nguyên nhỏ nhất thỏa mãn. C cho 3,393 điểm. D bị bác bỏ bởi q = 3. Khi sai, hãy thử lại cả mức chọn và mức ngay dưới nó.

Nguồn *9. Recommendation system.pdf*, tr. 57. DM01 câu 55 giữ nguyên tập sản phẩm. Câu này thay một sản phẩm rồi giải bất đẳng thức trên miền rời rạc. Khi tách câu, hiển thị lại cả quy ước và bảng gốc.

## P35 · Đọc hình

### P35-01 · Dịch đường phân cách

Bộ phân lớp tuyến tính dự đoán dương nếu x > b, âm nếu x ≤ b. Tung độ y chỉ vị trí trên hình. Dấu trong ngoặc là nhãn thật. Đường dọc tại x = 0 là ranh giới ban đầu, đường tại x = 2 là ranh giới mới.

~~~text
 y
 4    A(-)     |        .        |        .
 3     .       |       B(+)      |        .
 2     .       |       C(-)      |        .
 1     .       |        .        |       D(+)
       -1      0        1        2        3   x
~~~

Khi b tăng từ 0 lên 2, lỗi của bộ phân lớp thay đổi như thế nào? **Chọn một đáp án.**

- A. B được sửa đúng và C trở thành điểm sai.
- B. B và C đều được sửa đúng.
- C. Chỉ có D chuyển từ đúng sang sai.
- D. C được sửa đúng và B trở thành điểm sai.

**Đáp án D.** B và C có cùng x = 1 nên cùng đổi từ dự đoán dương sang âm. A đảo chiều thay đổi. B sai vì hai nhãn thật đối lập và dự đoán giống nhau. C sai vì D vẫn ở bên phải cả hai đường. D đúng, số lỗi vẫn bằng một nhưng điểm gây lỗi đã đổi. Khi sai, hãy tô riêng dải 0 < x ≤ 2.

Nguồn *7. Phan lop (3).pdf*, tr. 68–69. V23 câu 135 và 768 xét điều kiện lề của từng mẫu. Ở đây cần định vị tập đổi nhãn và so sánh hai tập lỗi.

### P35-02 · Chọn điểm vận hành

Một tập kiểm tra có 100 mẫu dương thật và 500 mẫu âm thật. Mỗi dương giả tốn 1 đơn vị chi phí, mỗi âm giả tốn 4 đơn vị. Hình ROC chỉ đánh dấu bốn cấu hình được phép dùng. Các trục ghi tỷ lệ phần trăm, không nội suy.

~~~text
 TPR (%)
 100 |    .       .       .       .       D
  90 |    .       .       C       .       .
  80 |    .       B       .       .       .
  70 |    .       .       .       .       .
  60 |    A       .       .       .       .
     +---------------------------------------- FPR (%)
          0      10      20      30      40
~~~

Cấu hình nào có tổng chi phí thấp nhất? **Chọn một đáp án.**

- A. Điểm A
- B. Điểm B
- C. Điểm C
- D. Điểm D

**Đáp án B.** Tính FP = 500 × FPR và FN = 100 × (1 − TPR) sau khi đổi về tỷ lệ thập phân. A không có FP nhưng mất 4 × 40 = 160. B mất 50 + 4 × 20 = 130. C mất 100 + 4 × 10 = 140. D hết FN nhưng mất 200 vì FP. Khi sai, hãy ghi cạnh mỗi trục số mẫu thật làm mẫu số. Khoảng cách giữa cột và hàng trong sơ đồ chỉ để căn nhãn, dùng số ghi trên trục.

Nguồn *04-data-classification.pdf*, tr. 124–126. V23 câu 809 và 823 tối đa hóa TPR dưới ràng buộc FPR. Câu mới quy đổi từng điểm về số lỗi rồi tối thiểu hóa chi phí.

## P36 · Tình huống thực tế

### P36-01 · Chọn bước tiếp theo trong CRISP-DM

Một siêu thị muốn giảm ít nhất 10% số đơn giao muộn mà không tăng ngân sách. Nhóm đã huấn luyện và so sánh các mô hình theo F1. Trong mô phỏng vận hành với ngân sách cố định, mô hình có F1 cao nhất chỉ giảm được 4% số đơn giao muộn. Trước khi lập kế hoạch đưa vào sử dụng, nhóm họp để đối chiếu kết quả với mục tiêu kinh doanh và quyết định có cần quay lại các bước trước hay không.

Theo CRISP-DM, **hoạt động chính của cuộc họp** thuộc giai đoạn nào? **Chọn một đáp án.**

- A. Đánh giá kết quả (Evaluation).
- B. Xây dựng mô hình (Modeling).
- C. Triển khai (Deployment).
- D. Hiểu nghiệp vụ (Business Understanding).

**Đáp án A.** A đúng vì nhóm đang xét mục tiêu đã đặt và quyết định bước tiếp. B tương ứng với phần so sánh kỹ thuật đã hoàn thành. C sẽ phù hợp nếu nhóm đang lập kế hoạch triển khai hoặc giám sát. D phù hợp với việc xác lập mục tiêu ban đầu. Khi sai, hãy gạch chân động từ chỉ việc đang diễn ra.

Nguồn *01-course-introduction.pdf*, tr. 10, 13–15. V23 câu 286 phân biệt kiểm tra dữ liệu với sửa dữ liệu. Ở đây cần tách đánh giá kỹ thuật khỏi quyết định kinh doanh khi hai tiêu chí cho tín hiệu khác nhau.

### P36-02 · Vì sao doanh thu tăng sau khi nối bảng?

Một cửa hàng lưu mỗi đơn hàng trên một dòng với mã đơn duy nhất, mã khách và số tiền. Bảng liên hệ lưu mỗi số điện thoại của một khách trên một dòng. Khách K có hai đơn trị giá 100 và 150 nghìn đồng, cùng ba số điện thoại khác nhau. Nhóm nối trong hai bảng chỉ theo mã khách rồi cộng tiền trên tất cả các dòng kết quả. Mục tiêu là mỗi khách có một dòng chứa tổng tiền và danh sách số điện thoại.

**Chọn tất cả nhận định ĐÚNG** đối với khách K.

- A. Phép nối cho ba dòng vì K có ba số điện thoại.
- B. Tổng tiền tính ngay sau phép nối là 750 nghìn đồng.
- C. Có thể gộp điện thoại thành một danh sách theo khách trước khi nối, rồi cộng tiền theo khách và giữ một bản danh sách đó.
- D. Loại bỏ các dòng trùng nhau trên toàn bộ các cột sau khi nối sẽ khôi phục tổng tiền đúng.

**Đáp án B, C.** A sai vì mỗi đơn ghép với ba số, tạo 2 × 3 = 6 dòng. B đúng vì tổng 250 nghìn đồng xuất hiện ba lần. C đúng vì mỗi đơn khi đó chỉ khớp một dòng liên hệ, tổng còn 250 nghìn đồng. D sai vì sáu cặp mã đơn và điện thoại đều khác nhau. Khi sai, hãy ghi một dòng đại diện cho đối tượng nào trước và sau phép nối.

Nguồn *3. Tien xu ly du lieu (1).pdf*, tr. 31–33, định danh và trùng lặp. V23 câu 60 xét mã, đơn vị và tính nhất quán. Câu mới yêu cầu nhận ra việc nhân bản số tiền khi khóa khách đúng nhưng mức chi tiết của hai bảng khác nhau.

## Giới hạn kiểm tra

Khóa theo thứ tự là BD, AD, C, B, D, B, A, BC. Có năm câu chọn một và ba câu chọn nhiều. Đã đối chiếu đề dẫn với 1.000 câu V23 và 55 câu DM01 sau khi chuẩn hóa chữ hoa và khoảng trắng. Không thấy đề dẫn giống nguyên văn. Việc so sánh thao tác với các câu dẫn chiếu là rà soát có chọn lọc. P37 vẫn cần rà toàn bộ các cặp gần nghĩa. Chưa thử với sinh viên, chưa xác định độ khó thực nghiệm và chưa kiểm thử hiển thị hình trong ứng dụng.

