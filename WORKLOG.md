# INT3209 · Theo dõi 20 phase

Ngày 28/12/2026 · [Roadmap](docs/INT3209-T3-Phases.md) · [Bối cảnh V14](docs/INT3209-KPDL-Context-V14.md)

| Phase | Mốc | Công việc | Phụ thuộc và chủ trì | Trạng thái | Bằng chứng hoặc giao việc |
|---|---|---|---|---|---|
| P00 | V15 | Chốt phiên bản và tạo bộ kiểm tra nền | Mã nguồn · A | Hoàn thành | [Báo cáo](audits/v15/base/baseline.md) |
| P01 | V15 | Đọc và kiểm chứng toàn bộ 720 câu lý thuyết | Sau P00 · B | 720/720 đã so khóa, chờ PDF | [Báo cáo](audits/v15/theory/THEORY_AUDIT.md) |
| P02 | V15 | Tính lại độc lập 280 bài điền số | Sau P00 · C | 280/280 khớp số, chờ rà giả thiết | [Báo cáo](audits/v15/numeric/NUMERICAL_VERIFICATION.md) |
| P03 | V15 | Tìm trùng ý và đánh giá phong cách DM01 | Sau P00 · E | 5 đề xuất S2, chờ mẫu gốc | [Báo cáo](audits/v15/style/EXAM_STYLE_AUDIT.md) |
| P04 | V15 | Kiểm tra độ phủ 24 PDF, hình và bài hướng dẫn | Sau P00 · D | 24/24 đã lập ma trận, 0/24 PDF đã đọc | [Báo cáo](audits/v15/coverage/GUIDE_AUDIT.md) |
| P05 | V15 | Hợp nhất phát hiện và chốt thứ tự sửa | Sau P01–P04 · A và E | Đã hợp nhất | [Báo cáo](audits/v15/ACADEMIC_AUDIT.md) |
| P06 | V16 | Tạo cách sửa dữ liệu có kiểm soát | Sau P05 · A | Đạt | [Báo cáo](reports/v16/QA.md) |
| P07 | V16 | Sửa khóa, dữ kiện, lời giải và nguồn | Sau P06 · B và C | Không có S0/S1 đã biết, chờ PDF | [Báo cáo](patches/v16/academic/HANDOFF.md) |
| P08 | V16 | Thay câu trùng và cải thiện phương án nhiễu | Sau P06 · D | Đã xử lý 5 S2 | [Báo cáo](reports/v16/DISTRIBUTION.md) |
| P09 | V16 | Kiểm thử độc lập và đóng gói V16 | Sau P07 và P08 · A tích hợp, E kiểm tra | Đạt bản thử offline | [Báo cáo](reports/v16/RELEASE_NOTES.md) |
| P10 | V17 | Bổ sung câu hỏi đọc hình thật sự | Sau P09 · D thiết kế, B kiểm chứng | 24 câu luyện riêng, chờ ID thay thế | [Báo cáo](reports/v17/visual.md) |
| P11 | V17 | Mô phỏng thuật toán từng bước | Sau P09 · C xử lý phép tính, D hiển thị | 8 mô phỏng, 24 bộ dữ kiện | [Báo cáo](reports/v17/sim.md) |
| P12 | V17 | Hoàn thiện bài giảng và lời giải tính toán | Sau P09 và bản đồ P04 · B | Thêm 12 mục và 9 ví dụ, chờ PDF | [Báo cáo](reports/v17/RESEARCH.md) |
| P13 | V18 | Thống kê lỗi và tạo buổi luyện cá nhân | Sau P09 · A hoặc C | Đạt 4 hồ sơ thử | [Báo cáo](reports/v18/stats.md) |
| P14 | V18 | Lịch ôn cách quãng và sao lưu tiến độ | Sau P13 · C | Đạt 2 múi giờ và sao lưu | [Báo cáo](reports/v18/schedule.md) |
| P15 | V18 | Flashcards và tờ công thức | Sau P12 · B hoặc D | 45 thẻ và 59 mục công thức | [Báo cáo](reports/v18/cards.md) |
| P16 | V19 | Bộ đề cố định DM01–DM10 và chế độ thi | Sau P09 · A hoặc B | 10 đề, 9 đề mới | [Báo cáo](reports/v20/fixed.md) |
| P17 | V19 | Luyện vấn đáp theo đề cương | Sau P12 hoặc P09 nếu dùng bài hiện có · B và E | 24 chuỗi và tự chấm | [Báo cáo](reports/v20/oral.md) |
| P18 | V20 | Giao diện, khả năng tiếp cận và hiệu năng | Sau khi tích hợp các tính năng được chọn · D, E kiểm tra độc lập | Đạt 5 cấu hình thử | [Báo cáo](reports/v20/QA.md) |
| P19 | V20 | Phản biện độc lập, đóng gói và chuẩn bị phát hành | Sau P18 và mọi phase được chọn · E rà soát, A tích hợp | Đã kiểm ZIP và quay lui, chưa công bố | [Báo cáo](reports/v20/RELEASE_NOTES.md) |

