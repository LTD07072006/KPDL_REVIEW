# P08 · Phân bố và kiểm tra trùng

Đếm theo độ dài UTF-16. Chỉ tính nếu phương án đúng dài nhất vượt mọi phương án sai.

| Bản | Một | Nhiều | Tổng |
|---|---|---|---|
| V14 | 140/560 | 87/160 | 227/720 (31.53%) |
| V16 | 139/560 | 88/160 | 227/720 (31.53%) |

1.000 ID giữ nguyên dạng, nhóm, bảng, nguồn và phần thường/nâng cao. 400 câu nâng cao có 2 thay đổi (720, 918). Trong 90 vị trí V10 chỉ ID 557 đổi. Không có lời dẫn trùng sau chuẩn hóa.

TF-IDF theo P03, so từng lời dẫn mới với 999 câu khác. Điểm chỉ dùng để sàng lọc.

| ID | ID gần nhất | Cosine | Số cặp ≥ 0,90 |
|---|---|---|---|
| 287 | 486 | 0.2820 | 0 |
| 466 | 899 | 0.6381 | 0 |
| 557 | 199 | 0.4779 | 0 |
| 720 | 721 | 0.7365 | 0 |
| 918 | 904 | 0.8576 | 0 |
