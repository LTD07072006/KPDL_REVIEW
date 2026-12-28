// IDs follow the permanent one-based routes. Each source inherits the lesson's PDF pages.
const oral19Groups=['Hiểu và tiền xử lý dữ liệu','Phân cụm','Phân lớp','Học sâu']
const oral19Data=[
['2.1','Mã khoa và mức hài lòng',
'Mã khoa 1, 2, 3 cho phép so sánh gì?','Vì sao tính khoảng cách giữa hai mã dễ gây sai?','Nếu ba số biểu thị mức hài lòng tăng dần thì sao?','Hãy đổi mã để bác bỏ nhận định rằng hai khoa gần mã thì giống nhau.',
'Thử hoán vị tên khoa.','So khoảng cách 1 đến 2 trước và sau khi đổi 2 với 3.',
'Mã khoa chỉ dùng để nhận biết cùng hay khác khoa. Đổi chỗ 2 và 3 làm khoảng cách từ khoa 1 đến khoa từng mang mã 2 tăng từ 1 lên 2 dù hai khoa vẫn thế. Mức hài lòng có thứ tự nhưng chưa chắc các bước cách đều.',
'Định danh|Đổi mã làm sai khoảng cách|Thứ bậc không bảo đảm cách đều'],
['2.3','Đọc biểu đồ hộp',
'Vẽ hộp với Q₁ = 2, trung vị 5, Q₃ = 8. Điểm 18 nằm đâu theo quy tắc 1,5 IQR?','Vì sao râu trên có thể dừng ở 9?','Nếu thay 18 bằng 17 và giữ các tứ phân vị thì sao?','Nêu trường hợp điểm ngoài rào vẫn hợp lệ.',
'Tính độ dài hộp.','Cộng 1,5 lần độ dài hộp vào Q₃ rồi so sánh nghiêm ngặt.',
'Hộp từ 2 đến 8 có vạch ở 5. IQR bằng 6 nên rào trên là 17. Vẽ 18 riêng và kéo râu tới 9 nếu đó là điểm lớn nhất trong rào. Khi thay 18 bằng 17, râu đến 17 nếu không còn điểm lớn hơn. Đơn sỉ đã xác minh vẫn hợp lệ dù vượt rào.',
'Vạch và mép hộp|Rào khác râu|Điểm trên rào và điểm ngoài rào'],
['3.1','Điền thu nhập thiếu',
'Điền trung vị cho thu nhập 2, 4, 9 và một ô thiếu thế nào khi đây là tập học?','Vì sao phải học giá trị điền sau khi chia tập?','Nếu cả cột huấn luyện đều thiếu thì sao?','Khi nào điền cùng một số có thể che tín hiệu?',
'Xếp các số quan sát được.','Xét trường hợp người thu nhập cao ít khai báo.',
'Trung vị là 4. Dùng 4 cả khi biến đổi tập kiểm thử để dữ liệu kiểm thử không tham gia huấn luyện. Nếu cả cột học trống thì không có trung vị mẫu, có thể bỏ cột. Nếu khách giàu thường bỏ trống, điền 4 khiến họ lẫn với khách khai 4. Có thể thử thêm cờ thiếu.',
'Trung vị từ tập học|Tránh rò rỉ|Cột trống và thiếu có hệ thống'],
['3.4','Điểm mới vượt miền',
'Đưa 15 về thang min–max khi tập học trải từ 10 đến 20 thế nào?','Vì sao phải giữ hai mốc này cho dữ liệu mới?','Nếu tập học chỉ có giá trị 10 thì sao?','Cho ví dụ đầu ra ngoài đoạn [0, 1].',
'Trừ mốc dưới trước.','Thử 25 với mẫu số 20 − 10.',
'Ánh xạ (x − 10)/10 cho 15 thành 0,5. Cố định mốc để cùng giá trị có cùng tọa độ. Cột hằng làm mẫu số bằng 0 nên cần quy ước riêng hoặc bỏ cột. Không cắt ngưỡng thì 25 thành 1,5.',
'Hai mốc tập học|Mẫu số bằng 0|Giá trị mới ngoài miền'],
['3.5','Chiếu lên trục chính',
'Vẽ phép chiếu điểm (3, 2) lên PC1 nằm ngang qua gốc sau khi đã trừ trung bình.','Vì sao PCA chọn hướng phương sai lớn nhất?','Nếu đảo chiều trục thì kết quả nào đổi?','Khi nào giữ PC1 làm mất khả năng phân lớp?',
'Hạ đường vuông góc xuống trục.','Cho hai lớp có cùng các hoành độ nhưng tung độ trái dấu.',
'Chân chiếu là (3, 0). Với một trục đơn vị qua tâm, tổng bình phương độ dài cố định nên giữ phương sai lớn nhất làm nhỏ nhất tổng bình phương phần dư. Đảo trục làm điểm số 3 thành −3, chân chiếu giữ nguyên. Bốn điểm (±3, ±1) phân lớp theo dấu y sẽ chồng lớp khi chỉ giữ x.',
'Chiếu trực giao|Sai số tái tạo|Đảo dấu và mất nhãn'],
['3.6','Mẫu khách hàng',
'Trong 1.000 khách có 10 người rời dịch vụ. Chọn mẫu 100 người theo đúng tỷ lệ thế nào?','Vì sao lấy ngẫu nhiên đơn có thể bỏ sót lớp hiếm?','Nếu chủ động lấy cả 10 người rời và 90 người ở lại thì ước lượng tỷ lệ gốc thế nào?','Bác bỏ ý kiến rằng mẫu càng lớn càng đại diện.',
'Chia tầng theo trạng thái rời dịch vụ.','So tỷ lệ trong mẫu với trọng số mỗi tầng ở tổng thể.',
'Lấy 1 người rời và 99 người ở lại. Chọn ngẫu nhiên đơn vẫn có thể gặp toàn người ở lại. Khi lấy dư lớp hiếm, dùng trọng số nghịch xác suất chọn là 1 và 11 tương ứng, thu được 10/(10 + 990) = 1%. Khảo sát cả 990 người ở lại vẫn cho 0%.',
'Phân tầng|Xác suất bỏ sót|Hiệu chỉnh trọng số và thiên lệch'],
['5.4','K-means và SSE',
'Khi nào một vòng Lloyd chuẩn có thể giữ nguyên SSE?','Vì sao SSE không tăng nếu các cụm đều khác rỗng?','Nếu đổi sang tổng khoảng cách Manhattan thì cập nhật tâm thế nào?','Tìm hai nghiệm ổn định có SSE khác nhau trên 0, 4, 7 với k = 2.',
'Cố định lần lượt tâm rồi nhãn.','Thử tách riêng 0 hoặc 7. So tâm trung bình và trung vị.',
'Gán vào tâm gần nhất giảm hoặc giữ từng bình phương khoảng cách Euclid. Với nhãn cố định, trung bình cực tiểu hóa tổng đó. SSE giữ nguyên khi bước gán không giảm chi phí (giữ nhãn hoặc chỉ đổi giữa các tâm hòa) và mỗi tâm cũ vẫn là trung bình của cụm vừa gán. Với L1 dùng trung vị từng chiều. Hai tâm 0 và 5,5 cho SSE 4,5 còn hai tâm 2 và 7 cho 8. Cả hai ổn định nên hội tụ chưa bảo đảm tối ưu toàn cục.',
'Gán gần nhất và lấy trung bình|Điều kiện bằng và trung vị L1|Hai nghiệm ổn định'],
['5.5','Chọn k cho hệ gợi ý',
'Phân cụm người mua để gợi ý sản phẩm. SSE tối ưu biến đổi thế nào khi tăng k?','Vì sao tách một cụm có thể giảm SSE?','Nếu cửa hàng chỉ duy trì được ba danh sách gợi ý thì chọn thế nào?','Cho trường hợp SSE bằng 0 nhưng khó gợi ý cho khách mới.',
'Thử giữ tâm cũ cho cả hai nhóm sau khi tách.','Đặt mỗi khách vào một cụm rồi xét người chưa có lịch sử.',
'Khi k nhỏ hơn số khách, tách một cụm nhiều người và giữ nguyên tâm cho hai phần cho cùng chi phí. Tính lại trung bình chỉ có thể làm tốt hơn hoặc bằng, nên SSE tối ưu không tăng. Thử k từ 1 đến 3 và so độ trúng gợi ý trên kỳ sau. Mỗi khách một cụm cho SSE bằng 0 nhưng khách mới chưa có lịch sử để gán theo hành vi.',
'So tối ưu theo k|Tách rồi cập nhật tâm|Ràng buộc và khách mới'],
['5.3','Liên kết dây chuyền',
'Vẽ cây gộp cho ba điểm 0, 2, 5 theo single linkage.','Vì sao độ cao gộp cuối khác đường kính cụm?','Nếu thay bằng complete linkage thì sao?','Cắt ở 3,5 để bác bỏ nhận định rằng mọi cặp cùng cụm đều cách nhau dưới mức cắt.',
'Tính ba khoảng cách cặp.','So min và max của 3 và 5.',
'Gộp 0 với 2 ở độ cao 2. Khoảng cách gần nhất tới 5 là 3 nên gộp cuối ở 3 dù đường kính bằng 5. Complete linkage dùng cặp xa nhất nên gộp cuối ở 5. Cắt tại 3,5 cho một cụm theo single dù hai đầu cách 5, còn complete có hai cụm.',
'Độ cao gộp|Min và max|Đọc mức cắt'],
['5.6','DBSCAN và điểm biên',
'Trên trục có 0, 1, 2, 5. Với ε = 1 và MinPts = 3 tính cả chính mình, điểm nào là lõi?','Vì sao điểm 0 thuộc cụm?','Nếu tăng MinPts lên 4 thì sao?','Dùng ví dụ này bác bỏ suy luận rằng mọi điểm ngoài lõi là nhiễu.',
'Đếm cả điểm đúng trên bán kính.','Phân biệt đủ số láng giềng và kề một lõi.',
'Số điểm trong bốn lân cận lần lượt là 2, 3, 2, 1. Chỉ 1 là lõi. Hai điểm 0 và 2 là biên vì nằm trong lân cận của 1 dù không đủ mật độ để lan cụm. Điểm 5 là nhiễu. Tăng ngưỡng lên 4 làm mất hết lõi nên cả bốn thành nhiễu.',
'Lân cận đóng|Biên khác nhiễu|Không có lõi'],
['5.7','Silhouette âm',
'Một điểm có khoảng cách trung bình nội cụm a = 5, tới hai cụm khác là 3 và 9. Tính silhouette.','Vì sao chọn 3 thay vì 6?','Nếu a = 3 thì sao?','Nêu ví dụ một láng giềng rất gần thuộc cụm khác nhưng silhouette vẫn dương.',
'Chọn cụm khác gần nhất theo trung bình.','Thử a = 2 và cụm khác duy nhất gồm hai khoảng cách 1, 9.',
'b là trung bình nhỏ nhất trong các cụm khác nên bằng 3. Khi đó (b − a)/max(a,b) = −0,4, báo hiệu điểm gần cụm khác hơn theo trung bình. Khi a = b = 3 thì được 0. Với a = 2 và cụm kia cách 1, 9 thì b = 5, điểm đạt 0,6.',
'Trung bình rồi lấy min|Dấu và trường hợp bằng|Khoảng cách đơn lẻ'],
['5.8','Gán mềm trong GMM',
'Hai thành phần có trọng số 0,8 và 0,2 với mật độ bằng nhau và dương tại x. Xác suất thành viên là bao nhiêu?','Vì sao phải chuẩn hóa?','Nếu mật độ thành phần thứ hai gấp bốn lần thứ nhất thì sao?','Cho ví dụ mật độ cao hơn nhưng xác suất thành viên thấp hơn.',
'Nhân trọng số với mật độ tại x.','Thử tỷ số mật độ 2 thay cho 4.',
'Chia từng tích trọng số và mật độ cho tổng hai tích để xác suất cộng thành 1. Khi mật độ bằng nhau ta được 0,8 và 0,2. Khi tỷ số bằng 4 hai tích bằng nhau nên mỗi bên 0,5. Tỷ số 2 cho thành phần thứ hai 0,4/1,2 = 1/3 dù mật độ cao hơn.',
'Trọng số hỗn hợp|Chuẩn hóa|Hòa và đảo thứ tự'],
['6.1','Đánh giá khách hàng mới',
'Vẽ sơ đồ chia dữ liệu nhiều đơn mỗi khách để đánh giá trên khách mới.','Vì sao phải giữ các đơn cùng khách trong một phần?','Nếu dự báo đơn tương lai của khách đã biết thì đổi cách chia thế nào?','Nêu ví dụ bỏ mã khách vẫn chưa ngăn rò rỉ.',
'Xác định đối tượng chưa gặp khi triển khai.','Kiểm tra thời điểm tính tổng chi tiêu.',
'Gom theo khách → chia nhóm khách thành tập học, xác thực và kiểm thử → chọn mô hình trên xác thực → đo cuối trên kiểm thử. Tách khách tránh nhớ hành vi riêng. Dự báo tương lai cho khách cũ cần chia theo thời gian và chỉ dùng lịch sử đã có. Tổng chi tiêu cả năm vẫn tiết lộ đơn tháng 12 khi dự báo từ tháng 6 dù đã bỏ mã.',
'Không trùng khách|Vai trò xác thực|Mốc thời gian của đặc trưng'],
['6.3','Cây và độ hỗn tạp',
'Nút có 4 dương, 4 âm. Tách thành hai lá thuần thì Gini giảm bao nhiêu?','Vì sao phải tính theo kích thước lá?','Nếu tách thành hai lá đều có tỷ lệ dương 50% thì sao?','Cho ví dụ tách được một lá thuần nhưng cây vẫn còn lỗi trên tập học.',
'Dùng 1 trừ tổng bình phương tỷ lệ.','Thử tách riêng một mẫu dương.',
'Gini gốc là 1 − 2 × 0,5² = 0,5. Hai lá thuần đưa Gini xuống 0, giảm 0,5. Trọng số là tỷ lệ mẫu đi vào mỗi lá để mỗi mẫu đóng góp như nhau. Hai lá cân bằng giữ Gini 0,5 nên không giảm. Tách riêng một dương còn lá 3 dương, 4 âm, dự đoán đa số sai 3 mẫu.',
'Gini gốc|Trung bình có trọng số|Lá thuần và lỗi còn lại'],
['6.4','Naive Bayes cho văn bản',
'Khi phân lớp thư, Naive Bayes giả định gì về hai đặc trưng có từ “mua” và “ngay”?','Vì sao sao chép một đặc trưng có thể làm lệch dự báo?','Nếu bỏ bản sao thì tỷ số khả năng thay đổi thế nào khi mỗi bản cho tỷ số 3?','Bác bỏ nhận định rằng hai đặc trưng phải độc lập trên toàn bộ hộp thư.',
'Điều kiện hóa theo nhãn thư.','Xét hai lớp đồng tỷ lệ, trong mỗi lớp hai từ độc lập và cùng có xác suất 0,9 hoặc 0,1.',
'Mô hình nhân các khả năng khi biết lớp. Sao chép làm đếm đôi bằng chứng, nhân tỷ số thành 9 thay vì 3 sau khi bỏ bản sao. Trong ví dụ hai lớp bằng nhau, xác suất cùng xuất hiện là (0,81 + 0,01)/2 = 0,41, khác tích biên 0,5 × 0,5 = 0,25 dù độc lập trong từng lớp.',
'Độc lập có điều kiện|Đếm lặp bằng chứng|Xác suất chung và biên'],
['6.5','Láng giềng bỏ phiếu',
'Ba láng giềng xếp theo khoảng cách 1, 3, 4 mang nhãn A, B, B. Với k = 3 dự báo gì theo đa số?','Vì sao đổi k có thể đảo nhãn?','Nếu phiếu có trọng số nghịch đảo khoảng cách thì sao?','Cho ví dụ k lẻ mà vẫn hòa.',
'So k = 1 với k = 3.','Xét ba lớp khác nhau khi đếm phiếu thường.',
'B thắng 2 phiếu trước 1. Khi k = 1 chỉ còn A gần nhất. Dùng trọng số thì A được 1 còn B được 1/3 + 1/4 = 7/12 nên A thắng. Ba láng giềng thuộc A, B, C cho ba phiếu bằng nhau khi đếm thường, cần quy tắc phá hòa.',
'Đa số|Trọng số|Hòa nhiều lớp'],
['6.7','Trượt ngưỡng ROC',
'Hai mẫu dương đạt 0,9 và 0,6. Hai mẫu âm đạt 0,6 và 0,2. Vẽ điểm ROC ở ngưỡng ≥ 0,7.','Vì sao hạ ngưỡng không làm giảm TPR?','Ở ngưỡng ≥ 0,6 điểm ROC đi đâu?','Bác bỏ ý kiến rằng luôn tăng được TPR mà không tăng FPR.',
'Trục ngang là tỷ lệ dương giả.','Hai điểm đồng hạng phải cùng đổi dự báo.',
'Ban đầu FPR = 0 và TPR = 1/2 nên đánh dấu (0, 1/2). Hạ ngưỡng chỉ bổ sung dự báo dương vì giữ nguyên điểm. Tại 0,6 hai mẫu đồng hạng cùng vào nên chuyển tới (1/2, 1). Muốn bắt thêm dương bằng ngưỡng này phải nhận cả dương giả.',
'Đúng trục|Bao hàm dự báo dương|Đồng hạng'],
['6.8','Lớp hiếm và cảnh báo',
'Trong 100 giao dịch có 2 gian lận. Hệ thống cảnh báo 5 lần, đúng 1 lần. Tính precision và recall.','Vì sao hai mẫu số khác nhau?','Nếu bỏ hết cảnh báo thì sao?','Cho thấy accuracy cao hơn vẫn có thể bỏ sót nhiều hơn.',
'Đếm TP, FP, FN, TN.','Khi không báo, kiểm tra mẫu số precision.',
'TP = 1, FP = 4, FN = 1, TN = 94. Precision đo trên cảnh báo nên là 1/5, recall đo trên gian lận thật nên là 1/2. Bỏ mọi cảnh báo làm precision không xác định theo công thức và recall bằng 0. Accuracy tăng từ 95% lên 98% dù bỏ sót cả hai.',
'Bốn ô|Mẫu số bằng 0|Accuracy khi lệch lớp'],
['7.2','Nơron ReLU',
'Với z = 2x − 3, ReLU trả gì tại x = 1 và 2?','Vì sao chồng nhiều lớp affine mà bỏ mọi kích hoạt vẫn chỉ là affine?','Nếu thay ReLU bằng hàm đồng nhất thì hai đầu ra ra sao?','Bác bỏ nhận định rằng đầu ra 0 có nghĩa mọi trọng số bằng 0.',
'ReLU lấy giá trị lớn hơn giữa 0 và z.','Khai triển a(bx + c) + d.',
'Hai giá trị z là −1 và 1. ReLU cho 0 và 1, hàm đồng nhất cho −1 và 1. Vì a(bx + c) + d = abx + ac + d nên ghép tiếp vẫn affine. Tại x = 1, trọng số 2 vẫn cho đầu ra ReLU bằng 0 vì z âm.',
'Tổng affine|Kích hoạt phi tuyến|Miền bị chặn ở 0'],
['7.3','Một bước huấn luyện',
'Vẽ đường truyền xuôi và ngược với dự báo wx và mất mát (wx − y)²/2.','Vì sao đạo hàm theo w chứa x?','Nếu x = 0, y = 1 thì cập nhật bằng gradient descent thuần thế nào?','Cho ví dụ bước học quá lớn làm tăng mất mát.',
'Lấy đạo hàm của mất mát theo dự báo trước.','Thử x = 1, y = 0, w = 1 và tốc độ học 3.',
'Xuôi từ w và x qua wx đến mất mát. Ngược từ sai số wx − y qua phép nhân, nhân thêm x theo quy tắc dây chuyền để được gradient (wx − y)x. Khi x bằng 0 thì w giữ nguyên dù mất mát là 0,5. Với x = w = 1 và y = 0, bước 3 đưa w về −2, mất mát tăng từ 0,5 lên 2.',
'Đường xuôi|Quy tắc dây chuyền|Gradient bằng 0 và bước quá lớn'],
['7.4','Bộ lọc trượt',
'Vẽ các vị trí của một bộ lọc 3 × 3 có một hệ số chệch trên ảnh một kênh 5 × 5, bước 1, không đệm.','Vì sao dùng chung bộ lọc cần ít tham số hơn so với dùng một bộ riêng có chệch ở mỗi vị trí?','Nếu bước trượt là 2 thì sao?','Cho ví dụ tăng kích thước ảnh mà không tăng tham số tầng này.',
'Đánh dấu góc trên trái của cửa sổ.','Mỗi bộ lọc có 9 trọng số và một độ lệch.',
'Góc cửa sổ chạy qua hàng và cột 1, 2, 3 nên đầu ra là 3 × 3. Chia sẻ cùng 10 tham số thay cho 9 bộ riêng cần 90 tham số. Bước 2 chỉ còn hàng và cột 1, 3 nên được 2 × 2. Với ảnh 7 × 7 và bước 1 ta có 5 × 5 đầu ra vẫn dùng 10 tham số.',
'Vị trí hợp lệ|Chia sẻ trọng số|Phân biệt kích thước và tham số'],
['7.5','Gộp vùng trên ảnh',
'Vẽ cửa sổ hai hàng (1, 5) và (2, 4). Max pooling cho gì?','Vì sao khó phục hồi vị trí đỉnh nếu chỉ lưu đầu ra?','Nếu thay bằng average pooling thì sao?','Cho hai vùng cùng cực đại nhưng trung bình khác nhau.',
'Đổi chỗ hai ô mà giữ nguyên giá trị.','Thử giữ 5 và thay ba ô khác bằng 0.',
'Max pooling cho 5. Đổi 1 với 5 vẫn cho 5 nên không thể suy ra vị trí từ một số này. Trung bình ban đầu là 12/4 = 3. Vùng có một số 5 và ba số 0 cũng đạt cực đại 5 nhưng trung bình chỉ 1,25.',
'Cực đại|Mất vị trí|Trung bình và phản ví dụ'],
['7.6','Bộ nhớ LSTM',
'Mô tả hai nhánh đi vào trạng thái ô LSTM khi ô cũ bằng 4, cổng quên 0,5, cổng vào 0,5 và ứng viên 0,8.','Vì sao trạng thái mới còn mang ký ức cũ?','Nếu cổng quên tiến tới 0 thì sao?','Bác bỏ ý kiến rằng đóng cổng ra luôn xóa bộ nhớ.',
'Tách phần giữ lại và phần ghi thêm.','Phân biệt trạng thái ô với đầu ra o × tanh(c).',
'Nhánh cũ giữ 0,5 × 4 = 2. Nhánh mới ghi 0,5 × 0,8 = 0,4 nên ô mới bằng 2,4. Nếu cổng quên tiến tới 0 thì ô tiến tới 0,4. Giữ hai nhánh như ban đầu và cho cổng ra tiến tới 0 thì đầu ra gần 0 dù ô vẫn là 2,4.',
'Hai nhánh cộng|Giới hạn cổng quên|Ẩn đầu ra khác xóa ô'],
['7.7','Chú ý trong câu',
'Vẽ hai mũi tên từ một truy vấn tới hai từ có giá trị (1, 0) và (0, 4), trọng số 0,75 và 0,25. Đầu ra là gì?','Vì sao các trọng số softmax cộng thành 1?','Nếu che từ thứ nhất trước softmax và chỉ giữ từ thứ hai thì sao?','Bác bỏ ý kiến rằng chỉ từ có trọng số cao nhất mới tác động.',
'Nhân mỗi vectơ giá trị với trọng số rồi cộng.','Xét riêng tọa độ thứ hai.',
'Tô mũi tên đầu đậm hơn. Softmax chia từng số mũ cho tổng các số mũ nên tổng trọng số là 1. Đầu ra là (0,75, 1), trong đó từ thứ hai đóng góp toàn bộ tọa độ cuối dù trọng số thấp hơn. Khi chỉ từ thứ hai được phép tham gia, trọng số của nó là 1 nên thu được (0, 4).',
'Tổng có trọng số|Chuẩn hóa sau khi che|Đóng góp của từ nhẹ hơn']
].map(([lesson,title,opening,why,changedAssumption,counterexample,h1,h2,modelAnswer,ideas],i)=>{
 const [g,n]=lesson.split('.').map(Number)
 const source=thBook[g][n-1]
 return {id:i+1,category:oral19Groups[Math.floor(i/6)],title,opening,why,changedAssumption,counterexample,
   hints:[h1,h2],modelAnswer,requiredIdeas:ideas.split('|'),source,lesson:'#ly-thuyet/'+g+'/'+n}
})

