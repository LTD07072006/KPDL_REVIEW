# P37 · So trùng ngân hàng V24

**Đã xử lý các cặp được gắn cờ N/T** · 1.250 ID liên tục. Dùng ID từ 0 trong báo cáo này và trong `conflicts`. Số câu trên giao diện bằng ID + 1. Đã phân xử sơ bộ 117 cặp, tách 45 cặp khi sinh đề. Đã thay đổi 10 câu để xử lý 1 cặp N và 10 cặp T. Giữ 45 cạnh loại trừ để tránh gợi ý giữa các câu.

## Tái lập

Chạy `python -B tools/audit/duplicates24.py` với Python 3.11, thư viện chuẩn. Nguồn là Q trong dist-v23/index.html. SHA-256 HTML đọc UTF-8, đổi xuống dòng thành LF rồi mã hóa UTF-8 là `b41e4a765493000d11626c4bd43c1180b789f7d3b4f0d44993d5be8fc6eb7da2`. SHA-256 riêng Q là `432743c7aec9cbe0f94bc288c3ef7ff7e69bb6bad4b80a38f48ede8642824a56` theo json.dumps không escape Unicode, phân cách bằng dấu phẩy và hai chấm, giữ thứ tự khóa, UTF-8. Mã kiểm tra băm Q trước khi áp dụng các quyết định theo ID.

Quét 780.625 cặp i < j gồm 499.500 cũ–cũ, 250.000 cũ–mới và 31.125 mới–mới. Không trùng nguyên văn, sau NFKC + casefold + bỏ ký tự ngoài nhóm từ, hoặc sau bỏ cụm “làm tròn” tới dấu chấm hay dấu hỏi. Quy tắc cuối chỉ là phép dò sơ bộ.

TF-IDF trên thân câu theo P09 dùng NFC, casefold, thay số bằng NUM, giữ từ và toán tử so sánh, TF thô, IDF ln((N+1)/(df+1))+1, L2. Làm tròn cosine 9 chữ số và xếp theo điểm giảm, ID tăng. Ở các ngưỡng ≥0,90 / ≥0,95 / ≥0,99, 1.000 câu đầu khi tính lại riêng cho 64 / 11 / 1 cặp, toàn bộ V24 cho 68 / 11 / 1. Mốc cũ được tính trên nội dung hiện tại của 1.000 ID đầu. Điểm cũ trong JSON chỉ có cho ứng viên cũ–cũ.

Dùng cùng phép đo riêng trên formula hoặc idea được 160 cặp ≥0,90. Có 74 cặp giống nguyên trường, 76 giống sau thay số. Không cặp nào đồng thời khớp mẫu phương pháp và câu văn cuối hoặc chuỗi bước và câu văn cuối. Đây là phép so văn bản, dễ bỏ sót diễn đạt tương đương. Sau sửa, 1126 còn yêu cầu đối chiếu hai quy ước phân vị. Tìm được 218 cặp chung bảng, 24 chung hình, 27 chung tập lựa chọn đã sắp xếp và 73 có phương án đúng dài từ 12 ký tự chuẩn hóa nằm trong thân câu kia. Các tập giao nhau. Tên một chỉ số xuất hiện trong bài tính chưa đủ chứng minh lộ khóa.

## Phát hiện trước khi sửa

- **N** · 338 và 1010 cùng hỏi giả thiết nhân xác suất Naive Bayes. Thân của từng bài 415, 417–422 cho sẵn câu trả lời độc lập khi biết lớp. Tách cả 14 cạnh lý thuyết–bài số.
- **T** · Ba cặp giữa 470, 1164, 1210 đều tính LOF từ ba mật độ. Các cặp khác là 586/1161, 594/1173, 1004/1229, 1049/1126, 1067/1158, 1090/1209 và 1118/1193. Đổi hình thức trình bày hoặc số liệu vẫn giữ nguyên phép giải.
- **Gợi đáp án** · 49/658 và 132/138 ghép câu nhận diện với định nghĩa có tên. 240/243 lặp đúng mệnh đề 31 vượt rào. 529/1013 dùng lại nhãn A,B,B và khoảng cách 1,3,4. 1091/1249 nêu lý do không nhấp. 1198/1216 khác tọa độ nhưng cùng đồ thị lân cận và cùng hai lõi B,C.
- **Giữ biến thể** · 415/417 đạt 0,994070323 nhưng một bên có tần số 0. 904/905 đảo chiều phép max. Cả hai cặp đáng giữ và tách đề. Không cấm bài số cùng g. Các cặp 1158/1159, 1166/1167, 1168/1169 và 1170/1171 đổi chiều giải. Với 772/773, lời giải đầu cho mẫu số 0,4 của câu sau, nên chỉ mở phản hồi sau khi hoàn thành cụm.

## Xử lý và kiểm tra lại

Đã thay câu 1010 bằng tình huống nhân đôi bằng chứng. Các ID 1126, 1158, 1161, 1164, 1173, 1193, 1209, 1210, 1229 chuyển sang so sánh quy ước, đo sai lệch, kiểm tra đồng thời hai lõi, tính độ giảm, bảo toàn IDF, suy số giao dịch, đổi hồ sơ, loại láng giềng và phân tích khi gộp chi nhánh. Quét lại toàn bộ. Xem từng lý do giữ và tách trong trường review của JSON. Mẫu 509/674 dùng cùng bốn lượt bootstrap nhưng kiểm tra hai thao tác khác nhau.

## Phạm vi duyệt

[JSON](duplicates24.json) lưu theo ID các tham chiếu nguồn, g, kỹ năng sẵn có, câu cuối, công thức hoặc ý chính, bước giải hoặc diễn giải lựa chọn và dấu hiệu biên. Các trường này chỉ hỗ trợ tra cứu. Chưa có kỹ năng P30 cho 1.000 câu cũ, chưa mã hóa thủ công đầy đủ chiều, đích, họ phương pháp và lỗi. Cặp có review ghi bằng chứng, nhãn N gần nguyên văn, T thay dữ kiện, D đảo chiều, C chung dữ kiện hoặc V biến thể và quyết định separate. Không suy cạnh theo bắc cầu.

Đã đối chiếu đích và thao tác cho 68/68 cặp đạt ngưỡng thân cùng 49 cặp khác. Mức duyệt tùy rủi ro, chưa giải độc lập P32. Còn lưu ba láng giềng mỗi câu mới, 32 đối chứng cũ–mới chọn theo điểm cao nhất mỗi nhóm và dạng, 100 cặp ngoài danh sách phân tầng theo hai lesson với seed 3209. Mẫu ngẫu nhiên có 66 tầng, mỗi tầng 1–2 cặp, chưa duyệt tay, chưa ước lượng tỷ lệ bỏ sót. Các ứng viên review null chưa có phán quyết, kể cả một phần bảng, hình và đối chứng. Một lượt Codex, chưa có người duyệt thứ hai hay phân xử độc lập. Chưa đủ điều kiện nghiệm thu P37.
