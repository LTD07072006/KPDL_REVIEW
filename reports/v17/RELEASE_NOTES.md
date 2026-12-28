# INT3209 · V17 offline · 28/12/2026

Giải nén INT3209-KPDL-1000-v17.zip rồi mở index.html. Bản dựng từ 182a903e và các bản vá V16. Không thay tệp HTML gốc, không xuất bản.

| Hạng mục | V16 | V17 |
|---|---:|---:|
| Ngân hàng chính | 1.000 | 1.000 |
| Câu chính cần hình theo P04 | 13 | 13 |
| [Câu đọc hình luyện riêng](visual.md) | 0 | 24 |
| [Mô phỏng](sim.md) | 0 | 8 |
| [Mục lý thuyết và câu tự kiểm tra](RESEARCH.md) | 65 | 77 |
| Ví dụ tính toán | 50 | 59 |

P10 chờ danh sách ID được duyệt để thay trong kho chính. Năm ID S2 đã xử lý ở P08. Câu đọc hình dùng tuyến #doc-hinh/1 đến #doc-hinh/24. Mở #mo-phong để chọn thuật toán và dữ liệu. Cả hai mô-đun luyện riêng đều không ghi điểm thi.

P12 nối tiếp từng nhóm. Mã Lg.n là #ly-thuyet/g/n và Mg.n là #huong-dan/g/n. [Bảng nguồn và kỹ năng](RESEARCH.md) ghi 21 mục mới. Trang PDF chỉ là gợi ý theo chủ đề, chưa có bản gốc của lớp để xác minh. Chưa thử trình đọc màn hình thực tế.

Từ lời giải sai, chọn bài học hoặc tự kiểm tra rồi dùng nút trở lại câu sai trong bài. Có thể mở lại công thức hoặc cách suy luận của chính câu đó. 545 câu có thêm đường dẫn tới ví dụ tính toán. Quy tắc dựa trên nhóm và từ khóa, có thể dẫn tới kiến thức nền gần nhất. Kiểm tra tự động xác nhận đích tồn tại cho 1.000 ID. Chưa có người duyệt từng liên kết về mặt học thuật.

## Tái lập từ gốc repo

Dùng Python 3.11, Node, Playwright Python với Chromium và Chrome. Đường dẫn mặc định của kiểm thử tương thích cần cả hai bản dựng.

```powershell
python -B tools/build/build_v16.py
python -B tools/build/build_v17.py --zip ../INT3209-KPDL-1000-v17.zip
python -B tests/regression/links17.py
python -B tests/regression/ui.py dist-v17
python -B tests/regression/visual17.py
node tests/regression/sim17.cjs
python -B tests/regression/sim17.py
python -B tests/regression/exams.py dist-v17
```

- links17 kiểm tra 9 tệp ZIP, 8 trang phụ, dữ liệu V16, thứ tự 115 bài cũ, 9 kết quả tính mới, tìm có dấu, không dấu và tiếng Anh. Thử ba đường đi và về từ câu #361, giữ nguyên phiên khi mở hai mô-đun.
- ui duyệt 59 ví dụ, 77 bài, các lựa chọn tự kiểm tra và tiến độ sau khi tải lại ở 360 và 1280 px.
- visual17 kiểm tra 24 câu ở cả hai chiều rộng. sim17 kiểm tra 24 bộ dữ kiện, 77 bước ở 360 px và 314 tổ hợp tham số trong Node.
- [Hồi quy đề thi](EXAMS.md) chạy 330 đề thường và 330 đề nâng cao.

SHA-256 ZIP trên máy dựng `5D6289A171830ABDB24550E4E6209695A8DF063EF3E530F775140EB9E5B63C6C`.
