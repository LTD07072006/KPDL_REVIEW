# V20 · Kiểm lại S0 mất điểm giữa hai tab

**PASS** trong các tình huống dưới đây. Đối chiếu nguồn có lỗi `28057e40be8db975f13f7e7788d0eeafd7dfbbf9` trong review.md với bản sửa `c17ebe87674ca22ada236d2d4c0e2cea45c11cdc` bằng git diff. Bản sửa lưu điểm theo từng ID và kiểm tra dữ liệu DM02 trước khi ghi. Xác nhận index chứa mã oral.js và fixed.js của bản sửa.

Dùng Playwright Python với Chrome 159.0.8154.109 ngoại tuyến, mở trực tiếp `dist-v20/index.html` có sẵn (SHA-256 `ace747328d6302cb167db7bb55a5cd1a05203ba42a8cd4462eb27fef0f87cfc6`). Mỗi lượt dùng một hồ sơ tạm mới, mở cả hai tab trước khi thao tác.

| Thứ tự chấm 1 điểm | Kết quả khi tải lại cả hai tab |
|---|---|
| #van-dap/7 rồi #van-dap/10 | PASS · Cả hai hiện “Tự chấm 1/3”, danh sách yếu có 2 chuỗi |
| #van-dap/10 rồi #van-dap/7 | PASS · Cả hai hiện “Tự chấm 1/3”, danh sách yếu có 2 chuỗi |

Cả hai lượt đều thấy hai khóa `int3209.oral19.v1.7` và `int3209.oral19.v1.10` cùng mang giá trị 1.

**PASS · DM02.** Mỗi lượt mở #dm02 ở cả hai tab, nhập 42 ở tab đầu rồi 17 ở tab còn lại và bấm Đánh dấu ở tab này. Tab sau cảnh báo không lưu được, giữ 17 trên màn hình. Khi tải lại cả hai, câu đầu đều có 42 và chưa đánh dấu. Hai bản nháp không tự hợp nhất.

Phạm vi là các thao tác lần lượt giữa hai tab. Không kiểm tra ghi đồng thời ở cùng thời điểm hoặc chạy lại bản cũ. Không build hay triển khai.
