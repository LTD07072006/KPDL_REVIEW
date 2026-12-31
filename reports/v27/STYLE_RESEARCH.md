# Nghiên cứu phong cách ra đề TS. Lê Hoàng Quỳnh & Bộ tiêu chuẩn nâng cấp P0 (INT3209 · V27)

**Mục đích.** Thiết lập bộ tiêu chuẩn biên soạn, chọn câu, kiểm định học thuật và UX cho đợt nâng cấp P0 (bổ sung nhóm nhận định Đúng/Sai mở rộng, câu trắc nghiệm chọn một từ Học sâu/NLP/Hệ gợi ý, bài tập điền số bù tiểu mục và chế độ làm trực tuyến trọn đề `CK01–CK08`), bảo đảm nhất quán với phong cách kiểm tra chi tiết của TS. Lê Hoàng Quỳnh và không phá hợp đồng lưu trữ/chấm điểm của bộ đề cũ `DM01–DM10`.

---

## 1. Căn cứ nguồn & nguyên tắc phân tầng độ tin cậy

Bộ tiêu chuẩn này tổng hợp từ các tài liệu đã đối chiếu trực tiếp trong workspace:

1. **Thông báo kỳ thi 09/01/2027 (chuyển nguyên văn ngày 31/12/2026, ghi nhận tại `reports/v26/RESEARCH.md`):** Xác nhận **thi trên giấy, không dùng tài liệu**, gồm 3 dạng: **Điền kết quả**, **Trắc nghiệm chọn một** và **Nhận định Đúng/Sai**. Phạm vi lý thuyết nhấn mạnh kiến thức chung, hiểu & tiền xử lý dữ liệu, phân cụm, phân lớp (và mở rộng theo đề cương ôn tập sang Học sâu, NLP, Hệ gợi ý, Bán giám sát, Luật kết hợp ở mức tỷ trọng phù hợp); phần tính toán có luật kết hợp, BoW và TF-IDF ngoài 9 nhóm cơ bản. **Chưa có ma trận câu hỏi, thời lượng thi hay biểu điểm chính thức** — mọi con số phân bổ và thời lượng trong ứng dụng phải ghi rõ là cấu hình tự luyện.
2. **Tài liệu chiến thuật (`INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh.md`, gọi tắt là M):** Cung cấp 8 thao tác chuyển chi tiết slide thành câu thi (§2.1), 4 kiểu tạo nhiễu (§7.2), quy ước toán học bài tập (§4, §6, §10.G) và quy trình kiểm định trước khi trả đề (§10.I). **Ranh giới bắt buộc:** các thống kê độ dài/chọn nhiều trong M §7.1 (20,13%; 73,33%; 24,44%) xuất phát từ môn Hệ điều hành — **không** dùng làm quy luật dự đoán hay ép tỷ lệ cho INT3209.
3. **Báo cáo kiểm chứng & kiểm toán nội bộ:** `audits/v15/style/EXAM_STYLE_AUDIT.md`, `reports/v24/STRATEGY_CHECK.md`, `reports/v24/EXEMPLARS.md`, `reports/v25/RESEARCH.md`, `reports/v26/RESEARCH.md`, `reports/v26/EXAMS.md`.
4. **Chuẩn mã nguồn & dữ liệu hiện hành (V26):** 160 nhận định mẫu trong `content/v26/{general,data,cluster,classify}.txt`, bộ sinh đề `tools/build/final26.py`, runtime `content/v26/{paper.js,final.js,final.css}` và các hợp đồng hồi quy trong `tests/regression/{final26.cjs,final26.py,compat24.py,numeric23.cjs}`.

**Thứ tự ưu tiên khi nguồn mâu thuẫn (M §1.3):**
(1) Thông báo & quy ước giảng viên xác nhận → (2) Slide và bài tập đúng học kỳ → (3) Đề cùng học phần có khóa xác minh → (4) Tổng hợp sinh viên kiểm chứng được → (5) Kiến thức chuẩn của thuật toán (phải ghi rõ quy ước ngay trong đề). Khi có hai cách hiểu khác nhau mà chưa chốt được, **tuyệt đối không đưa vào ngân hàng tính điểm**.

---

## 2. Quy tắc ra câu Đúng/Sai kiểu TS. Lê Hoàng Quỳnh

Cốt lõi phong cách kiểm tra trong M §2.1–§2.2 và 160 mẫu chuẩn V26 là **kiểm tra bản chất qua một chi tiết quyết định hoặc một vi mô hình số nhỏ**, thay vì chép nguyên văn định nghĩa sách giáo khoa rồi đổi tên thuật toán. Theo các nghiên cứu về MTF/item-writing đã dẫn ở `reports/v26/RESEARCH.md` (Brassil & Couch 2019; Downing 2005; Pham et al. 2018), mỗi nhận định phải chứa **đúng một kết luận có thể kiểm chứng độc lập** và có **phản ví dụ ngắn gọn** nếu là câu Sai.

### 2.1. Năm nhóm mẫu bẫy đặc trưng (kèm mẫu chuẩn V26 và hướng áp dụng cho P0)

