# INT3209 V23 · Từ câu sai đến lần tự giải tiếp theo

**Ưu tiên P26.** Khi sinh viên nhập 0,08 cho confidence, hãy cho họ biết phép tính nào cũng cho ra 0,08 rồi hỏi họ đã chọn mẫu số nào. Chỉ dùng lần tự giải trên dữ kiện khác để kiểm tra xem họ còn nhầm hay không.

**Phạm vi và phương pháp.** Đối chiếu mã nguồn tại `d8f735ac6160b6cddaa7e02432362f35ed301536` với phương pháp và kết quả trong bài gốc hoặc tóm tắt của tác giả. Chọn sáu nghiên cứu thực nghiệm và một tiêu chuẩn W3C, tính mỗi tài liệu một lần. Đây là tổng hợp chọn lọc và đề cương kiểm định. Chưa thử nghiệm trên sinh viên INT3209. Các câu giao diện, lịch, ngưỡng và tiêu chí nghiệm thu dưới đây là đề xuất.

## P26 · Phản hồi chẩn đoán và tự nhận diện nguyên nhân

**Bằng chứng.** Trong thí nghiệm 1 của [Butler, Godbole và Marsh (2013), tr. 3](https://pdf.retrievalpractice.org/transfer/Butler_etal_2013.pdf#page=3), nhóm đọc giải thích làm tốt hơn nhóm chỉ xem đáp án khi phải suy luận trong tình huống mới. Với câu lặp lại, tỉ lệ đúng của hai nhóm lần lượt là 66% và 62%. [Nghiên cứu tự chẩn đoán trong lớp vật lý nhập môn](https://arxiv.org/abs/1603.03105) ghi nhận khả năng tự tìm lỗi còn hạn chế và kết quả thay đổi theo mức hỗ trợ, gồm lời giải đúng và bảng tiêu chí.

**Giới hạn.** [Thí nghiệm phản hồi](https://pdf.retrievalpractice.org/transfer/Butler_etal_2013.pdf#page=3) cung cấp phản hồi cả khi trả lời đúng. [Nghiên cứu vật lý](https://arxiv.org/abs/1603.03105) đánh giá việc xem lại bài giải. Hai nghiên cứu chưa xác lập lợi ích riêng của việc bấm chọn một nhãn sau câu sai hoặc độ chính xác của việc suy nguyên nhân từ một con số.

**Thiết kế đề xuất.** Giữ cách [V22 phân biệt sai định dạng với sai giá trị và ghi nhận trợ giúp](https://github.com/LTD07072006/KPDL_REVIEW/blob/d8f735ac6160b6cddaa7e02432362f35ed301536/content/focus/focus.js#L122-L156). Thay phản hồi chung ở bước sai bằng quy trình sau.

1. Đọc và chấm bằng [bộ phân tích số và dung sai hiện có](https://github.com/LTD07072006/KPDL_REVIEW/blob/d8f735ac6160b6cddaa7e02432362f35ed301536/content/focus/math.js#L1-L12). Nếu nhập `8/0`, chỉ báo “Ô confidence có mẫu số bằng 0. Hãy kiểm tra lại phân số.” Không ghi lỗi kiến thức. Nếu đúng thì dừng trước khi dò mẫu sai.
2. Với số sai hợp lệ, tính các kết quả dễ nhầm từ chính dữ kiện và bước đang hỏi. Nếu chỉ khớp một mẫu, nêu phép tính và gợi ý cách kiểm tra. Nếu khớp nhiều mẫu hoặc không khớp, hỏi về cách làm, để nguyên nhân ở trạng thái chưa rõ.
3. Hỏi tùy chọn “Bạn nghĩ mình vướng ở đâu?” Cho chọn “Nhầm công thức”, “Đọc ngược chiều luật”, “Tính hoặc nhập nhầm”, “Khác”, “Chưa rõ” hoặc bỏ qua. Lưu riêng mẫu hệ thống phát hiện và nguyên nhân người học tự chọn. Cho sửa lựa chọn, không đếm mỗi lần sửa thành một lỗi mới.
4. Cho thử lại ngay hoặc xem lời giải. Ghi nhận “Đã tự sửa” riêng với “Đã xem lời giải”. Giữ kết quả lần đầu. Cho một bài khác cùng kỹ năng vào lịch P27 dù người học bỏ qua câu hỏi nguyên nhân.

**Ví dụ theo [bộ sinh bài 4.6, chỉ số 7](https://github.com/LTD07072006/KPDL_REVIEW/blob/d8f735ac6160b6cddaa7e02432362f35ed301536/content/focus/a.js#L146-L176).** Có 100 giỏ, 20 chứa A, 25 chứa B, 8 chứa cả hai. Bước đang hỏi là confidence của A ⇒ B.

| Đầu vào | Phản hồi đề xuất |
|---|---|
| 0,08 | “8/100 là support. Khi biết giỏ đã có A, bạn còn xét bao nhiêu giỏ?” |
| 0,32 | “8/25 là confidence của B ⇒ A. Hãy nhìn lại vế trái của luật đề bài cho.” |
| 0,37 | “Bạn dùng số giỏ nào làm mẫu số? Hãy khoanh nhóm có A rồi tính lại.” |
| 8/20, 40% hoặc 0,4 | Chấm đúng. Không hỏi nguyên nhân sai. |

**Ca dễ gán nhầm.** Với [chỉ số 2](https://github.com/LTD07072006/KPDL_REVIEW/blob/d8f735ac6160b6cddaa7e02432362f35ed301536/content/focus/a.js#L151-L155), A và B đều có 20 giỏ. Hai chiều đều cho 8/20. Chấp nhận 0,4 và dành việc phân biệt chiều luật cho bộ có hai mẫu số khác nhau.

## P27 · Ôn cấp tốc vào ngày 1, 3 và 7

**Bằng chứng.** [Cepeda và cộng sự (2008)](https://pubmed.ncbi.nlm.nih.gov/19076480/) thay đổi khoảng cách giữa hai buổi học và thời gian chờ đến bài kiểm tra. Khoảng cách có lợi nhất thay đổi theo thời điểm kiểm tra. Trong các thí nghiệm học cặp từ của [Karpicke và Roediger (2007)](https://pubmed.ncbi.nlm.nih.gov/17576148/), lợi thế ngắn hạn của lịch giãn dần không bảo đảm lợi thế dài hạn.

**Giới hạn.** Các thử nghiệm với [kiến thức sự kiện](https://pubmed.ncbi.nlm.nih.gov/19076480/) và [cặp từ](https://pubmed.ncbi.nlm.nih.gov/17576148/) chưa xác nhận lịch 1/3/7 tối ưu cho bài tính nhiều bước.

**Thiết kế đề xuất.** Chọn ngày địa phương phát sinh lỗi là D0. Ba mốc tuyệt đối D+1, D+3, D+7 tương ứng các khoảng 1, 2, 4 ngày. Ví dụ sai ngày 28/12/2026 thì hẹn 29/12, 31/12 và 04/01/2027. Hiển thị ngày cụ thể và kỹ năng cần ôn. Mỗi lượt yêu cầu tự làm trước khi mở gợi ý.

- Nếu quay lại ngày 01/01, gộp hai mốc quá hạn thành một bài, ghi một lượt thực tế và giữ mốc 04/01. Không cộng điểm cho mốc bỏ lỡ.
- Nếu sai lại, bắt đầu chu kỳ mới từ ngày sai gần nhất, giữ lịch sử và chỉ duy trì một lịch hoạt động cho mỗi kỹ năng. Thử lại trong ngày không tạo thêm lịch.
- Nếu thi ngày 30/12, ưu tiên lượt 29/12 và cho phép luyện thêm ngay. Gắn nhãn “Luyện sớm” cho lượt bổ sung, không tính thành lần nhớ sau bảy ngày.

## P28 · Đo mức độ thành thạo

**Bằng chứng.** [Rawson và Dunlosky (2011)](https://pubmed.ncbi.nlm.nih.gov/21707204/) thay đổi số lần nhớ đúng ban đầu và số buổi học lại, sau đó đo khả năng nhớ có gợi dẫn và tốc độ học lại sau 1–4 tháng. [Butler (2010)](https://pubmed.ncbi.nlm.nih.gov/20804289/) dùng cả câu lặp và câu suy luận mới sau một tuần để kiểm tra khả năng vận dụng sau luyện truy hồi.

**Giới hạn.** [Nhớ lại khái niệm](https://pubmed.ncbi.nlm.nih.gov/21707204/) và [suy luận từ văn bản](https://pubmed.ncbi.nlm.nih.gov/20804289/) chưa cung cấp ngưỡng đạt cho INT3209. Đổi số trong cùng công thức chỉ kiểm tra được một phần khả năng vận dụng.

**Thiết kế đề xuất.** Tách theo kỹ năng, chẳng hạn chọn mẫu số confidence và suy ngược số giỏ chứa B. Mỗi bài chỉ lấy lần trả lời hợp lệ đầu tiên của bước mục tiêu. Mở lời giải trước khi nộp tính là có trợ giúp. Bỏ trống hoàn toàn ghi là chưa làm.

| Chỉ số | Cách tính và diễn giải |
|---|---|
| Tự làm đúng | Số bài đúng ngay lần đầu, chưa gợi ý hay xem giải, chia cho số bài đã trả lời hoặc mở giải. Hiện cả tử và mẫu. |
| Tự sửa | Số bài sai lần đầu rồi sửa đúng trước khi xem giải chia cho số bài sai lần đầu. Ghi riêng lượt dùng gợi ý. |
| Nhớ sau trì hoãn | Số lượt tự làm đúng trên bộ mới vào ngày đến hạn hoặc muộn hơn chia cho số lượt ôn đến hạn đã thực hiện. Hiện riêng số mốc bỏ lỡ. |
| Vận dụng | Dùng bài chưa luyện yêu cầu tự chọn công thức hoặc đổi chiều tính. Báo riêng số đúng lần đầu trên số bài đã thử. |

Mẫu số bằng 0 hiển thị “Chưa có dữ liệu”. Thử nhãn “Đã vững” khi tự làm đúng hai bộ khác nhau ở hai ngày ôn khác nhau, trong đó có một lượt từ D+7 và thêm một bài vận dụng đúng độc lập. Nếu sai lại, chuyển về “Cần ôn”. Ví dụ sửa đúng 0,08 thành 0,4 rồi tự làm đúng ngày 1 và 3 cho kết quả tự làm đúng 2/3, tự sửa 1/1, nhớ sau trì hoãn 2/2. Vẫn thiếu lần kiểm tra ngày 7 và bài vận dụng.

## P29 · Kiểm định trước khi kết luận

**Căn cứ và giới hạn.** [WCAG 2.2, mục 3.3.1](https://www.w3.org/TR/WCAG22/#error-identification) yêu cầu chỉ rõ trường có lỗi nhập được phát hiện tự động và mô tả lỗi bằng chữ. [Mục 4.1.3](https://www.w3.org/TR/WCAG22/#status-messages) yêu cầu công nghệ hỗ trợ có thể nhận biết thông báo trạng thái mà không cần chuyển tiêu điểm. Hai tiêu chí này chỉ kiểm tra một phần khả năng tiếp cận. Để đo học tập, tham khảo cách [Butler (2010)](https://pubmed.ncbi.nlm.nih.gov/20804289/) tách câu cũ và câu suy luận mới.

**Ma trận nghiệm thu đề xuất.** Đây là ca cần chạy khi có bản triển khai.

| Phạm vi | Thao tác | Điều kiện đạt |
|---|---|---|
| P26 | Chạy các dòng ví dụ trên, thêm 0,4005 và 0,4006 cho đáp án 0,4 | Giá trị đầu trong dung sai, giá trị sau ngoài dung sai. Đáp án đúng luôn được ưu tiên. |
| P26 | Chọn nguyên nhân khác dự đoán, sửa lựa chọn, bỏ qua, tải lại | Giữ riêng hai nguồn thông tin, không nhân đôi lỗi và không chặn bước tiếp. |
| P27 | Cố định đồng hồ địa phương, qua nửa đêm và năm mới, mở lại hai lần ngày 01/01 | Đúng ngày hẹn, một bài quá hạn, không sinh lượt hoàn thành chỉ vì mở trang. |
| P28 | Phát lại chuỗi 2/3 ở trên, thử thêm xem giải trước và nộp hai lần | Khớp từng phân số, không tăng số lần tự làm đúng khi xem giải hoặc nộp trùng. |
| Tiếp cận | Chỉ dùng bàn phím, bật trình đọc màn hình, nhập sai rồi sửa | Nghe được tên bước và phản hồi, có thể sửa ngay tại ô, không cần phân biệt màu. |
| Hồi quy | Mở dữ liệu V22 thiếu lịch và nhãn, thử ngoại tuyến, chấm lại cùng đề cố định | Giữ tiến độ cũ, không suy diễn lịch sử còn thiếu, điểm thi và đáp án không đổi. |

**Thử nghiệm học tập đề xuất.** Ưu tiên P26. Phân ngẫu nhiên người học sau lỗi đầu tiên vào ba nhóm cùng thời lượng, cùng bộ bài và lịch. Nhóm A nhận gợi ý V22, B nhận phản hồi theo phép tính, C nhận như B kèm câu hỏi tự nhận diện tùy chọn. So sánh B với A để đo phần giải thích và C với B để đo tác động của việc được hỏi. Giữ người bỏ qua trong nhóm C.

Chốt trước chỉ số chính là tỉ lệ đúng lần đầu không trợ giúp trên câu mới ngày 14. Ví dụ cho 50 giỏ chứa A, 30 chứa B, 12 chứa cả hai và yêu cầu chọn luật có confidence cao hơn. Đáp án B ⇒ A vì 12/30 = 0,40 lớn hơn 12/50 = 0,24. Dùng [quy tắc mẫu số của bài 4.6](https://github.com/LTD07072006/KPDL_REVIEW/blob/d8f735ac6160b6cddaa7e02432362f35ed301536/content/focus/a.js#L146-L150). Giữ đề này ngoài tập luyện.

Sau đó thử riêng P27 bằng hai lịch ngày 1/3/7 và 1/4/7 có cùng số lượt, cùng ngày đầu và cuối. Với P28, cố định nhãn trước ngày 14 rồi đối chiếu với bài mới, báo cả số người đã được gắn “Đã vững” nhưng làm sai. Với từng nhóm, công bố số được phân nhóm, số dự kiểm tra, số bỏ cuộc, chênh lệch điểm phần trăm và khoảng tin cậy 95% theo người học. Khi thiếu dữ liệu, báo độ bất định và tránh kết luận hai phương án tương đương.
