# Đặc tả nội dung nâng cấp P0 — Ngân hàng câu hỏi & Ma trận 8 đề `CK01–CK08` (INT3209 · V27)

**Phạm vi & nguồn gốc.** Đặc tả này được soạn trực tiếp từ 6 bộ slide gốc trong `D:\KPDL-ÔN TẬP\Tai-lieu-KPDL\slides.json` (Khóa `2`: `2. Hieu du lieu (2).pdf`, Khóa `5`: `4. Luat ket hop (1).pdf`, Khóa `8`: `7. Deep learning.pdf`, Khóa `9`: `7. Phan lop (3).pdf` tr. 15–21 và 71–87, Khóa `10`: `8. NLP.pdf`, Khóa `11`: `9. Recommendation system.pdf`), đối chiếu trực tiếp với `lessons21` (77 mã bài học), ngân hàng `Q` (1.350 câu), `exclusions24` (45 cặp / 59 ID bị chặn) trong `dist-v23/index.html`, cấu trúc `tools/build/final26.py`, và tuân thủ 100% chuẩn biên soạn & kiểm định tại `reports/v27/STYLE_RESEARCH.md`.

**Tóm tắt cấu trúc đề đề xuất (`CK01–CK08`, cấu hình tự luyện mặc định mới `[11, 19, 24]` = 54 câu/đề):**

| Phần | V26 cũ | V27 (P0) đề xuất | Thay đổi chính |
|---|---:|---:|---|
| **I. Điền kết quả** | 11 câu (`NUMBERS` 11×8, `EXTRA` 8 bài) | **11 câu** (`NUMBERS` 11×8, `EXTRA` **24 bài**) | Bổ sung **16 bài mới** (`-9..-24`) bù đủ 7 tiểu mục mỏng/thiếu; mỗi đề `CK01–CK08` nhận đúng **2 bài mới**, giữ đủ 11 nhóm tính toán. |
| **II. Chọn một đáp án đúng** | 16 câu (chưa có `t=13, 14, 15`) | **19 câu** (+3 câu/đề: 1 DL + 1 NLP + 1 RecSys) | Rút **24 câu sẵn có trong `Q`** (8 DL + 8 NLP + 8 RecSys), 0 trùng ID, 0 trùng `g`, 0 dính `exclusions24`, 0 ảnh. *(Có kèm phương án rút 2 câu/đề = 18 câu nếu muốn nhẹ hơn).* |
| **III. Nhận định Đúng/Sai** | 20 câu (4 nhóm × 5 câu, tổng 160 câu) | **24 câu** (4 nhóm chính × 5 + Nhóm 5 × 4, tổng **192 câu**) | Bổ sung **Nhóm 5 gồm 32 câu mới** (16 Đúng / 16 Sai): 8 DL + 8 NLP + 8 RecSys + 4 Bán giám sát + 4 Luật kết hợp; tỷ trọng nhóm mở rộng (4/24 ≈ 16,7%) nhỏ hơn từng nhóm chính (5/24 ≈ 20,8%). |

---

## Phần A — 32 nhận định Đúng/Sai mới (Nhóm 5: “Học sâu, NLP, Hệ gợi ý & Mở rộng”)

### A.1. Kiểm định chất lượng tự động (đã chạy Python kiểm chứng 100%)

- **Tổng số lượng & cân bằng:** Đúng **32 câu** = **16 Đúng (`+`) / 16 Sai (`-`)**, cân bằng tuyệt đối ở từng tiểu mảng:
  - Học sâu (`7.2`–`7.7`): 4 Đúng / 4 Sai.
  - NLP (`8.1`–`8.7`): 4 Đúng / 4 Sai.
  - Hệ gợi ý (`9.1`–`9.6`): 4 Đúng / 4 Sai.
  - Bán giám sát (`6.9`): 2 Đúng / 2 Sai; Luật kết hợp (`4.2`, `4.4`, `4.5`, `4.6`): 2 Đúng / 2 Sai.
