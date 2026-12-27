# INT3209 · Ôn thi Khai phá dữ liệu · Bản 14

## Mở trên máy

Giải nén toàn bộ ZIP rồi mở `index.html` bằng trình duyệt. Trang chính có 1.000 câu, phòng thi, giải thích và lịch sử. Website dùng HTML, CSS và JavaScript thuần. Không cần cài thư viện hay tạo cơ sở dữ liệu.

Để các liên kết về trang chủ hoạt động giống bản web, có thể mở terminal tại thư mục đã giải nén rồi chạy `python -m http.server 8000 --bind 127.0.0.1`. Trên Windows có thể thay `python` bằng `py`. Mở http://127.0.0.1:8000/ trong trình duyệt. Nhấn Ctrl+C để dừng.

## Đăng lên GitHub Pages

1. Tạo một kho GitHub rồi tải cả chín tệp HTML đã giải nén vào thư mục gốc của nhánh `main`. Giữ nguyên tên tệp và đặt chúng cạnh nhau.
2. Trong Settings → Pages, chọn Deploy from a branch, nhánh `main` và thư mục `/ (root)`. Lưu thiết lập.
3. Khi triển khai xong, mở địa chỉ hiển thị trong Pages và gửi cho người học.

## Cấu trúc mã nguồn

- `index.html` chứa phiên bản đã rà soát gồm 560 câu chọn một, 160 câu chọn nhiều và 280 bài điền số. CSS nằm trong thẻ `<style>`, dữ liệu và logic nằm trong thẻ `<script>`. Tìm `const [Q,T,S,files]` để đến ngân hàng câu hỏi, `function draw(` để xem cách tạo đề và `function grade(` để xem cách chấm.
- `dm01.html` là đề mô phỏng cố định.
- `ly-thuyet.html` là bộ 12 câu lý thuyết.
- `bo-10.html`, `bo-09.html`, `bo-08.html`, `bo-03.html`, `bo-02.html` và `bo-cu.html` là các phiên bản trước để xem lại bài cũ.

## Ôn tập lý thuyết

Mở tab **Ôn tập lý thuyết** để học theo 9 bài chính và hai chuyên đề. Mỗi mục có một câu tự kiểm tra, giải thích từng phương án và nguồn theo trang PDF. Có 65 câu riêng cho phần này, gồm 48 câu chọn một và 17 câu chọn nhiều. Đề thi và ngân hàng 1.000 câu giữ nguyên. Đây là tài liệu mô phỏng do người biên soạn tự xây dựng.

- Mục **Luyện đọc hình** gồm 39 ví dụ trực quan. Dùng các nút ở phía trên hình để so sánh các trường hợp nếu có. Khi trả lời, hãy dùng đúng giả thiết nêu trong câu hỏi.
- Mục **Tự kiểm tra** cho phép trả lời trước khi mở phần phân tích. Câu trả lời sai được lưu trong **Cần ôn lại** trên cùng trình duyệt. Khi trả lời đúng, câu đó rời danh sách.
- Mở `#ly-thuyet/6/2` sau địa chỉ trang để xem ví dụ cây quyết định. Mở `#ly-thuyet/1/1/figs` để xem toàn bộ hình. Tìm `const thBook`, `thFigs` và `function theory(` trong `index.html` để xem dữ liệu, hình SVG và mã của tab.
- Phần lý thuyết có dẫn trang của 24 PDF. Số trang được tính từ trang đầu tệp, có thể khác số in ở chân slide.

## Hướng dẫn bài tập

Mở tab Hướng dẫn bài tập để chọn một trong 9 dạng theo thứ tự của phần I trong đề cương. Mỗi ví dụ có công thức, lời giải từng bước, lưu ý và trang PDF để đối chiếu. Tìm bằng tên phép tính hoặc tên thuật toán. Bạn có thể thu gọn lời giải để tự làm trước. Ô tự luyện bên dưới dùng 78 câu có sẵn trong ngân hàng và chấm độc lập với phòng thi.

Phần sau dấu # trong đường dẫn có dạng `#huong-dan/8/3` để mở ví dụ thứ 3 của dạng 8. Dữ liệu của 50 ví dụ nằm ở `const manualData` trong `index.html`.

## Ôn theo chủ đề

- Chọn **Theo bài giảng** để ôn theo chín bài chính và hai chuyên đề bổ trợ. Phân lớp gồm cả phần đọc thêm và cây quyết định. Khoảng cách và độ tương tự cùng Phát hiện ngoại lai được tách riêng để tiện luyện. Mỗi câu chỉ được đếm một lần ở cách xem này.
- Chọn **Theo 24 PDF** để tìm các câu dẫn trang của một tài liệu cụ thể. Cùng một câu có thể tham chiếu nhiều tệp. Mục **Theo dạng kiến thức** vẫn có 16 nhóm để luyện từng dạng.
- Sau khi chấm, mỗi câu lý thuyết có phần suy luận và phân tích từng lựa chọn. Mỗi bài điền số có công thức hoặc quy tắc, từ ba đến sáu bước tính và kết quả. Trong mã nguồn, tìm `function solution(` để xem cách hiển thị.

## Thi thử

 Học sâu, Xử lý ngôn ngữ và Hệ gợi ý có 33 câu mỗi bài. Mỗi đề có tổng cộng 5–6 câu từ ba bài này. Đề thường rút từ 1.000 câu. Để luyện riêng câu 601–1000, chọn **400 câu nâng cao** rồi chọn **Thi thử nâng cao**. Mỗi đề có 40 câu lý thuyết và 15 bài điền số, tổng 70 điểm. Dữ liệu câu hỏi và đáp án nằm ngay trong mã nguồn để tự ôn. Tài liệu PDF gốc không cần thiết để chạy website và không nằm trong ZIP.

Tiến độ lưu trong trình duyệt theo địa chỉ web. Mở bản sao ở địa chỉ mới sẽ có lịch sử riêng. Gói này không kèm bài làm cá nhân hoặc thông tin đăng nhập.
