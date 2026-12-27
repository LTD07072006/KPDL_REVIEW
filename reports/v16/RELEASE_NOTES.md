# INT3209 · V16 thử nghiệm offline

Giải nén toàn bộ INT3209-KPDL-1000-v16.zip rồi mở index.html trong thư mục vừa giải nén. Trang ở gốc kho Git vẫn là V14. Chưa đăng bản mới lên mạng.

| Câu hiển thị | ID | Thay đổi |
|---|---|---|
| 288 | 287 | Phân biệt số chiều khác 0 với tổng tần suất từ |
| 467 | 466 | Tìm ε nguyên nhỏ nhất để DBSCAN gộp đủ 10 điểm |
| 558 | 557 | So bốn ánh xạ nhãn K-means |
| 721 | 720 | Tối đa hóa lift với số giỏ biên cố định |
| 919 | 918 | Tìm ngưỡng đảo chiều khoảng cách tiếp cận |

[Báo cáo QA](QA.md) · [Bản vá](../../patches/v16/manifest.json) · [Đối chiếu nguồn](RESEARCH.md)

## Tiến độ và quay lại V14

Trên cùng địa chỉ và hồ sơ trình duyệt, lần đầu V16 đọc int3209.quiz.dm07, sau đó lưu riêng ở int3209.quiz.v16. Bài cũ giữ điểm lịch sử, câu đổi nội dung trong phiên dở cần trả lời lại. Kết quả của câu không đổi được giữ. Mở file ở đường dẫn khác có thể dùng vùng lưu khác. Không có đồng bộ giữa máy hoặc giữa GitHub Pages và file cục bộ. Lý thuyết vẫn dùng int3209.theory.reader.14.

Để quay lại, mở bản gốc V14 ở vị trí cũ hoặc dựng vào thư mục riêng với --noop. V14 không nhập ngược bài làm mới của V16. Giữ nguyên thư mục cũ và dữ liệu trình duyệt.

## Tái tạo

Từ gốc repo với Python 3.11, Node, Playwright, Chrome và Chromium đã cài. Thư mục dist-v16 chỉ dành cho đầu ra. Chỉ phát hành 9 trang trong ZIP khi được cho phép. Không đẩy repo audit lên workflow hiện tại.

~~~sh
python tools/build/build_v16.py --zip ../INT3209-KPDL-1000-v16.zip
python tests/regression/test_p06.py
python tests/regression/test_p09_runtime.py
python tests/regression/exams.py dist-v16
python tests/regression/ui.py dist-v16
python tests/regression/test_package_v16.py
~~~

SHA-256 ZIP 777e186734cef2b3eccb5dafc0426fba12eb0e8d475177eb9ad595e8155a5a90 trên máy kiểm thử.
