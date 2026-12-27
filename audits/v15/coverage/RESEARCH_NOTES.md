# P04 · Đối chiếu nguồn gốc

## Quy trình CRISP-DM

[CRISP-DM 1.0, phần II, Hình 2 và đoạn ngay bên cạnh, bản IBM lưu trữ](https://public.dhe.ibm.com/software/analytics/spss/documentation/modeler/14.2/fr/CRISP-DM.pdf#page=12) mô tả sáu pha, quan hệ phụ thuộc thường gặp và vòng ngoài biểu thị tính lặp. Ở [mục L1.2 trong thFigs](../base/bank.json), dữ liệu nằm ở tâm, sáu nhãn được đánh số. Có đường hai chiều 1–2 và 3–4, đường 2→3, 4→5, 5→6 và 5→1. Vòng ngoài biểu thị chu kỳ dự án. Không nên diễn giải thành quy tắc bắt buộc qua mọi pha đúng một lần.

Đối chiếu này chỉ áp dụng cho bố cục và ý nghĩa của L1.2. Bản IBM không thay cho PDF theo lớp. Hai mẫu Google Docs ở [mục 4 của tài liệu bàn giao](../../../docs/INT3209-KPDL-Context-V14.md) không đọc được qua công cụ web trong lần thử đầu.

## Phạm vi bằng chứng cục bộ

Theo [ma trận](SLIDE_COVERAGE.csv), 1.620 lần dẫn nằm trong Q, 126 trong ví dụ và 152 trong các mục tự kiểm tra. [Chương trình tái tạo](coverage_matrix.py) kiểm tra từng khoảng trang theo độ dài công bố trong mục 4 của tài liệu bàn giao. Điều đó chỉ xác nhận trang nằm trong phạm vi khai báo. Độ khớp nội dung, công thức, hình và chương đều chờ tài liệu gốc.

## Nghiên cứu ba chủ đề hình ảnh (đối chiếu bank.json)

**Phương pháp và trạng thái.** Đã kiểm tra `audits/v15/base/bank.json` tại SHA `3df91669e2f310395bc6eefaa0aafe0c833e0293` (đối chiếu với baseline yêu cầu `3395e55226efc4fd6f54d898baebd9289a8637a9`) bằng Node.js, lọc `thFigs` và câu hỏi `Q`. Đã dùng bản PDF của bài gốc hoặc bản tác giả, không dùng bài tổng thuật. Không có PDF slide/lớp trong worktree nên chỉ xác nhận được sự phù hợp với đơn vị cục bộ, chưa xác nhận được cách giảng hay số trang của lớp.

### 1. FP-tree / FP-growth — đơn vị cục bộ 4.5

- `thFigs["4.5"]` có hai hình **Cây FP** và **Chiếu theo C**, với mô tả đọc số đếm theo tiền tố và lần ngược các nút C. Đây là bằng chứng cục bộ cho một hình minh hoạ cấu trúc cây và conditional pattern base, không phải bằng chứng rằng hình đó được lấy nguyên văn từ slide.
- Bài gốc Han–Pei–Yin định nghĩa FP-tree là prefix-tree mở rộng để lưu thông tin mẫu thường xuyên đã nén, và FP-growth khai phá bằng pattern-fragment growth, tránh sinh tập ứng viên; các ý này nằm ở phần Abstract, bản SIGMOD 2000, tr. 1–2 ([PDF bài gốc, tr. 1](https://cse.hkust.edu.hk/~raywong/comp5331/References/MiningFrequentPatternsWithoutCandidateGeneration.pdf#page=1)). Phần xây dựng conditional pattern-base/conditional FP-tree và kết luận “không cần sinh candidate sets” được trình bày ở các tr. 6–8 ([PDF, tr. 6](https://cse.hkust.edu.hk/~raywong/comp5331/References/MiningFrequentPatternsWithoutCandidateGeneration.pdf#page=6), [PDF, tr. 8](https://cse.hkust.edu.hk/~raywong/comp5331/References/MiningFrequentPatternsWithoutCandidateGeneration.pdf#page=8)).
- **Khoảng trống.** Có thể xác nhận chủ đề 4.5 phù hợp với khái niệm FP-tree/conditional growth của nguồn gốc. Chưa thể xác nhận thứ tự nút, số đếm A/B/C, hoặc nhãn “Chiếu theo C” là đúng theo tài liệu lớp nếu không có PDF lớp.

### 2. DBSCAN — đơn vị cục bộ 5.6 (và các câu hỏi DBSCAN ở `Q`, chương 11)

- `thFigs["5.6"]` chứa hai hình `ε = 1` và `ε = 2`, đều ghi `MinPts = 3` và nói rõ tính cả điểm đang xét. Các câu hỏi `Q` được gắn `t:11` lặp lại các quy tắc lân cận, core/border/noise và mở rộng cụm, nên bank có dấu vết nội dung DBSCAN ở cả hình 5.6 và ngân hàng câu hỏi chương 11.
- Bài gốc Ester–Kriegel–Sander–Xu giới thiệu DBSCAN là thuật toán dựa trên mật độ để tìm cụm hình dạng bất kỳ và nhiễu (Abstract, KDD-96, tr. 226) ([PDF bài gốc, tr. 226](https://file.biolab.si/papers/1996-DBSCAN-KDD.pdf#page=1)). Định nghĩa `ε-neighborhood`, core/border/noise, density-reachable và thủ tục mở rộng cụm nằm ở phần 3, tr. 227–229 ([PDF, tr. 227](https://file.biolab.si/papers/1996-DBSCAN-KDD.pdf#page=2), [PDF, tr. 229](https://file.biolab.si/papers/1996-DBSCAN-KDD.pdf#page=4)).
- **Khoảng trống.** Nguồn gốc xác nhận thuật ngữ và quy tắc tổng quát, còn các phân loại cụ thể của điểm 0, 1, 2, 3, 7 trong hình 5.6 chỉ có thể kiểm tra bằng tính toán từ dữ liệu cục bộ. Không thể khẳng định hình 5.6 trùng với ví dụ trong slide lớp khi thiếu PDF lớp.

### 3. ROC — đơn vị cục bộ 6.7

- `thFigs["6.7"]` có năm ngưỡng `> 0,9`, `0,9`, `0,7`, `0,4`, `0,2`, kèm TP/FP và các trục TPR/FPR. Đây là một đường ROC rời rạc tạo bằng cách hạ ngưỡng điểm dự báo.
- Fawcett định nghĩa ROC graph bằng tỷ lệ dương thật (TPR) trên trục tung và tỷ lệ dương giả (FPR) trên trục hoành, đồng thời mô tả việc quét các ngưỡng của đầu ra liên tục để tạo đường cong (Fawcett 2006, tr. 862–864) ([PDF bài gốc, tr. 862](https://www.math.ucdavis.edu/~saito/data/roc/fawcett-roc.pdf#page=2), [PDF, tr. 864](https://www.math.ucdavis.edu/~saito/data/roc/fawcett-roc.pdf#page=4)). Bài cũng cảnh báo accuracy đơn giản có thể không đủ để đánh giá bộ phân loại, phần mở đầu tr. 861–862 ([PDF, tr. 861](https://www.math.ucdavis.edu/~saito/data/roc/fawcett-roc.pdf#page=1)).
- **Khoảng trống.** Nguồn gốc xác nhận cách dựng trục và quét ngưỡng, nhưng không xác nhận các điểm số 0,9/0,7/0,4/0,2 hay cách diễn giải tiếng Việt của hình 6.7. Cần PDF lớp để kiểm tra hình có cùng dữ liệu, thứ tự ngưỡng và quy ước dấu bằng hay không.

## Kết luận giao nhận

**PASS có điều kiện.** Ba chủ đề đều có nguồn gốc sơ cấp và ánh xạ cục bộ rõ đến `thFigs["4.5"]`, `thFigs["5.6"]`, `thFigs["6.7"]`; mọi khẳng định về thuật toán được dẫn trực tiếp tới PDF bài gốc với trang cụ thể. **ISSUES:** chưa có PDF slide/lớp, nên không thể xác nhận nguyên bản hình, số liệu ví dụ, vị trí đơn vị trong giáo trình, hoặc phạm vi trang lớp. **BLOCKED:** không có bước nào bị chặn cho việc đối chiếu nguồn gốc, nhưng xác minh “đúng theo lớp” vẫn bị chặn bởi thiếu PDF lớp.

**SHA/method:** `git rev-parse HEAD` = `3df91669e2f310395bc6eefaa0aafe0c833e0293`; đọc JSON bằng Node.js, tìm khóa `thFigs`/`Q`, kiểm tra PDF nguồn qua các liên kết trực tiếp nêu trên.