## Nhật ký P00

- Nguồn web trên main tại `aa7b1ecd46e218893eb38379b3ba5e53b6093a67`. Bản ZIP cũ hơn. Chỉ thêm tài liệu và công cụ cục bộ. Không push hoặc deploy.
- [Kiểm kê](audits/v15/base/source-inventory.md) · [Dữ liệu](audits/v15/base/manifest.json) · [Batch](audits/v15/base/batches.json) · [Kiểm thử trình duyệt](audits/v15/base/runtime.md).
- Chưa xác minh học thuật 1.000/1.000 câu. Thiếu tài liệu gốc, tiếp tục phần có thể làm độc lập. P05 chỉ tổng hợp sau khi nhận đủ bốn handoff cùng phiên bản.
- A quản lý file này. Mỗi nhánh phụ chỉ ghi trong phạm vi được giao. Khi nhận handoff, ghi ngày, SHA, phạm vi đã kiểm/tổng, S0–S3, bằng chứng, phần còn thiếu và bước tiếp theo.
- Trước khi phát hành sau này, loại docs, tools và audits khỏi artifact. Workflow hiện đóng gói cả repo.
- Bốn worktree nằm cạnh thư mục repo, tại `../_worktrees/` gồm `p01-theory`, `p02-numeric`, `p03-style`, `p04-coverage`. Các nhánh audit cùng xuất phát từ bản P00 đã có bộ công cụ `0dc7948`. Kiểm tra SHA hiện tại bằng `git worktree list` trước khi giao việc.

## Ngày 28/12/2026 · P01–P04

Các nhánh xuất phát từ 3395e55226efc4fd6f54d898baebd9289a8637a9. Chỉ thu nhận kết quả kiểm định nội bộ. P05 chưa chạy. Không push hoặc deploy.

- P01 đã đối chiếu 2.880 lựa chọn và lưu lập luận theo ID. 720 câu cần nguồn. Có lượt phải làm lại, xem [bàn giao](audits/v15/theory/THEORY_AUDIT.md).
- P02 tại 94d82cf có 280 bài chạy lại bằng mã, 0 bài chỉ tính tay. Bộ so phát hiện 280/280 khóa bị thay trên dữ liệu thử. Chưa chứng nhận tính đầy đủ của mọi giả thiết.
- P03 tại acaa035 đã quét 499.500 cặp, đọc 99 ứng viên. [Ba cặp](audits/v15/style/SEMANTIC_DUPLICATES.md) và hai phương án có dấu hiệu gợi đáp án. Năm ID đích S2 là 466, 720, 918, 287, 557. Không xác nhận S0, S1 hoặc S3.
- P04 tại 4b8f671 có [1.898 trích dẫn](audits/v15/coverage/SLIDE_COVERAGE.csv), [phân loại hình](audits/v15/coverage/VISUAL_COVERAGE.md) và [nguồn nghiên cứu](audits/v15/coverage/RESEARCH_NOTES.md). Chờ [tài liệu lớp](audits/v15/base/source-inventory.md) và hai mẫu Google Docs.
- Bước tiếp theo là kiểm tra đúng trang các nguồn còn thiếu, đánh giá từng lời giải và xử lý điểm chưa chắc chắn trước khi chốt phạm vi sửa. Không tự coi thiếu tài liệu là lỗi của ngân hàng.

