# V24 · Kiểm định trùng ý, độ khó và sinh đề P37–P39

Nghiên cứu trên main tại 8baebd4f48af6f90b598a7c47d34843af05edf43. Bản dist-v23/index.html có SHA-256 sau chuẩn hóa LF là 107b0296c95b5f15261d9f043748485af91959c9f920fd92a9c3c2c3de4b06e2, trùng [báo cáo V23](../../reports/v23/EXAMS.md#L5). Số câu trong tài liệu tính từ 1, bằng id + 1. Đây là kết quả đo V23 và thiết kế kiểm thử V24. Chưa có dữ liệu 250 câu mới hoặc lượt thi thật để nghiệm thu V24.

## Phạm vi mô phỏng

Tệp cục bộ ngoài Git Tai-lieu-KPDL/INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh.md, §7 dòng 517–557, ghi rõ thống kê đến từ môn Hệ điều hành. §10 dòng 727–734, 754, 777–820, 902–926 cho phép điều chỉnh ma trận tạm 60 câu và đặt tính đúng lên trước tỷ lệ. DM01 là đề luyện. Giữ [quy ước ứng dụng](../../docs/INT3209-KPDL-Context-V14.md#L307) 55 câu, 15 bài số đầu, 32 chọn một, 8 chọn nhiều, 70 điểm. Tỷ lệ chọn nhiều là 8/40 câu lý thuyết. Không chuyển thẳng 12/60 sang đề hiện hành.

Giữ [phong cách trong mẫu](../../docs/INT3209-KPDL-Context-V14.md#L262) bằng cách giải thích từng mệnh đề. Ví dụ Entropy và Gini cùng bằng 0 ở nút thuần nhưng khác nhau tại phân bố đều hai lớp. Nhiễu theo §7.2 dòng 539–546 cần chỉ ra được lỗi cụ thể như tính entropy sau chia thay cho mức giảm, bỏ dấu bằng tại MinPts, đảo chiều kéo theo hoặc thêm một cam kết sai vào mệnh đề đúng. Ghi mã lỗi theo từng lựa chọn gốc trước khi tráo để P26 có căn cứ phản hồi. Lựa chọn sai chỉ gợi ý giả thuyết về lỗi người học.

## P37 · Đo lại và duyệt theo thao tác

Dùng Python 3, đọc UTF-8 dist-v23/index.html, lấy Q từ phần tử 0 của json.JSONDecoder().raw_decode(html.split('const [Q,T,S,files]=',1)[1])[0]. Kiểm tra id trùng chỉ số mảng. Chuẩn hóa thân câu NFKC, casefold, bỏ ký tự ngoài nhóm từ theo [kiểm tra P09](../../tests/regression/test_p09_runtime.py#L28) thu được 1.000 khóa riêng.

Dùng [vectors](../../tests/regression/test_p09_runtime.py#L10) chỉ trên thân câu, NFC, casefold, thay số bằng NUM, tách từ và toán tử, TF theo số lần xuất hiện, IDF ln((N+1)/(df+1))+1, chuẩn hóa L2. Tính tích vô hướng từng cặp i < j, làm tròn 9 chữ số rồi xếp giảm dần theo điểm và tăng dần theo hai ID. V23 có 64/499.500 cặp đạt 0,90, trong đó 11 đạt 0,95 và 1 đạt 0,99. [P03](../../audits/v15/style/SEMANTIC_DUPLICATES.md#L1) đã báo 67 cặp ở V14. Chênh lệch số lượng không chứng minh đã xử lý hết câu trùng.

Đọc toàn văn câu, phương án, khóa và dữ kiện liên quan cho 10 cặp đầu cùng 3 cặp từng bị cảnh báo. Điểm chỉ đo lời dẫn. Mỗi kết luận bên dưới dành cho cặp cụ thể, chưa phải kiểm định mọi đáp án.

| Câu | Cosine | Thao tác và xử lý đề xuất |
|---|---:|---|
| 416 / 418 | 0,9941 | Cùng tính hậu nghiệm Bayes. 416 chuẩn hóa hai khối lượng dương được 0,6. 418 có lớp A với X=1 xuất hiện 0 lần, không làm trơn nên B đạt 1. Giữ ca biên, gắn chung họ phương pháp và tách lượt nếu luyện đa dạng. |
| 905 / 906 | 0,9790 | Tính trực tiếp hai khoảng cách tiếp cận (3,5) so với suy ngược d=5 từ max(d,3)=5. Giữ cả hai chiều, tránh cho công thức giải sẵn từ câu trước. |
| 249 / 252 | 0,9657 | Tìm hàng B có hai mật độ bằng nhau so với bác bỏ hai phát biểu sai về LOF. Giữ nhưng tách đề vì mệnh đề LOF=1 gợi ý trực tiếp. |
| 460 / 462 | 0,9604 | Đếm lõi so với nhận diện điểm không lõi nằm trong lân cận lõi. Cùng kết quả 2 trên hai bảng khác nhau. Giữ vì điều kiện biên khác. |
| 595 / 597 | 0,9601 | Từ IDF=9/3 suy ra df=8 hoặc giữ df và tính trọng số mới 5×3=15. Giữ cụm nếu giải độc lập được từ mỗi lời dẫn. |
| 773 / 774 | 0,9586 | Tính P(E)=0,4 so với P(U hoặc V khi biết E)=0,22/0,4. Giữ để luyện theo bước. Trong đề có phản hồi ngay, tránh lộ mẫu số qua lời giải câu đầu. |
| 418 / 420 | 0,9582 | Khối lượng bằng 0 so với tỷ số hai khối lượng bằng nhau. Cùng ra 1 nhưng đơn vị suy luận khác. Giữ, tách theo họ. |
| 416 / 420 | 0,9581 | Chuẩn hóa hậu nghiệm so với triệt tiêu mẫu số chung khi lấy tỷ số. Giữ, không đếm thành hai phương pháp hoàn toàn độc lập. |
| 970 / 974 | 0,9559 | Cùng điều kiện máy báo động, tử số là hàng từ A hoặc hàng đạt chuẩn. Giữ cụm Bayes với hai biến cố đích, tránh để một lời giải tiết lộ bảng đầy đủ trước khi làm câu kia. |
| 217 / 218 | 0,9535 | Single-link dùng min cho A–B=1, complete-link dùng max cho B–C=8 nhỏ hơn A–B=9. Giữ thành cặp đối chiếu khi học. |
| 905 / 919 | 0,8576 | Từ tính xuôi sang tìm x nguyên dương nhỏ nhất thỏa bất đẳng thức nghiêm, được 6. Giữ. |
| 465 / 467 | 0,6295 | Đếm kích thước cụm nhỏ nhất so với tìm ε nguyên nhỏ nhất nối mọi điểm thành một cụm. Cùng đáp số 3, khác bài toán. Giữ. |
| 577 / 721 | 0,5826 | Từ lift tính phần chỉ có X bằng 32 so với tối đa hóa giao khi giữ biên để lift đạt 2. Giữ. |

### Quy trình mở rộng

1. Khi đủ 1.250 câu tính lại IDF với 1.251 ở tử, quét 780.625 cặp, gồm 499.500 cũ–cũ, 250.000 cũ–mới, 31.125 mới–mới. Lưu cả điểm mốc V23 vì thêm văn bản sẽ làm IDF đổi. Kiểm tra khóa trùng cả trước và sau chuẩn hóa, riêng bảng, hình, lựa chọn đã sắp xếp và câu chỉ khác cách làm tròn.
2. Cho mỗi câu, ghi kỹ năng P30, cụm slide P31, chiều xuôi/ngược, đại lượng đích, chuỗi thao tác, điều kiện biên, mã dữ kiện chung g, họ phương pháp và loại lỗi. Không gộp g với họ phương pháp. 416 và 418 khác g nhưng cùng họ. 595 và 597 cùng g nhưng khác đích.
3. Duyệt mọi cặp ≥0,90, mọi cặp khớp chuỗi thao tác và đích dù điểm thấp, ba láng giềng gần nhất theo thân cho từng câu mới cùng các cặp dùng chung hình hoặc bảng. Giữ đối chứng 32 cặp gần nhất giữa hai phần theo nhóm và dạng có dữ liệu như P03. Lấy thêm mẫu ngẫu nhiên 100 cặp còn lại với seed 3209, phân tầng theo chương để tìm lỗi bỏ sót, công bố số thực duyệt và số trùng theo tầng.
4. Hai người gán nhãn độc lập theo P03. N gần nguyên văn hoặc T chỉ thay dữ kiện mà không đổi suy luận cần viết lại hoặc chuyển thành biến thể P25 ngoài ngân hàng chính. D đảo chiều, C chung dữ kiện khác đích và V biến thể có giá trị cần lý do giữ. Nếu bất đồng, ghi hai nhận định và kết luận phân xử. Không tự xóa cả cụm qua tính bắc cầu. Xuất hai số câu, phiên bản, điểm, nguồn, nhãn, bằng chứng, quyết định, người duyệt, trạng thái giải lại P32. Chặn phát hành khi còn N/T chưa xử lý hoặc một câu tiết lộ khóa của câu khác trong đề.

## P38 · Độ khó và thuật toán

Đo riêng theo §7.1 dòng 535. Chuẩn hóa NFC, gộp khoảng trắng, không có nhãn trong q.o. Đếm ký tự từng lựa chọn. Trong 560 câu một đáp án, 132 hòa độ dài tối đa, còn 428 câu so sánh được, 139 có đáp án đúng dài nhất duy nhất. 29 câu đạt cả L1 ≥ 1,5×L2 và L1−L2 ≥ 15, chỉ 4/29 có lựa chọn ấy đúng. Trong 160 câu nhiều đáp án, 109 có hai đáp án đúng, 51 có ba. Đây là thống kê ngân hàng V23. [Bộ rút đề](../../index.html#L138) dùng độ dài chuỗi JS gốc và so cực đại nhóm đúng với cực đại nhóm sai. Không tráo mẫu số hay ép kết quả về 73,33% của môn khác.

- Tách nguồn bổ sung P33–P36 (110/70/40/30, mỗi câu một nguồn chính) khỏi dạng trả lời, chương, nhóm rút đề và độ khó. Câu đọc hình có thể điền số. Chốt tổng từng dạng từ dữ liệu duyệt, không tự suy toàn bộ 40 hình là trắc nghiệm.
- Hai người chấm độc lập mức dự kiến. Mức 1 nhận diện hoặc áp dụng trực tiếp như 249. Mức 2 phối hợp điều kiện hoặc chọn đúng mẫu số như 774. Mức 3 giải ngược có ràng buộc hoặc kiểm tra tối ưu như 467 và 721. Ghi lý do, độ đồng thuận và phân xử trước khi đưa vào tập nâng cao. Độ dài, câu phủ định và số thứ tự không quyết định mức khó.
- Khi có dữ liệu tự nguyện, dùng lượt đầu chưa xem lời giải theo người và phiên bản, tách đề thường, nâng cao và luyện có gợi ý. Báo số lượt, tỷ lệ đúng kèm khoảng Wilson 95%, bỏ trống, trung vị thời gian, tỷ lệ chọn từng nhiễu và tương quan đúng/sai với tổng điểm bỏ câu đó trong cùng đề. Đánh dấu thiếu dữ liệu khi dưới 30 lượt, rà soát tương quan âm và nhiễu không ai chọn. Đây là mốc thí điểm, không tự đổi nhãn. Không suy ra độ khó thực nghiệm từ mô phỏng.
- [Bộ lọc và rút đề](../../index.html#L247) dùng id≥600. Nối thẳng sẽ gắn nâng cao cho cả 250 câu, tạo tập 650. Thay bằng cờ đủ điều kiện có phiên bản dùng chung cho nhãn, lọc, rút đề và thống kê. Đổi số đếm, mẫu số tiến độ và nhãn phạm vi ở [trang chủ](../../index.html#L232) và [thẻ câu](../../index.html#L399). Hệ số 1000 trong chi phí gần đây là trọng số, không phải quy mô ngân hàng.
- [drawOnce](../../index.html#L277) tại dist-v23 dòng 519–563 cần từng nhóm có cặp số chung g, chọn nhiều đủ cả hai trạng thái dài nhất và chọn một đủ g khác nhau sau loại trừ. Chạy kiểm tra khả thi cho từng tập trước sinh. Nếu thiếu, báo nhóm, dạng và điều kiện không đạt, tránh chọn phần tử rỗng. Giữ cặp số liền nhau nhưng kiểm tra lộ lời giải khi chấm ngay. Ưu tiên ít lặp họ sau khi bảo đảm cấu trúc. [Vòng đổi câu phủ định](../../index.html#L254) có thể dừng khi hết lựa chọn, cần kiểm tra lại toàn bộ đề sau đổi, lưu số lần không đạt thay vì âm thầm chấp nhận.

## P39 · Điều kiện nghiệm thu

| Hạng mục | Ca kiểm thử và bằng chứng bắt buộc |
|---|---|
| Build | [Build V23](../../tools/build/build_v23.py#L66) khóa dữ liệu bằng phiên bản trước. Giữ nguyên kiểm thử lịch sử. Tạo kiểm tra V24 riêng với 1.250 ID liên tục, 250 mới, đối chiếu 1.000 cũ theo danh sách thay đổi P30/P32. So băm hai lần build sạch, tài nguyên cục bộ và liên kết tương đối dưới /KPDL_REVIEW/. |
| Dữ liệu | [Validate V14](../../tools/audit/validate.py#L17) dòng 35–53 cố định 560/160/280, 400 nâng cao và lô V10. [P09](../../tests/regression/test_p09_runtime.py#L23) cố định năm vị trí thay đổi. Tách mốc V24, đối chiếu từng tập ID với ma trận đã duyệt. [Academic23](../../tests/regression/academic23.py#L158), [numeric23](../../tests/regression/numeric23.cjs#L8), [review23](../../tests/regression/review23.py#L11), [UI](../../tests/regression/ui.py#L74) đều có số cố định. Thử đột biến bỏ một câu, một kỹ năng, một hình hoặc một đáp án để chứng minh kiểm tra bắt lỗi. |
| Học thuật | Mỗi câu có nguồn và trang đã kiểm, khóa giải độc lập, lời giải từng lựa chọn hoặc phép tính, hình có nhãn và biên rõ. Không còn lỗi P32 và P37 chưa phân xử. Kiểm tra hình khi phóng to, mô tả thay thế đủ dữ kiện và không lộ đáp án. |
| Đề | [Regression](../../tests/regression/exams.py#L28) đang tự kiểm nâng cao bằng cùng ngưỡng ID. So với danh sách duyệt độc lập. Chạy 330 đề liên tục mỗi chế độ cho từng seed 3209, 3210, 3211, tổng 1.980 đề, xóa lịch sử khi đổi seed hoặc chế độ. Giữ 55 ID riêng, 7 cặp cùng g liền nhau và 1 số lẻ, 32/8, 70 điểm. Nhóm 1–13 mỗi nhóm 3–4 câu, ba nhóm cuối mỗi nhóm 1–3 và cộng 5–6. Kiểm 8/32, 2–6/8 và 10–14/40 theo hàm dài nhất, báo ngoại lệ 9–14 phủ định theo mẫu hiện hành. |
| Độ phủ | Với mỗi seed và chế độ lưu ID chưa xuất hiện, min/trung vị/max số lần gặp theo nhóm, độ giao ID và họ giữa hai đề liền nhau, số cặp lộ khóa và số đề phải rút lại. Đối chiếu [mốc 330+330](../../reports/v23/EXAMS.md#L7) phủ hết tập và không lặp ID liền lượt. Điều tra mọi thiếu phủ hay lặp, ghi nguyên nhân trước duyệt. Kiểm riêng DM01–DM10 theo danh sách, thứ tự và khóa đã chốt, không chạy lại [trình tạo đề cũ](../../tools/build/fixed19.cjs#L43) chỉ để cập nhật số lượng. |
| Chấm và ôn | Với từng câu, đảo lựa chọn, đúng toàn bộ, thiếu/thừa một đáp án, bỏ trống. Số thử dấu phẩy/chấm, chênh 0,0005 và 0,00051 so với khóa, từ chối phân số và ký hiệu %. Kiểm P26 theo từng lỗi sau tráo, P27 đủ 1/3/7 ngày, P28 không đếm đôi khi tải lại, không còn luồng vấn đáp. |
| Tương thích | Nạp lịch sử và phiên dở V23 có câu 1, 600, 601, 1.000. Giữ tiến độ câu không đổi. Nếu sửa khóa hoặc thứ tự lựa chọn, ánh xạ theo phiên bản hoặc yêu cầu làm lại riêng câu đó. Thử câu 1.001 và 1.250 qua lọc, đánh dấu, lưu, tải lại, xuất và nhập. Kiểm bàn phím, màn hình 360/1280 px, ngoại tuyến và đường dẫn con. Ghi trình duyệt, SHA, seed, kết quả thực tế và ca thất bại. |

**Trạng thái** Hoàn tất khảo sát V23. Chưa nghiệm thu V24. Các ràng buộc cố định, thẩm định 250 câu và thử nghiệm sau tích hợp còn phải xử lý trước phát hành.
