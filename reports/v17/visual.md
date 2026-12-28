# P10 · Đọc hình

Nền `182a903e082e8129ecbfd46f23faa435e93845dd`. PASS cho bộ luyện riêng. Chưa có danh sách ID thay thế được duyệt nên không thay Q, không đưa vào đề. 01–24 dưới đây là số trong mục luyện. Dữ liệu số, tình huống và hình đều tự tạo. Tài liệu tham khảo giải thích phương pháp. Chưa xác nhận theo PDF lớp, chưa có phản biện học thuật độc lập.

[Kiểm kê P04](../../audits/v15/coverage/VISUAL_COVERAGE.md) đếm 13/16 câu có hình cần dữ kiện của hình. Giữ nguyên mốc 13/1.000 của kho chính theo P04, không kiểm định lại toàn kho. Mục riêng tăng từ 0 lên 24 câu cần hình hoặc bảng tương đương. Đọc thủ công lời dẫn và lựa chọn khi che cả hai, mỗi câu thiếu dữ kiện sau để xác định đáp án duy nhất.

| Câu | Dữ kiện theo thứ tự câu | Đáp án kiểm tra |
|---|---|---|
| 01–03 | Hai cạnh hộp, cột tách rời, hướng đám điểm | 5 phút · [25, 30) · âm và chưa chứng minh nhân quả |
| 04–06 | Độ lệch hai trục, thứ tự nhãn quanh Q, khoảng cách bằng bán kính | A rồi B · B rồi A · A và C |
| 07–09 | Quy ước biên, hai đầu thang đo, tập dùng học tham số | C · 0,75 · chỉ Q |
| 10–12 | Số giỏ từng cặp, hai nút B, cột tiền đề mới | AC · 8 · 2/4 |
| 13–15 | Nhãn nhánh và lá, mốc chia miền, hai lề | M · 3 · B và C |
| 16–18 | Hướng hàng dự báo, vị trí mốc ROC, điểm và nhãn gần ngưỡng | 18/24 · B · tăng 1 |
| 19–21 | Tọa độ tâm, độ cao gộp và cắt, số láng giềng của Q và B | B · 2 cụm · biên |
| 22–24 | Hai mép trái, vị trí lặp trong chuỗi, dấu thiếu và số 0 | 2 · sâu · 2 |

## Kiểm tra

Chạy `node --check content/visual/visual.js` và `python tests/regression/visual17.py` từ gốc repo có Playwright Python và Chromium. Kiểm tra trên dist-v17/index.html sau khi dựng. Điều hướng được kiểm tra riêng bằng links17.py.

Chromium 360 × 820 và 1280 × 820 cùng đạt 24/24. Tab, Enter và Space mở bảng, thử đủ 95 phương án theo khóa riêng, đi tiếp và quay vòng. Kiểm tra một mốc chữ SVG mỗi câu, biên và giao nhau giữa các hộp chữ SVG, chiều rộng mục, lỗi JavaScript, nội dung Q trước/sau. Đã sửa nhãn y sát mép trên của 7 hình. Không còn lỗi trong phạm vi kiểm tra. Chưa thử trực tiếp trình đọc màn hình. Kiểm tra hình học chữ không bảo đảm mọi đường nét đều dễ phân biệt trên thiết bị thật.

## Nguồn phương pháp

- 01–03 · NIST [box plot](https://www.itl.nist.gov/div898/handbook/eda/section3/eda337.htm), [histogram](https://www.itl.nist.gov/div898/handbook/eda/section3/eda33e.htm), [scatter plot](https://www.itl.nist.gov/div898/handbook/eda/section3/eda33q.htm).
- 04–09 · Tài liệu scikit-learn về [láng giềng](https://scikit-learn.org/stable/modules/neighbors.html), [tiền xử lý](https://scikit-learn.org/stable/modules/preprocessing.html) và [rò rỉ dữ liệu](https://scikit-learn.org/stable/common_pitfalls.html).
- 10–12 · [Agrawal và Srikant, VLDB 1994](https://www.vldb.org/conf/1994/P487.PDF) và [Han, Pei và Yin, SIGMOD 2000](https://www.cs.sfu.ca/~jpei/publications/sigmod00.pdf).
- 13–21 · Tài liệu scikit-learn về [cây](https://scikit-learn.org/stable/modules/tree.html), [SVM](https://scikit-learn.org/stable/modules/svm.html), [đánh giá](https://scikit-learn.org/stable/modules/model_evaluation.html) và [phân cụm](https://scikit-learn.org/stable/modules/clustering.html).
- 22–24 · Dive into Deep Learning về [stride](https://d2l.ai/chapter_convolutional-neural-networks/padding-and-strides.html), [token](https://d2l.ai/chapter_recurrent-neural-networks/text-sequence.html) và [biểu diễn đánh giá phim](https://d2l.ai/chapter_recommender-systems/movielens.html). Bài 24 dùng thang tự đặt 0–5 và dấu thiếu riêng.
