# P41 · Từ đề ngắn INT3209 đến ngân hàng V25

**PASS cho đối chiếu P41.** Tính lại từ dữ kiện gốc cho kết quả khớp 15/15 với khóa mục 9. Điểm nên giữ là cách đổi câu hỏi trên cùng dữ kiện và cách tạo nhiễu từ một phép tính sai cụ thể. Cần bổ sung cây vào câu 15 nếu tách câu khỏi tài liệu. Không suy diễn tần suất thi từ đề minh họa.

## Phạm vi và cách kiểm tra

- Base Git `9a37be6af801eb457de10df3547287c66643aac0`. Đọc trực tiếp [HTML V24](../../dist-v23/index.html) trước khi build, SHA-256 theo byte `b41e4a765493000d11626c4bd43c1180b789f7d3b4f0d44993d5be8fc6eb7da2`. Tách vế phải khai báo `const [Q,T`, dùng Python JSONDecoder.raw_decode và lấy phần tử đầu. Q bên dưới chỉ trường id gốc, bắt đầu từ 0. Tìm trong thân câu, đọc thêm bảng và lựa chọn khi đối chiếu. Các ví dụ chỉ cùng thao tác hoặc gần chủ đề, không phải kết luận trùng câu hay kiểm định toàn bộ khóa.
- Đếm trực tiếp 1.250 bản ghi. Có 350 câu không có lựa chọn, 700 câu có một đáp án và 200 câu có nhiều đáp án (99 chọn hai, 88 chọn ba, 13 chọn bốn). Có 333 trường b và 56 trường image khác rỗng, đếm riêng. Trong 900 câu có lựa chọn, 22,2% có nhiều đáp án. Chỉ số này đo khóa, khác với tỷ lệ lời dẫn cho phép chọn nhiều ở §7.1.
- Nguồn địa phương tính từ gốc repo là `../Tai-lieu-KPDL/`. M là `INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh.md`. M §1.1, §2.1, §3.1–3.2, §7.1 và dòng 565 phân biệt quan sát ở môn khác với thiết kế luyện tập. Mốc 19 bài tập rồi 41 câu lý thuyết/tình huống, 48 chọn một và 12 cho phép chọn nhiều là cấu hình thử. Mẫu ngắn có 12 câu chọn một và 3 câu chọn hai, không có câu nhập số. Không áp tỷ lệ này lên toàn kho.
- Đọc slide bằng PyMuPDF, đánh số trang PDF từ 1 kể cả bìa. P = `03-data-preprocessing-and-preparation.pdf`, C = `04-data-classification.pdf`, K = `07-data-clustering.pdf`, L = `08-association-pattern-mining.pdf`, V = `5. Phan cum (1).pdf`. Số sau ký hiệu là trang. Dữ kiện và quy ước riêng của từng bài lấy từ M §8, lời giải đối chiếu M dòng 695–713.

## 15 câu theo đúng thứ tự M §8

|Câu · dòng M|Khóa và phép kiểm độc lập|Đối chiếu slide và V24|
|---|---|---|
|1 · 569–576|**B**. Hai con đảo tỷ lệ 3/4 và 1/4 nên cùng H = 0,8113 bit. Trung bình vẫn là 0,8113. Lấy 1 trừ đi mới ra IG.|C 42–44, Q407 hỏi H sau chia.|
|2 · 578–583|**D**. Cha cân bằng có Gini 0,5. Mỗi con có Gini 0,375. Mức giảm là 0,125.|C 55–58, Q406 cũng hỏi mức giảm.|
|3 · 585–590|**AC**. Hai nhánh 4/8 cho SplitInfo = 1 nên Gain Ratio = IG ≈ 0,1887 < 0,5. Hai lớp đa số khác nhau.|C 53–54, Q409–410 dùng nhánh 8/4 nên không thể mặc định mẫu số bằng 1.|
|4 · 594–601|**A**. B đứng trước mũi tên nên lấy 35/80 = 43,75%. Dùng 50 là đảo chiều.|L 15, Q1142 cũng phải xác định số giỏ chứa tiền đề.|
|5 · 603–608|**BC**, chọn sai. A → B đạt đúng hai ngưỡng 35% và 70%. Lift = 0,70/0,80 = 0,875. Đảo luật vẫn có 35 giỏ chung. Chưa xác lập nhân quả.|L 15, 73–74, Q1246 xét quyết định khuyến mãi từ lift.|
|6 · 612–617|**C**. Gán theo tâm cũ, ranh giới 1. Hai nhóm là {0} và {2,3,9,10}. Tâm mới 0 và 6. Chỉ vòng sau mới hòa tại 3.|V 37–41, Q1196 tách tâm ban đầu khỏi các mẫu.|
|7 · 619–624|**B**. Điểm 0 thấy {0,1}. Điểm 1 thấy {0,1,2} nên là lõi. Vì vậy 0 là biên dù chưa đủ ba điểm.|K 106–108, Q1216 cùng ε, MinPts và cách đếm.|
|8 · 626–638|**D**. Cột dương thật có 36 đúng và 4 bỏ sót. Recall = 36/40 = 90%. Chia cho 48 ra precision.|C 113–117 và Q165 dùng hàng thật, ngược với mẫu. Đọc tiêu đề trước khi lấy ô.|
|9 · 640–645|**A**. Complete lấy max = 8. Single cho 1, trung bình 4, trung vị 3,5.|K 44, V 32, Q1019 cùng thao tác với bộ số khác.|
|10 · 649–654|**C**. Giữ tham số đã học, (35−10)/(30−10) = 1,25. Chặn tại 1 sẽ đổi đề.|P 52–53, Q50 dùng mốc tập học, Q1059 có bước chặn.|
|11 · 656–661|**AC**. Cực đại loại mọi siêu tập phổ biến nên loại cả siêu tập cùng hỗ trợ. Với hai giỏ A và AB, ngưỡng một giỏ, A đóng nhưng chưa cực đại. Với hai giỏ A và B riêng, AB vẫn trượt dù từng mục đạt.|L 87 cho cực đại, M §9 dòng 709 cho tính đóng, Q692 kiểm tra hai chiều.|
|12 · 663–668|**B**. Với lớp c cố định, likelihood tách thành tích P(xⱼ∣c). Không cần prior bằng nhau.|C 15 công thức (7), Q338 gần sát. Q752 đổi sang đặc trưng lặp.|
|13 · 670–675|**D**. Luôn báo bình thường cho 99/100 đúng, nhưng phát hiện 0/1 bất thường.|C 115–117, Q173 cũng có lớp thiểu số recall bằng 0.|
|14 · 677–682|**A**, chọn sai. KNN bỏ phiếu theo K láng giềng có nhãn. K-means tìm K cụm. Đổi thang một trục có thể đổi khoảng cách ở cả hai.|C 83–85, V 38–40, P 52, Q145 và Q1196 luyện hai nửa riêng.|
|15 · 684–689|**C**. Theo M §5.2 dòng 299–317, Mưa → Gió → Mạnh → Không. Độ ẩm chỉ được xét khi Nắng.|C 27, Q109 đổi dấu tại gốc. Khi xuất câu độc lập phải kèm cây hoặc bảng đường đi.|

