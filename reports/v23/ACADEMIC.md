# P29 · Kiểm định học thuật theo mẫu

Mốc dữ liệu đã rà soát là `d8f735ac6160b6cddaa7e02432362f35ed301536` (V22). Đánh số câu từ 1 theo giao diện. Các chữ A–D trong báo cáo chỉ thứ tự gốc trước khi xáo phương án. Không dùng chữ cái để tra đáp án sau khi xáo.

## Kết luận và ranh giới nghiệm thu

- Đạt kiểm tra cấu trúc 1.000 câu, gồm 560 câu chọn một, 160 câu chọn nhiều và 280 câu nhập số. Đã kiểm ID, phân nhóm, khóa đáp án, tính hữu hạn của số, lời giải, bảng chữ nhật, trùng nguyên văn sau cắt khoảng trắng đầu cuối và liên kết tài liệu.
- Mẫu chủ đích gồm 48 câu, mỗi nhóm lấy câu số đầu tiên, câu chọn một nâng cao đầu tiên và câu chọn nhiều cuối cùng theo ID tăng dần. Đã đọc đề, đối chiếu nguyên lý và tính riêng kết quả. Chưa phát hiện khóa sai trong mẫu. 16 câu chọn một trong mẫu đều có đáp án ở vị trí đầu của dữ liệu nguồn. Mẫu này không đo độ cân bằng vị trí sau khi xáo, không đại diện cho độ khó, cũng không cho phép suy ra tỉ lệ lỗi của 952 câu còn lại.
- Đã đọc 44 nhận định dễ nhầm và lời giải, đối chiếu độc lập 12 bài ở bộ 12 với 44 bước. Kết quả trùng khớp. Các lỗi suy luận liệt kê dưới đây là điều cần phân biệt khi chữa bài. Không thể dựa vào một giá trị sai để kết luận người học chắc chắn có một nguyên nhân cụ thể.
- Trong 1.620 lượt dẫn nguồn, 1.602 lượt có khoảng trang hợp lệ trên 22 tài liệu khớp tên hoặc có thêm tiền tố số. 18 lượt chưa đối chiếu được vì thiếu `3. data-understanding.pdf` (#1–4) và `02-classification-decisiontree-202009.pdf` (#109–114, 116, 336, 578, 731–735). Mỗi câu trên còn ít nhất một tài liệu khác có mặt. Không tự đồng nhất hai tên này với tệp khác. Kiểm tra giới hạn trang chỉ xác minh trang tồn tại.
- Đề xuất chấp nhận bản luyện tập ở phạm vi đã thử. Chưa có thẩm định độc lập toàn bộ nội dung của giảng viên. Không dùng kết quả này để khẳng định toàn bộ khóa đáp án đã được chứng nhận.

## Nguồn sử dụng

Các số trang dưới đây là thứ tự vật lý trong tệp PDF tính từ 1, không theo số in. Tài liệu do người học cung cấp ở thư mục `Tai-lieu-KPDL` cùng cấp kho mã. Mã viết tắt trong báo cáo chỉ tệp đã mở để đối chiếu khái niệm. Các con số trong bài được tính từ dữ kiện của website.

| Mã | Tên tệp |
|---|---|
| DL | 2. Hieu du lieu (2).pdf |
| KC | 06-distance-and-similarity.pdf |
| XL | 3. Tien xu ly du lieu (1).pdf |
| KH | 08-association-pattern-mining.pdf |
| PL | 04-data-classification.pdf |
| PC | 07-data-clustering.pdf |
| VN | 5. Phan cum (1).pdf |
| NN | 7. Deep learning.pdf |
| TV | 8. NLP.pdf |
| GY | 9. Recommendation system.pdf |
| RS | 09-recommender-systems.pdf |
| GT | 01-course-introduction.pdf |
| B1 | Book1-DataMining-ConceptsAndTechniques(3rdEd).pdf |
| B5 | Book5-Data Mining and Analysis - Fundamental Concepts and Algorithms.pdf |

## Đối chiếu 48 câu theo 16 nhóm

Cột cuối ghi các phương án cần đánh dấu theo yêu cầu ĐÚNG hoặc SAI của từng đề. Chẳng hạn, #618 yêu cầu chọn các phát biểu sai. Các lập luận mở rộng dưới đây được suy từ định nghĩa và điều kiện đề cho.

| Nhóm và nguồn | Nhập số | Chọn một nâng cao | Chọn nhiều |
|---|---|---|---|
| Hiểu dữ liệu · DL 20–21, 54, 97–100 | #361 · Tổng có trọng số 74 chia 10 sinh viên = 7,4 | #601 · Đổi mốc lịch không đổi tỉ số hai thời lượng dương | #618 BC · Nhân mọi ô 3 lần thì E và χ² cùng gấp 3, số hàng và cột giữ nguyên |
| Khoảng cách · KC 5, 9, 28–29 | #370 · 3+4+2 = 9 | #626 · Tam giác và tam giác đảo cho [4,10]. Xếp thẳng hàng đạt hai biên | #643 AD · Phải bù chênh độ dài. Thay thế rồi chèn hoặc xóa đạt tối đa max(m,n). abc → bca tốn 2 nhưng Hamming là 3 |
| Tiền xử lý · XL 19, 52, 80 | #379 · −1 + 2×15/60 = −0,5 | #651 · Phân biệt chưa từng có xe và quên năm mua bằng lý do bỏ trống | #668 BC · Cả hai tầng đều rút 10%, chỉ một hồ sơ bất thường có thể được rút |
| Mẫu phổ biến · KH 12–13, B1 284–285 | #397 · AB xuất hiện 3 lần và 5 cặp khác mỗi cặp 2 lần, đủ 6 cặp | #676 · Cần ⌈11×0,3⌉ = 4, còn thiếu 1 tại cỡ kho cố định | #693 AD · Siêu tập cùng đếm cũng phổ biến. Nếu có siêu tập cùng đếm, mọi bước thêm một mục trên đường tới nó đều giữ số đếm |
| Luật · KH 14–16 | #388 · 6/(6+6+2+6) = 0,3 | #701 · Gộp tử và mẫu được 39/100 | #718 AC · Tử vẫn là số giỏ ABCD. Mẫu số của ABC hoặc ABD không thể lớn hơn của AB |
| Cây · PL 40–41, 55–57 | #406 · 2×5×1/6² = 5/18 | #726 · Các giá trị phân biệt 1, 3, 5, 9 cho trung điểm 2, 4, 7 | #941 BC · Với 1 và 3, ngưỡng gốc 2 thành 5 sau bình phương, mẫu mới 2,1 đổi nhánh vì 4,41 < 5 |
| Phân lớp · PL 12–15, 89–90 | #415 · P(A) = 8/(8+12) = 0,4 | #751 · 3p > 1−p suy ra p > 1/4. Đúng 1/4 là hòa | #990 AD · Tăng log odds thêm ln 2 nhân odds với 2, nên p = 1/3 thành 1/2 |
| k-NN · PL 84–85 | #424 · Ba khoảng nhỏ nhất là 1, 1, 2 | #776 · Trung điểm bằng 4 được gán cho mẫu bên phải, miền trái là x < 4 | #967 BD · Hạng mới bằng 3 cộng số mẫu mới ở gần hơn, tối đa 5 |
| Đánh giá · PL 117–119 | #433 · Precision = 14/(14+2) = 0,875 | #801 · Precision từ 0,16/0,24 xuống 0,04/0,135 trong khi accuracy tăng từ 0,88 lên 0,895 | #993 AC · 2/F1 = 1/P + 1/R. P cao hơn buộc R và TP thấp hơn. TP/P và TP×(1/P−1) đều giảm |
| K-means · PC 55–57, 63–65, VN 74–75 | #442 · Nhận cả điểm hòa 5. Tâm trái = (1+3+5)/3 = 3 | #826 · Khoảng tới tâm gần nhất lần lượt 8, 9, 6, 7 nên chọn 9 | #843 BC · b lấy trung bình theo cụm. Cộng 1 vào mọi khoảng giữ tử số và tăng mẫu nên s có thể đổi |
| Phân cấp · PC 41, 44–45, B5 416–417 | #451 · min(2,6,4,8) = 2 | #851 · Gộp không thể tách a khỏi b | #868 AC · Δ = n₁n₂/(n₁+n₂) nhân bình phương khoảng cách tâm. Hai cụm đơn cho hệ số 1/2 |
| DBSCAN · PC 106–108 | #460 · Chỉ 1 và 9 có đủ 3 điểm tính cả mình, tổng 2 | #876 · MinPts = 2 nên một điểm kề lõi cũng là lõi | #965 AB · Hai phần cách nhau hơn ε nên lân cận không đổi, không xuất hiện đường nối giữa hai tập |
| Ngoại lai · DL 72, XL 53, PL 84 | #469 · Rào [6,38]. Chỉ 3, 41, 52 vượt rào, tổng 3 | #901 · Thêm ứng viên không thể tăng khoảng cách thứ k. Nếu toàn ứng viên xa hơn, giá trị giữ nguyên | #940 BC · Trung bình M/n, độ lệch chuẩn tổng thể M√(n−1)/n, nên z của M là √(n−1), bằng 3 rồi lớn hơn 3 |
| Học sâu · NN 45, 49–50, 70–71 | #479 · (6+1)×4 + (4+1)×3 = 43, có bias như đề quy định | #928 · 0,1×0,9 = 0,9×0,1 = 0,09 | #943 BD · W dùng chung nên gradient cộng qua thời gian. Cùng trạng thái trước và đầu vào sẽ cho cùng đầu ra khi giữ tham số |
| Ngôn ngữ · TV 34, 37, 40–41 | #487 · Từ điển cho (3,1,1,0), tổng 5 | #951 · DF sau chuẩn hóa là lực lượng hợp các tập tài liệu | #968 BC · Huế và tháng tới thuộc kế hoạch, nhãn thực thể chưa cho biết quan hệ hay sự kiện đã hoàn tất |
| Gợi ý · GY 27, 31, 44, 55–56, RS 169, 171 | #495 · R ở hạng 1, 4, 5 trong top 5, precision = 3/5 | #976 · Lọc theo ngân sách rồi dùng người tương tự | #992 ACD · Chỉ dùng quá khứ tại mỗi mốc, cấm dùng món đích và tương tác sau mốc. Chia theo thời gian vẫn cần dựng đặc trưng đúng thời điểm |

## Đối chứng riêng phần luyện trọng tâm

Dùng bộ 12 (chỉ số 11), dạng lẻ tính xuôi và dạng chẵn tính ngược để tránh trùng bộ đầu và bộ cuối đã kiểm ở V22. Các giá trị theo đúng thứ tự nhập của từng bài.

| Dạng | Kết quả độc lập |
|---|---|
| 1 | 112, 28, 31 khi thay ô tạm bằng 43 |
| 2 | 24, 60, 86 do 24/0,4 = 60 |
| 3 | 576, 49, 25 theo tam giác vuông |
| 4 | 75, 21, 48, 4 do 9×(−3)+12t = 21 |
| 5 | 7/100, 7/20, 40/100, 7/8 |
| 6 | 32, 32, 32, 20 do (t−12)²/2 = 32 và t > 12 |
| 7 | 3, 11, 7 từ bốn khoảng 6, 11, 3, 8 |
| 8 | 8, 4, 5 do (3+x)/2 = 4 |
| 9 | 99/200, 20/49, 72/169, G = (7×20/49 + 13×72/169)/20, 99/200 − G |
| 10 | 1/9, 7/72, 7/12, 7 do tỉ số hậu nghiệm là 7/8 |
| 11 | 6, 23/29, 23/33, 46/62 |
| 12 | Với L = log₂(3), lần lượt 6+4/L+3/2, 1+1/L, 1/L, 1. Tỉ số dự báo làm tròn 10 chữ số khớp đề |

Đã đọc đủ 44 câu bẫy theo thứ tự lưu trong từng chương. Viết Đ cho nhận định đúng và S cho nhận định sai. Các phép thử tiêu biểu giúp đối chiếu nhanh.

| Chương | Khóa | Kiểm tra tiêu biểu |
|---|---|---|
| 1 | SĐSĐ | GT 14 phân biệt đánh giá nghiệp vụ và đánh giá kỹ thuật. Confidence 82% chưa đủ nếu mức nền 90% |
| 2 | ĐSSĐ | B1 91 về Q–Q. Với Y = X² đối xứng, Pearson bằng 0. Rào trên 10+1,5×6 = 19 |
| 3 | ĐSĐS | XL 52 cho 1,5 khi x = 40 với miền 10–30. Bình phương độ lệch tăng 9 lần khi nhân 3 |
| 4 | SĐĐS | KH 12–15. AB, AC, BC chưa đảm bảo ABC. Ngưỡng 20% của 17 cần 4 |
| 5 | SSĐĐ | PC 106–108, VN 74–75. Điểm biên không tự nối hai cụm. (4−6)/6 = −1/3 |
| 6 | ĐĐSS | PL 117–119. Recall 9/10 nhưng precision 9/30. Hai mẫu bằng điểm vẫn luôn cùng phía của cùng một quy tắc ngưỡng |
| 7 | SĐSĐ | NN 43. 101 mẫu, batch 20 cho 6 lượt nếu giữ lô cuối. Cộng hằng số chung triệt tiêu khi chia softmax |
| 8 | ĐSĐS | TV 40–41. Lặp 30 lần trong một tài liệu cho TF thô 30 và DF 1 |
| 9 | SĐSĐ | GY 55–56. Trung bình 0 và 4 là 2. RR của hạng 1 và 2 là 1 và 1/2 |
| 10 | ĐSĐS | KC 5, 9. Với (2,2), L₁ = 4 và L₂ = √8. 1−cos với ba hướng 0°, 60°, 120° vi phạm tam giác |
| 11 | SĐĐS | B1 583, 603. Cùng mật độ cho tỉ số LOF 1. Max(2,3)=3 lấy khoảng cách k của láng giềng |

## Tái lập

Chạy từ gốc kho mã với Python 3 và Node. Chỉ cờ `--pdf` cần thêm PyMuPDF và thư mục tài liệu. Script kiểm tra kích thước trang theo số trang có sẵn, không dùng OCR để tự kết luận đúng sai.

```powershell
python -B tests/regression/academic23.py dist-v22 --pdf
python -B tests/regression/academic23.py dist-v23
```

Lệnh đầu đã đạt trên bản nền. Lệnh thứ hai áp dụng các phép kiểm tương tự sau tích hợp. Nếu dấu vân tay dữ liệu thay đổi, cần đọc và xác minh lại phần đã đổi trước khi cập nhật khóa kiểm tra. Bài kiểm không tự đánh giá lời chẩn đoán hoặc hiệu quả học của người dùng.
