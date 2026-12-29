# V24 · Căn cứ kiểm định ngân hàng 1.250 câu

Đối chiếu [kế hoạch P37–P39](VALIDATION.md) với nghiên cứu gốc và mã đang sửa trên nền `e4e1dff3f19cfe455049a3724717963d769d5bff`. Các ngưỡng và số lượt dưới đây do dự án đề xuất. Chưa chạy nghiệm thu trong đợt khảo sát này.

## P37 · Phát hiện câu gần trùng

[Manku, Jain và Das Sarma (2007)](https://research.google/pubs/detecting-near-duplicates-for-web-crawling/) dùng khoảng cách Hamming giữa các dấu vân tay SimHash để tìm trang web gần trùng, rồi đối chiếu với đánh giá thủ công. Kết quả trên trang web không xác lập ngưỡng cosin cho câu hỏi tiếng Việt.

Quét 780.625 cặp sau khi tính lại IDF trên toàn bộ ngân hàng. Dùng mức 0,90 để đưa cặp vào diện duyệt. Bổ sung các cặp cùng thao tác và đại lượng đích dù khác lời văn. Hai người đọc độc lập cả dữ kiện, lựa chọn và lời giải. Chẳng hạn, câu 416 và 418 có điểm 0,9941 ở V23 nhưng câu 418 kiểm tra thêm trường hợp tần số bằng 0. Ghi lý do giữ hoặc sửa từng cặp. Lấy mẫu phân tầng 100 cặp ngoài danh sách để tìm trường hợp bỏ sót. Mẫu này không đủ để kết luận đã tìm hết câu trùng.

## P38 · Độ khó dự kiến và tỷ lệ trả lời đúng

[Kibble và Johnson (2011)](https://pubmed.ncbi.nlm.nih.gov/22139777/) ghi nhận tương quan yếu giữa mức khó giảng viên dự đoán và điểm thực tế từng câu trắc nghiệm (ρ = −0,19). Hệ số này thuộc mẫu nghiên cứu của tác giả, chưa thể áp dụng cho sinh viên INT3209.

Trước khi có lượt làm thật, ghi **độ khó dự kiến** theo thao tác cần thực hiện và lý do hai người duyệt thống nhất. Khi có dữ liệu tự nguyện, lấy lượt đầu chưa xem lời giải của mỗi người theo phiên bản câu, tách theo chế độ và tình trạng dùng gợi ý. Báo số đúng trên tổng lượt đủ điều kiện, tính bỏ trống là chưa đúng và báo riêng số bỏ trống, kèm khoảng Wilson 95% cho tỷ lệ đúng. Tỷ lệ càng cao thì câu càng dễ với nhóm đã làm. Dưới 30 lượt, đánh dấu ít dữ liệu. Không tự đổi mức khi đủ 30 lượt.

## P39 · Nghiệm thu bộ sinh đề

[Tài liệu fast-check về kiểm thử theo mô hình](https://fast-check.dev/docs/guides/model-based-testing/) lưu hạt giống và đường đi để tái hiện chuỗi thao tác gây lỗi. Với bộ sinh đề có lịch sử, cần lưu cả phiên bản mã, mã băm ngân hàng, bộ sinh số giả ngẫu nhiên, chế độ, hạt giống và số lượt. Tái chạy từ lịch sử trống đến lượt lỗi, đối chiếu thứ tự câu và phương án.

[Kiểm thử hiện tại](../../tests/regression/exams.py) dùng hạt giống 3209 và xác định tập nâng cao bằng ID 600–999. Cần đối chiếu với danh sách duyệt độc lập và bổ sung 3210, 3211. Mỗi tổ hợp hạt giống và chế độ bắt đầu với lịch sử trống, giữ lịch sử trong 330 lượt liên tiếp. Tổng cộng cần 1.980 đề.

Kiểm từng đề sau lần đổi câu cuối cùng theo toàn bộ ma trận P39, gồm 55 ID riêng, 15 câu số, 32 câu chọn một, 8 câu chọn nhiều và 70 điểm. Với từng tổ hợp, báo ID chưa gặp, số lần rút lại, câu lặp liền lượt và cặp tiết lộ đáp án. Chặn nghiệm thu khi sai cấu trúc hoặc lộ đáp án. Điều tra thiếu phủ và lặp trước khi duyệt. Kết quả đạt chỉ xác nhận các chuỗi đã thử, chưa chứng minh mọi đề có độ khó tương đương.
