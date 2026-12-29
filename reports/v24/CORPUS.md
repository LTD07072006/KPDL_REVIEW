# Đối chiếu câu toàn văn qua mười bộ của dự án

Mốc 8baebd4f48af6f90b598a7c47d34843af05edf43. Các bộ này là học liệu của dự án. Không có căn cứ coi chúng là mười kỳ thi độc lập. Chạy `python reports/v24/measure.py` ở gốc Git để tái lập bảng bằng [mã đo](measure.py).

| Bộ | Tổng | Một / nhiều / số | Trung vị | Bảng / hình | Khớp V23 | Dài nhất đúng | Vượt trội đúng |
|---|---:|---|---:|---|---:|---:|---:|
| [bo-cu](../../bo-cu.html) | 500 | 280 / 80 / 140 | 78.5 | 70 / 0 | 0 | 62/258 | 1/10 |
| [bo-02](../../bo-02.html) | 500 | 280 / 80 / 140 | 89.0 | 47 / 0 | 0 | 67/256 | 6/17 |
| [bo-03](../../bo-03.html) | 600 | 336 / 96 / 168 | 136.0 | 182 / 16 | 0 | 84/262 | 25/47 |
| [bo-08](../../bo-08.html) | 1000 | 560 / 160 / 280 | 129.0 | 278 / 16 | 0 | 140/417 | 0/19 |
| [bo-09](../../bo-09.html) | 1000 | 560 / 160 / 280 | 133.0 | 279 / 16 | 0 | 140/420 | 1/20 |
| [bo-10](../../bo-10.html) | 1000 | 560 / 160 / 280 | 135.0 | 287 / 16 | 0 | 140/429 | 4/29 |
| [index](../../index.html) | 1000 | 560 / 160 / 280 | 217.0 | 293 / 16 | 995 | 140/429 | 5/30 |
| [dist-v23/index](../../dist-v23/index.html) | 1000 | 560 / 160 / 280 | 217.0 | 293 / 16 | 1000 | 139/428 | 4/29 |
| [dm01](../../dm01.html) | 55 | 32 / 8 / 15 | 141 | 18 / 4 | 0 | 8/27 | 3/4 |
| [ly-thuyet](../../ly-thuyet.html) | 12 | 3 / 9 / 0 | 135.5 | 0 / 0 | 0 | 2/3 | — |

Tổng cộng 6667 bản ghi, 3515 thân câu phân biệt theo văn bản.

Trung vị đo thân câu q bằng đơn vị UTF-16 như JavaScript. Bảng và hình đếm riêng các trường b và image có dữ liệu, gồm cả mã giả trong bảng. Khớp là giao hai tập thân câu sau NFC và gộp khoảng trắng, giữ dấu và chữ hoa. V14 (index) và V23 khác thân câu ở vị trí 288, 467, 558, 721, 919 theo thứ tự mảng Q từ 1. Trùng thân chưa chứng minh trùng dữ kiện hay khóa.

Hai cột cuối chỉ xét câu có đúng một khóa trong mảng lựa chọn. Tử số là số lần đáp án dài nhất đúng. Mẫu số lần lượt là số câu có phương án dài nhất duy nhất và số câu trong đó thỏa cả hai điều kiện §7.1 bản chiến thuật, dài ít nhất 1,5 lần và hơn ít nhất 15 ký tự so với phương án thứ hai. Đo ký tự Unicode sau chuẩn hóa, không gồm nhãn A–D. Giữ cả câu tình huống và các bản ghi lặp trong từng bộ. Vì vậy không gộp với mẫu lý thuyết Hệ điều hành.

**Hệ quả khi soạn.** Trong V23, nếu chọn phương án dài vượt trội mỗi khi gặp, sẽ sai 25/29 lần. DM01 chỉ có bốn trường hợp. Kiểm tra cả khả năng loại phương án dài như một mẹo đoán. Đọc lại các nhiễu xem có vế thừa dễ bác bỏ. Không đặt chỉ tiêu khớp 22/30 của môn khác hoặc kéo dài câu để đạt trung vị 217.

## Đối chiếu trực tiếp theo số thứ tự gốc

### Cùng thao tác dù đã viết lại toàn văn

