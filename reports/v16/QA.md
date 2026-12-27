# P09 · Kết quả bản chạy cục bộ

SHA-256 index.html V16 `8f9079892ddbb53f66a138f8760324f565b0ec16bd485d392eb886054edfb743`. Mốc trước audit 7d2a7cc5e66540bbf6d6441572f33400f5300b91.

| Nhóm | Kết quả | Bằng chứng |
|---|---|---|
| P05 | PASS | 1.000 ID khớp báo cáo, 5 phát hiện S2 ở 5 ID |
| P06 | PASS | Build không vá khớp byte, vá hai lần giống nhau, từ chối bản ghi cũ bị đổi, quay lại V14 |
| Phiên V14 | PASS | Cùng origin giả lập. Phiên dở, bài nộp, thiếu trường, chọn nhiều đảo thứ tự, số thập phân và danh sách sai. Giữ điểm cũ, làm lại câu đã đổi. Khóa dm07 không thay đổi |
| V14 và bản vá | PASS có giới hạn | 280 kết quả gốc, 280 khóa thay giả lập bị phát hiện. Đối chiếu lại 5 câu mới bằng phép tính riêng trong test_p09_runtime.py |
| Ma trận | PASS | [Phân bố](DISTRIBUTION.md). Kiểm tra tất cả ID, nhóm, bảng, dữ liệu hình và nguồn giữ nguyên. Trang nằm trong giới hạn khai báo theo P04 |
| Rút đề | PASS | [660 đề](EXAMS.md) gồm 7 cặp số liền nhau và 1 bài đơn, 32 chọn một và 8 chọn nhiều. Đủ 55 ID, 70 điểm, 16 nhóm và 5–6 câu ba nhóm cuối |
| Trình duyệt | PASS | [Hai kích thước](UI.md), 9 trang, 50 ví dụ và 65 câu riêng. Chromium trên máy tính với khung nhìn mô phỏng điện thoại |
| Đóng gói | PASS | CRC và nội dung 9 tệp HTML khớp bản dựng |
| Nguồn lớp | BLOCKED | 0/24 PDF đối chiếu trực tiếp. Xem [nguồn bổ sung](RESEARCH.md) |

## Giới hạn

Chưa xác nhận S0/S1 trong phạm vi thử. Không dùng dữ liệu cá nhân. Chưa thử Safari, Firefox hay điện thoại thật. Lượt phản biện đầu tiên của 466 và 918 thiếu bảng. Sau đó đã kiểm tra lại bằng bảng và phép tính trong mã kiểm thử. Không tính hai lượt đó là phản biện mù đầy đủ. Đã sửa lỗi liệt kê các lõi DBSCAN trong ghi chú nghiên cứu. Các bản vá giữ nguyên g, kể cả cặp 466/467, 720/721 và nhóm 918/919/920. Câu 918 vẫn gần 904 về công thức nhưng yêu cầu tìm ngưỡng nghiêm thay cho việc tính hai giá trị.