const oral19Key='int3209.oral19.v1'
const oral19Scores={}
let oral19Warning=false
// Read the early aggregate once, then prefer independent per-chain entries.
try{
 const values=JSON.parse(localStorage.getItem(oral19Key)||'{}')
 if(!values || typeof values!=='object'||Array.isArray(values)) throw Error()
 for(const {id} of oral19Data) if([0,1,2,3].includes(values[id])) oral19Scores[id]=values[id]
}catch{oral19Warning=true}
try{
 for(const {id} of oral19Data){
  const v=localStorage.getItem(oral19Key+'.'+id)
  if(/^[0-3]$/.test(v))oral19Scores[id]=Number(v)
 }
}catch{oral19Warning=true}

function oral19Weak(){
 const weak=oral19Data.filter(d=>oral19Scores[d.id]<2)
 return weak.length ? 'Cần ôn (0–1 điểm) · '+weak.map(d=>`<a href="#van-dap/${d.id}">${d.id}. ${d.title}</a>`).join(' · ') : 'Chưa có chuỗi nào ở mức 0–1.'
}
function oral19Status(id){
 return (oral19Scores[id]===undefined?'Chưa tự chấm':'Tự chấm '+oral19Scores[id]+'/3')+
 (oral19Warning?' · Lỗi đọc hoặc lưu. Điểm mới có thể chỉ còn trong tab này.':'')
}
function oral19Rate(id,value){
 if(!Number.isInteger(id)||id<1||id>oral19Data.length||![0,1,2,3].includes(value))return false
 oral19Scores[id]=value
 try{localStorage.setItem(oral19Key+"."+id,String(value));oral19Warning=false}
 catch{oral19Warning=true}
 $('oralWeak19').innerHTML=oral19Weak()
 $('oralStatus19').textContent=oral19Status(id)
 return !oral19Warning
}
function oral19(topic=0){
 const d=oral19Data[Number.isInteger(topic)&&topic>=0&&topic<24?topic:0]
 const levels=['Chưa nêu được khái niệm','Nêu đúng khái niệm','Giải thích được cả cơ chế','Giải được cả biến thể và phản ví dụ']
 const nav=oral19Groups.map((name,g)=>`<div><b>${name}</b><div class="oralLinks">${oral19Data.slice(g*6,g*6+6).map(x=>
  `<a href="#van-dap/${x.id}" ${x===d?'aria-current="page"':''} aria-label="${x.id}. ${x.title}">${x.id}</a>`).join('')}</div></div>`).join('')
 const sources=d.source.refs.map(([j,p])=>esc(files[j])+' · tr. '+esc(p)).join('<br>')
 screen(12,`<div class="oral19">
 <h1>Luyện vấn đáp</h1>
 <details class="card"><summary>Chọn chuỗi · ${d.id}/24</summary><div class="oralGroups">${nav}</div></details>
 <p id="oralWeak19">${oral19Weak()}</p>
 <article class="card"><div class="eyebrow">${d.category}</div>
 <h2>${d.id}. ${d.title}</h2><p>${d.opening}</p>
 <ol>${[d.why,d.changedAssumption,d.counterexample].map((q,i)=>`<li><b>${['Giải thích','Đổi giả thiết','Phản ví dụ'][i]}</b> · ${q}</li>`).join('')}</ol>
 ${d.hints.map((hint,i)=>`<details><summary>Gợi ý ${i+1}</summary><p>${hint}</p></details>`).join('')}
 <details><summary>Đáp án mẫu và ý bắt buộc</summary><p>${d.modelAnswer}</p>
 <ul>${d.requiredIdeas.map(x=>'<li>'+x+'</li>').join('')}</ul></details>
 <p><a href="${d.lesson}">Ôn bài · ${esc(d.source.title)}</a></p>
 <details><summary>Nguồn đối chiếu</summary><p>Trang gợi ý từ bài học, chưa xác minh trực tiếp với bản PDF lớp.</p><p>${sources}</p></details>
 <fieldset><legend>Tự chấm · Không tính vào điểm thi 70</legend>
 ${levels.map((label,i)=>`<label><input type="radio" name="oral19Score" value="${i}" onchange="oral19Rate(${d.id},${i})" ${oral19Scores[d.id]===i?'checked':''}> ${i} · ${label}</label>`).join('')}
 </fieldset><p role="status" id="oralStatus19">${oral19Status(d.id)}</p>
 <div class="oralLinks">${d.id>1?'<a href="#van-dap/'+(d.id-1)+'">Chuỗi trước</a>':''}
 <a href="#van-dap/${d.id%24+1}">${d.id===24?'Về chuỗi đầu':'Chuỗi tiếp'}</a></div>
 </article></div>`)
}
