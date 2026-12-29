# P39 · Tương thích và chấm bài

**PASS** · Đã sửa phân phiên bản lịch ôn cho câu có khóa thay đổi. Kiểm tra lại thành công trên bản phát hành.

## Cách tái hiện

Từ thư mục gốc, chạy `python tests/regression/compat24.py` với Python 3.11, Playwright 1.64.1 và Chrome 159.0.8154.109. Có thể truyền đường dẫn ZIP V23 làm đối số đầu tiên. Mặc định dùng `../INT3209-KPDL-1000-v23.zip`. Không build lại hoặc sinh lại đề.

- Git gốc `e4e1dff3f19cfe455049a3724717963d769d5bff`, có thay đổi ngoài commit.
- SHA-256 HTML sau khi sửa là `b41e4a765493000d11626c4bd43c1180b789f7d3b4f0d44993d5be8fc6eb7da2`.
- SHA-256 kiểm thử là `2a9186e1794c1a61a35125832ed4011cae4fff8267cd6cdf3d97641e72724dab`.
- SHA-256 HTML của ZIP V23 là `107b0296c95b5f15261d9f043748485af91959c9f920fd92a9c3c2c3de4b06e2`.
- Chrome headless ngoại tuyến, chặn service worker, Playwright trả nội dung cục bộ tại `https://offline.invalid/KPDL_REVIEW/`. Múi giờ Asia/Ho_Chi_Minh, seed 3209 cho Math.random mỗi lần tải. Số câu bên dưới bằng ID + 1.

## Lỗi chuyển lịch ôn

Trên V23, trả lời đúng và nộp nhóm câu 1, 600, 601, 1.000 và 4. Mở lượt thứ hai cùng nhóm, điền đáp án, đánh dấu rồi lưu khi đang ở câu 601. Tải bản mới trên cùng origin. Câu 4 đổi khóa từ [1,2] sang [1,2,4] theo chỉ số lựa chọn gốc bắt đầu từ 0.
Trước khi sửa, ID 3 vẫn được xếp lịch theo lượt trả lời cũ. Sau khi đánh dấu phiên bản v24 cho câu chọn nhiều và câu mới, lịch chỉ còn các ID 0, 599, 600, 999. Sự kiện cũ được giữ làm lịch sử. Câu 4 cần trả lời lại. Lọc lịch và nhập JSON cùng dùng version18.


## Các ca đạt

| Phạm vi | Kết quả quan sát |
|---|---|
| Ngân hàng | 1.250 ID liên tục. Đối chiếu ID, lời dẫn, lựa chọn và khóa của 1.000 câu cũ với ZIP V23 cộng dữ liệu fifth.txt. |
| Chấm | Duyệt lần lượt ID 0–1249 qua grade trong Chrome. 700 chọn một, 200 chọn nhiều, 350 điền số. Đạt 12.250 lượt gồm khóa đúng, trống, thiếu hoặc thừa từng lựa chọn, chọn sai đơn, dấu chấm và phẩy, ±0,0005 được nhận, ±0,00051 bị loại, từ chối phân số và %. |
| Phản hồi | Đảo ngược thứ tự hiển thị, kiểm tra liên kết nút với chỉ số gốc, đối chiếu 5.200 ca sai với lựa chọn thừa hoặc thiếu và giải thích theo thứ tự hiển thị. 55 phép thử số có trường probe trả chẩn đoán công thức. |
| DM01–DM10 | Đối chiếu danh sách, thứ tự, lựa chọn và khóa với ZIP V23 cộng other.txt cho DM01 và fifth.txt cho DM02–10. Giữ thứ tự cũ, chèn lựa chọn thứ năm tại (chỉ số đề + chỉ số câu) mod 5, tính từ 0. Mỗi đề 55 ID riêng, trống 0 điểm, nhập đúng theo khóa tham chiếu đạt 70/70. |
| 360×800 và 1280×800 | Lọc 250 câu mới rồi tìm riêng #1001 và #1250. Dùng Enter và Space để mở, đánh dấu, trả lời, chấm và nộp. Tải lại giữ cờ, thứ tự, đáp án và kết quả. Không tràn ngang ở các màn hình đã kiểm. |
| Sao lưu và lịch | Xuất JSON thật, xóa localStorage trong context thử, nhập lại và tải lại được đúng hai sự kiện. Nhập lặp nhận diện hai bản trùng và khóa nút hợp nhất. Kiểm ngày đến hạn sau 1, 3, 7 ngày với ba sự kiện đúng độc lập. JSON lịch ôn không bao gồm phiên làm bài và cờ câu hỏi. |
| Ngoại tuyến | Cả 9 trang HTML mở được dưới đường dẫn con. Các liên kết HTML trong DOM lúc mở trỏ tới trang trong gói. Không có yêu cầu ngoài dự kiến hay lỗi JavaScript. Trang chủ không có mục vấn đáp hoặc hàm oral19. |

Phạm vi chấm kiểm tra hành vi theo khóa dữ liệu. Chưa xác minh học thuật độc lập cho 250 câu mới. Kiểm tra toàn ngân hàng gọi hàm trong trang, còn luồng bàn phím và sao lưu dùng giao diện thật. Không đo trùng ý hoặc mô phỏng rút đề.
