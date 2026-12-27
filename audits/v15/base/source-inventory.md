# P00 · Kiểm kê mã nguồn và nguồn học

Đã đọc 16/16 blob Git tại `aa7b1ecd46e218893eb38379b3ba5e53b6093a67` trên nhánh `main` của `LTD07072006/KPDL_REVIEW`. Chọn `index.html` tại gốc kho Git. Không có `dist/`, trình đóng gói hay máy chủ ứng dụng. Các tệp HTML ở thư mục cha là bản giải nén cũ. Hai tài liệu bàn giao nằm trong `docs/` và được bổ sung sau mốc này.

## Đối chiếu từng tệp

Kích thước và SHA-256 rút gọn tính trên blob Git, không phụ thuộc CRLF của checkout. So bằng byte với từng mục cùng đường dẫn trong `INT3209-KPDL-1000-v14.zip` sau khi chuẩn hóa CRLF thành LF.

| Đường dẫn | Byte | SHA-256 đầu | So ZIP | Vai trò |
|---|---:|---|---|---|
| `.github/workflows/pages.yml` | 583 | cbe09b17e9e12371 | Ngoài ZIP | Xuất bản GitHub Pages |
| `.gitignore` | 47 | aa762ef0ec9c9d28 | Ngoài ZIP | Loại ZIP và thư mục tạm |
| `.nojekyll` | 0 | e3b0c44298fc1c14 | Ngoài ZIP | Bỏ Jekyll |
| `.vercelignore` | 69 | ca11b81db7573d1a | Ngoài ZIP | Loại tệp khi triển khai Vercel |
| `README-deploy.md` | 362 | 41ff94433253849a | Ngoài ZIP | Hướng dẫn triển khai |
| `README.md` | 5359 | 54d340439f9cddce | Khớp | Tài liệu V14 |
| `bo-02.html` | 234212 | fb2efe9c94f43173 | Khớp | Kho câu hỏi cũ |
| `bo-03.html` | 463330 | 40eafefe32c3992d | Khớp | Kho câu hỏi cũ |
| `bo-08.html` | 703507 | 2cbc0c4c30f130d1 | Khớp | Kho câu hỏi cũ |
| `bo-09.html` | 722080 | 936c6c32ef620436 | Khớp | Kho câu hỏi cũ |
| `bo-10.html` | 737641 | 15cde3216f0b4215 | Khớp | Kho câu hỏi cũ |
| `bo-cu.html` | 238312 | 2a90a52ed2a4258f | Khớp | Kho câu hỏi cũ |
| `dm01.html` | 71341 | 8dbce22377518562 | Khớp | Đề mô phỏng cố định |
| `index.html` | 1776857 | 0642f772063ecc53 | Khác | Ứng dụng chính |
| `ly-thuyet.html` | 32420 | 0d59bbf483495898 | Khớp | Bộ lý thuyết cũ |
| `vercel.json` | 53 | e17f406b397403bc | Ngoài ZIP | cleanUrls bật, trailingSlash tắt |

## Chín trang độc lập

Mỗi trang có một khối CSS và một script nội tuyến. Đã chạy Node `--check` trên cả 9 script, không thực thi dữ liệu. Kiểm tra đích các thuộc tính href/src tương đối viết trực tiếp trong nguồn. Bộ đếm CSS đếm số lần xuất hiện @media, không đo mức đáp ứng thực tế.

| Trang | Số câu | Khóa lưu chính | @media | Liên kết nội bộ riêng biệt |
|---|---:|---|---:|---:|
| `bo-02.html` | 500 | `int3209.quiz.v2` | 2 | 4 |
| `bo-03.html` | 600 | `int3209.quiz.dm03` | 5 | 5 |
| `bo-08.html` | 1000 | `int3209.quiz.dm04` | 5 | 6 |
| `bo-09.html` | 1000 | `int3209.quiz.dm05` | 5 | 6 |
| `bo-10.html` | 1000 | `int3209.quiz.dm06` | 5 | 7 |
| `bo-cu.html` | 500 | `int3209.quiz.v1` | 2 | 1 |
| `dm01.html` | 55 | `int3209.dm01.1` | 5 | 1 |
| `index.html` | 1000 | `int3209.quiz.dm07` | 11 | 8 |
| `ly-thuyet.html` | 12 | `int3209.slides12.1` | 3 | 1 |

## Phạm vi thay đổi và nguồn gốc ID

- ZIP chứa 10 mục. Sau chuẩn hóa xuống dòng, 9 mục khớp. Chỉ `index.html` khác ở dòng 130 (CSS) và 510 (học liệu). Giải mã hai bản cho thấy `Q,T,S,files`, `manualData`, `thBook` bằng nhau. Trong `thFigs` chỉ mục 1.2 thay đổi. Sơ đồ CRISP-DM hiện có nhãn tiếng Việt, không có nhãn tiếng Anh. Dùng bản Git để giữ sơ đồ này.
- So 1.000 cặp cùng vị trí trong `bo-09.html` và `bo-10.html` bằng so sánh toàn bộ đối tượng. Đúng 90 ID khác nhau. Tập này khớp cả danh sách reset dòng 158 lẫn các giá trị `g` bắt đầu bằng `v10-` của bản hiện tại. Có 54 ID dưới 600 và 36 ID từ 600, gồm 51 chọn một, 15 chọn nhiều, 24 điền số. Đối chiếu `id,t,g` giữa V10 và bản hiện tại khớp 1.000/1.000. Không dùng khóa cũ để suy ra đáp án đúng. Trường `a` đã đổi ở câu hiển thị 261 và 295.
- Mốc V14 trên chatgpt.site được ghi trong tài liệu cũ. Bản Git có workflow Pages và cấu hình Vercel. Kiểm kê này chỉ so nguồn cục bộ, không đối chiếu nội dung triển khai từ xa.