| # | Nhóm mẫu bẫy | Cơ chế kiểm tra | Mẫu chuẩn từ ngân hàng V26 | Hướng áp dụng cho phần mở rộng P0 (DL, NLP, RecSys, Bán giám sát, Luật kết hợp) |
|---|---|---|---|---|
| 1 | **Đổi 1 điều kiện biên** | Đổi `≥` thành `>`, `≤` thành `<`, chạm đúng ngưỡng rào/lân cận, tắt/bật bước cắt ngưỡng hoặc hàm phi tuyến. | `data.txt:9` (`2.3-`): *“Với Q1 = 4 và Q3 = 10, điểm 19 là ngoại lai trên theo quy tắc vượt rào 1,5 IQR.”* (Sai: 19 đúng bằng rào trên).<br>`cluster.txt:23` (`5.6+`): lân cận đóng `≤ ε`, điểm 2 vừa đủ `MinPts = 3`.<br>`classify.txt:32` (`6.7-`): hạ ngưỡng *không bắt buộc* làm recall tăng nghiêm ngặt. | - Luật kết hợp: tập có support **đúng bằng** `MinSup` (`≥` vs `>`).<br>- CNN: đổi padding `valid`/`same` hoặc stride khi tính kích thước đầu ra ở biên.<br>- ReLU tại `x = 0` hoặc `x < 0` (đạo hàm/đầu ra bằng 0).<br>- RecSys: ngưỡng `k` khi số mục liên quan `< k` (Precision@k vs Recall@k). |
| 2 | **Đảo chiều nhân quả / đảo chiều suy luận / đảo quan hệ tập hợp** | Đảo `P ⇒ Q` thành `Q ⇒ P`; gán đồng xuất hiện thành nhân quả; đảo quan hệ `Maximal ↔ Closed`; không bác bỏ $H_0$ thành chứng minh $H_0$. | `general.txt:26` (`1.1-`): tần suất cao chưa chứng minh nhân quả.<br>`data.txt:20` (`2.7-`): không bác bỏ độc lập ở 5% không đồng nghĩa đã chứng minh độc lập.<br>`classify.txt:36` (`6.8-`): không báo nhầm (FP=0) không suy ra không bỏ sót (FN=0). | - Luật kết hợp: mọi tập con phổ biến **chưa chắc** tập cha phổ biến (đảo tính chất Apriori); `Confidence(A→B)` cao **không kéo theo** `Lift > 1`; đảo `A→B` thành `B→A` giữ Support & Lift nhưng đổi Confidence.<br>- Bán giám sát: gán nhãn giả (pseudo-label) tự tin cao **không bảo đảm** nhãn đúng; tự huấn luyện có thể khuếch đại lỗi.<br>- DL: xếp nhiều tầng affine không có hàm kích hoạt phi tuyến vẫn là 1 hàm affine (mẫu ở `v26/RESEARCH.md`). |
| 3 | **Nhầm mẫu số / đơn vị đếm / trung bình không trọng số** | Đổi mẫu số (`TP+FP` vs `TP+FN`, `FP+TN` vs `TP+FP`, `m−1` vs `m`, `|A|×|B|` vs `|A|+|B|`); cộng trung bình đều thay vì có trọng số; nhầm đơn vị dòng/khách/hóa đơn. | `general.txt:21` (`1.4-`): hai hóa đơn sáng/chiều là hai giỏ riêng.<br>`cluster.txt:19` (`5.3-`): average-link 2 và 3 điểm chia cho 6 cặp chéo, không chia 5.<br>`cluster.txt:31` (`5.7-`): `a(i)` chia cho `m−1`.<br>`classify.txt:28,30` (`6.8-`): nhầm micro/macro và `Macro-F1` với `F1(Macro-P, Macro-R)`. | - NLP: TF-IDF nhầm số văn bản chứa từ ($df$) với tổng số lần xuất hiện của từ trong toàn kho; BLEU (nghiêng precision) vs ROUGE (nghiêng recall).<br>- RecSys: Precision@k chia cho `k` còn Recall@k chia cho tổng số mục liên quan thật của người dùng; RMSE bình phương sai số trước khi trung bình và lấy căn.<br>- Luật kết hợp: mẫu số Confidence là `n(tiền đề)`, không phải `N` hay `n(hệ quả)`. |
| 4 | **Gán nhầm giả thiết / vai trò / mốc thuật toán** | Hoán đổi tính chất giữa 2 thuật toán gần nhau; dùng thông tin tập test trong bước tiền xử lý/chọn mô hình; nhầm bước cập nhật theo lô vs trực tuyến; nhầm giả thiết đầu vào. | `general.txt:14` (`1.3-`): đặt `k=3` không phải cung cấp nhãn lớp.<br>`data.txt:36` (`3.5-`): PCA tối ưu phương sai, không dùng nhãn lớp.<br>`cluster.txt:8` (`5.4-`): K-means theo lô không cập nhật tâm ngay sau từng điểm.<br>`classify.txt:9` (`6.4-`): Naive Bayes độc lập có điều kiện theo lớp, không phải độc lập toàn cục. | - DL: nhầm 1 epoch với 1 iteration/batch; nhầm vai trò cổng `forget`/`input`/`output` trong LSTM (mẫu `P33-01` ở `v24/EXEMPLARS.md`); CNN chia sẻ trọng số trong 1 bộ lọc (kernel) trên các vị trí không gian, khác lớp kết nối đầy đủ (FC).<br>- NLP: Word2Vec sinh biểu diễn **tĩnh** (mỗi từ 1 vector cố định bất kể ngữ cảnh) khác mô hình ngữ cảnh; BoW bỏ qua thứ tự từ.<br>- RecSys: Content-based không cần ma trận tương tác của người dùng khác (giảm cold-start cho item mới nếu có mô tả), khác Collaborative Filtering; User-based vs Item-based CF.<br>- Bán giám sát: Co-training giả định 2 góc nhìn (views) đủ mạnh và độc lập có điều kiện; phân biệt self-training với active learning (có chuyên gia gán nhãn).<br>- Luật kết hợp: FP-Growth quét CSDL 2 lần và không sinh tập ứng viên kiểu nối `L_{k-1} ⋈ L_{k-1}` như Apriori. |
| 5 | **Trường hợp đặc biệt 0 / biên / bất biến phép biến đổi** | Kiểm tra điểm 0 (mẫu số 0, tích có thừa số 0, vector 0, độ lệch chuẩn 0), trường hợp hòa, hoặc tính bất biến khi cộng/nhân hằng số dương, nhân đôi cột đặc trưng. | `data.txt:14` (`2.6-`): `X` hằng làm Pearson không xác định (không phải 0).<br>`data.txt:16` (`2.7+`): `ln(X)` bảo toàn Spearman.<br>`cluster.txt:35` (`5.7+`): nhân mọi khoảng cách với hệ số dương giữ nguyên Silhouette.<br>`classify.txt:15` (`6.4+`): nhân đôi cột có thể đổi dự đoán Naive Bayes. | - NLP: vector 0 (văn bản toàn từ OOV) làm Cosine không xác định; một từ xuất hiện ở **mọi** văn bản ($df = N$) cho $\log(N/df) = 0$.<br>- DL: gradient bão hòa ở hai đuôi Sigmoid/Tanh gây triệt tiêu đạo hàm (vanishing gradient); dropout chỉ tắt nơ-ron khi huấn luyện (không tắt ngẫu nhiên khi suy luận chuẩn).<br>- RecSys: trừ trung bình theo từng user loại bỏ lệch thang chấm (strict vs lenient user) trước khi tính tương tự.<br>- Luật kết hợp: một item có `Support = 100%` thì mọi luật có item đó ở vế phải đều có `Lift = 1`. |