## Đề xuất P42–P45

Đây là thứ tự triển khai đề xuất từ các lỗi ở M dòng 715. Mỗi câu phải giải được từ dữ liệu hiển thị ban đầu, kể cả khi câu trước bị bỏ qua.

1. **P42 · Cây và luật.** Dựng hai cụm 3 + 2 câu như mẫu 1–5. Thay chia đều bằng chia lệch, giữ một luật sát ngưỡng rồi đổi chiều. Kiểm riêng trọng số, SplitInfo, mẫu số và dấu ≥. Tránh lặp Q406–410 bằng cách yêu cầu giải thích khi nào hai độ đo bằng nhau.
2. **P43 · Đọc bảng và mô phỏng.** Theo 6–10, cho cặp ma trận chuyển vị với nhãn trục đổi tương ứng, recall phải bất biến. Kiểm trạng thái sau đúng một vòng, lân cận đúng biên, đổi linkage và bật/tắt chặn. Với hình cây của câu 15, thử ẩn phần văn bản ngoài câu và kiểm tra vẫn tìm được duy nhất một lá.
3. **P44 · Phản ví dụ và nhiễu.** Theo 11–14, yêu cầu chọn giỏ bác bỏ mệnh đề đảo, nhận diện đếm lặp bằng chứng và tính số ca bỏ sót. Mỗi nhiễu cần một lý do sai kiểm được. Rút gọn lựa chọn dài nổi bật ở mẫu 13, giữ rõ từ SAI ở 5 và 14. Không chép lại Q338, Q692 hay Q1019 chỉ bằng đổi tên.
4. **P45 · Kiểm thử đề.** Chạy lại khóa 15 câu làm chuẩn, thử đảo thứ tự trong từng cụm và tráo lựa chọn kèm khóa. Kiểm riêng đề 60 theo M §3 nếu dùng cấu hình đó. Báo số câu nhập số riêng, số câu cho phép chọn nhiều và số khóa nhiều đáp án riêng. Soát câu lộ đáp án cho câu sau và ghi lỗi theo nhóm ở M dòng 715.

## Nghiên cứu gốc đã đối chiếu trên web

- [Agrawal & Srikant, VLDB 1994, tr. 488–490, §1.1 và §2.1.1](https://www.vldb.org/conf/1994/P487.PDF#page=2) xác định mẫu số theo tiền đề và tách bước tỉa ứng viên khỏi bước đếm. Đây là căn cứ cho câu 4–5 và phản ví dụ ở câu 11. Công thức lift dùng L 73.
- [Ester, Kriegel, Sander & Xu, KDD 1996, tr. 227–228, định nghĩa 1–2](https://cdn.aaai.org/KDD/1996/KDD96-037.pdf#page=2) dùng khoảng cách ≤ ε và kiểm MinPts ở điểm lõi xuất phát. Với khoảng cách thông thường, chính điểm có khoảng cách 0. Điều này giải thích vì sao chỉ đếm tại điểm 0 chưa đủ kết luận nhiễu ở câu 7.