## V16 · P05–P09

Từ 7d2a7cc. P05 hợp nhất 1.000 ID. P06 tách bản vá khỏi HTML nguồn. P07 không có S0/S1 đã biết. P08 xử lý 5 S2, P09 thử 660 đề. Đọc [ghi chú V16](reports/v16/RELEASE_NOTES.md) trước khi dùng. Chưa xuất bản. Chưa có PDF lớp.

## V17 · P10–P12 · 28/12/2026

Từ 182a903e. Ba nhóm thực hiện đọc hình, mô phỏng và nghiên cứu bài học. Bản tích hợp chạy offline, giữ nguyên 1.000 ID của V16. [Ghi chú và kiểm thử](reports/v17/RELEASE_NOTES.md). Chưa triển khai. Chờ danh sách ID thay thế được duyệt và bản PDF gốc.

## V18 · P13–P15 · 28/12/2026

Từ 35225c6. [Bản offline](reports/v18/RELEASE_NOTES.md) bổ sung nhật ký riêng, buổi 15 câu, lịch ôn, sao lưu và thẻ học. Chưa triển khai.

## V19 và V20 · P16–P19 · 28/12/2026

Từ 455a207, dựng hai mốc và nghiệm thu gói V20 tại c17ebe8. [Kiểm tra độc lập](reports/v20/review.md) phát hiện một lỗi mất điểm giữa hai tab, đã [sửa và thử lại](reports/v20/recheck.md). [Toàn bộ kiểm thử bản sạch](reports/v20/clean-run.txt) đạt. Bản bàn giao chỉ gồm chín trang HTML offline. [Cách sử dụng và quay lại V18](reports/v20/RELEASE_NOTES.md). Chưa xuất bản V19 hoặc V20. Các giới hạn về PDF và rà soát nội dung từ những phase trước vẫn còn.

## V22 · P20–P25 · Ôn trọng tâm

| Phase | Ưu tiên | Kết quả cục bộ |
|---|---|---|
| P20 | P0 | Bản đồ 11 chủ đề, kiểm tra quan hệ tiên quyết |
| P21 | P0 | 60 ý và liên kết bài học |
| P22 | P0 | 44 câu đúng sai có giải thích |
| P23 | P0 | 12 dạng có hướng dẫn và bài mẫu |
| P24 | P0 | Chấm số từng bước, tách đúng lần đầu với đã hỗ trợ |
| P25 | P1 | 20 bộ mỗi dạng, hai chiều tính, 480 đề |

[Nguồn và giới hạn](reports/v22/RESEARCH.md) · [Cách dùng và kiểm thử](reports/v22/RELEASE_NOTES.md). Bản cục bộ kế thừa V21. Chưa đẩy V22 lên main từ xa.

## V23 · P26–P29

| Phase | Ưu tiên | Kết quả |
|---|---|---|
| P26 | P1 · ưu tiên thực hiện | Sổ lỗi sai, 295 mẫu sai số, chọn thiếu/thừa, tự ghi nguyên nhân, luyện lại và phản hồi từng bước |
| P27 | P1 | Kế hoạch 1/3/7 ngày theo kỹ năng và lỗi |
| P28 | P1 | 57 nhóm kỹ năng, chỉ báo theo mẫu độc lập và số ngày |
| P29 | P0 | Kiểm tra cấu trúc 1.000 câu, đối chiếu mẫu 48 câu, 44 bẫy, 12 bài tính. Còn 18 lượt dẫn nguồn chưa khớp PDF |