### 2.2. Những lỗi CẤM mắc phải (có đối chiếu kiểm toán V15 & V26)

1. **CẤM dùng từ tuyệt đối lộ đáp án Sai ("cờ đoán mù").**
   - Kết quả kiểm toán thực tế trên ngân hàng V15 (`EXAM_STYLE_AUDIT.md`) cho thấy các từ tuyệt đối (`luôn`, `mọi`, `tất cả`, `không bao giờ`, `chắc chắn`, `duy nhất`, `bắt buộc`) tập trung cao hơn rõ rệt ở phương án sai (nhất là nhóm 3 đáp án: 14/51 sai vs 2/153 đúng).
   - Kiểm toán tự động 160 câu V26 (`content/v26/*.txt`) cũng ghi nhận xu hướng cần cảnh giác: các từ tuyệt đối xuất hiện ở **16 câu Sai** so với chỉ **6 câu Đúng** (riêng `classify.txt` là **6 Sai / 1 Đúng**, `general.txt` là **3 Sai / 0 Đúng**).
   - **Quy tắc P0:**
     - **Tuyệt đối không** dùng `"luôn luôn"`, `"không bao giờ"`, `"tuyệt đối"`, `"đương nhiên"`, `"hoàn toàn"`, `"trong mọi trường hợp"` như dấu hiệu tạo câu Sai.
     - Tránh để từ `"chắc chắn"`, `"bắt buộc"` xuất hiện lệch về phía câu Sai; thay vào đó hãy diễn đạt bằng mệnh đề khẳng định điều kiện toán học hoặc kịch bản số cụ thể (ví dụ thay *"Hạ ngưỡng bắt buộc làm recall tăng nghiêm ngặt"* bằng *"Giữ nguyên điểm số dự báo, hạ ngưỡng phân loại làm recall tăng nghiêm ngặt"* hoặc cho 1 ví dụ số nhỏ).
     - Với 32 câu mới của P0, kiểm soát số lượng từ tuyệt đối ở câu Đúng và câu Sai **chênh không quá 1–2 câu** (tốt nhất là 0 từ tuyệt đối lộ liễu).

2. **CẤM câu định nghĩa sách giáo khoa lộ liễu hoặc "đáp án đúng dài vượt trội".**
   - Không viết câu hiển nhiên kiểu *"Học sâu là một nhánh của học máy sử dụng mạng nơ-ron nhiều tầng."* — phải gắn với một tính chất, hệ quả, giới hạn hoặc phép kiểm số nhỏ.
   - **Kiểm soát độ dài:** Trong V26, độ dài trung bình câu Đúng và Sai gần nhau (`general`: 98,7 vs 100,3; `classify`: 89,6 vs 85,8; riêng `data` lệch 90,2 vs 77,2). Với P0, giữ độ dài câu nhận định trong khoảng **55–145 ký tự**, độ dài trung bình câu Đúng và câu Sai chênh **không quá 15%**, không thêm mệnh đề rào đón dài dòng chỉ ở câu Đúng.

3. **CẤM ghép hai khẳng định độc lập gây nhập nhằng hoặc phủ định kép.**
   - Mỗi dòng chỉ kiểm tra **một** nhận định nguyên tử. Không viết kiểu *"A không thể không làm B khi C không thỏa"*.
   - Nếu là câu điều kiện, ghi rõ giả thiết ở đầu câu (như mẫu V26: *"Với dữ liệu dương có hạng biến thiên..."*, *"Khi dùng khoảng cách đối xứng..."*).

