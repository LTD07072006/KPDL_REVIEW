# P11 · Mô phỏng theo bước

PASS trong phạm vi mô-đun, nền 182a903e082e8129ecbfd46f23faa435e93845dd.

Hàm `sim17()` gọi `screen(7, html)`. Mỗi lần mở tạo trạng thái cục bộ. Đổi mô hình, dữ kiện hoặc tham số sẽ bỏ dự đoán và tính lại toàn bộ bước từ dữ kiện mới. Đặt lại giữ tham số. Mã không đọc hay ghi điểm thi, lịch sử hoặc bộ nhớ trình duyệt. Dữ liệu nằm riêng trong `content/sim/sim.js`, CSS giới hạn trong `#sim17`.

## Đối chiếu tính tay theo thứ tự ba bộ dữ kiện mặc định

| Mô phỏng | Kết quả 1 / 2 / 3 | Biên và quy ước |
|---|---|---|
| K-means | SSE cuối 4 / 2 / 2, mỗi cụm 1 có 2 điểm | Hòa về cụm 1. Chọn hai tâm trùng để thử giữ nguyên tâm rỗng. |
| DBSCAN | 1 / 2 / 0 cụm | Tính cả chính điểm. Với ε = 3 và MinPts = 4, x = 6 trong bộ hai thuộc cụm gặp trước. |
| Cây quyết định | IG 0,971 / 0,02 / 0 bit, giảm Gini 0,48 / 0,0133 / 0 | Xét một phép chia. Đổi dấu làm x = 3 đổi nhánh, tính lại đa số, hòa chọn A. |
| Phân cấp | Single gộp cuối ở 6 / 2 / 5 | Cắt tại 2 còn 2 / 1 / 3 cụm. Bộ một có complete = 9 và average = 7,5 ở lần gộp cuối. |
| KNN | A / B / B | Ưu tiên x nhỏ khi hòa khoảng cách. Hòa phiếu chọn láng giềng đầu. |
| Apriori | 3 / 3 / 0 cặp | Hỗ trợ tối thiểu 2/4, bộ hai giữ cả ABC. |
| ROC | AUC 1 / 0,875 / 0 | Cập nhật đồng thời điểm bằng nhau. Tại 5 có 1 / 1 / 2 dương tính giả. |
| CNN | 0 / 0 / 5 | Tương quan chéo 2 × 2, ReLU rồi max pooling toàn bộ đầu ra. |

## Kiểm tra từ thư mục gốc

- `node tests/regression/sim17.cjs` kiểm tra 24 ca chuẩn và kiểm tra tính hợp lệ của đáp án, số hiển thị trong 314 tổ hợp tham số. Các tổ hợp ngoài ca chuẩn chưa đối chiếu số độc lập toàn bộ.
- `python tests/regression/sim17.py` dùng Playwright Chromium ở 360 × 800, trực tiếp trên dist-v17/index.html. Qua 24 bộ, 77 bước. Có kiểm tra khóa Tiến khi chưa dự đoán, Lùi, đổi tham số, Đặt lại, không tràn ngang tài liệu và không có lỗi trang. Bảng rộng cho phép cuộn bên trong.
- Xem RELEASE_NOTES.md cho kiểm tra điều hướng và hồi quy tích hợp.
