# INT3209 · Theo dõi 20 phase

Ngày 27/12/2026 · [Roadmap](docs/INT3209-T3-Phases.md) · [Bối cảnh V14](docs/INT3209-KPDL-Context-V14.md)

| Phase | Mốc | Công việc | Phụ thuộc và chủ trì | Trạng thái | Bằng chứng hoặc giao việc |
|---|---|---|---|---|---|
| P00 | V15 | Chốt phiên bản và tạo bộ kiểm tra nền | Mã nguồn · A | Hoàn thành | [Báo cáo](audits/v15/base/baseline.md) |
| P01 | V15 | Đọc và kiểm chứng toàn bộ 720 câu lý thuyết | Sau P00 · B | Sẵn sàng, chưa chạy | [Prompt](audits/v15/base/P01.md) |
| P02 | V15 | Tính lại độc lập 280 bài điền số | Sau P00 · C | Sẵn sàng, chưa chạy | [Prompt](audits/v15/base/P02.md) |
| P03 | V15 | Tìm trùng ý và đánh giá phong cách DM01 | Sau P00 · E | Sẵn sàng, chưa chạy | [Prompt](audits/v15/base/P03.md) |
| P04 | V15 | Kiểm tra độ phủ 24 PDF, hình và bài hướng dẫn | Sau P00 · D | Sẵn sàng, chưa chạy | [Prompt](audits/v15/base/P04.md) |
| P05 | V15 | Hợp nhất phát hiện và chốt thứ tự sửa | Sau P01–P04 · A và E | Chờ | — |
| P06 | V16 | Tạo cách sửa dữ liệu có kiểm soát | Sau P05 · A | Chờ | — |
| P07 | V16 | Sửa khóa, dữ kiện, lời giải và nguồn | Sau P06 · B và C | Chờ | — |
| P08 | V16 | Thay câu trùng và cải thiện phương án nhiễu | Sau P06 · D | Chờ | — |
| P09 | V16 | Kiểm thử độc lập và đóng gói V16 | Sau P07 và P08 · A tích hợp, E kiểm tra | Chờ | — |
| P10 | V17 | Bổ sung câu hỏi đọc hình thật sự | Sau P09 · D thiết kế, B kiểm chứng | Chờ | — |
| P11 | V17 | Mô phỏng thuật toán từng bước | Sau P09 · C xử lý phép tính, D hiển thị | Chờ | — |
| P12 | V17 | Hoàn thiện bài giảng và lời giải tính toán | Sau P09 và bản đồ P04 · B | Chờ | — |
| P13 | V18 | Thống kê lỗi và tạo buổi luyện cá nhân | Sau P09 · A hoặc C | Chờ | — |
| P14 | V18 | Lịch ôn cách quãng và sao lưu tiến độ | Sau P13 · C | Chờ | — |
| P15 | V18 | Flashcards và tờ công thức | Sau P12 · B hoặc D | Chờ | — |
| P16 | V19 | Bộ đề cố định DM01–DM10 và chế độ thi | Sau P09 · A hoặc B | Chờ | — |
| P17 | V19 | Luyện vấn đáp theo đề cương | Sau P12 hoặc P09 nếu dùng bài hiện có · B và E | Chờ | — |
| P18 | V20 | Giao diện, khả năng tiếp cận và hiệu năng | Sau khi tích hợp các tính năng được chọn · D, E kiểm tra độc lập | Chờ | — |
| P19 | V20 | Phản biện độc lập, đóng gói và chuẩn bị phát hành | Sau P18 và mọi phase được chọn · E rà soát, A tích hợp | Chờ | — |

## Nhật ký P00

- Nguồn web trên main tại `aa7b1ecd46e218893eb38379b3ba5e53b6093a67`. Bản ZIP cũ hơn. Chỉ thêm tài liệu và công cụ cục bộ. Không push hoặc deploy.
- [Kiểm kê](audits/v15/base/source-inventory.md) · [Dữ liệu](audits/v15/base/manifest.json) · [Batch](audits/v15/base/batches.json) · [Kiểm thử trình duyệt](audits/v15/base/runtime.md).
- Chưa xác minh học thuật 1.000/1.000 câu. Thiếu tài liệu gốc, tiếp tục phần có thể làm độc lập. P05 chỉ tổng hợp sau khi nhận đủ bốn handoff cùng phiên bản.
- A quản lý file này. Mỗi nhánh phụ chỉ ghi trong phạm vi được giao. Khi nhận handoff, ghi ngày, SHA, phạm vi đã kiểm/tổng, S0–S3, bằng chứng, phần còn thiếu và bước tiếp theo.
- Trước khi phát hành sau này, loại docs, tools và audits khỏi artifact. Workflow hiện đóng gói cả repo.
- Bốn worktree nằm cạnh thư mục repo, tại `../_worktrees/` gồm `p01-theory`, `p02-numeric`, `p03-style`, `p04-coverage`. Các nhánh audit cùng xuất phát từ bản P00 đã có bộ công cụ `0dc7948`. Kiểm tra SHA hiện tại bằng `git worktree list` trước khi giao việc.


## Swarm run

- P01–P04 ran in independent worktrees from P00. P02 and P03 completed their assigned audits. P04 completed structural coverage and primary-source research, but class PDFs remain unavailable. P01 is a checkpoint at 540/720 with 180 not_checked and no content changes. P05 must wait for the missing P01 work or explicitly accept this gap.
- Current orchestrator branch contains the audit artifacts only. No website HTML changed and no production deployment occurred.

