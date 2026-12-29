# INT3209 V24 · Nghiên cứu cách ra câu và giao việc P30–P39

Mốc khảo sát 8baebd4f48af6f90b598a7c47d34843af05edf43. **Nên bổ sung có chọn lọc sau khi sửa nhãn.** Đã hoàn tất nghiên cứu và soạn tám câu thử. Ngân hàng đang khảo sát vẫn có 1.000 câu. V24 chưa qua nghiệm thu.

## Đọc nguồn theo mức chứng cứ

1. [Bản chiến thuật do người học cung cấp](../../../Tai-lieu-KPDL/INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh.md) nằm ngoài Git, SHA-256 `9EABD0DFCE0B60E0CE4D74BD4C37D618B96984E8E11193806ED942A6E828A3D7`. §1 và §13 phân biệt dữ liệu liên môn với thiết kế luyện tập. [Báo cáo truy nguồn](SOURCES.md) mô tả bước tìm bản công khai trước khi nhận tệp. Đã đối chiếu trực tiếp bản người học gửi sau đó trong [kiểm chứng 15 câu](STRATEGY_CHECK.md). Khóa khớp 15/15 theo ngữ cảnh. Khi tách riêng, câu 7 cần nêu DBSCAN và khoảng cách, câu 15 phải mang theo cây.
2. [Context V14 §5](../../docs/INT3209-KPDL-Context-V14.md#L262-L305) có bản chép câu Entropy/Gini. Hai Google Docs trong báo cáo truy nguồn thuộc Hệ điều hành. Có thể học cách thay điều kiện và kiểm tra từng nhận định. Chưa xác thực được đề cuối kỳ kèm khóa chính thức INT3209 của lớp hiện tại.
3. [Đối chiếu toàn văn](CORPUS.md) và [mã đo](measure.py) cho thấy 995 thân câu V14 xuất hiện nguyên văn sau chuẩn hóa trong V23. Không cộng các phiên bản thành mẫu đề độc lập. [DM01](../../dm01.html) là đề luyện đối chứng, giữ riêng khỏi các lô biên soạn.
4. Khi có mâu thuẫn, ưu tiên quy ước lớp đã xác nhận, tiếp đến slide và bài tập đúng kỳ. Ghi rõ nguồn sách hoặc giả định bổ sung. Nếu hai cách hiểu cho hai khóa, cách ly câu và lưu cả hai phép giải để duyệt.

## Cách chuyển phong cách thành câu toàn văn

Mỗi câu cần cho người học biết đối tượng, dữ liệu, điều kiện và điều cần kết luận. Giữ câu ngắn nếu đã đủ nghĩa. Các ví dụ dưới là mẫu thao tác dựa trên §2, §5–9 và kho dự án.

| Thao tác | Cách hỏi và điều cần chứng minh |
|---|---|
| Hỏi ngược | DM01 số 37 cho mẫu số bằng lời. Đổi tập được xét để kiểm tra khi nào Precision chuyển thành Recall. |
| Đổi một điều kiện | §8 câu 5 tăng MinSup từ ngưỡng ban đầu lên 36%. Support 35% không còn đạt. Tính lại toàn bộ tập phát biểu sai. |
| Hỏi mục đích | DM01 số 31 yêu cầu lý do dùng Gain Ratio. Nhiễu có thể hứa loại bỏ hoàn toàn thiên lệch nhiều nhánh. |
| Đọc ô | §8 câu 8 đặt dự đoán theo hàng. Đọc vị trí FN trước khi dùng 36/(36+4). |
| Đọc nhánh | §8 câu 15 đi qua Mưa và Gió mạnh. Giải thích vì sao thiếu độ ẩm vẫn kết luận được. |
| Chốt mốc | DM01 số 39 dừng sau dòng cập nhật tâm. Yêu cầu tách nhãn hiện tại khỏi nhãn của lần gán sau. |
| Kiểm biên | DM01 số 5 có AD xuất hiện đúng ba lần. Giữ AD khi ngưỡng là ≥ 3, rồi kiểm tra đủ các tập con. |
| Xét nhiều nhận định | Lý thuyết số 1 yêu cầu xét nút thuần, nút cân bằng và nhân đôi số đếm. Viết phản ví dụ cho mỗi vế sai. |

Để P26 phản hồi cụ thể, gắn mỗi nhiễu với một phép suy luận có thể tái hiện. Ví dụ câu 1 của đề ngắn hỏi Entropy sau chia. Chọn 0,1887 có thể do đã lấy độ giảm, chọn 1 do dừng ở nút cha, chọn 0,375 do dùng Gini. Gợi ý người học ghi riêng ba dòng trước chia, sau chia và mức giảm. Không chẩn đoán chắc chắn từ một lần bấm. Với câu nhập số, nếu nhiều lỗi cùng cho một số, nêu bước cần kiểm tra và giữ trạng thái chưa phân biệt.

## Quyết định về độ phủ

[Ma trận 77 mục và 11 ca cần duyệt](COVERAGE.md) cho thấy bốn mục trống có thể đã có câu. Ví dụ số 768 dùng trực tiếp y f(x) ≥ 1 của SVM. Khóa A,C đúng, nhưng nhãn Bayes làm lệch thống kê thành thạo. Sửa nhãn độc lập với khóa. Sau giả lập còn 16 mục trống. Mức thiếu 137 mẫu độc lập chỉ có nghĩa nếu đặt mục tiêu năm mẫu cho cả 77 mục và giữ các nhãn còn lại. Hai câu chung một bảng có thể chỉ tăng một mẫu cho cùng kỹ năng.

Ưu tiên kiểm tra NDCG, bigram, hình dạng cụm và biểu diễn ảnh trước. Với GroupKFold và dấu âm của LOF, cần xác nhận nguồn trước khi cho điểm. Khi thêm câu quy trình CRISP-DM, ghi riêng mã kỹ năng và nhóm rút đề vì danh sách 16 nhóm hiện hành không có nhóm tổng quan riêng. Duyệt ánh xạ trước khi rút, tránh cho rơi vào một nhóm mặc định.

## Giao việc cho đợt triển khai

Các chỉ tiêu dưới đây là đề xuất kỹ thuật để giữ tỷ lệ loại câu hiện có. Số câu trên giao diện bằng id + 1. Một câu chỉ tính một lô dù có nhiều kỹ năng phụ. Mỗi nhóm ghi tệp riêng theo mã phase, chỉ nhóm tích hợp ghép ngân hàng.

| Lô | Số hiển thị dự kiến | Chọn một | Chọn nhiều | Nhập số | Nhiệm vụ |
|---|---|---:|---:|---:|---|
| P33 | 1001–1110 | 84 | 26 | 0 | 110 câu lý thuyết, ưu tiên lỗ hổng có nguồn và phản ví dụ |
| P34 | 1111–1180 | 0 | 0 | 70 | 35 cặp, mỗi cặp một phép thuận hoặc trung gian và một bài ngược có nghiệm xác định |
| P35 | 1181–1220 | 32 | 8 | 0 | 40 câu cần đọc hình, kèm dữ liệu tương đương |
| P36 | 1221–1250 | 24 | 6 | 0 | 30 tình huống có mục tiêu, ràng buộc và quyết định |
| Thêm | | 140 | 40 | 70 | 250 |
| Toàn bộ dự kiến | | 700 | 200 | 350 | 1.250 |

[Tám câu thử đầy đủ lời giải](EXEMPLARS.md) dùng lựa chọn để duyệt nhiễu. Nếu chuyển hai mẫu P34 sang nhập số, bỏ lựa chọn, giữ bảng ở cả hai câu, dùng 0,738 và 3 làm khóa theo trọng số đã cho. Giữ các kết quả sai để gợi ý P26. Tám mẫu chưa được tính vào kho.

### Prompt chung cho từng nhóm

> Đọc README này, hồ sơ phase tương ứng, §2, §5–9 của bản chiến thuật và trang PDF được gán. Chỉ dùng nội dung có nguồn hoặc giả định được nêu rõ. Viết trọn câu tiếng Việt, không lộ tên kỹ năng khi chính tên đó là đáp án. Ghi id, nhóm rút đề, kỹ năng chính/phụ, nguồn và trang PDF, loại câu, dữ kiện chung, thao tác quyết định, khóa, cách giải độc lập, lý do từng nhiễu, mức khó dự kiến và câu cũ gần nhất. Với câu số, thêm đơn vị, miền nghiệm, làm tròn và dung sai. Tách đề khỏi lời giải. Trả về danh sách đã kiểm, ca còn nghi ngờ và bằng chứng. Không sửa DM01, không thêm vấn đáp, không tự phát hành.

### Lệnh riêng và điều kiện bàn giao

- **P30** — Duyệt 1.000 dòng theo thao tác cần để giải. Bắt đầu từ 11 ca trong ma trận, thêm đối chứng âm. Lưu nhãn trước và sau cùng lý do. Kiểm lại P26 và P28 khi đổi nhãn.
- **P31** — Song song P30, lập chỉ mục trang cho 77 mục, tách slide, sách và mở rộng. Ghép lại sau duyệt nhãn, đếm riêng câu và mẫu độc lập. Giao từng mục thiếu cho đúng một lô chính, kiểm tra lại cả các mục mất mẫu sau sửa.
- **P32** — Giải mù trước khi mở khóa, người thứ hai kiểm nguồn và từng nhiễu. Đối chiếu cả 18 lượt tham chiếu chưa giải quyết trong [kiểm định V23](../v23/ACADEMIC.md). Lưu bất đồng, không chấm câu mơ hồ. Áp dụng lại cho từng lô mới.
- **P33–P36** — Chạy song song sau duyệt ma trận, mỗi nhóm nộp hai mẫu đầu để so chéo. P33 cần một điều kiện khiến đáp án thay đổi. P34 thử ngược và kiểm tính duy nhất hoặc cực trị. P35 che hình và dữ liệu thay thế để kiểm tra câu có còn đoán được từ lời dẫn, rồi xác nhận cả hai cách đọc cho cùng kết quả. P36 thay một ràng buộc nghiệp vụ và giải thích vì sao quyết định đổi.
- **P37** — Quét kho cũ ngay, sau ghép quét lại 780.625 cặp. Ghi quyết định giữ, gộp hoặc viết lại theo dữ kiện, phương pháp, mốc và kết quả cần tìm. Dùng hai cặp đối chứng ở CORPUS. Không xóa tự động theo cosine.
- **P38** — Thay điều kiện id ≥ 600 bằng nhãn đã duyệt dùng chung. Tách mức khó dự kiến khỏi số liệu thực nghiệm. Kiểm tra nguồn cung từng nhóm và cặp số trước khi rút. Giữ đề 55 câu, 15 số gồm 7 cặp và 1 lẻ, 32 chọn một, 8 chọn nhiều, tổng 70 điểm. Ma trận 60 câu §3 là phương án luyện khác.
- **P39** — Chạy [kế hoạch nghiệm thu](VALIDATION.md) với 1.980 đề, kiểm ngoại tuyến, lịch sử V23, giao diện, điểm và khả năng phục hồi. Ghi SHA, seed, log và lỗi tái hiện. Chỉ kết luận đạt sau khi có dữ liệu thật của bản build V24.

## Trạng thái

Đã kiểm chứng nguồn, đo kho cũ, lập ma trận và đề xuất bài thử. Vẫn cần duyệt thủ công toàn bộ nhãn và lời giải, biên soạn lô chính thức, triển khai và chạy bộ kiểm thử V24. Chưa có dữ liệu người học để xác nhận độ khó hay dự đoán điểm thi.
