# V15 · Tổng hợp kiểm định

Nguồn 7d2a7cc5e66540bbf6d6441572f33400f5300b91. Chạy python tools/audit/merge_v15.py để nối bốn báo cáo theo ID và kiểm SHA-256 của ngân hàng. [1.000 trạng thái](QUESTION_ISSUES.json) ghi cả kết luận gốc, trạng thái nguồn và phát hiện.

| Phạm vi | Bằng chứng | Giới hạn |
|---|---|---|
| 720 lý thuyết | 2.880 lựa chọn, kết luận cuối khớp 720 khóa | Có lượt phải giải lại. Chưa đối chiếu từng lời giải với PDF |
| 280 bài số | 280 phép tính khớp trong sai số | Cần rà giả thiết và trang nguồn |
| 1.000 câu | 995 needs_source, 5 issue, 0 đủ bằng chứng PDF | Cả 5 issue vẫn có source_status needs_source |

Năm phát hiện tác động trực tiếp đến năm câu, mỗi nhóm một câu. Ba câu lặp thao tác ở DBSCAN (466), luật kết hợp (720), ngoại lai (918). Hai câu dễ đoán ở NLP (287) và phân cụm phân hoạch (557). Các ID so sánh 464, 576, 904 không thuộc danh sách thay. Việc khớp khóa không mâu thuẫn với lỗi cách hỏi. Không phát hiện S0/S1/S3 đã xác nhận. Xem [cặp](style/SEMANTIC_DUPLICATES.md), [phương án](style/EXAM_STYLE_AUDIT.md), [tài liệu thiếu](base/source-inventory.md).