- **Tương thích `tools/build/final26.py` & `lessons21`:** 32/32 dòng đúng định dạng `lesson+|-|text|why` (đúng 2 dấu `|`), 32/32 mã `lesson` tồn tại trong `lessons21`, **0 ký tự cấm** (`<`, `>`, `` ` ``), **0 trùng lặp** với 160 câu V26 hiện có.
- **Kiểm soát dấu hiệu đoán mù (`STYLE_RESEARCH.md §2.2`):**
  - Độ dài trường `text`: tất cả 32 câu nằm gọn trong **[55, 145] ký tự**; trung bình câu Đúng = **132,7 ký tự**, câu Sai = **125,5 ký tự**, độ lệch = **5,4%** (đạt chuẩn `≤ 15%`).
  - Độ dài trường `why`: tất cả trong **[80, 150] ký tự** (`> 15`), đều chứa phép kiểm/phản ví dụ hoặc cơ chế quyết định.
  - **0 từ tuyệt đối lộ đáp án** (`luôn`, `mọi trường hợp`, `tất cả`, `không bao giờ`, `chắc chắn`, `bắt buộc`, `tuyệt đối`, `hoàn toàn`, `đương nhiên`) ở cả câu Đúng lẫn câu Sai.
- **Phân bổ cho `CK01–CK08` & luyện theo bộ:**
  - Tệp dữ liệu đề xuất: `content/v26/extended.txt` (hoặc `content/v27/extended.txt`), `group = 4`, nhãn giao diện `"Học sâu, NLP, Hệ gợi ý & Mở rộng"`.
  - Khi sinh 8 đề `CK01–CK08`, xáo trộn độc lập 4 tiểu khối 8 câu (`[0..7]` DL, `[8..15]` NLP, `[16..23]` RecSys, `[24..31]` SSL+Assoc) và rút 1 câu/tiểu khối cho mỗi đề → mỗi đề nhận đúng **4 câu mở rộng** phủ đủ 4 mảng (1 DL + 1 NLP + 1 RecSys + 1 Bán giám sát hoặc Luật kết hợp), không trùng lặp giữa 8 đề. Mô phỏng với `Random(260109)` cho tỷ lệ Đúng trên cả 24 câu Đúng/Sai của từng đề dao động tự nhiên trong **[41,7%, 62,5%]** (10–15 câu Đúng/24, đạt chuẩn 35%–65%).
  - Ở mục luyện bộ Đúng/Sai (`#cuoi-ky/dung-sai/5/<1-4>`), 32 câu chia gọn thành **4 bộ × 8 câu** (hoặc 4 bộ ứng với 2 mã đề liên tiếp như `final.js:44`, mỗi bộ 8 câu phủ đủ 4 tiểu mảng).

### A.2. Dữ liệu chuẩn `lesson+|-|text|why` (sẵn sàng chép trực tiếp vào tệp `.txt`)

```text
7.2+|Xếp ba tầng biến đổi tuyến tính liên tiếp mà không chèn hàm kích hoạt phi tuyến ở giữa vẫn tạo ra một ánh xạ tuyến tính tương đương một tầng.|Hợp của các phép biến đổi tuyến tính vẫn là phép tuyến tính; hàm kích hoạt phi tuyến mới tạo được biên quyết định cong.
7.2-|Hàm kích hoạt Sigmoid ánh xạ giá trị thực về khoảng (−1, 1), nên cho đầu ra âm khi đầu vào nhỏ hơn 0.|Sigmoid nén mọi số thực vào khoảng (0, 1) và cho giá trị dương; khoảng (−1, 1) là miền giá trị của hàm Tanh.
7.3+|Với 120 mẫu huấn luyện và mini-batch cỡ 30 không bỏ mẫu nào, hoàn thành 1 epoch cần đúng 4 lần lặp (iteration) cập nhật trọng số.|Mỗi iteration xử lý một mini-batch 30 mẫu, còn 1 epoch duyệt hết 120 mẫu nên cần 120/30 = 4 iteration.
7.3-|Trong huấn luyện theo lô toàn bộ (batch training), mô hình tính gradient và cập nhật trọng số ngay sau từng mẫu đơn lẻ.|Batch training dùng toàn bộ tập huấn luyện cho mỗi bước tính gradient; cập nhật từng mẫu là huấn luyện lặp từng điểm (iterative).
7.4+|Một bộ lọc tích chập 2 × 2 không có hệ số chặn trượt trên ảnh xám một kênh có đúng 4 trọng số học được dù ảnh cỡ 4 × 4 hay 400 × 400.|Cơ chế chia sẻ trọng số dùng cùng một bộ lọc trên các vùng cục bộ nên số tham số không tăng theo kích thước ảnh.
7.5-|Áp dụng Max Pooling cửa sổ 2 × 2 với bước trượt (stride) bằng 2 lên ma trận 4 × 4 giữ nguyên kích thước đầu ra là 4 × 4.|Bốn vùng 2 × 2 không chồng lấn chỉ lấy bốn giá trị cực đại nên kích thước ma trận đầu ra giảm còn 2 × 2.
7.6+|Ô nhớ LSTM dùng cổng vào, cổng quên và cổng ra để điều tiết trạng thái nhớ, giúp giữ phụ thuộc dài hạn tốt hơn RNN chuẩn.|RNN chuẩn dễ gặp tiêu biến hoặc bùng nổ gradient khi nhân chuỗi đạo hàm dài, còn các cổng LSTM kiểm soát dòng thông tin qua nhiều bước.
7.7-|Kiến trúc Transformer phải giữ tầng hồi tiếp RNN ở bộ mã hóa mới tính được cơ chế chú ý (attention) giữa hai từ xa nhau trong câu.|Transformer bỏ tầng hồi tiếp và dùng cơ chế chú ý để liên hệ trực tiếp giữa các vị trí trong chuỗi.
8.1+|Vì tiếng Việt có nhiều từ ghép gồm hai hay nhiều âm tiết cách nhau bởi dấu cách, cắt chuỗi theo khoảng trắng chưa hoàn tất bước tách từ.|Cắt theo khoảng trắng chỉ tách ra các âm tiết rời, làm đứt các từ ghép như “gia_đình” hay “sinh_học”.
8.1-|Tách từ tiếng Việt theo khớp dài nhất từ trái sang (longest matching) giải quyết đúng nhập nhằng của câu “Học sinh học sinh học”.|Khớp dài nhất từ trái sang tách nhầm thành “Học sinh / học sinh / học” thay vì “Học sinh / học / sinh học”.
8.2+|Nhận dạng thực thể định danh (NER) vừa xác định ranh giới cụm từ chỉ thực thể vừa phân loại vào kiểu định trước như người, tổ chức hay địa điểm.|Nếu chỉ khoanh vùng cụm từ mà chưa gán kiểu thực thể, hoặc ngược lại, bài toán NER chưa hoàn thành.
8.7+|Sau khi bỏ từ dừng, số chiều vector Bag of Words của từng văn bản bằng đúng số từ trong tập từ vựng V, không phụ thuộc độ dài văn bản đó.|Mỗi thành phần của vector gắn với một từ cố định trong V nên văn bản ngắn hay dài đều có cùng số chiều.
8.3-|Với N văn bản cố định và IDF = log₂(N/df), tăng số văn bản chứa từ t làm trọng số TF-IDF của t tại một văn bản giữ nguyên TF tăng lên.|Khi df tăng mà N giữ nguyên, tỷ số N/df và giá trị IDF giảm, kéo theo trọng số TF-IDF giảm chứ không tăng.
8.4-|Mô hình nhúng từ tĩnh như Word2Vec tự động tạo hai vector khác nhau cho cùng một từ đa nghĩa tùy vào câu chứa nó.|Word2Vec ánh xạ mỗi từ trong từ điển sang một vector cố định; biểu diễn đổi theo ngữ cảnh thuộc các mô hình như ELMo hay BERT.
8.6+|Trong đánh giá tóm tắt văn bản, chỉ số ROUGE-2 xét trùng lặp theo cặp hai từ liền nhau nên nhạy với trật tự cục bộ hơn ROUGE-1.|ROUGE-1 chỉ đối chiếu từng từ đơn lẻ (unigram), còn ROUGE-2 đòi hỏi hai từ xuất hiện kế tiếp nhau đúng thứ tự.
8.6-|Khi biểu diễn hai văn bản bằng vector tần suất từ không âm, hai văn bản khác rỗng không có từ chung có độ tương tự Cosine bằng −1.|Mọi thành phần tần suất đều không âm nên tích vô hướng bằng 0 khi không chung từ, cho Cosine bằng 0 chứ không phải −1.
9.1+|Hệ gợi ý dựa trên nội dung vẫn đề xuất được một sản phẩm mới chưa có lượt chấm điểm nếu mô tả đặc trưng của nó khớp hồ sơ người dùng.|Content-based so khớp thuộc tính sản phẩm với các mục người dùng từng thích mà không cần lịch sử đánh giá của người khác.
9.1-|Lọc cộng tác thuần túy xử lý tốt người dùng mới chưa có tương tác nào nhờ đối chiếu mô tả sản phẩm với hồ sơ nhân khẩu học.|Lọc cộng tác thuần túy chỉ dùng ma trận tương tác người dùng–sản phẩm nên gặp khởi động lạnh (cold-start) khi người dùng chưa có lịch sử.
9.2+|Trong lọc cộng tác theo người dùng (user-based CF), trừ điểm trung bình từng người giúp giảm lệch giữa người chấm dễ và chấm khắt khe.|Chuẩn hóa theo trung bình người dùng đưa độ lệch đánh giá về cùng gốc trước khi tính tương tự và dự đoán điểm.
9.2-|Để dự đoán điểm người dùng u chấm cho sản phẩm i, lọc cộng tác theo sản phẩm (item-based CF) tìm những người dùng giống u nhất đã chấm i.|Tìm người dùng giống u là user-based CF; item-based CF tìm các sản phẩm tương tự i trong số sản phẩm mà chính u đã chấm.
9.3-|Trong ma trận đánh giá thưa, điền số 0 vào các ô chưa được chấm là phép xử lý trung tính vì không làm thay đổi điểm trung bình của người dùng.|Điền 0 biến ô chưa đánh giá thành điểm rất thấp, làm kéo giảm trung bình và sai lệch độ tương tự giữa các hàng.
9.5+|Một người dùng có 5 mục phù hợp trong kho; danh sách Top-4 gợi ý chứa đúng 2 mục phù hợp cho Precision@4 bằng 0,5 và Recall@4 bằng 0,4.|Precision@4 chia cho K = 4 được 2/4 = 0,5, còn Recall@4 chia cho tổng 5 mục phù hợp được 2/5 = 0,4.
9.5-|Nếu hai mô hình dự đoán số sao có cùng MAE trên cùng tập kiểm thử thì chúng cũng có cùng giá trị RMSE.|RMSE bình phương sai số nên phạt sai lệch lớn mạnh hơn MAE; sai số (1, 3) có MAE = 2, RMSE ≈ 2,236 còn sai số (2, 2) có MAE = 2, RMSE = 2.
9.6+|Đưa một mục phù hợp từ hạng 4 lên hạng 1 trong cùng danh sách Top-5 làm tăng nDCG@5 trong khi Precision@5 giữ nguyên.|Precision@5 chỉ đếm số mục phù hợp trong Top-5 nên không đổi, còn nDCG@5 gán trọng số chiết khấu cao hơn cho vị trí đầu.
6.9+|Trong self-training, bộ phân lớp học từ tập có nhãn L gán nhãn cho tập chưa nhãn U rồi chỉ bổ sung tập con U′ có độ tin cậy cao nhất vào L.|Self-training lặp mở rộng tập L theo kiểu bootstrapping, tuy nhiên lỗi dự đoán sớm có thể khuếch đại qua các vòng sau.
6.9-|Thêm nhiều dữ liệu chưa gán nhãn vào EM với mô hình trộn sinh làm tăng độ chính xác ngay cả khi giả thiết mô hình trộn sai lệch dữ liệu.|Khi giả thiết mô hình trộn sai lệch hoặc EM dừng ở cực trị địa phương xấu, thêm dữ liệu chưa nhãn có thể làm giảm độ chính xác.
6.9+|Phương pháp co-training phù hợp khi tập đặc trưng tách được thành hai khung nhìn (view) riêng rẽ, chẳng hạn tiêu đề và nội dung trang web.|Hai bộ phân lớp huấn luyện trên hai khung nhìn độc lập luân phiên bổ sung các mẫu tự tin cao cho nhau.
6.9-|Máy hỗ trợ vector lan truyền (TSVM) đặt biên quyết định đi qua vùng có mật độ dữ liệu chưa nhãn dày đặc nhất để tận dụng tối đa tập không nhãn.|TSVM tìm cách đẩy biên quyết định tránh xa các vùng có mật độ cao (đặt tại miền mật độ thấp giữa các cụm).
4.2+|Theo tính chất phản đơn điệu của Apriori, nếu tập mục {A, B} không đạt ngưỡng minsup thì mọi tập cha chứa nó như {A, B, C} cũng không phổ biến.|Độ hỗ trợ của tập cha không vượt quá độ hỗ trợ của bất kỳ tập con nào nằm trong nó nên có thể cắt tỉa ngay.
4.4-|Vì hai luật X → Y và Y → X có cùng độ hỗ trợ support(X ∪ Y), nên độ tin cậy confidence(X → Y) bằng confidence(Y → X).|Confidence chia cho độ hỗ trợ của vế trái nên conf(X → Y) khác conf(Y → X) khi support(X) khác support(Y).
4.5-|Thuật toán FP-Growth quét lại toàn bộ cơ sở dữ liệu giao dịch ở mỗi bước tăng độ dài k của tập phổ biến tương tự thuật toán Apriori.|FP-Growth chỉ quét toàn bộ CSDL đúng 2 lần để xây cây nén FP-Tree rồi khai phá đệ quy trực tiếp trên cây mà không sinh ứng viên.
4.6+|Một luật kết hợp thỏa mãn cả minsup và minconf (luật mạnh) vẫn có thể mang tương quan âm với giá trị lift nhỏ hơn 1.|Ví dụ sup(games) = 0,6, sup(videos) = 0,75 và sup(games, videos) = 0,4 cho conf = 66,67% nhưng lift = 0,4/(0,6 × 0,75) ≈ 0,889 nhỏ hơn 1.
```

### A.3. Bảng truy xuất nguồn slide (PDF) & mục tiêu kiểm tra cho 32 nhận định

| STT | Mã | Tiểu mảng | Trọng tâm kiểm tra / Bẫy kiểu cô Quỳnh | Nguồn slide (`slides.json`) |
|---:|---|---|---|---|
| 1 | `7.2+` | DL | Perceptron/MLP không hàm phi tuyến sụp về 1 tầng tuyến tính | Khóa `8` (`7. Deep learning.pdf`) tr. 31, 44, 48 |
| 2 | `7.2-` | DL | Hoán đổi miền giá trị Sigmoid `(0, 1)` với Tanh `(−1, 1)` | Khóa `8` (`7. Deep learning.pdf`) tr. 45–46 |
| 3 | `7.3+` | DL | Quan hệ `Epoch`, `Mini-batch`, `Iteration` (`120/30 = 4`) | Khóa `8` (`7. Deep learning.pdf`) tr. 42–43 |
| 4 | `7.3-` | DL | Nhầm `Batch training` (toàn tập) với `Iterative training` (1 mẫu) | Khóa `8` (`7. Deep learning.pdf`) tr. 42 |
| 5 | `7.4+` | DL | CNN chia sẻ trọng số: bộ lọc `2×2` giữ 4 trọng số độc lập cỡ ảnh | Khóa `8` (`7. Deep learning.pdf`) tr. 54–56 |
| 6 | `7.5-` | DL | Max Pooling `2×2`, stride `2` làm giảm kích thước `4×4 → 2×2` | Khóa `8` (`7. Deep learning.pdf`) tr. 58 |
| 7 | `7.6+` | DL | 3 cổng LSTM (input/forget/output) khắc phục vanishing gradient RNN | Khóa `8` (`7. Deep learning.pdf`) tr. 71–77 |
| 8 | `7.7-` | DL | Transformer dùng Attention thay thế tầng hồi tiếp RNN | Khóa `8` (`7. Deep learning.pdf`) tr. 79–81, 85 |
| 9 | `8.1+` | NLP | Tiếng Việt đơn âm tiết, từ ghép nhiều âm tiết ≠ tách dấu cách | Khóa `10` (`8. NLP.pdf`) tr. 11, 18, 21 |
| 10 | `8.1-` | NLP | Phản ví dụ chồng chéo từ “Học sinh học sinh học” của longest matching | Khóa `10` (`8. NLP.pdf`) tr. 21–22 |
| 11 | `8.2+` | NLP | NER = 2 yêu cầu đồng thời (ranh giới cụm + gán nhãn loại thực thể) | Khóa `10` (`8. NLP.pdf`) tr. 31–32 |
| 12 | `8.7+` | NLP | Số chiều vector BoW bằng kích thước từ vựng V sau bỏ stop words | Khóa `10` (`8. NLP.pdf`) tr. 36–37 |
| 13 | `8.3-` | NLP | Đảo chiều đơn điệu IDF: `df` tăng (`N` cố định) → IDF và TF-IDF giảm | Khóa `10` (`8. NLP.pdf`) tr. 39–41 |
| 14 | `8.4-` | NLP | Nhầm nhúng từ tĩnh Word2Vec với nhúng theo ngữ cảnh (ELMo/BERT) | Khóa `10` (`8. NLP.pdf`) tr. 43–47 |
| 15 | `8.6+` | NLP | ROUGE-2 (bigram) nhạy thứ tự cục bộ hơn ROUGE-1 (unigram) | Khóa `10` (`8. NLP.pdf`) tr. 48 |
| 16 | `8.6-` | NLP | Điểm biên 0: Cosine vector tần suất không âm không chung từ = `0`, không `−1` | Khóa `10` tr. 36, 48; Khóa `2` tr. 89 |
| 17 | `9.1+` | RecSys | Content-based gợi ý được item mới chưa có rating nếu có mô tả | Khóa `11` (`9. Recommendation system.pdf`) tr. 24, 39 |
| 18 | `9.1-` | RecSys | Cold-start người dùng mới trong lọc cộng tác thuần túy | Khóa `11` (`9. Recommendation system.pdf`) tr. 26–27, 40 |
| 19 | `9.2+` | RecSys | Chuẩn hóa trừ trung bình cá nhân trong User-based CF | Khóa `11` tr. 40; `09-recommender-systems.pdf` tr. 42–43 |
| 20 | `9.2-` | RecSys | Đảo vai trò láng giềng User-based CF với Item-based CF | Khóa `11` (`9. Recommendation system.pdf`) tr. 40 |
| 21 | `9.3-` | RecSys | Ma trận thưa: điền `0` vào ô thiếu biến “chưa chấm” thành điểm cực thấp | Khóa `11` (`9. Recommendation system.pdf`) tr. 37–40 |
| 22 | `9.5+` | RecSys | Phân biệt mẫu số `Precision@4` (`2/4=0,5`) và `Recall@4` (`2/5=0,4`) | Khóa `11` (`9. Recommendation system.pdf`) tr. 55–56 |
| 23 | `9.5-` | RecSys | Cùng MAE không suy ra cùng RMSE (phản ví dụ `(1,3)` vs `(2,2)`) | Khóa `11` (`9. Recommendation system.pdf`) tr. 54 |
| 24 | `9.6+` | RecSys | Đổi hạng `4 → 1` trong Top-5: `nDCG@5` tăng, `Precision@5` giữ nguyên | Khóa `11` (`9. Recommendation system.pdf`) tr. 55, 57 |
| 25 | `6.9+` | SSL | Vòng lặp bootstrapping của Self-training (`L + U' → L`) | Khóa `9` (`7. Phan lop (3).pdf`) tr. 83 |
| 26 | `6.9-` | SSL | Giới hạn EM mô hình trộn sinh: sai giả thiết có thể giảm độ chính xác | Khóa `9` (`7. Phan lop (3).pdf`) tr. 75, 79, 81 |
| 27 | `6.9+` | SSL | Điều kiện áp dụng Co-training: 2 khung nhìn (views) riêng rẽ | Khóa `9` (`7. Phan lop (3).pdf`) tr. 76, 84–85 |
| 28 | `6.9-` | SSL | TSVM tránh miền mật độ cao (đặt biên ở vùng mật độ thấp) | Khóa `9` (`7. Phan lop (3).pdf`) tr. 75, 87 |
| 29 | `4.2+` | Assoc | Tính chất phản đơn điệu Apriori: tập con không phổ biến → cắt tập cha | Khóa `5` (`4. Luat ket hop (1).pdf`) tr. 29–31 |
| 30 | `4.4-` | Assoc | Confidence bất đối xứng dù chung `support(X ∪ Y)` | Khóa `5` (`4. Luat ket hop (1).pdf`) tr. 16–18 |
| 31 | `4.5-` | Assoc | FP-Growth chỉ quét CSDL 2 lần, không quét lặp theo `k` như Apriori | Khóa `5` (`4. Luat ket hop (1).pdf`) tr. 40, 48, 58 |
| 32 | `4.6+` | Assoc | Luật mạnh vẫn có thể `lift < 1` (ví dụ AllElectronics `games → videos`) | Khóa `5` (`4. Luat ket hop (1).pdf`) tr. 64, 68 |

---

## Phần B — Ma trận rút thêm câu trắc nghiệm chọn 1 đáp án từ DL (`t=13`), NLP (`t=14`), RecSys (`t=15`)

### B.1. Kiểm kê nguồn ứng viên hợp lệ trong ngân hàng `Q`

Kiểm tra trực tiếp bằng Python trên `Q` (`dist-v23/index.html`) với 4 bộ lọc cứng (`len(o) == 4`, `len(a) == 1`, `not image`, `id not in blocked` của 45 cặp `exclusions24`):

| Chủ đề `t` | Tổng câu trong `Q` | Câu chọn 1 (4 phương án, không ảnh) | Sau khi loại `exclusions24` | Số nhóm `g` phân biệt | Trùng `g` với `CK01–CK08` hiện tại |
|---|---:|---:|---:|---:|---:|
| `t=13` (Học sâu) | 53 | 28 | **28** | **24** | 0 |
| `t=14` (Xử lý ngôn ngữ) | 53 | 27 | **27** | **22** | 0 |
| `t=15` (Hệ gợi ý) | 55 | 25 | **22** | **18** | 0 |
| **Tổng cộng** | **161** | **80** | **77** | **64** | **0** |

### B.2. Phương án khuyến nghị: Ma trận **3 câu/đề** (`1 DL + 1 NLP + 1 RecSys` = 24 câu)

Đề xuất rút **đúng 3 câu mỗi đề** (mỗi đề `CK01–CK08` nhận 1 câu DL + 1 câu NLP + 1 câu RecSys → Phần II tăng từ 16 lên **19 câu/đề**) để cả 8 đề đều phủ trọn vẹn 3 chương cuối mà vẫn giữ 4 nhóm cốt lõi chiếm 16/19 (84,2%). Mọi ID dưới đây đã được kiểm chứng bằng mô phỏng toàn bộ vòng lặp `make_data` của `final26.py`: **0 trùng ID giữa 8 đề, 0 trùng nhóm `g` với cả Phần I và Phần II cùng đề, 0 dính `exclusions24`, 0 ảnh, và không gợi ý chéo với 32 câu Phần A**.

| Mã đề | Học sâu (`t=13`) — UI ID (`id`, `g`) & Chủ điểm | NLP (`t=14`) — UI ID (`id`, `g`) & Chủ điểm | Hệ gợi ý (`t=15`) — UI ID (`id`, `g`) & Chủ điểm | Thống kê Phần II cả đề (19 câu) |
|---|---|---|---|---|
| **CK01** | **UI 278** (`id=277`, `ready69`) — Kích thước `W`, `b` lớp FC `y=Wx+b` | **UI 282** (`id=281`, `ready70`) — Gán nhãn từ loại (POS) câu tiếng Việt | **UI 301** (`id=300`, `ready75`) — Nhận diện gợi ý dựa trên nội dung | `isLongest` 5/19 (26,3%), phủ định 5/19 (26,3%) |
| **CK02** | **UI 928** (`id=927`, `v8-13-k20`) — Đối xứng đạo hàm Sigmoid `s(1−s)` | **UI 951** (`id=950`, `v8-14-k36`) — Chuẩn hóa dấu “hoà”/“hòa” & đếm DF | **UI 306** (`id=305`, `ready76`) — Cold-start phim mới trong Item-CF | `isLongest` 7/19 (36,8%), phủ định 3/19 (15,8%) |
| **CK03** | **UI 271** (`id=270`, `ready67`) — Bất biến bước hạ gradient `ηg` *(phủ định)* | **UI 955** (`id=954`, `v8-14-k40`) — Vai trò thực thể chủ động/bị động *(phủ định)* | **UI 313** (`id=312`, `ready78`) — Bảng điểm 3 phim, chọn láng giềng Pearson = 1 *(có bảng)* | `isLongest` 2/19 (10,5%), phủ định 5/19 (26,3%) |
| **CK04** | **UI 934** (`id=933`, `v8-13-k26`) — Thứ tự ReLU và Average Pooling | **UI 289** (`id=288`, `ready72`) — TF thô vs TF chuẩn hóa theo độ dài | **UI 976** (`id=975`, `v8-15-k54`) — Hệ lai: lọc ràng buộc + lọc cộng tác | `isLongest` 6/19 (31,6%), phủ định 6/19 (31,6%) |
| **CK05** | **UI 935** (`id=934`, `v8-13-k27`) — Số kênh vào vs số bộ lọc CNN *(phủ định)* | **UI 567** (`id=566`, `plus14`) — Đổi TF tần suất sang TF nhị phân | **UI 983** (`id=982`, `v8-15-k61`) — Nối 2 phiên tạo lượt chuyển thừa `C→B` | `isLongest` 3/19 (15,8%), phủ định 3/19 (15,8%) |
| **CK06** | **UI 1084** (`id=1083`, `v24-1084`) — Số vị trí trượt CNN (rộng 8, k=3, s=2) | **UI 962** (`id=961`, `v8-14-k47`) — Phép cộng vector từ (Pháp/Paris/Đức) | **UI 981** (`id=980`, `v8-15-k59`) — Bỏ `μ + bᵤ` trong MF có bias giữ thứ tự | `isLongest` 3/19 (15,8%), phủ định 5/19 (26,3%) |
| **CK07** | **UI 938** (`id=937`, `v8-13-k30`) — Bộ cổng `(fₜ, iₜ, oₜ) = (1,0,0)` LSTM | **UI 964** (`id=963`, `v8-14-k49`) — Tóm tắt đa văn bản trích xuất vs đơn văn bản tóm lược | **UI 979** (`id=978`, `v8-15-k57`) — Bất biến hàm mất mát BPR khi cộng hằng số | `isLongest` 6/19 (31,6%), phủ định 5/19 (26,3%) |
| **CK08** | **UI 1083** (`id=1082`, `v24-1083`) — Tính tổng có trọng số Attention (`6`) | **UI 1088** (`id=1087`, `v24-1088`) — Đếm số bigram phân biệt của `a b a b` | **UI 572** (`id=571`, `plus15`) — Đọc bảng Top-5 R/N, không suy ra RMSE *(có bảng, phủ định)* | `isLongest` 3/19 (15,8%), phủ định 4/19 (21,1%) |

- **Tổng hợp 24 câu Phần B:** `isLongest = 5/24 (20,8%)`, câu phủ định (`SAI|KHÔNG`) = `4/24 (16,7%)`, có **2 câu đọc bảng** (`UI 313`, `UI 572`) giúp đa dạng hóa hình thức.
- **Cách tích hợp gọn vào `tools/build/final26.py`:** Khai báo bảng cố định (1-based UI IDs) `EXTENDED_ONE = [[278,282,301], [928,951,306], [271,955,313], [934,289,976], [935,567,983], [1084,962,981], [938,964,979], [1083,1088,572]]`, rồi thêm vòng `for ui in EXTENDED_ONE[i]: take(bank[ui-1])` ngay sau vòng chọn 15 câu cũ trong `make_data()`, trước bước `rng.shuffle(one)`.
- **Phương án rút gọn 2 câu/đề (18 câu Phần II) nếu cần:** Chỉ lấy 2/3 phần tử mỗi hàng theo chu kỳ luân phiên `(DL, NLP)`, `(NLP, RecSys)`, `(RecSys, DL)` lặp lại qua `CK01–CK08` (tổng 16 câu: 6 DL, 5 NLP, 5 RecSys). Tuy nhiên **khuyến nghị dùng đủ 3 câu/đề** để mọi mã đề đều có đủ cả 3 chương cuối.

---

## Phần C — 16 bài tập điền số mới & Phương án phân bổ lại `NUMBERS` + `EXTRA`

### C.1. Danh sách 16 bài tập điền số mới (`EXTRA[8]`..`EXTRA[23]`, chỉ số âm `-9`..`-24`)

Mọi bài tập dưới đây đã được **kiểm chứng 100% bằng Python (`Fraction`, `statistics`, `math`)**, ghi rõ quy ước tính toán ngay trong đề (theo `STYLE_RESEARCH.md §3.2`), đáp án gọn, tách biệt các lỗi tính sai phổ biến `> 0,001`, không chứa ký tự `<`, `>`, `` ` ``, và tương thích ngay với định dạng 3-tuple `(text, key, why)` của `EXTRA` trong `tools/build/final26.py`.

*(Ghi chú cho kỹ sư triển khai: với 5 bài có ma trận/bảng `-18, -19, -20, -23, -24`, nội dung `text` đã đủ rõ để chạy ngay không cần đổi schema `paper.js`; nếu muốn hiển thị bảng HTML đẹp như câu `Q`, có thể mở rộng tùy chọn thành 4-tuple `(text, key, why, table)` theo cấu trúc bảng đính kèm bên dưới).*

| Chỉ số `EXTRA` | Tiểu mục | Đề bài (`text`) | Đáp án (`key`) | Lời giải kiểm chứng (`why`) & Sai số phân biệt | Nguồn slide |
|---:|---|---|---:|---|---|
| **`-9`** (`EXTRA[8]`) | **Mode #1** | Dãy số liệu đo thời gian (phút): 14, 9, 12, 14, 7, 12, 14, 9, 18. Mốt (mode) duy nhất của dãy bằng bao nhiêu? | **`14`** | Đếm tần số: 14 xuất hiện 3 lần, 9 và 12 mỗi số 2 lần, 7 và 18 mỗi số 1 lần. Giá trị xuất hiện nhiều nhất là 14. *(Khác median = 12, mean = 12,111)*. | Khóa `2` tr. 58 |
| **`-10`** (`EXTRA[9]`) | **Mode #2** | Bảng điểm ghi nhận điểm 6 xuất hiện 3 lần, điểm 7 xuất hiện 5 lần, điểm 8 xuất hiện k lần và điểm 9 xuất hiện 2 lần. Tìm số nguyên dương k nhỏ nhất để 8 là mốt duy nhất. | **`6`** | Để 8 là mốt duy nhất, tần số k phải lớn hơn nghiêm ngặt tần số lớn nhất còn lại là 5, nên k nhỏ nhất bằng 6. *(Bẫy biên: k = 5 tạo hai mốt 7 và 8)*. | Khóa `2` tr. 58 |
| **`-11`** (`EXTRA[10]`) | **Midrange #1** | Dãy dữ liệu chưa sắp xếp gồm 18, 7, 25, 11, 41, 14, 25. Tính trung điểm miền (midrange) của dãy. | **`24`** | Giá trị nhỏ nhất là 7, lớn nhất là 41. Midrange = (7 + 41)/2 = 24 *(khác trung vị 18 và trung bình ≈ 20,143)*. | Khóa `2` tr. 59 |
| **`-12`** (`EXTRA[11]`) | **Midrange #2** | Một dãy số có giá trị nhỏ nhất bằng −6 và trung điểm miền (midrange) bằng 13. Giá trị lớn nhất của dãy bằng bao nhiêu? | **`32`** | Từ (−6 + max)/2 = 13 suy ra −6 + max = 26, nên max = 32 *(chú ý dấu âm của giá trị nhỏ nhất; nhầm thành 20 là sai dấu)*. | Khóa `2` tr. 59 |
| **`-13`** (`EXTRA[12]`) | **Range #1** | Một cảm biến ghi lại 7 mức chênh lệch nhiệt độ: −5, 12, 4, −8, 19, 7, 0. Tính khoảng biến thiên (range) của dãy. | **`27`** | Giá trị lớn nhất là 19 và nhỏ nhất là −8. Range = 19 − (−8) = 27 *(nhầm thành 19 − 8 = 11 là sai dấu)*. | Khóa `2` tr. 63 |
| **`-14`** (`EXTRA[13]`) | **Range #2** | Dãy số gồm 15, 22, 18, 29, 95, 14, 26. Nếu loại bỏ giá trị ngoại lai 95 khỏi dãy, khoảng biến thiên (range) giảm đi bao nhiêu đơn vị? | **`66`** | Range ban đầu là 95 − 14 = 81; sau khi loại 95, range mới là 29 − 14 = 15. Mức giảm là 81 − 15 = 66. | Khóa `2` tr. 63 |
| **`-15`** (`EXTRA[14]`) | **Box-plot #1** (Rào dưới) | Một phân bố có tứ phân vị thứ nhất Q₁ = 28 và tứ phân vị thứ ba Q₃ = 44. Tính rào dưới (Q₁ − 1,5 × IQR) theo quy tắc biểu đồ hộp. | **`4`** | IQR = 44 − 28 = 16 và 1,5 × IQR = 24. Rào dưới = 28 − 24 = 4. | Khóa `2` tr. 69, 72 |
| **`-16`** (`EXTRA[15]`) | **Box-plot #2** (Đếm ngoại lệ) | Dãy 10 số đã sắp xếp tăng: 1, 15, 18, 20, 21, 23, 25, 28, 43, 50. Chia dãy thành hai nửa bằng nhau (5 số mỗi nửa) để lấy trung vị mỗi nửa làm Q₁, Q₃. Theo quy tắc ngoại lai nhỏ hơn Q₁ − 1,5 × IQR hoặc lớn hơn Q₃ + 1,5 × IQR, dãy có bao nhiêu điểm ngoại lai? | **`2`** | Q₁ = 18, Q₃ = 28, IQR = 10, 1,5 × IQR = 15. Hai rào là 3 và 43; chỉ 1 (nhỏ hơn 3) và 50 (lớn hơn 43) vượt rào, còn 43 nằm đúng rào nên có 2 ngoại lai. | Khóa `2` tr. 72, 75 |
| **`-17`** (`EXTRA[16]`) | **Box-plot #3** (Râu trên Tukey) | Dãy 10 số đã sắp xếp tăng: 8, 12, 14, 15, 17, 19, 21, 22, 31, 45. Chia dãy thành hai nửa bằng nhau để lấy trung vị mỗi nửa làm Q₁, Q₃. Theo quy tắc biểu đồ hộp Tukey 1,5 × IQR, đầu râu trên kết thúc tại giá trị quan sát nào? | **`31`** | Q₁ = 14, Q₃ = 22, IQR = 8, rào trên = 22 + 1,5 × 8 = 34. Quan sát lớn nhất không vượt rào 34 là 31 *(không kéo tới rào 34 hay ngoại lai 45)*. | Khóa `2` tr. 72, 75 |
| **`-18`** (`EXTRA[17]`) | **Chi-square #1** (Kỳ vọng $E_{ij}$) | Khảo sát 200 sinh viên theo giới tính và mức độ hài lòng: Nam gồm (Thích: 35, Bình thường: 25, Không thích: 20); Nữ gồm (Thích: 45, Bình thường: 35, Không thích: 40). Dưới giả thuyết độc lập, tần số kỳ vọng của ô (Nữ, Không thích) bằng bao nhiêu? | **`36`** | Tổng hàng Nữ = 120, tổng cột Không thích = 60, tổng N = 200. Tần số kỳ vọng E = 120 × 60 / 200 = 36. | Khóa `2` tr. 98–99, 112 |
| **`-19`** (`EXTRA[18]`) | **Chi-square #2** (Bảng 2×2) | Bảng tương quan 2 × 2 giữa nhóm học và kết quả thi của 100 sinh viên: Nhóm A gồm (Đạt: 36, Chưa đạt: 24); Nhóm B gồm (Đạt: 14, Chưa đạt: 26). Tính giá trị thống kê χ² Pearson không hiệu chỉnh (không Yates). | **`6`** | Tổng hàng 60, 40; tổng cột 50, 50. Kỳ vọng E = (30, 30; 20, 20). Độ lệch đều ±6 nên χ² = 36/30 + 36/30 + 36/20 + 36/20 = 1,2 + 1,2 + 1,8 + 1,8 = 6. | Khóa `2` tr. 99–104 |
| **`-20`** (`EXTRA[19]`) | **Chi-square #3** (Bảng 2×3) | Bảng tương quan 2 × 3 của 200 khách hàng: Nhóm 1 gồm (Gói A: 46, Gói B: 14, Gói C: 20); Nhóm 2 gồm (Gói A: 54, Gói B: 36, Gói C: 30). Tính giá trị thống kê χ² Pearson không hiệu chỉnh (không Yates). | **`4.5`** | Tổng hàng 80, 120; tổng cột 100, 50, 50. Kỳ vọng E = (40, 20, 20; 60, 30, 30). Tính χ² = 36/40 + 36/20 + 0 + 36/60 + 36/30 + 0 = 0,9 + 1,8 + 0,6 + 1,2 = 4,5. | Khóa `2` tr. 99–100, 112 |
| **`-21`** (`EXTRA[20]`) | **BoW #1** (OOV + Manhattan) | Hệ thống dùng từ điển chữ thường [an, bình, học, thi], biểu diễn mỗi văn bản bằng vector đếm tần suất Bag of Words và bỏ mọi từ ngoài từ điển (OOV). Cho d₁ = “an học thi an x học học y” và d₂ = “bình học z thi thi an”. Tính khoảng cách Manhattan giữa hai vector biểu diễn. | **`5`** | Bỏ các từ OOV (x, y, z) thu được v₁ = (2, 0, 3, 1) và v₂ = (1, 1, 1, 2). Khoảng cách Manhattan = \|2−1\| + \|0−1\| + \|3−1\| + \|1−2\| = 1 + 1 + 2 + 1 = 5. | Khóa `10` tr. 36–38 |
| **`-22`** (`EXTRA[21]`) | **BoW #2** (OOV + Cosine) | Hệ thống dùng từ điển chữ thường [dữ, liệu, học, máy], biểu diễn mỗi văn bản bằng vector đếm tần suất Bag of Words và bỏ mọi từ ngoài từ điển (OOV). Cho d₁ = “dữ liệu k dữ liệu dữ liệu k liệu” và d₂ = “liệu học z liệu học liệu học liệu”. Tính độ tương tự Cosine giữa hai vector. | **`0.64`** | Bỏ OOV (k, z) được v₁ = (3, 4, 0, 0) và v₂ = (0, 4, 3, 0). Tích vô hướng = 16, chuẩn Euclid hai vector đều bằng 5 nên Cosine = 16/25 = 0,64. | Khóa `10` tr. 36–38, 48 |
| **`-23`** (`EXTRA[22]`) | **Macro-F1** (Ma trận 3 lớp) | Ma trận nhầm lẫn 3 lớp A, B, C (Hàng = nhãn thật, Cột = dự đoán): hàng A = (6, 0, 0); hàng B = (4, 6, 2); hàng C = (0, 2, 18). Tính Macro-F1 theo trung bình cộng đều F1 từng lớp (nhập dạng số thập phân trong [0, 1]). | **`0.75`** | Lớp A: P=6/10=0,6; R=6/6=1 → F1=0,75. Lớp B: P=6/8=0,75; R=6/12=0,5 → F1=0,6. Lớp C: P=18/20=0,9; R=18/20=0,9 → F1=0,9. Macro-F1 = (0,75+0,6+0,9)/3 = 0,75. *(Tách rõ Micro-F1 ≈ 0,789 và F1(Macro-P,Macro-R) ≈ 0,774)*. | Khóa `9` tr. 19–21 |
| **`-24`** (`EXTRA[23]`) | **Micro-F1** (Ma trận 3 lớp) | Ma trận nhầm lẫn 3 lớp A, B, C của 50 mẫu đơn nhãn (Hàng = nhãn thật, Cột = dự đoán): hàng A = (18, 2, 0); hàng B = (3, 12, 5); hàng C = (1, 3, 6). Tính Micro-F1 của cả 3 lớp (nhập dạng số thập phân trong [0, 1]). | **`0.72`** | Tổng TP = 18 + 12 + 6 = 36, tổng FP = tổng FN = 14. Micro-P = Micro-R = 36/50 = 0,72 nên Micro-F1 = 0,72 *(khác Macro-F1 ≈ 0,692 và Macro-R = 0,70)*. | Khóa `9` tr. 19–21 |

*(Mảng `table` tùy chọn nếu nâng cấp `EXTRA` thành 4-tuple cho 5 bài ma trận: `-18`: `[["Giới tính","Thích","Bình thường","Không thích"],["Nam",35,25,20],["Nữ",45,35,40]]`; `-19`: `[["Nhóm","Đạt","Chưa đạt"],["Nhóm A",36,24],["Nhóm B",14,26]]`; `-20`: `[["Nhóm","Gói A","Gói B","Gói C"],["Nhóm 1",46,14,20],["Nhóm 2",54,36,30]]`; `-23`: `[["Thật \\ Dự đoán","A","B","C"],["A",6,0,0],["B",4,6,2],["C",0,2,18]]`; `-24`: `[["Thật \\ Dự đoán","A","B","C"],["A",18,2,0],["B",3,12,5],["C",1,3,6]]`.)*

### C.2. Phương án phân bổ lại `NUMBERS` (11×8) + `EXTRA` cho cả 8 đề `CK01–CK08`

Nguyên tắc phân bổ:
1. **Giữ nguyên 11 hàng chủ đề tính toán** và **giữ nguyên `EXTRA[0..7]` (`-1..-8`)** ở đầu mảng `EXTRA` (không dịch chỉ số cũ), nối tiếp 16 bài mới vào `EXTRA[8..23]` (`-9..-24`).
2. Thay thế đúng 16 ô vốn trùng lặp nhóm `g` hoặc mỏng nội dung ở 5 hàng (`Row 0`, `Row 1`, `Row 2`, `Row 6`, `Row 10`) sao cho:
   - Toàn bộ **16 bài mới (`-9..-24`)** xuất hiện **đúng 1 lần** trên 8 đề.
   - **Mỗi đề `CK01–CK08` nhận đúng 2 bài mới** (cân bằng tuyệt đối).
   - **0 trùng UI ID** giữa 8 đề, **0 trùng nhóm `g`** trong từng đề, **0 xung đột `exclusions24`**.

```python
NUMBERS = [
    [-9,   362, -11,  478, -10,  1111, -12,  1251],  # Row 0: Mean / Median / Mode (-9,-10) / Midrange (-11,-12)
    [363, -13,  1127, -15, -16,  -14,  1259, -17 ],  # Row 1: Quartile / Range (-13,-14) / Box-plot 1,5*IQR (-15,-16,-17)
    [-18,  368,  623, -19,  625,  1131, -20,  620],  # Row 2: Pearson / Spearman / Chi-square (-18,-19,-20, 620)
    [383,  384, -2,   -3,  -4,   -5,   -6,   -7  ],  # Row 3: Dữ liệu thiếu & Nhiễu / Phần dư (giữ nguyên V26)
    [379,  381,  382,  385, 387,  670,  1116, 1138], # Row 4: Chuẩn hóa & Làm mịn / Binning (giữ nguyên V26)
    [370,  451,  371,  452, 372,  453,  374,  1160], # Row 5: Khoảng cách & Phân cụm phân cấp (giữ nguyên V26)
    [584, -23,   434,  581, 582, -24,   1122, 1164], # Row 6: Silhouette & P/R/F1 Micro/Macro (-23,-24, 581, 582)
    [406,  409,  408,  745, 747,  1145, 1147, 1148], # Row 7: Cây quyết định Gini / Entropy / IG (giữ nguyên V26)
    [415,  416,  417,  418, 420,  422,  1149, 1151], # Row 8: Naive Bayes & Laplace (giữ nguyên V26)
    [388,  389,  390,  391, 392,  394,  1143, 1144], # Row 9: Luật kết hợp Sup / Conf / Lift (giữ nguyên V26)
    [487,  492, -21,   595, 969,  1173, 488,  -22 ], # Row 10: BoW (487,488,-21,-22) & TF-IDF (492,595,969,1173)
]
```

**Bảng phân bổ 2 bài mới/đề trên `CK01–CK08`:**

| Mã đề | Bài mới thứ 1 | Bài mới thứ 2 | Độ phủ nhóm 11 bài số của mã đề |
|---|---|---|---|
| **CK01** | `-9` (Mode #1) | `-18` (Chi-square #1 kỳ vọng) | Đủ 11 nhóm + có `487` (BoW tổng tần suất) |
| **CK02** | `-13` (Range #1 có số âm) | `-23` (Macro-F1 ma trận 3 lớp) | Đủ 11 nhóm + có `362` (Mean), `368` (Spearman) |
| **CK03** | `-11` (Midrange #1) | `-21` (BoW #1 OOV + Manhattan) | Đủ 11 nhóm + có `1127` (Phân vị), `623` (Spearman đồng hạng) |
| **CK04** | `-15` (Box-plot #1 rào dưới) | `-19` (Chi-square #2 bảng 2×2) | Đủ 11 nhóm + có `581` (Macro-Recall 3 lớp) |
| **CK05** | `-10` (Mode #2 tìm `k`) | `-16` (Box-plot #2 đếm ngoại lệ) | Đủ 11 nhóm + có `582` (Micro-Precision 3 lớp) |
| **CK06** | `-14` (Range #2 loại ngoại lai) | `-24` (Micro-F1 ma trận 3 lớp) | Đủ 11 nhóm + có `1111` (Mean ngược), `1131` (Spearman) |
| **CK07** | `-12` (Midrange #2 tìm `max`) | `-20` (Chi-square #3 bảng 2×3) | Đủ 11 nhóm + có `488` (BoW nhị phân) |
| **CK08** | `-17` (Box-plot #3 râu trên Tukey) | `-22` (BoW #2 OOV + Cosine) | Đủ 11 nhóm + có `620` (Chi-square 2×2) |

---

## Tóm tắt kiểm định & điểm bàn giao cho đội triển khai

1. **Cấu hình `counts` & `limits` đề xuất trong `final26.py` / `final.js`:**
   - `counts = [11, 19, 24]` (mặc định 54 câu/đề; tổng kho không trùng lặp trên 8 đề = 88 câu số + 152 câu chọn một + 192 câu Đúng/Sai).
   - `limits = [22, 38, 48]` (hoặc giữ tối thiểu `[22, 32, 48]` để cho phép tùy chỉnh tăng số câu).
   - Nhóm Đúng/Sai trong `final.js`: mở rộng `groups` thành 5 nhóm (`['Kiến thức chung', 'Hiểu và tiền xử lý dữ liệu', 'Phân cụm', 'Phân lớp', 'Học sâu, NLP, Hệ gợi ý & Mở rộng']`) và regex `drill` thành `/^#cuoi-ky\/dung-sai\/([1-5])\/([1-4])$/`.
2. **Toàn bộ 32 câu Phần A, 24 câu Phần B và 16 bài Phần C** đã được kiểm chứng tự động bằng Python (`verify_v27_spec.py` & `full_audit_v27.py`) với 0 lỗi cú pháp, 0 xung đột `exclusions24`, 0 trùng `g`, 0 sai số toán học và khớp 100% tiêu chuẩn `reports/v27/STYLE_RESEARCH.md`.
