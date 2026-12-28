# P17 · Luyện vấn đáp

**PASS** trên nền Git `455a207201841088566d03d61f51042d395b6021` với bản tích hợp c17ebe8.

| Tệp | Git blob SHA |
|---|---|
| content/oral/oral.js | b28c5b9ee507d102d0f8e0fb6d13cfcc15fbd8c2 |
| content/oral/oral.css | f4c6b44182c49b407989d8cc9a94e4223b72823f |
| tests/regression/oral19.cjs | 1967ac57146371caa981f908bdd9722f0c60d9f9 |

## Cách kiểm tra

- Chạy `node tests/regression/oral19.cjs` từ gốc kho. Node VM kiểm tra màn hình 12 và 24 chuỗi chia đều bốn nhóm, câu hỏi riêng, hai gợi ý, ba ý bắt buộc, đáp án mẫu, mục học và mã PDF kèm trang trong dữ liệu V18. Đối chiếu theo danh mục nội bộ, chưa rà từng trang PDF gốc.
- Thử cả bốn mức điểm trên từng chuỗi. Kiểm tra danh sách ôn lại ở 0–1, tải lại bằng phiên VM mới, giá trị ngoài miền, JSON lỗi và lỗi ghi bộ nhớ. Bản cuối ghi mỗi chuỗi vào một khóa riêng theo ID. Xem [kiểm tra hai tab](recheck.md).
- Kiểm tra thủ công các điều kiện đổi trong đáp án. Lloyd có hai nghiệm với SSE 4,5 và 8. Với DBSCAN tính chính điểm xét, số láng giềng là 2, 3, 2, 1 nên MinPts bằng 4 loại hết lõi. Precision không xác định khi không có dự báo dương. Gradient bằng 0 khi x bằng 0 trong mô hình wx. Khi chỉ còn một từ hợp lệ, trọng số chú ý là 1.
- Playwright Python chạy Edge trên `file:///…/dist-v20/index.html#van-dap/7`, khung 360 × 800. Chọn mức 0, tải lại và xác nhận radio vẫn được chọn. Mở bài liên quan rồi bấm trở lại vấn đáp. Duyệt 24 mã băm, mở toàn bộ details từng chuỗi, xác nhận tiêu đề đúng số và chiều rộng tài liệu không quá 360 px. Sau lượt này đã làm rõ điều kiện hòa của Lloyd và câu hỏi chia sẻ tham số CNN. Bản cuối kiểm lại bằng release20.py trên Chrome.