## Bản đồ chức năng trong index.html

| Dòng | Phạm vi và điểm cần giữ |
|---|---|
| 1–132 | CSS, khung HTML, điều hướng và bố cục đáp ứng. Kiểm tra hình cả ở chiều rộng hẹp khi đổi CSS. |
| 133–175 | Ngân hàng, trọng số, cờ đáp án dài và lưu phiên. Khi chưa có dm07, đọc lần lượt dm06, dm05, dm04, dm03. Bộ lọc reset loại các ID đã đổi. Khối chuyển đổi không sao chép lịch sử và phiên cũ. Giữ liên kết trang lưu trữ cũ. |
| 176–253 | Tổng quan, bộ lọc bài, PDF, chủ đề, nhóm câu thêm và ngân hàng phân trang. Các trang cũ có khóa riêng, không cộng vào 1.000 câu. |
| 254–321 | drawOnce chọn theo chủ đề, mức sử dụng, lượt gần nhất, nhóm g, độ dài. draw cân bằng câu phủ định có thể dừng khi hết ứng viên. Không xem 9–14 câu phủ định là bảo đảm tuyệt đối. |
| 322–413 | Phòng thi, chọn phương án, chấm, giải thích và lịch sử. grade kiểm tra đúng cả tập lựa chọn hoặc chênh lệch số ≤ 0,000500000001. replay dùng Q theo ID, nên sửa tại chỗ có thể đổi ý nghĩa lượt cũ. |
| 414–509 | Hướng dẫn, ví dụ, luyện tại chỗ, sơ đồ, đọc hash `#huong-dan/1/1` và `#ly-thuyet/1/1`. |
| 510 đến cuối | thBook, thFigs, tìm kiếm và bốn chế độ read, figs, test, wrong. Tiến độ lưu riêng bằng `int3209.theory.reader.14`. |

## Rủi ro phát hành

Workflow chạy khi push main hoặc workflow_dispatch và tải artifact từ `path: .`. Nếu sau này đưa tài liệu và báo cáo vào main, chúng có thể vào gói public. `.vercelignore` cũng chưa loại docs, audits, tools và WORKLOG.md. Cần đóng gói theo danh sách tài nguyên cho phép trước khi phát hành. Không push nhánh audit lên kho công khai khi chứa tài liệu nội bộ. README hướng dẫn xuất bản từ nhánh, trong khi workflow thực tế dùng Actions. Không sửa các cấu hình này ở P00.

## Tài liệu chưa có

Kiểm kê cây dự án và ZIP, không suy đoán các thư mục bên ngoài. Thiếu `KPDL_On tap.docx` cho P04, `INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh(1).md` và ảnh gốc Entropy/Gini (không nêu tên tệp) cho P03. Hai Google Docs có URL tại mục 4 tài liệu bối cảnh, chưa kiểm tra quyền truy cập. DM01 có sẵn. Không có bản PDF gốc nào trong 24 tệp dưới đây. Chưa xác minh số trang thực, trích dẫn, hình và nội dung học thuật ở P01, P02 và P04. Số thứ tự dưới đây là chỉ mục nguồn bắt đầu từ 1, không phải mã phase.

1. `02-classification-decisiontree-202009.pdf`
2. `1.KPDL - Gioi thieu (1).pdf`
3. `2. Hieu du lieu (2).pdf`
4. `3. Tien xu ly du lieu (1).pdf`
5. `3. data-understanding.pdf`
6. `4. Luat ket hop (1).pdf`
7. `5. Phan cum (1).pdf`
8. `6. Phan lop - Doc them (1).pdf`
9. `7. Deep learning.pdf`
10. `7. Phan lop (3).pdf`
11. `8. NLP.pdf`
12. `9. Recommendation system.pdf`
13. `Book1-DataMining-ConceptsAndTechniques(3rdEd).pdf`
14. `Book2-DataMiningTheTextbook.pdf`
15. `Book4-MiningOfMassiveDatasets.pdf`
16. `Book5-Data Mining and Analysis - Fundamental Concepts and Algorithms.pdf`
17. `Book6-Charu C. Aggarwal (auth.) - Recommender Systems_ The Textbook (2016, Springer).pdf`
18. `association-pattern-mining.pdf`
19. `data-classification.pdf`
20. `data-clustering.pdf`
21. `data-preprocessing-and-preparation.pdf`
22. `data-understanding.pdf`
23. `distance-and-similarity.pdf`
24. `recommender-systems.pdf`