4. **CẤM sai ký hiệu toán học & lỗi phá vỡ định dạng `tools/build/final26.py`.**
   - **Định dạng 1 dòng bắt buộc:**
     ```text
     <lesson><+|->|<text>|<why>
     ```
     - Kiểm tra của `tools/build/final26.py:41-44`: tách bằng `line.split('|')` phải cho đúng **3 phần** (`mark, text, why`) → **CẤM** dùng ký tự `|` bên trong `text` hoặc `why`.
     - `mark[-1]` bắt buộc là `+` (Đúng) hoặc `-` (Sai).
     - `mark[:-1]` bắt buộc thuộc tập 77 khóa hợp lệ của `lessons21` trong `dist-v23/index.html`:
       - Kiến thức chung: `1.1–1.6`
       - Hiểu dữ liệu: `2.1–2.8`
       - Tiền xử lý: `3.1–3.7`
       - Luật kết hợp: `4.1–4.7`
       - Phân cụm: `5.1–5.9`
       - Phân lớp & Bán giám sát: `6.1–6.11` (trong đó Bán giám sát là `6.9`)
       - Học sâu: `7.1–7.8`
       - Xử lý ngôn ngữ (NLP): `8.1–8.7`
       - Hệ gợi ý (RecSys): `9.1–9.6`
       - (Ngoài phạm vi chính: `10.1–10.5`, `11.1–11.3`).
   - **Ký hiệu & HTML an toàn:**
     - **CẤM** dùng `<`, `>` thô (trừ trường hợp cần so sánh toán học thì ưu tiên viết chữ *"nhỏ hơn"*, *"lớn hơn"*, hoặc `≤`, `≥`; chú ý yêu cầu P0 **cấm ký tự `<` và backtick `` ` ``** trong chuỗi `text`/`why` để an toàn tuyệt đối khi hiển thị HTML/in PDF).
     - Dùng nhất quán ký tự Unicode chuẩn của V26: dấu trừ `−` (U+2212), dấu nhân `×` (U+00D7), dấu so sánh `≤`, `≥`, chỉ số dưới/trên (`log₂`, `x₁`, `χ²`, `ŷ`), ký hiệu Hy Lạp (`ε`, `μ`, `σ`), dấu phẩy thập phân `,` (VD `0,75`, `1,5`) và dấu chấm phân cách nghìn khi ≥ 1.000 (`1.000`).
   - **Chất lượng trường `why`:**
     - Bắt buộc `len(why) > 15` (khớp `tests/regression/final26.cjs:14`), tốt nhất 50–180 ký tự.
     - Phải chỉ thẳng **phép tính, điều kiện quyết định hoặc phản ví dụ nhỏ** (VD: *"Với hai lớp có (P,R) là (1, 0,5) và (0,5, 1), hai cách cho 2/3 và 0,75."*), không viết lời giải sáo rỗng lặp lại câu hỏi.

5. **Quy tắc cân bằng Đúng/Sai giữa ngân hàng và từng mã đề:**
   - **Cấp nhóm/ngân hàng:** giữ đúng **50% Đúng / 50% Sai** (ví dụ nhóm 5 gồm 32 câu → đúng 16 Đúng, 16 Sai; và cân bằng theo từng tiểu mảng: 4Đ/4S cho DL, 4Đ/4S cho NLP, 4Đ/4S cho RecSys, 4Đ/4S cho Bán giám sát & Luật kết hợp).
   - **Cấp từng mã đề `CK01–CK08`:** **KHÔNG** ép cứng đúng 50% Đúng / 50% Sai trong mỗi đề (như `final26.py:45-46` trộn ngẫu nhiên `rng.sample`, tạo dao động tự nhiên 8–13 câu Đúng / 20 câu ở V26), để người học không thể đếm số câu đã chọn rồi đoán câu cuối. Tuy nhiên cần kiểm tra sau khi sinh bằng seed cố định để không có mã đề nào lệch cực đoan (khuyến nghị giữ số câu Đúng trong mỗi đề ở khoảng **35%–65%**, tức 8–16 câu Đúng nếu đề có 24 câu Đúng/Sai).

---

## 3. Quy tắc ra bài tập điền số (Phần I)

### 3.1. Quy ước nhập liệu, làm tròn & tương thích bộ chấm

- **Bộ phân tích số chuẩn (`num()` tại `dist-v23/index.html:877`):**
  ```js
  const num = x => /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(x.trim()) ? Number(x.trim().replace(',', '.')) : NaN
  ```
  - Chấp nhận số nguyên, số âm, số thập phân dùng dấu `,` hoặc `.`.
  - **Không chấp nhận** phân số (`1/2`), ký hiệu phần trăm (`75%`), đơn vị kèm theo hay dấu phân cách nghìn (`1.000` sẽ bị hiểu là `1`!).
  - **Hệ quả bắt buộc khi viết đề:**
    - Đáp án phải là **số thực hữu hạn** (khuyến nghị trong khoảng nhỏ gọn, tránh số ≥ 1.000 dễ khiến thí sinh gõ dấu chấm ngăn nghìn).
    - Nếu câu hỏi liên quan đến tỷ lệ (Support, Confidence, Precision, Recall, F1, Accuracy), **luôn chuẩn hóa về số thập phân trong `[0, 1]`** (VD `0,75`), **không** hỏi theo `%` (hoặc nếu bất đắc dĩ hỏi `%` thì phải ghi rõ *"theo đơn vị phần trăm, chỉ nhập số, ví dụ 75"* — tốt nhất dùng thang `[0, 1]` thống nhất như toàn bộ kho V26).
- **Quy ước làm tròn & dung sai:**
  - Giữ chính xác tối đa ở mọi bước trung gian; chỉ làm tròn ở kết quả cuối đến **3 chữ số thập phân** (hiển thị hướng dẫn: *"Làm tròn đến 3 chữ số thập phân nếu cần"*).
  - Trong `EXTRA` và `Q`, lưu `key` là giá trị **chính xác (full float)**, không lưu số đã làm tròn sớm, để dung sai chấm `Math.abs(input - key) <= 0.000500000001` chấp nhận cả kết quả làm tròn 3 chữ số lẫn kết quả chính xác hơn (khớp `tests/regression/compat24.py:89-91` và `numeric23.cjs:15`).
  - **Đáp án gọn & tách lỗi:** Ưu tiên số liệu có kết quả nguyên hoặc thập phân dừng gọn (1–3 chữ số thập phân). Kết quả đúng và kết quả của lỗi sai phổ biến (nhầm mẫu số, chia `n` thay `n−1`, quên căn, nhầm trung bình cộng với điều hòa) phải cách nhau **lớn hơn `0,001`** (chuẩn `numeric23.cjs:21`).

### 3.2. Quy ước tính toán đặc thù theo từng tiểu mục (chống mơ hồ tuyệt đối)

Khi một đại lượng có nhiều chuẩn khác nhau giữa các giáo trình (Han & Kamber, Zaki, Tan–Steinbach–Kumar, slide lớp), **bắt buộc ghi tường minh quy ước ngay trong đề bài** (1 mệnh đề ngắn gọn, không rườm rà):

| Tiểu mục Phần I | Quy ước chuẩn phải ghi rõ / tuân thủ trong đề | Lỗi thường gặp cần loại trừ ngay từ bước thiết kế số liệu |
|---|---|---|
| **Mode (mốt)** | Chọn dãy có **đúng 1 mốt duy nhất** (tần số cực đại vượt trội) để đáp án là một số duy nhất. Nếu dãy đa mốt thì chỉ hỏi *số lượng mốt* hoặc *tần số lớn nhất*, không hỏi "tìm mốt". | Dãy vô tình có hai giá trị cùng tần số lớn nhất (như `2, 2, 5, 5, 9`). |
| **Midrange (trung điểm miền)** | $\text{Midrange} = \frac{\min + \max}{2}$. Có thể cho dãy chưa sắp xếp để kiểm tra việc tìm đúng cực trị. | Nhầm với `Median` (nên chọn dãy sao cho `Midrange ≠ Median` và `Midrange ≠ Mean` để phân biệt lỗi). |
| **Range (khoảng biến thiên)** | $\text{Range} = \max - \min$. Kiểm tra kỹ khi dãy có số âm (VD `−3` đến `12` cho `15`, không phải `9`). | Lấy `max + min` hoặc quên đổi dấu số âm. |
| **Tứ phân vị & Box-plot (`1,5 × IQR`)** | **BẮT BUỘC ghi rõ quy ước `Q1, Q3`:** dùng phương pháp chia dãy đã sắp xếp thành hai nửa bằng nhau (nếu `n` chẵn: mỗi nửa `n/2` phần tử; nếu `n` lẻ: nêu rõ bỏ hay giữ trung vị ở hai nửa — **khuyến nghị chọn `n` chẵn như `n = 8` hoặc `n = 12`** để mọi cách chia nửa đều khớp 100% và cho `Q1, Q3` đẹp!).<br>- $\text{IQR} = Q_3 - Q_1$.<br>- Rào dưới: $Q_1 - 1,5 \times \text{IQR}$; Rào trên: $Q_3 + 1,5 \times \text{IQR}$.<br>- **Điểm ngoại lai:** ghi rõ *"nhỏ hơn rào dưới hoặc lớn hơn rào trên"* (vượt rào nghiêm ngặt; nếu đặt 1 điểm chạm đúng rào như bẫy biên thì ghi rõ quy ước *"vượt rào"* như `data.txt:9`).<br>- **Râu Tukey:** là quan sát cực biên còn nằm trong/bằng hai rào, không tự vẽ tới chính rào. | Hai công thức nội suy phân vị (Tukey hinges vs Excel `PERCENTILE.INC` vs R type 7) cho `Q1, Q3` lệch nhau trên dãy nhỏ nếu không khóa quy ước. **Cách giải quyết sạch nhất:** ghi thẳng quy ước chia nửa trong đề (như mẫu `#363`) hoặc cho sẵn `Q1, Q3` khi hỏi rào/đếm ngoại lai. |
| **Chi-square ($\chi^2$)** | Ghi rõ dùng **kiểm định $\chi^2$ Pearson không hiệu chỉnh (không Yates)**:<br>- Tần số kỳ vọng: $E_{ij} = \frac{R_i \cdot C_j}{N}$.<br>- Giá trị thống kê: $\chi^2 = \sum_{i,j} \frac{(O_{ij} - E_{ij})^2}{E_{ij}}$.<br>- Chọn bảng $2 \times 2$ hoặc $2 \times 3$ sao cho $R_i \cdot C_j$ chia hết cho $N$ (hoặc cho số thập phân dừng `0,5`) để tính tay trong 1–2 phút và hạn chế sai số tích lũy. | Thí sinh áp dụng hiệu chỉnh liên tục Yates (`|O−E|−0,5`) hoặc chia cho $O_{ij}$ thay vì $E_{ij}$. |
| **Bag of Words (BoW) & TF-IDF** | - **BoW:** ghi rõ tập từ điển cố định (VD `[a, b, c, d]`), có phân biệt hoa thường hay không (nên dùng chữ thường toàn bộ), quy tắc **bỏ từ ngoài từ điển (OOV)**; hỏi rõ 1 đại lượng vô hướng duy nhất (VD: giá trị tại 1 vị trí trong vector, tổng các thành phần vector BoW, chuẩn $L_1$/$L_2$, tích vô hướng hoặc Cosine giữa 2 văn bản BoW).<br>- **TF-IDF:** **BẮT BUỘC ghi tường minh công thức `TF` và `IDF`** ngay trong đề (VD: `TF` là số lần xuất hiện thô hay tỷ lệ $count/len$; `IDF` là $\log_2(N/df)$, $\log_{10}(N/df)$, hay $\ln((N+1)/(df+1))+1$). Mọi phép log đều phải ghi rõ cơ số (mặc định môn học ưu tiên $\log_2$ khi không có yêu cầu khác). | Không ghi rõ cơ số log hoặc biến thể làm trơn `+1` của IDF dẫn đến 3–4 kết quả khác nhau cùng hợp lệ theo các thư viện khác nhau (sklearn vs giáo trình). |
| **Micro / Macro Precision, Recall, F1 (đa lớp)** | - Bắt buộc gắn nhãn rõ **Hàng = Nhãn thật** và **Cột = Dự đoán** (hoặc ngược lại — ghi đậm, không để mơ hồ).<br>- Với **Micro**: gộp tổng $TP = \sum TP_c$, $FP = \sum FP_c$, $FN = \sum FN_c$ trước khi chia (lưu ý với phân lớp đơn nhãn đầy đủ, $\text{Micro-P} = \text{Micro-R} = \text{Micro-F1} = \text{Accuracy}$).<br>- Với **Macro**: tính $P_c, R_c, F1_c$ của từng lớp rồi lấy trung bình cộng đều qua $C$ lớp. **Bắt buộc ghi rõ** *"Macro-F1 tính theo trung bình đều F1 từng lớp"* để loại trừ cách tính thay thế $2 \cdot \text{Macro-P} \cdot \text{Macro-R} / (\text{Macro-P} + \text{Macro-R})$. Bảo đảm mọi lớp đều có $TP_c + FP_c > 0$ và $TP_c + FN_c > 0$ (không có mẫu số 0). | Nhầm hàng/cột ma trận; tính trung bình có trọng số (weighted) thay vì đều (macro); hoặc mẫu số 0 ở một lớp không được dự đoán. |
| **Các nhóm Phần I khác (Phương sai, Chuẩn hóa, Cây quyết định, Bayes, Luật kết hợp, Khoảng cách/Phân cụm)** | - Phương sai / độ lệch chuẩn / Z-score: **bắt buộc ghi rõ chia $n$ (tổng thể) hay $n-1$ (mẫu)**.<br>- Spearman: ghi rõ dùng **hạng trung bình** khi có giá trị trùng.<br>- Cây quyết định: ghi rõ $\log_2$, $0\log_2 0 = 0$, nêu rõ hỏi Entropy sau chia, IG, Gini sau chia, mức giảm Gini hay Gain Ratio.<br>- Naive Bayes: ghi rõ dùng điểm chưa chuẩn hóa hay xác suất hậu nghiệm, làm trơn Laplace cộng 1 với $V$ là số giá trị của thuộc tính.<br>- Luật kết hợp: ghi rõ `Support` theo tỷ lệ giao dịch, `Confidence(X→Y)` có mẫu số `n(X)`.<br>- KNN / K-means / DBSCAN: ghi rõ độ đo khoảng cách, tính chính điểm, dấu `≤`, quy tắc phá hòa và mốc vòng lặp. | Thiếu 1 trong các quy ước trên là nguồn lỗi phổ biến nhất khiến câu hỏi mất tính duy nhất (M §10.G, `v24/STRATEGY_CHECK.md`). |

### 3.3. Quy tắc cấu trúc đề ngắn gọn & tương thích `EXTRA` / `NUMBERS`

- **Ngắn gọn, tự đủ dữ liệu:** Mỗi câu Phần I có thể giải độc lập trong 1–3 phút bằng máy tính cầm tay (không phụ thuộc kết quả câu trước). Tránh văn cảnh rườm rà; đưa số liệu trực tiếp hoặc qua bảng gọn (khi dùng bảng, ưu tiên tối đa 5–6 cột để không vỡ dòng khi in A4 hay hiển thị 360px).
- **Cấu trúc bản ghi `EXTRA` trong `tools/build/final26.py`:**
  - Hiện tại `EXTRA` dùng tuple `(text, key, why)` (chưa có trường bảng `table`; nếu P0 bổ sung bài có bảng như Chi-square hoặc Ma trận nhầm lẫn 3 lớp trong `EXTRA`, cần mở rộng nhẹ tuple thành `(text, key, why, table)` hoặc biểu diễn bảng chuẩn `[[...], ...]` và cập nhật 1 dòng map ở `paper.js:22-23` — không ảnh hưởng `Q`).
  - Lời giải `why` phải ghi rõ **công thức → số thay vào → kết quả cuối** và chỉ ra 1 lỗi sai dễ gặp (như mẫu `EXTRA` ở `final26.py:25-32`).
- **Bắt buộc kiểm chứng 100% đáp án bằng script Python độc lập** trước khi đưa vào `final26.py` (không tính nhẩm).

---

## 4. Quy tắc chọn câu Trắc nghiệm 1 đáp án (Phần II) & Chống gợi ý chéo trong `CK01–CK08`

### 4.1. Bộ lọc cứng từ ngân hàng `Q` (bảo toàn 100% tương thích)

Khi rút thêm 2–3 câu chọn một mỗi đề từ các chủ đề mở rộng (`t=13` Học sâu, `t=14` Xử lý ngôn ngữ, `t=15` Hệ gợi ý) cho `CK01–CK08`, mọi ứng viên `q` trong `Q` phải thỏa đồng thời **6 điều kiện**:

1. **Đúng dạng chọn một 4 phương án:** `len(q['o']) == 4` và `len(q['a']) == 1` (lưu ý: toàn bộ 200 câu chọn nhiều trong `Q` V25 đều có 5 phương án, nên `len(q['o']) == 4` là điều kiện cần nhưng vẫn phải assert `len(q['a']) == 1` như `final26.cjs:35`).
2. **Không phụ thuộc ảnh ngoài / SVG lỗi in ấn:** `not q['image']` (giữ chuẩn in A4 sạch của V26; chỉ nới lỏng nếu đã kiểm thử in PDF A4 + `final26.py`).
3. **Chống xung đột / lộ đáp án chéo (`exclusions24`):**
   - Trong `dist-v23/index.html`, `exclusions24` chứa **45 cặp ID** xung đột hoặc gợi ý chéo nhau.
   - Ở build-time (`tools/build/final26.py`), không chọn bất kỳ câu nào tạo thành cặp `[a, b] ∈ exclusions24` với **bất kỳ câu Phần I hoặc Phần II nào khác** trong cùng mã đề (V26 hiện chặn cứng toàn bộ `blocked = {i for pair in conflicts for i in pair}` cho Phần II; nếu một ID Phần I trong `NUMBERS` nằm trong `exclusions24`, phải chắc chắn đối tác của nó không xuất hiện ở cả Phần I lẫn Phần II).
   - Ở runtime (`content/v26/paper.js:12`), giữ nguyên bộ lọc `exclusions24` khi người dùng tăng số câu tùy chỉnh vượt cấu hình mặc định (lấy tràn sang mã đề kế tiếp) và kiểm định bằng vòng lặp vét cạn mọi tổ hợp kích thước `[n, m, k]` như `final26.cjs:54-57`.
4. **Chống trùng ngữ cảnh / trùng dữ kiện (`g` — question group):**
   - Trong cùng một mã đề `CK0i`, tập `used_g` phải chứa **cả `g` của các câu Phần I (`NUMBERS`) lẫn `g` của các câu Phần II**.
   - **Cấm** hai câu cùng `g` xuất hiện chung trong 1 đề `CK0i` (tránh tình trạng bảng/tình huống của câu chọn một tiết lộ trực tiếp công thức hoặc kết quả của bài điền số hay câu chọn một khác trong cùng đề — yêu cầu từ M dòng 345, §10.I.5).
5. **Không trùng lặp ID giữa 8 mã đề ở cấu hình mặc định:** Tập ID Phần II của `CK01–CK08` đôi một rời nhau (`chosen` toàn cục).
6. **Chống gợi ý chéo giữa 3 phần (Phần I ↔ Phần II ↔ Phần III Đúng/Sai):**
   - `exclusions24` và `g` chỉ kiểm soát nội bộ kho `Q` (Phần I & II), **chưa** tự động kiểm tra trùng ý giữa câu `Q` (Phần I/II) và nhận định Đúng/Sai (Phần III) hoặc bài `EXTRA`.
   - **Quy tắc bổ sung cho P0:** Sau khi chốt bảng 8 đề `CK01–CK08`, bắt buộc chạy bước rà soát chéo (theo từ khóa/số liệu/khái niệm lõi cùng bài học `lesson`) giữa Phần I (`NUMBERS`/`EXTRA`), Phần II (`Q`) và Phần III (`tf`) trong từng đề `CK0i`. Loại hoặc hoán đổi mã đề nếu một nhận định Đúng/Sai trả lời trực tiếp cho một câu chọn một hoặc bài điền số cùng đề (VD: câu chọn một hỏi *"Naive Bayes giả định độc lập nào?"* nằm cùng đề với câu Đúng/Sai *"Naive Bayes giả định các thuộc tính độc lập trên toàn bộ tập dữ liệu..."*).

### 4.2. Cân bằng hình thức & độ khó ở Phần II

- **Không để lộ dấu hiệu độ dài:** Trong mỗi đề `CK0i`, kiểm soát tỷ lệ câu chọn một có đáp án đúng dài nhất theo định nghĩa `isLongest` (`dist-v23/index.html:549`) ở mức **20%–35%** (tương ứng chuẩn 8/32 = 25% của `valid24` và mục tiêu 15%–35% của `EXAM_STYLE_AUDIT.md`). Tránh dồn toàn bộ các câu có đáp án đúng dài nhất vào cùng một mã đề.
- **Kiểm soát câu phủ định:** Tỷ lệ câu chứa `SAI|KHÔNG|NGOẠI TRỪ` ở Phần II mỗi đề nên nằm trong khoảng **20%–35%** (khoảng 3–6 câu nếu Phần II có 18–19 câu), viết HOA rõ từ phủ định.
- **Tráo phương án tất định (Deterministic shuffle):** Giữ cơ chế tráo `order` bằng LCG trong `paper.js:27-32` theo `(id, paper_index, pos)` để thứ tự phương án A–D đồng bộ tuyệt đối giữa 5 chế độ: Đề in (`de`), Phiếu (`phieu`), Đáp án (`dap-an`), Lời giải (`loi-giai`) và Làm trực tuyến (`lam`).

---

## 5. Yêu cầu UX & kiểm định cho chế độ làm trực tuyến trọn đề `CK01–CK08`

Trong V26 (`content/v26/final.js`), người học chỉ làm tương tác trực tuyến được ở `cap-toc` (12 câu) và `dung-sai` (10 câu), còn `CK01–CK08` chỉ có chế độ xem/in giấy (`de`, `phieu`, `dap-an`, `loi-giai`). P0 bổ sung chế độ **làm trực tuyến trọn đề `CK01–CK08`** với các yêu cầu bắt buộc sau:

### 5.1. Kiến trúc đường dẫn, luồng thao tác & đồng hồ (Timer)

1. **Tuyến đường thống nhất & tương thích ngược:**
   - Giữ nguyên 100% các route V26 (`#cuoi-ky`, `#cuoi-ky/de|phieu|dap-an|loi-giai|cap-toc/<1-8>[/<n>-<m>-<k>]`, `#cuoi-ky/dung-sai/<g>/<k>`).
   - Bổ sung route làm trực tuyến trọn đề, ví dụ: `#cuoi-ky/lam/<1-8>[/<n>-<m>-<k>]`.
   - Tại màn hình `#cuoi-ky` (`#config26`), thêm nút hành động rõ ràng cạnh *"Mở đề và in A4"*, ví dụ **"Làm trực tuyến trọn đề"** (dùng chung bộ chọn mã đề `CK01–CK08` và cấu hình số câu `n-m-k`), đồng thời đặt nút chuyển nhanh **"Làm trực tuyến đề này"** trên thanh công cụ `.f26tools` của chế độ `de`.
2. **Đồng hồ bấm giờ (Timer):**
   - **Mặc định tự luyện rõ ràng:** Đồng hồ đếm ngược mặc định theo quy mô đề (gợi ý **60 phút** hoặc tùy chọn nhanh `Không giới hạn / 60 phút / 75 phút / 90 phút` trước hoặc ngay trên thanh công cụ), kèm ghi chú rõ *"Thời lượng tự luyện, không phải quy định thi chính thức"*.
   - **Hiển thị ổn định & hỗ trợ tiếp cận (a11y):** Thanh trạng thái cố định (sticky) hiển thị đồng hồ (`MM:SS`), tiến độ `Đã làm X/Y câu`, bộ lọc/bước nhảy nhanh tới 3 phần (`Phần I`, `Phần II`, `Phần III`) và nút `Nộp bài`. Cảnh báo trực quan khi còn ≤ 5 phút (không dùng màu sắc đơn độc — kèm chữ/biểu tượng).
   - **Xử lý hết giờ & dọn dẹp vòng đời:**
     - Khi hết giờ: tự động chấm và nộp các câu đã điền hợp lệ (nếu có ô Phần I nhập sai cú pháp như `1/2`, không được crash — tính ô lỗi cú pháp là 0 điểm hoặc đánh dấu lỗi định dạng khi chấm tự động lúc hết giờ, còn khi người dùng bấm nộp chủ động thì chặn nộp, báo lỗi `#err26` và `focus()` đúng ô sai như V26).
     - **Bắt buộc dọn `clearInterval`** mỗi khi rời màn hình (`hashchange`), bấm `Nộp bài`, bấm `Làm lại`, hoặc gọi lại `final26()` — tuyệt đối không để nhiều timer chạy chồng nhau.
3. **Trải nghiệm làm bài trọn đề (47–55+ câu) trên cả Desktop và Mobile (360px):**
   - Hỗ trợ **đánh dấu xem lại (cờ)** cho từng câu trong phiên làm bài và bảng chỉ mục số câu (chưa làm / đã làm / gắn cờ) để di chuyển nhanh.
   - Không cuộn ngang ở viewport `360px` và `1280px` (`document.documentElement.scrollWidth <= innerWidth + 1`).
   - Có hộp thoại/bước xác nhận nhẹ khi bấm `Nộp bài` mà còn câu bỏ trống (nêu rõ còn bao nhiêu câu chưa trả lời), trừ khi hết giờ tự nộp.
   - Chống mất bài khi lỡ bấm nhầm link: hoặc giữ bản nháp trong bộ nhớ riêng biệt (xem §5.3), hoặc xác nhận rời trang khi đang làm dở.

### 5.2. Quy tắc chấm điểm 3 phần & phản hồi sau nộp

1. **Chấm tách bạch 3 phần:**
   - **Phần I (Điền kết quả):** Dùng đúng `num()` và dung sai `Math.abs(num(ans) - r.key) <= 0.000500000001`. Từ chối `1/2`, `%`, chữ cái khi nộp chủ động; chấp nhận cả dấu `,` và `.`.
   - **Phần II (Chọn một đáp án đúng):** So khớp chỉ số lựa chọn `+ans === r.key` theo đúng mảng `order` đã tráo của `paper26`.
   - **Phần III (Đúng hoặc Sai):** Radio hai nút độc lập `Đúng` (`0`) / `Sai` (`1`), giữ riêng trạng thái bỏ trống (`''` → 0 điểm, không mặc định chọn sẵn).
2. **Thang điểm & tổng kết:**
   - Giữ quy ước minh bạch của V26: **mỗi câu đúng = 1 lượt đúng luyện tập, sai hoặc bỏ trống = 0, không trừ điểm**; hiển thị rõ tổng `X/T` và tách riêng 3 phần (`I. Điền kết quả · a/n`, `II. Chọn một · b/m`, `III. Đúng hoặc Sai · c/k`), kèm thời gian đã làm. Không tự tuyên bố điểm quy đổi thang 10 là điểm thi chính thức.
3. **Chữa bài sau khi nộp:**
   - **Tuyệt đối không lộ đáp án hay `.f26why`** trước khi nộp bài.
   - Sau khi nộp: hiển thị tổng kết + bộ lọc nhanh (**Tất cả / Chỉ câu sai & bỏ trống**), lời giải chi tiết từng câu, đáp án đã chọn so với đáp án chuẩn (với số thập phân hiển thị dấu `,`), liên kết `Ôn mục <lesson>` (đối với Phần III và các câu có `lesson`), và nút `Làm lại` (reset sạch câu trả lời & đồng hồ).

### 5.3. Hợp đồng cách ly lưu trữ & bảo vệ bộ đề cũ `DM01–DM10` (CRITICAL)

Để không phá vỡ dữ liệu của người học đã luyện ở V16–V26 và bảo đảm toàn bộ bộ test hồi quy cũ (`compat24.py`, `exams.py`, `fixed19.cjs`, `study18.py`, `review23.py`) tiếp tục **PASS 100%**:

1. **Danh sách khóa `localStorage` CẤM ĐỤNG CHẠM:**
   - Hệ thống ngân hàng & lịch sử chính: `int3209.quiz.v18`, `int3209.quiz.v16`, `int3209.quiz.dm07`, `int3209.quiz.dm06`, `int3209.quiz.dm05`, `int3209.quiz.dm04`, `int3209.quiz.dm03`, `int3209.quiz.v2`.
   - Bộ đề cố định `DM01–DM10`: `int3209.fixed19.five.*`.
   - Lịch ôn & phân tích: `int3209.study.v18`, `int3209.focus22.*`, `int3209.review23.*`, `int3209.sprint.v23`, `int3209.theory.reader.*`.
2. **Biến/hàm toàn cục CẤM làm biến đổi từ `final.js`:**
   - Không ghi vào `db.log`, `db.history`, `db.session`, `db.usage`, `db.last`, `study18.events`, `fixed19`, không gọi `save()`, `grade()`, `submit()` của phòng thi cũ.
   - Không thay đổi cấu trúc/ID `0..1349`, khóa `a`, lựa chọn `o` của mảng `Q` gốc và không sửa `fixedData19` (`DM01–DM10`).
3. **Lưu trữ riêng cho chế độ làm trực tuyến `CK01–CK08` (nếu lưu nháp/lịch sử):**
   - Bắt buộc dùng khóa riêng có tiền tố tách biệt, ví dụ `int3209.final27.draft` (hoặc `int3209.final27.history`), bọc hoàn toàn trong `try { ... } catch {}` để không lỗi khi trình duyệt chặn `localStorage` hoặc đầy bộ nhớ.
   - Lịch sử riêng (nếu có) chỉ lưu tối đa một số lượt gọn (VD ≤ 30 lượt), ghi mã đề, cấu hình `n-m-k`, điểm 3 phần, thời lượng làm, và **không** được trộn vào tệp export/import `study.json` của `schedule18`.

### 5.4. Ma trận kiểm định bắt buộc cho P0 (Acceptance Checklist)

Trước khi chốt bản build P0, đội triển khai và verifier phải đạt đủ 4 nhóm kiểm tra:

| Nhóm kiểm định | Script / Công cụ | Tiêu chí PASS cụ thể |
|---|---|---|
| **1. Tĩnh & Học thuật nội dung mới** | Python verifier độc lập + mở rộng `tests/regression/final26.cjs` | - Mọi đáp án số mới được Python tính độc lập khớp 100%, không lỗi chia 0, chênh với lỗi phổ biến > `0,001`.<br>- Đủ 100% số nhận định Đúng/Sai mới, đúng định dạng `lesson+|-|text|why`, `lesson ∈ lessons21`, không `<` / `` ` ``, không `|` thừa, `len(why) > 15`, 50% Đúng / 50% Sai theo nhóm, không trùng `text`, cân bằng độ dài & từ tuyệt đối.<br>- 8 đề `CK01–CK08` không vi phạm `exclusions24`, không trùng `g` nội đề (cả Phần I + II), không trùng ID liên đề mặc định, và vượt qua vòng lặp kiểm thử mọi cấu hình `[n, m, k]` mở rộng.<br>- Đã rà soát thủ công/bán tự động không có gợi ý chéo giữa Phần I–II–III trong từng đề `CK0i`. |
| **2. Chế độ làm trực tuyến trọn đề `CK01–CK08`** | Playwright Chrome offline (`tests/regression/final26.py` mở rộng) | - Chạy sạch ở cả `360px` và `1280px`, `scrollWidth <= innerWidth + 1`, 0 `pageerror`, 0 request mạng ngoài.<br>- Kiểm tra nhập liệu Phần I: chấp nhận `,` và `.`, kiểm biên `±0,0005` (Đúng) và `±0,00051` (Sai), từ chối `1/2` và `%` khi nộp chủ động.<br>- Kiểm tra chấm tách bạch 3 phần (`I`, `II`, `III`), tổng điểm khớp, bỏ trống tính 0.<br>- Kiểm tra đồng hồ: đếm đúng, tự nộp an toàn khi hết giờ, dừng sạch `clearInterval` khi chuyển route hoặc nộp bài.<br>- Không lộ `.f26why` hay đáp án trước khi nộp; mở đủ lời giải và lọc câu sai sau khi nộp. |
| **3. Chế độ in A4 / PDF của `CK01–CK08`** | `tests/regression/final26.py` | - Đủ 4 view `de`, `phieu`, `dap-an`, `loi-giai` cho cả 8 đề `CK01–CK08`.<br>- `de` và `phieu` tuyệt đối không chứa chữ `Đáp án` hay `Lời giải`.<br>- `phieu` và `dap-an` in gọn, khớp 100% số thứ tự và khóa với `paper26`. |
| **4. Tương thích ngược `DM01–DM10` & Kho cũ** | `compat24.py`, `exams.py`, `fixed19.cjs`, `numeric23.cjs`, `draw24.cjs` | - Toàn bộ bộ test hồi quy cũ PASS 100% không cần sửa hợp đồng.<br>- Snapshot toàn bộ `localStorage` của `int3209.quiz.*`, `int3209.fixed19.*`, `int3209.study.*` **trước và sau** khi làm + nộp trọn đề `CK01` phải **giống nhau từng byte**. |
