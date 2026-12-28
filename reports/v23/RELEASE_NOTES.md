# INT3209 V23 · Từ lỗi sai tới bài ôn

Mở index.html, chọn **Sổ lỗi sai**. Ba đường dẫn trong ứng dụng là `#loi-sai`, `#ky-nang` và `#cap-toc`. Bản này bỏ chức năng vấn đáp khỏi chín trang phát hành, giữ nguyên mã các bản lịch sử và không xóa dữ liệu cũ của người học.

## P26 · Mỗi lỗi dẫn tới một hành động

1. Làm một câu trong ngân hàng hoặc nộp đề. Câu trống được tách khỏi câu trả lời sai. Khi nộp, xem tối đa ba kỹ năng mất nhiều điểm do trả lời sai.
2. Mở phần phân tích. Câu chọn một và chọn nhiều đối chiếu nội dung phương án gốc kể cả khi thứ tự hiển thị thay đổi. Đọc phần giải thích ứng với từng ý thừa và thiếu. Với câu phủ định, kiểm tra lại yêu cầu.
3. Với 280 câu nhập số trong ngân hàng, 295 mẫu sai được đối chiếu sau khi chấm đúng sai. Ví dụ #361 có kết quả 9,5 khi coi bốn mức thời gian có trọng số như nhau. Nếu số nhập không khớp, hệ thống có thể nhắc kiểm tra dấu hoặc thang phần trăm, hoặc nói rõ chưa biết bước sai. Một giá trị trùng phép tính chưa chứng minh người học đã làm theo cách đó.
4. Tự chọn hoặc đổi nguyên nhân. Nhãn và gợi ý sửa tách khỏi giả thuyết máy. Trong sổ, lọc theo nguyên nhân, câu sai nhiều lần, câu đã sửa, bỏ trống và nguồn đề. Chọn Cập nhật để áp dụng nhãn vừa sửa. Thử làm một câu khác cùng kỹ năng, ưu tiên câu chưa gặp và tránh dùng lại cùng dữ kiện khi có lựa chọn.
5. Với bài luyện từng bước, nhập sai định dạng chưa tính là sai kiến thức. Khi sai giá trị, hệ thống gợi ý kiểm tra bước trước, dấu, thang đo hoặc phép tính dễ nhầm như support và confidence. Xem lại lần nhập sai đầu tiên bằng cách mở bước đã hoàn thành. Phần này lưu theo tab, tách khỏi nhật ký ngân hàng.

Sổ lưu lỗi gần nhất theo từng câu ngân hàng cùng số lượt trả lời sai trong lịch sử. Câu trả lời đúng sau đó ghi nhận đã sửa, không đồng nghĩa thành thạo. Lượt cũ không có đáp án chi tiết không được gán nguyên nhân. Với DM01–DM10 tích hợp, chỉ lưu lần nộp gần nhất từ V23 cho từng đề. DM01 có ngân hàng riêng nên không dùng mẫu sai theo ID của 1.000 câu. Các trang bộ đề HTML độc lập không gửi dữ liệu vào sổ. Nhãn theo câu, chi tiết đáp án và lịch cấp tốc dùng bộ nhớ cục bộ tách khỏi JSON lịch ôn V18. Nếu không lưu được, giữ tab đang mở.

## P27 · Ôn cấp tốc

Chọn 1, 3 hoặc 7 ngày và tự chọn ngày học. Mỗi ngày có lần lượt 18, 16 hoặc 12 câu trong hai lượt luyện, cùng phần tự nhớ và sửa lỗi. Lịch ưu tiên câu sai, kỹ năng cần củng cố và xen kẽ các chủ đề. Lịch nhiều ngày có câu lặp sau 1 hoặc 3 ngày khi đủ dữ liệu. Đánh dấu từng mục bằng tay. Muốn cập nhật theo lỗi mới, chọn lập lại lịch và xác nhận.

## P28 · Đọc kết quả

57 nhóm kỹ năng theo liên kết lý thuyết của 1.000 câu, có chỉnh riêng một số bài số. Dùng lần độc lập đầu tiên của mỗi câu trong ngân hàng. Câu số cùng nhóm dữ kiện trong một kỹ năng chỉ tính một mẫu. Không gộp điểm đề cố định, thẻ, tự kiểm tra lý thuyết hoặc bài có gợi ý trong Ôn trọng tâm. Mẫu dưới 3 chưa xếp mức. Từ 3 mẫu, ngưỡng gợi ý là 60% và 80%. Mức vững cần ít nhất 5 mẫu trên ít nhất 2 ngày. Tỷ lệ mô tả kết quả lần đầu, có thể không tăng khi làm lại cùng câu. Số câu còn sai phản ánh kết quả sau đó. Kỹ năng ít dữ kiện có thể không có đủ mẫu. Nhóm kỹ năng và ngưỡng là lựa chọn thiết kế, chưa được hiệu chỉnh bằng kết quả thi.

## P29 · Tái lập

```powershell
python -B tools/build/build_v23.py --zip ../INT3209-KPDL-1000-v23.zip
node tests/regression/review23.cjs
node tests/regression/numeric23.cjs dist-v23
node tests/regression/sprint23.cjs
python -B tests/regression/review23.py
python -B tests/regression/academic23.py dist-v23 --pdf
```

Bỏ cờ --pdf khi không có thư mục tài liệu cục bộ. Xem [báo cáo học thuật](ACADEMIC.md), [cơ sở nghiên cứu](RESEARCH.md), [kiểm thử đề](EXAMS.md) và [phân bố ngân hàng](DISTRIBUTION.md). Kiểm tra cấu trúc toàn bộ và kiểm định học thuật theo mẫu là hai phạm vi riêng. Không suy rộng kết quả mẫu thành bảo đảm mọi đáp án đều đúng.
