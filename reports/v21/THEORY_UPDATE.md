# INT3209 V21 · Lý thuyết và đọc hình

Bản chạy cục bộ kế thừa dist-v20. Mở dist-v21/index.html và chọn Ôn tập lý thuyết.

- 77 mục có thêm diễn giải, ví dụ hoặc lưu ý và trang đọc thêm theo chủ đề.
- 39 hình gồm 68 trạng thái có hướng dẫn riêng. Ví dụ số dùng dữ liệu của website.
- 24 câu Đọc hình hiện giải thích và đường dẫn về bài liên quan sau khi chọn đáp án.

## Đối chiếu tài liệu

Phần mới dẫn đến 13 bộ slide và Book1. Số trang tính từ trang PDF đầu tiên, có thể khác số in trên slide. Đã kiểm tra tên tệp và giới hạn trang. Đây là chỉ dẫn đọc thêm về khái niệm. Các ví dụ mở rộng, quy ước tính và phản ví dụ không nhất thiết xuất hiện nguyên dạng trong tài liệu. Chưa rà từng ảnh của toàn bộ 18 bộ slide hoặc kiểm định lại mọi tham chiếu cũ.

## Tái lập từ thư mục kho mã với dist-v20 có sẵn

```powershell
python -B tools/build/build_v21.py --zip ../INT3209-KPDL-1000-v21.zip
python -B tests/regression/ui.py dist-v21
python -B tests/regression/theory21.py
```

Cả hai bộ kiểm thử đều đạt ở 360 và 1280 px khi chạy ngoại tuyến. Đã kiểm tra 59 bài hướng dẫn, 77 mục tự kiểm tra, chuyển hình bằng nút, thao tác Enter, tìm kiếm, ẩn giải thích và phản hồi 24 câu đọc hình. Dữ liệu trích xuất từ V20 và V21 trùng nhau, gồm 1.000 câu. Cả 9 tệp HTML trong ZIP khớp bản dựng. Không đóng gói PDF.
