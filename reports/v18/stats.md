# P13 · Thống kê và buổi luyện cá nhân

**PASS** trong phạm vi kiểm thử Node. Nền V17 `35225c647696cec66a55331624699237e0d4e4d1`. Các tệp V18 được kiểm tra trong thư mục làm việc, chưa tạo commit.

Chạy `node tests/regression/stats18.cjs` từ gốc dự án. Bài thử nạp 1.000 câu và 16 nhóm từ `dist-v17/index.html`, chạy `content/study/stats.js` bằng Node VM, giả lập lịch đến hạn, nhật ký, màn hình và hàm bắt đầu luyện. Đối chiếu bằng tay các giá trị kỳ vọng dưới đây với kết quả tính, nội dung HTML và lệnh của nút luyện.

| Hồ sơ | Kết quả kỳ vọng đã đối chiếu | Kết quả |
| --- | --- | --- |
| Người mới | 0/0, chưa đủ dữ liệu. Có 3 câu mới và 12 câu mới bù, tổng cộng 15 kỹ năng | PASS |
| Làm lại một câu | Sai 2 lần rồi đúng 10 lần. Đúng lần đầu 0/1, làm lại đúng 10/11, 1 câu sai lặp, 12 giây, 1 lượt xem lời giải | PASS |
| Chỉ học Bài 2 | Câu #1–#5 sai, #6 đúng, mỗi câu 1 điểm. Điểm 1/6, tỷ lệ 17%. Dù lịch lặp ID, vẫn đủ 5 câu cần ôn, 3 câu mới và 7 câu thuộc kỹ năng yếu không trùng | PASS |
| Bỏ trống | Để trống 2 câu rồi làm đúng lại một câu. Đúng lần đầu 0/0, 0 lượt sai, 2 lượt trống, 0/2 điểm, không gán kỹ năng yếu | PASS |

Các mẫu bổ sung kiểm tra tách thi, luyện, tự kiểm tra và thẻ, loại phiên bản hết hiệu lực, giữ dữ liệu cũ ngoài mẫu thống kê, tính 2 điểm cho câu số, bù đủ khi đã gặp cả ngân hàng. Mỗi lần chạy đối chiếu 15 ID duy nhất với danh sách thật truyền vào `start` và cờ thi bằng `false`. Mô-đun không gọi hàm rút đề thi và không sửa nhật ký.

## Quy ước

Trong mỗi chế độ, dùng lượt sớm nhất của mỗi câu phiên bản hiện hành. Lượt đầu bỏ trống tính 0 điểm nhưng không vào mẫu tính tỷ lệ, kể cả khi về sau trả lời đúng. Hiện tỷ lệ từ 3 câu có trả lời lần đầu. Gợi ý luyện dùng chung lượt đầu giữa thi và luyện, ưu tiên kỹ năng dưới 70% đúng với cùng ngưỡng mẫu. Hai ngưỡng này là lựa chọn triển khai. Lịch cung cấp danh sách cần ôn. Bù bằng câu cần ôn còn lại, câu mới xen kẽ kỹ năng, rồi câu cũ lâu chưa làm. Giữ câu vừa sai ngoài danh sách khi chưa đến hạn làm lại.

**ISSUES** không ghi nhận trong bài thử. **BLOCKED** không có. Kiểm thử này không xác nhận giao diện trình duyệt, cách ghi sự kiện, đồng hồ hoặc lịch thật. Các phần đó thuộc kiểm thử tích hợp V18.
