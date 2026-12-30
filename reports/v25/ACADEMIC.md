# P40 · Đối chiếu 1.250 câu trước khi mở rộng V25

**ISSUES** ở bản gốc `9a37be6af801eb457de10df3547287c66643aac0`. Khóa của 1.250/1.250 câu khớp đối chiếu dưới các giả định ghi bên dưới. Phát hiện một dữ kiện bất khả thi và ba cách diễn đạt cần làm rõ. Đây là kiểm tra của công cụ và tác nhân, chưa có đánh giá độc lập của giảng viên.

SHA-256 mảng Q đầu vào là `432743c7aec9cbe0f94bc288c3ef7ff7e69bb6bad4b80a38f48ede8642824a56` theo JSON UTF-8, không ASCII hóa, dấu phân cách gọn. Giá trị trùng [snapshot P37](../v24/duplicates24.json). Số câu hiển thị bắt đầu từ 1, ID trong [audit.json](audit.json) bắt đầu từ 0.

## Sau hiệu chỉnh V25.2

Đã sửa cả bốn câu trong [bước dựng V25](../../tools/build/v25.py), giữ nguyên khóa. Chạy lại trên 1.250 câu đầu cho SHA-256 `ff31cb44e0de5bf684fdf804d8873fec7695fa0d6de63647660a94c26773be6f`. Tệp audit.json đi kèm phản ánh lượt chạy sau chỉnh sửa. Số lượt khớp và các giới hạn nguồn giữ nguyên.

## Cách kiểm

Chạy `python -B tools/audit/academic25.py` ở thư mục gốc sau build, với PyMuPDF và các PDF gốc ở `../Tai-lieu-KPDL`. [Mã kiểm](../../tools/audit/academic25.py) đọc 1.250 phần tử đầu, kiểm ID tăng liên tục, bỏ qua câu bổ sung sau mốc đó. Từng bản ghi ghi phương pháp, khóa đối chứng trước khi tráo, kết quả khớp, chỉ số tài liệu hiện có, chỉ số tài liệu thiếu và tối đa năm từ chung với trang dẫn. Đối chiếu số với sai số tuyệt đối 10⁻⁹ và tương đối 10⁻¹⁰. Dừng nếu khóa khác.

| Phương pháp | Số câu | Bằng chứng |
|---|---:|---|
| P01 | 559 | So lại lời dẫn, phương án gốc, bảng và hình với [V14](../../audits/v15/base/bank.json) trước khi dùng [khóa giải cũ](../../audits/v15/QUESTION_ISSUES.json). |
| P01+E | 159 | Như P01 cho A–D, kiểm riêng quyết định chọn E, lưu ý yêu cầu chọn sai. |
| P02 | 277 | Dữ kiện trùng bản trước. Đối chiếu kết quả chưa làm tròn từ [lượt giải mù P02](../../audits/v15/numeric/blind.jsonl), không thực thi chuỗi công thức. |
| review25 | 182 | Đối chiếu phương án của #288, #558 và 180 câu lựa chọn bổ sung. Với câu hình dùng bảng số tương đương, chưa kiểm từng nét SVG. |
| solve25 | 73 | Tính lại #467, #721, #919 cùng toàn bộ 35 cặp #1111–1180. Có tìm kiếm trực tiếp trên miền rời rạc, như tìm ε nối các lõi và phủ mọi điểm ở #467, kiểm tra AUC có hòa và duyệt bề rộng ảnh nhỏ nhất. |

Các khóa mới là bộ đối chứng tĩnh theo bản đã đọc, cần duyệt lại nếu sửa dữ kiện. Không coi việc chạy lại cùng khóa là một lượt giải mù khác. Kiểm tra có giải thích cho từng lựa chọn và có bước giải số không chứng minh nội dung mỗi dòng đều đúng. Trong ngân hàng đầu vào, 59/70 câu số mới chỉ có một phần tử trong mảng bước giải. Nên tách biến đổi trung gian ở các bài ngược. 140 câu chọn một mới có chu kỳ A–D–C–B theo từng dải trước khi tráo, cần duy trì tráo khi luyện và thi.

## Phát hiện tại bản gốc

| Câu | Trang PDF đã xem | Phân tích và hướng sửa |
|---|---|---|
| #1006 | 04-data-classification, 55–58 | Với 99 mẫu đồng trọng số, Gini = 1 − Σnᵢ²/99². Gini đúng 0,4 đòi Σnᵢ² = 5.880,6, không nguyên. Phép nhân 0,99 × 0,4 = 0,396 đúng dưới giả định đề cho. Dùng hai nhánh có **tổng trọng số** 1 và 99 thay cho số mẫu, hoặc ghi rõ phép xấp xỉ. |
| #184 | 5. Phan cum (1), 38–43 | Điểm 4 hòa và vào cụm 1, nên cụm thực là {0,2,4}, tâm 2. E chỉ đúng khi giả định cụm khác {0,2}. Viết rõ “Nếu thay quy tắc để 4 về cụm thứ hai, tâm mới của cụm thứ nhất bằng 1”. |
| #1036 | 4. Luat ket hop (1), 13–15 | BC chứa ít nhất 12 giỏ vì mọi giỏ có ABC đều chứa BC. D dễ hiểu nhầm thành khẳng định BC thiếu hỗ trợ. Đề nghị “BC đạt ngưỡng nên không thể tỉa ABC dựa trên BC”. |
| #1072 | 07-data-clustering, 106–109 | Trang 108 yêu cầu q trong lân cận của p và p là lõi. “Nằm sát” không xác định ngưỡng. Thay bằng “q là điểm biên thỏa d(p,q) ≤ ε”. |

Bốn ID cần tránh khi tuyển bộ trọng tâm trước khi làm rõ là 183, 1005, 1035 và 1071. Không cần đổi khóa khi sửa theo các gợi ý trên.

## Phạm vi nguồn

Đã kiểm tra biên trang và trích chữ ở 870 trang PDF phân biệt. Mỗi câu có ít nhất một tài liệu tại máy. Thiếu tệp phụ `3. data-understanding.pdf` cho #1–4 và `02-classification-decisiontree-202009.pdf` cho #109–114, #116, #336, #578, #731–735. Không tự đánh đồng với các tệp tên gần giống.

Có 244 câu không tìm thấy từ chung sau lọc giữa đề cùng lựa chọn và chữ trích ở trang nguồn. Khác ngôn ngữ hoặc chữ nằm trong ảnh có thể gây ra điều này. Ngược lại, trùng từ không chứng minh nguồn xác nhận đáp án. Chỉ dùng trường `shared` để xếp hàng kiểm thủ công. Chưa OCR toàn bộ ảnh, chưa xác nhận từng dẫn chiếu hay chứng thực độ khó bằng kết quả thi thực.