Bỏ vấn đáp khỏi gói V23. [Hướng dẫn và giới hạn](reports/v23/RELEASE_NOTES.md) · [Nghiên cứu](reports/v23/RESEARCH.md) · [Kiểm định học thuật](reports/v23/ACADEMIC.md).

## V25.1 và V25.2 · 30/12/2026

- P40–41. [Đối chiếu 1.250 câu](reports/v25/ACADEMIC.md) và [15 câu mẫu](reports/v25/RESEARCH.md). Làm rõ #184, #1006, #1036 và #1072. Còn thiếu nguồn phụ cho 18 câu. Các khóa cũ được tái sử dụng theo phạm vi ghi trong báo cáo.
- P42. Mở [Luyện chuyên sâu](https://ltd07072006.github.io/KPDL_REVIEW/#chuyen-sau) để luyện 300 câu. Mỗi chủ đề đầu lấy 20 câu, ba chủ đề cuối lấy 14, 13, 13. Chọn luân phiên bài số, chọn nhiều và chọn một, ưu tiên phân tán họ cách giải, mức dự kiến, hình và bảng. Loại các đầu mút xung đột P37 và chỉ lấy một câu mỗi nhóm g. Đây là quy tắc biên tập, chưa có số liệu tần suất thi.
- P43. Thêm #1251–1350 cho luyện riêng, gồm 4 lượt × 25 dạng. Mỗi bài có công thức, bước giải và một kết quả sai điển hình. Độ khó 3 là dự kiến. [Kiểm lại bằng định nghĩa và tìm nghiệm](tests/regression/hard25.py).
- P44. 15 dạng theo 9 nhóm phần I đề cương, kèm 45 bước, thay dữ kiện và liên kết sang bài có chấm.
- P45. Bổ sung Naive Bayes và luật kết hợp. Tổng cộng 10 mô phỏng, 30 bộ dữ kiện, 326 cấu hình tham số.
- Nghiệm thu. [660 lượt trên Chrome](reports/v25/EXAMS.md), [1.980 đề với ba seed](reports/v25/draws.json), 13.550 phép kiểm chấm điểm. Chạy lại bằng các lệnh CI và các bài Playwright study25.py, compat24.py, review23.py, exams.py, worked.py, focus22.py, theory21.py, visual17.py, sim17.py, ui.py trên dist-v23.


## V26 · 31/12/2026

- Research V26 đối chiếu 23 PDF, 4.866 trang, slide, Markdown chiến thuật và mã V25. Thông báo mới ngày 31/12 được ưu tiên cho hình thức thi giấy, bài số, chọn một và Đúng/Sai. Chưa có ma trận số câu hoặc biểu điểm chính thức.
- Thêm 160 nhận định Đúng/Sai, chia đều 40 câu cho bốn nhóm kiến thức theo thông báo. Mỗi nhận định có khóa, giải thích và mục lý thuyết. Nguồn và giới hạn ở [reports/v26/RESEARCH.md](reports/v26/RESEARCH.md).
- Thêm 8 đề giấy CK01–CK08. Mặc định mỗi đề có 11 bài số, 16 câu chọn một, 20 nhận định Đúng/Sai. Có màn hình đề, phiếu trả lời, đáp án và lời giải tách riêng. Có thể đổi số lượng bằng biểu mẫu khi cô công bố ma trận.
- Thêm ôn cấp tốc 12 câu gồm 3 bài số, 4 câu chọn một, 5 nhận định. Thêm lọc Đúng/Sai theo 4 nhóm và 4 bộ mỗi nhóm.
- Bản in đề không chứa đáp án hoặc lời giải. Kiểm thử Playwright đã kiểm tra màn hình 360/1280 px và PDF 8 × 4 chế độ.
