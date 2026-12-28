# INT3209 · V20 · Bản thử offline

| Trạng thái | Phiên bản | Bằng chứng |
|---|---|---|
| Đã dựng | V19 và V20 từ c17ebe87674ca22ada236d2d4c0e2cea45c11cdc | [Bộ dựng](../../tools/build/build_v20.py) |
| Kiểm thử | V20, gồm tính năng V19 | [Nhật ký bản sạch](clean-run.txt) · [Đề ngẫu nhiên](EXAMS.md) · [Giao diện](QA.md) |
| Phát hành công khai | Chưa công bố V19/V20 | Lần triển khai trước là V18 tại 455a207. Không thay đổi workflow hay nhánh trên GitHub trong đợt này. |

Tệp INT3209-KPDL-1000-v20.zip có SHA-256 `94e1883c298be9517cede0def83a2d219bfdb08425aba19c903b460bafceb64d`. Gói chỉ chứa 9 trang HTML. Hướng dẫn và báo cáo được lưu ngoài ZIP.

## Cách sử dụng

1. Giải nén toàn bộ vào thư mục riêng rồi mở index.html bằng Chrome. Giữ các trang phụ cùng thư mục. Có thể ngắt mạng.
2. Chọn **Phòng thi → DM02** để làm thử. Đề cố định mặc định ẩn lời giải tới khi nộp. Chọn **Chuyển sang luyện tập** để chấm từng câu. Lựa chọn này giữ đến khi làm lại. Đánh dấu câu khó và dùng bảng số để quay lại. Làm lại sẽ xóa lượt hiện tại của đúng mã đề sau khi xác nhận.
3. Mở **Luyện vấn đáp** từ trang chủ hoặc Phòng thi. Mở từng gợi ý, đối chiếu đáp án mẫu, chọn mức 0–3. Mức 0 và 1 vào danh sách cần ôn. Có thể mở bài học rồi dùng liên kết trở lại. Điểm tự chấm tách khỏi điểm thi.
4. Các mục **Đọc hình**, **Mô phỏng**, **Lịch ôn**, **Thẻ học** nằm trong **Công cụ ôn tập**. Tab Ngân hàng, Phòng thi và Lịch sử vẫn dùng được cho các lượt ngẫu nhiên.

## Nội dung và phạm vi

- [P16](fixed.md) có 10 đề với 55 câu, tổng 70 điểm mỗi đề. DM02–DM10 dùng 495 ID khác nhau của V18. Mỗi đề 15 câu số, 32 chọn một, 8 chọn nhiều, 5–6 câu thuộc ba nhóm cuối. Không dùng số bước như thước đo đã hiệu chuẩn về độ khó.
- DM01 gốc giữ 9 câu thuộc ba nhóm cuối, 8 câu phủ định và cách xáo lựa chọn cũ ở dm01.html. Mục DM01 trong Phòng thi có thứ tự riêng cố định. V20 chỉ đổi đích quay về thư mục thành index.html trên các trang cũ để hoạt động khi mở tệp.
- [P17](oral.md) có 24 chuỗi, mỗi nhóm 6 chuỗi. Ví dụ K-means có hai nghiệm ổn định khác SSE. CNN nêu rõ tham số chệch. [Nguồn](RESEARCH.md) và liên kết bài học hỗ trợ đối chiếu. Chưa xác minh từng trang PDF gốc của lớp.
- [P18](independent.md) phát hiện lỗi thiếu chú thích bảng và nút Back trên V18. V20 thêm chú thích, vùng cuộn, ký hiệu đúng/sai, khôi phục focus và đường dẫn theo từng màn hình. Chưa đánh giá đủ WCAG hoặc thiết bị đọc màn hình thực.
- [Phản biện P19](review.md) ghi nhận mất điểm vấn đáp khi hai tab lưu các chuỗi khác nhau trên 28057e4. Bản c17ebe8 ghi từng chuỗi riêng và cảnh báo nếu bản nháp đề cố định đã thay đổi ở tab khác. Hai lần chấm cùng một chuỗi dùng giá trị lưu cuối. Nên dùng một tab cho mỗi mã đề.

## Nâng cấp và quay lại

Trước khi đổi phiên bản, vào Lịch ôn và xuất JSON. Giữ thư mục cũ và hồ sơ trình duyệt. V20 dùng lại các khóa ghi bài ngẫu nhiên, lý thuyết và lịch ôn V18. Đề cố định lưu riêng theo mã int3209.fixed19.DMxx và điểm vấn đáp theo int3209.oral19.v1.ID. Các khóa mới không nằm trong JSON lịch ôn. Đề cố định không tự ghi vào lịch sử bài ngẫu nhiên. Trình duyệt có thể tách bộ nhớ theo đường dẫn file hoặc từ chối ghi. Khi có cảnh báo, giữ tab đang làm, kiểm tra tab khác và không coi bản nháp là đã được sao lưu.

Để quay lại, mở bản V18 cũ hoặc phục hồi 9 trang từ dist-v18 của 455a207 tại cùng địa chỉ thử. Không xóa bộ nhớ. Mở lại câu đang làm, kiểm tra câu đánh dấu, nội dung đã nhập và thẻ đã lưu. V18 bỏ qua các khóa mới. Lần nâng cấp sau V20 đọc lại chúng. Đã thử vòng V18 → V20 → V18 → V20 với dữ liệu giả trên cùng nguồn HTTP mô phỏng. Chưa thử đổi máy hoặc rollback trên máy chủ thật.

## Tái lập

Cần Python 3.11, Node, Playwright Python, Chrome, Chromium và PyMuPDF. Từ thư mục repo, chạy lần lượt

    python -B tools/build/build_v20.py --zip ../INT3209-KPDL-1000-v20.zip
    python -B tests/regression/clean20.py

Bài kiểm tra thứ hai đọc HEAD qua git archive, dựng lại ZIP ở thư mục tạm rồi so sánh từng byte trước khi chạy các ca Node, P09, P18 và P19. Để tái lập đúng SHA thử nghiệm, dùng bản sao c17ebe8. Mã tạo đề được giữ ở tools/build/fixed19.cjs. Bộ dựng dùng danh sách đã chốt trong content/fixed/sets.js để tránh xáo đề khi người học tải lại.