[bo-03 số 1](../../bo-03.html) “Một bệnh viện ghi nhóm máu, mức đau nhẹ–vừa–nặng, thân nhiệt °C và khối lượng tính bằng kg. Ở trường nào, mã số chỉ để phân biệt các nhóm, không có thứ tự tự nhiên?”

[V23 số 1](../../dist-v23/index.html) “Hồ sơ bệnh án ghi nhóm máu, mức độ đau (nhẹ, vừa hoặc nặng), thân nhiệt theo độ C và cân nặng theo kilôgam. Thuộc tính nào chỉ dùng để phân biệt các nhóm và không có thứ tự tự nhiên giữa các nhóm?”

Cả hai cho cùng bốn lựa chọn nhóm máu ABO, mức đau, thân nhiệt, khối lượng. Cùng suy luận từ thiếu thứ tự tự nhiên ra ABO. P37 phải xếp cùng họ dù hai thân câu khác chữ. Muốn mở rộng, yêu cầu xác định phép so sánh còn hợp lệ sau khi mã hóa lại mức đau theo thứ tự.

### Cùng dữ liệu nhưng khác cách giải

[DM01 số 5–6](../../dm01.html) dùng tám giỏ ABCD, ABC, ABD, AB, ACD, AC, BC, D.

> Chạy Apriori với ngưỡng hỗ trợ tuyệt đối là 3, tính cả dấu bằng. Sau bước tỉa bằng các tập con và trước khi đếm các bộ ba, C₃ còn bao nhiêu ứng viên?

> Trên cùng cơ sở giao dịch trong bảng, tính Lift của luật B → C, không áp dụng bước lọc luật theo ngưỡng. Không nhân 100.

AB, AC, AD, BC đạt ngưỡng. BD và CD cùng có 2 nên chỉ ABC qua bước tỉa, dù ABC chỉ xuất hiện 2 lần. Câu sau dùng trực tiếp 3 giỏ BC, 5 giỏ B, 5 giỏ C, cho 3×8/(5×5) = 0,96. Giữ cặp này làm đối chứng tránh loại nhầm ở P37. Khi tách câu, luôn kèm lại bảng.

### Ba mốc của cùng một thuật toán

DM01 số 12–13 cho 1, 2, 4, 6, 9, 11 và hai tâm 2, 10. Điểm 6 hòa về cụm đầu. Hai tâm mới là 3,25 và 10. SSE trước khi gán lại bằng 14,75 + 2 = 16,75. Số 39 hỏi “Thực hiện K-means trên dữ liệu một chiều. Giả sử vừa hoàn tất dòng 2 trong đoạn mã và chưa thực hiện dòng 3. Khi đó nhận định nào ĐÚNG?” Dòng 1 gán, dòng 2 cập nhật tâm, dòng 3 kiểm tra lặp. Đáp án giữ nhãn dòng 1. Một câu kiểm tra quy tắc hòa, một câu kiểm tra hàm mục tiêu, một câu kiểm tra thứ tự cập nhật. Câu 13 cần tự đủ dữ kiện khi câu 12 làm sai.

### Đọc mẫu số và xét từng mệnh đề

DM01 số 37 “Trong bài toán lọc thư rác, hệ thống gắn cờ thư nghi ngờ để nhân viên kiểm tra. Chỉ số nào trả lời trực tiếp câu hỏi “Trong số các thư phải kiểm tra, bao nhiêu phần thực sự là thư rác”? Coi thư rác là lớp dương.”

Tập thư phải kiểm tra là TP + FP, nên chọn Precision. Đổi sang “trong toàn bộ thư rác, tỷ lệ bị gắn cờ” mới chuyển sang Recall. Chỉ đổi tên “thư” thành “giao dịch” vẫn là cùng phương pháp.

[Bộ lý thuyết số 1](../../ly-thuyet.html) hỏi nút phân lớp nhị phân. A đúng ở nút thuần. B sai vì chia đều cho Entropy cơ số 2 bằng 1 và Gini bằng 0,5. C đúng vì nhân đôi giữ tỷ lệ. D sai với hai nút (1,1) và (2,2). Đây là mẫu luyện của dự án, phân biệt với [bản chép từ ảnh ở §5](../../docs/INT3209-KPDL-Context-V14.md#L262-L303). Khi biên soạn, ghi phản ví dụ cho từng mệnh đề sai trước khi đảo phương án.
