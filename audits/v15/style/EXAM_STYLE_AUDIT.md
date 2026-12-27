# P03 · Phong cách đề mô phỏng và dấu hiệu đoán đáp án

**ISSUES · 2 phát hiện S2 về cách viết.** Mốc đầu vào và phạm vi nguồn ghi trong [handoff](HANDOFF.md). Dùng ID gốc từ 0 trong từng kho. Đo tự động 1.000/1.000 bản ghi [Q](../base/bank.json) và 55/55 bản ghi [DM01](../../../dm01.html#L9). Đọc định tính các ví dụ dưới đây. Khóa a chỉ dùng để phân nhóm phương án.

## So sánh hình thức và thao tác

| Chỉ số | Kho chính | DM01 |
|---|---:|---:|
| Điền số có bảng b | 247/280 | 15/15 |
| Lý thuyết có bảng b | 46/720 | 3/40 |
| Có trường image khác rỗng | 16/1.000 | 4/55 |
| Trung vị độ dài câu dẫn, UTF-16 | 217 trên 1.000 câu | 141 trên 55 câu |
| Kết câu bằng dấu chấm, hỏi hoặc cảm thán | 1.000/1.000 | 55/55 |
| Có từ sai, không hoặc chưa | 457/1.000 | 27/55 |
| Có từ hai lần xuất hiện trở lên | 105/1.000 | 7/55 |

Đếm bản ghi có bảng hoặc hình, kể cả khi dùng lại. Dấu kết câu chỉ giúp lọc đoạn cụt. Đếm từ không phân biệt hoa thường tại biên từ, nên cả “sai lệch” cũng có thể trúng. Kiểm tra phủ định kép cần đọc nghĩa. ID 177, “không gán giá trị quy ước” đặt điều kiện cho “KHÔNG xác định”. ID 965 yêu cầu chọn phát biểu SAI và nêu quy ước mẫu số 0. Cả hai cần giữ điều kiện. Có thể tách điều kiện ra câu riêng để giảm nhầm lẫn.

[DM01 dòng 9, 86 và 107](../../../dm01.html) có 15 bài số đầu × 2 và 32 chọn một cùng 8 chọn nhiều × 1, tổng 70 điểm. DM01 ID 0–2 dùng chung dãy để hỏi IQR, ngưỡng và làm mịn. Trong kho, 620/621 cũng nối bước khôi phục tổng bình phương với phương sai gộp. DM01 17 yêu cầu đọc boxplot, kho 108/111 đọc cây và xét biên tuổi. DM01 33 bỏ láng giềng gần nhất, kho 529/792 đổi khoảng cách và quy tắc bỏ phiếu. DM01 38 dừng sau dòng 2 của Lloyd, kho 442 tính SSE trước khi gán lại. DM01 54 giữ tập gợi ý và đảo vị trí để phân biệt NDCG với Precision, còn kho 494/495 đổi cả độ sâu lẫn mẫu số. Đây là các kiểu suy luận tương đồng, chưa đủ căn cứ ngoại suy ra đề thi thật.

## Độ dài và phương án nhiễu

Mọi câu lý thuyết có bốn lựa chọn. Đo đơn vị UTF-16 theo [isLongest trong index.html](../../../index.html). Mỗi ô “dài nhất” đếm câu có max đúng > max sai. Hòa khi hai max bằng nhau. “Trọn bộ” yêu cầu min đúng > max sai. Trung bình tính trên từng lựa chọn.

| Kho và số đúng | Dài nhất | Hòa | Trọn bộ | TB đúng / sai |
|---|---:|---:|---:|---:|
| Chính 1 | 140/560 | 103/560 | 140/560 | 21,23 / 20,49 |
| Chính 2 | 56/109 | 2/109 | 14/109 | 41,46 / 40,77 |
| Chính 3 | 31/51 | 4/51 | 6/51 | 38,46 / 44,24 |
| DM01 1 | 8/32 | 4/32 | 8/32 | 35,53 / 33,12 |
| DM01 2 | 2/7 | 0/7 | 2/7 | 45,14 / 49,64 |
| DM01 3 | 1/1 | 0/1 | 0/1 | 44,00 / 32,00 |

Kho chính đạt 227/720 = 31,53%, trong mục tiêu 15–35% của [bối cảnh V14](../../../docs/INT3209-KPDL-Context-V14.md). DM01 đạt 11/40. Chọn nhiều có 87/160 câu đạt tiêu chí max nhưng chỉ 20/160 cho trọn bộ nếu biết trước số cần chọn và không có hòa ở ranh giới. Số đáp án đúng tăng tự làm tăng cơ hội chứa cực đại. Chưa đo hành vi người học.

- **P03-L · S2 · ID 557, câu 558.** Phương án gốc 2 dài hơn nhiễu dài nhất 43 đơn vị và duy nhất nêu ánh xạ cụ thể 1→3, 2→1, 3→2. Ba nhiễu đều mở bằng “So sánh”. Đề nghị viết bốn phương pháp cùng cấu trúc, yêu cầu nhận ra phép đổi tên nhất quán. Nhãn ref data-clustering.pdf tr. 55–58. DM01 31 cũng có chênh 51 đơn vị nên không dùng từng câu DM01 làm chuẩn độ dài.
- **P03-A · S2 · ID 287, câu 288.** Phương án gốc 2 viết “luôn làm tăng số chiều khi từ điển cố định” dù đề đã nói bỏ từ ngoài từ điển. Có thể đoán bằng mâu thuẫn từ ngữ. Đổi sang lỗi nhầm số chiều khác 0 với tổng tần suất sau thay một từ đã biết bằng từ lạ. Nhãn ref 8. NLP.pdf tr. 36–40.

Đếm mỗi lựa chọn có ít nhất một cụm “luôn”, “mọi”, “tất cả”, “không bao giờ”, “chắc chắn”, “duy nhất”, “bắt buộc” đúng biên từ, không phân biệt hoa thường. Với 1, 2, 3 đáp án đúng, tần suất ở lựa chọn thuộc khóa lần lượt 26/560, 23/218, 2/153 và ngoài khóa 48/1.680, 33/218, 14/51. Chênh lệch đáng rà ở nhóm ba đáp án. Các ID 135, 307 cũng có “bắt buộc”, “chắc chắn” ở nhiễu nhưng cần xét từng ngữ cảnh. P08 thử đảo phương án, đọc mù khóa, kiểm từng nhiễu gắn với một lỗi suy luận và đo lại. Hai phát hiện có độ tin cậy vừa về tác động, chưa đối soát trang nguồn.
