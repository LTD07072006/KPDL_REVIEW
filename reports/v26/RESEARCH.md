# Báo cáo nghiên cứu V26 về câu Đúng/Sai và cách ra đề INT3209

**Chưa có căn cứ xác nhận cô Quỳnh dành riêng một phần thi cho Đúng/Sai.** Slide gốc ghi vấn đáp. Các nhóm 4 nhận định có thể dùng để luyện, nhưng số ý, cách chia điểm và tỷ lệ chủ đề đều cần ghi là lựa chọn của người soạn.

- **SHA nền** `4291576e9940ee672696c85fba2e2dc20cca442d`
- **Phạm vi** · Đọc trực tiếp `../Tai-lieu-KPDL/INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh.md`, `slides.json`, mã V25 trong `dist-v23/index.html` và `content/`, cùng toàn bộ 23 PDF ở `../Tai-lieu-KPDL/`. PyMuPDF đọc được **4.866 trang**. Số trang dưới đây là số trang PDF, bắt đầu từ 1. Không sửa mã và không commit.

## Căn cứ ưu tiên cho kỳ thi ngày 09/01/2027

Thông báo của giảng viên do sinh viên chuyển nguyên văn trong cuộc trao đổi ngày 31/12/2026 xác nhận **thi trên giấy, không dùng tài liệu**, có bài điền kết quả, trắc nghiệm chọn một và nhận định Đúng/Sai. Thông báo này thay thế hình thức ghi trong slide cũ. Phần lý thuyết giới hạn ở kiến thức chung, hiểu và tiền xử lý dữ liệu, phân cụm, phân lớp. Phần tính có thêm luật kết hợp, BoW và TF-IDF ngoài 9 nhóm của DOCX. Chưa có số lượng, thời lượng, cách nhóm các nhận định hoặc biểu điểm. 14:00 là giờ bắt đầu theo thông báo, không phải thời lượng.

## Phương pháp

Đọc Markdown theo mục và số dòng, trích xuất toàn văn slide bằng PyMuPDF, kiểm tra mã sinh đề và hàm chấm bằng tìm kiếm trực tiếp, rồi đối chiếu các bài nghiên cứu gốc về Multiple-True-False (MTF) và item-writing. Tôi tách bằng chứng trực tiếp, số liệu cấu hình luyện tập và suy luận chưa được xác nhận. Các PDF giáo trình được dùng để đối chiếu nội dung KPDL, không coi bài tập “True or False” trong sách là đề của cô.

### Đối chiếu từng nguồn

- Thư mục nguồn là `../Tai-lieu-KPDL/` tính từ gốc kho. Gọi tài liệu chiến thuật là M. Tìm các cụm Đúng/Sai, đúng hay sai, trắc nghiệm, thi cuối kỳ, chọn phát biểu, true or false, final exam và các biến thể. Đọc lại ngữ cảnh để loại trường hợp nói về thuộc tính Boolean (Hiểu dữ liệu tr. 17) hoặc khoảng cách Hamming (Phân cụm tr. 15).
- So văn bản theo trang sau khi bỏ khoảng trắng, dấu tiếng Việt và chuyển về chữ thường. Cả 1.690 vị trí thuộc 18 bộ slide khớp `slides.json`, tính cả hai vị trí trống. Trang PDF n ứng với phần tử n−1 trong mảng. JSON lặp lại nguồn PDF. Ví dụ trang 54 khóa 1 chỉ còn tiêu đề và số trang. Đã xem trực tiếp ảnh tr. 54–55 và hai trang trống văn bản của Học sâu (23, 91). Chưa OCR toàn bộ hình nên kết quả tìm kiếm chỉ áp dụng cho phần đã kiểm tra.
- Khóa 1, 2, 3, 5, 6, 7, 8, 9, 10, 11 lần lượt trỏ tới Giới thiệu, Hiểu dữ liệu, Tiền xử lý, Luật kết hợp, Phân cụm, Phân lớp đọc thêm, Deep learning, Phân lớp, NLP, Recommendation system. Khóa 24, 21, 20, 18, 22, 19, 17, 23 ứng với các PDF đầu tên 01, 02, 03, 04, 06, 07, 08, 09 của Phan Xuân Hiếu. Riêng `01-course-introduction.pdf` tr. 1 và 23 nêu thi viết hoặc vấn đáp cho bộ bài giảng khác.
- Năm giáo trình Book1, Book2, Book4, Book5, Book6 có lần lượt 740, 746, 513, 659, 518 trang, tổng 3.176. Trong `Book5-Data Mining and Analysis - Fundamental Concepts and Algorithms.pdf` của Zaki và Meira Jr., bốn bài Q1 ghi rõ True or False. §2.7 tr. 76 (in 68) có 3 ý về ngoại lai, §9.6 tr. 292 (in 284) có 4 ý về tập phổ biến, §19.4 tr. 554 (in 546) có 2 ý về entropy và phép chia, §22.5 tr. 646 (in 638) có 2 ý về accuracy và coverage. Đây là 11 nhận định trong 4 bài sách, không kèm thang điểm của lớp.
- Mã nguồn lấy theo SHA nền bằng `git show`. Tệp sinh ngoài Git `dist-v23/index.html` tự ghi V25.2 ở dòng 442, SHA-256 sau chuẩn hóa LF là `7ca290071da43d9e47299e1f23fd181acf469251094f7b52a879782f07cf4cff`, trùng `reports/v25/EXAMS.md`. Tệp `index.html` ở gốc SHA nền chỉ có 1.000 câu. Dùng JSONDecoder đọc Q ở dòng 363 của bản sinh, đếm theo độ dài o và a, so toàn bộ chapters22 với JSON tại SHA nền.

## Bằng chứng trực tiếp từ slide và tài liệu lớp

- `1.KPDL - Gioi thieu (1).pdf`, **PDF tr. 55**, slide “Thi và tính điểm” ghi giữa kỳ 40% là bài tập lớn, cuối kỳ 60% là **thi vấn đáp (cá nhân)**. PDF tr. 54 liệt kê tiền xử lý, phân lớp, đánh giá mô hình, phân cụm, thuộc tính, mẫu phổ biến/luật kết hợp, hệ tư vấn và phân tích chủ đề.
- `KPDL_On tap.docx` tách phần tính toán/công thức, trắc nghiệm và vấn đáp. Phần trắc nghiệm ghi kiến thức chung, hiểu và tiền xử lý dữ liệu, phân cụm, phân lớp và học sâu. Không ghi số mệnh đề Đúng/Sai, điểm mỗi mệnh đề hoặc quy tắc trừ điểm.
- Markdown dòng 30–56 nói rõ chưa có đề cuối kỳ và đáp án chính thức INT3209 trong bộ tài liệu, và yêu cầu không suy đoán ý định người ra đề.
- Markdown dòng 62–73 đề xuất các thao tác hỏi như đổi một từ, điều kiện biên, đọc bảng/nhánh, trạng thái trung gian và nhiều nhận định.
- Dòng 94–126 đặt **19 bài tập + 41 câu lý thuyết/tình huống = 60** cho đề mô phỏng, với 48 chọn một, 12 cho phép chọn nhiều, khoảng 10–14 câu phủ định, 6–8 câu hình và 6–8 câu đọc bảng. Đây là cấu hình thử, không phải tỷ lệ thi đã xác minh.
- Dòng 517–537 lấy thống kê chọn nhiều và dấu hiệu độ dài từ bản tổng hợp **Hệ điều hành**, rồi cảnh báo đó chưa phải thống kê KPDL. Không dùng các tỷ lệ 20,13%, 73,33% hay 24,44% để kết luận về cô Quỳnh.
- Dòng 539–557 nêu bốn kiểu nhiễu để luyện gồm trả lời đại lượng khác, sai một điều kiện, đảo chiều quan hệ, hoặc ghép một vế đúng với một cam kết sai. Người học được yêu cầu xét từng lựa chọn độc lập rồi mới đọc yêu cầu “chọn ĐÚNG” hay “chọn SAI”.
- Dòng 585–608 và 656–661 cho mẫu mệnh đề A–D với lời dẫn “Chọn tất cả phát biểu ĐÚNG/SAI”. Dòng 695–713 có khóa và lỗi của từng lựa chọn. Đây là tài liệu ôn tập tự biên, không phải rubric thi.
- Dòng 889–905 yêu cầu phương án sai gắn với lỗi cụ thể, tránh lựa chọn vô nghĩa và cân bằng độ dài trong phiên bản “kiểm tra thực lực”. Dòng 921, 936, 942, 952–955 yêu cầu xét từng phương án, báo đúng/sai/bỏ trống và chỉ **khi chưa có quy định** mới mặc định một điểm cho câu đúng trọn tập, không trừ. Câu này không xác nhận quy chế thi thật.

### Từ câu chọn nhiều đến từng nhận định

Trong đề ngắn M §8, 3/15 câu cho chọn nhiều. Cả ba có 4 phương án và chọn 2. Tính nhãn từng ý theo M §9 dòng 695–713 cho kết quả dưới đây. Câu 14 (dòng 677–682) cũng hỏi SAI nhưng chỉ chọn một. Đếm từ SAI trong lời dẫn sẽ trộn hai dạng.

| Câu và dòng M | Yêu cầu | Khóa chọn | Nhãn A/B/C/D | Phép kiểm |
|---|---|---|---|---|
| 3 · 569–590 | Chọn tất cả phát biểu ĐÚNG | AC | Đ/S/Đ/S | Hai nhánh cùng cỡ nên SplitInfo = 1. IG bằng Gain Ratio, xấp xỉ 0,1887. |
| 5 · 594–608 | Chọn tất cả phát biểu SAI | BC | Đ/S/S/Đ | Support 35%, confidence 35/50 = 70% vừa đủ ngưỡng. Lift = 0,70/0,80 = 0,875. Đảo chiều vẫn có 35 giỏ chung. |
| 11 · 656–661 | Chọn tất cả phát biểu ĐÚNG | AC | Đ/S/Đ/S | Tập phổ biến cực đại phải đóng. Với hai giỏ A và AB, ngưỡng một giỏ, A đóng nhưng AB cũng phổ biến. |

Mẫu này cho 6/12 ý đúng. Một ô không tích ở câu chọn nhiều có thể là chủ ý loại hoặc bỏ sót. Để đo từng nhận định, yêu cầu đánh dấu rõ Đ hoặc S và giữ riêng trạng thái chưa trả lời.

### Ví dụ tự soạn từ trang bài giảng

| Nhóm theo phần II của đề cương ôn | Nhận định và khóa | Bẫy và nguồn PDF |
|---|---|---|
| Chung | “Đánh giá bài toán thuộc bước hiểu kinh doanh của CRISP-DM.” **Đ** | Phân biệt mục tiêu kinh doanh với huấn luyện mô hình. Khóa 1 tr. 21. |
| Hiểu và tiền xử lý | “Học min–max về [0,1] từ 10 đến 30, giữ nguyên tham số và không cắt ngưỡng, x = 35 cho 1.” **S** | (35−10)/20 = 1,25. Khóa 3 tr. 52, M dòng 649–654. |
| Phân cụm | “Với các khoảng cách chéo 1, 3, 4, 8, complete linkage cho 8.” **Đ** | Lấy max trong một cặp cụm, sau đó mới so giữa các cặp. Khóa 6 tr. 32. |
| Phân lớp | “Có 10 ca dương thật, máy báo dương đúng một ca và không báo nhầm. Recall bằng 1.” **S** | Precision bằng 1, recall bằng 1/10. Khóa 9 tr. 17–18. |
| Học sâu | “Xếp nhiều phép biến đổi affine liên tiếp, không thêm phép phi tuyến, vẫn cho một hàm affine.” **Đ** | Hợp hai phép cho W₂W₁x + W₂b₁ + b₂. Suy ra từ vai trò hàm kích hoạt ở khóa 8 tr. 44. |

**Tỷ lệ kiến thức.** M §3.1 dành 19/60 (31,7%) cho bài tập và 41/60 (68,3%) cho lý thuyết hoặc tình huống. Gộp theo chủ đề được 3 tổng quan, 11 hiểu dữ liệu và tiền xử lý, 11 mẫu và luật, 20 phân lớp kể cả đánh giá, 13 phân cụm và 2 ngoại lai. M không dành hàng riêng cho học sâu dù phần II của DOCX có nêu. Nếu cần một lượt luyện phủ đều năm nhóm, có thể chia 4 ý mỗi nhóm trên 20 ý (20% mỗi nhóm), ghi rõ đây là phương án tự biên. Không suy tỷ trọng thi từ số trang hay tỷ lệ điểm học phần.

## Bằng chứng trực tiếp từ V25

### Cấu trúc ngân hàng

Phân tích `const [Q,T,S,files]=...` trong `dist-v23/index.html` V25.2 cho 1.350 câu.

| Loại | Số câu | Tỷ lệ |
|---|---:|---:|
| Điền số, không lựa chọn | 450 | 33,33% |
| Chọn một, 4 lựa chọn | 700 | 51,85% |
| Chọn nhiều, 5 lựa chọn, 2 đáp án đúng | 99 | 7,33% |
| Chọn nhiều, 5 lựa chọn, 3 đáp án đúng | 88 | 6,52% |
| Chọn nhiều, 5 lựa chọn, 4 đáp án đúng | 13 | 0,96% |
| **Tổng chọn nhiều** | **200** | **14,81%** |

Trong 900 câu có lựa chọn, 200 là chọn nhiều, tức 22,22%. Đây là tỷ lệ ngân hàng, không phải tỷ lệ một đề thi.

`dist-v23/index.html:366` định nghĩa ba loại `Chọn một`, `Chọn nhiều`, `Điền số`. Câu điền số có trọng số 2, hai loại còn lại trọng số 1. `dist-v23/index.html:672` tính tổng điểm theo trọng số.

### Đề thi thử và chấm điểm

Theo `tools/build/v25.py` (hàm integrate) và `content/v25/study.js`, 100 bài suy luận phase 43 dành cho luyện riêng. Đề thường rút từ 1.250 câu đầu. Hàm valid24 trong `content/bank/draw24.js` yêu cầu mỗi chủ đề trong 13 chủ đề đầu có 3–4 câu, ba chủ đề cuối (học sâu, NLP, hệ gợi ý) có 1–3 câu mỗi chủ đề, cộng lại 5–6/55. Chọn nhiều chiếm 8/40 = 20% phần lý thuyết và 8/55 ≈ 14,5% toàn đề.

- `reports/v25/EXAMS.md` ghi mỗi đề thử có 55 ID riêng, 15 câu số đầu, 32 câu chọn một, 8 câu chọn nhiều và tổng 70 điểm. Trong mẫu 40 câu lý thuyết, có 9–14 câu chứa `SAI|KHÔNG|NGOẠI TRỪ`. Đây là kiểm định cấu trúc sinh đề, không phải dữ liệu đề thật.
- `dist-v23/index.html:549–569` kiểm tra số câu, nhóm chủ đề, chọn một/chọn nhiều và số câu phủ định.
- `dist-v23/index.html:674–677` chấm lựa chọn theo **khớp toàn bộ tập đáp án**. Không có điểm một phần cho câu chọn nhiều. Câu điền số chấp nhận sai số 0,000500000001.
- `dist-v23/index.html:684–690` ghi câu bỏ trống là 0 điểm. `dist-v23/index.html:672` cho điền số 2 điểm, chọn một/chọn nhiều 1 điểm.
- Không tìm thấy trong V25 một loại câu thi độc lập tên Đúng/Sai, chấm từng mệnh đề con hoặc điểm âm.

### Đúng/Sai trong V25 nằm ở sổ luyện

`content/focus/focus.js:23–80` là sổ “Dễ nhầm”. Mỗi mục có `claim`, boolean `correct`, nút `Đúng` và `Sai`, rồi so sánh lựa chọn với `t.correct`. Chú thích giao diện xác định đây là luyện riêng, không tính điểm thi.

`content/focus/chapters.json` có 9 chương và 2 chuyên đề, mỗi nhóm 4 mệnh đề, tổng **44 mệnh đề**. Mỗi nhóm có 2 đúng và 2 sai (22 Đ, 22 S toàn bộ), đóng góp 4/44 ≈ 9,1%. Các nhận định có thể khác bài trong cùng chương. Nhóm 6 đổi `≤` thành `<` tại nút gốc. Nhóm 5 hỏi liệu hết điểm đổi cụm đã bảo đảm SSE nhỏ nhất toàn cục. Hàm score đếm số nhận định khớp khóa trên tổng nhóm và báo riêng số chưa làm. Không nên khóa cứng 2 Đ và 2 S khi luyện vì người học có thể suy ra ý cuối từ ba ý đầu.

## Nghiên cứu gốc đối chiếu

### MTF và cách chấm

1. Tsai & Suen, *A Brief Report on a Comparison of Six Scoring Methods for Multiple True-False Items*, *Educational and Psychological Measurement* 53(2), DOI `10.1177/0013164493053002008`, [bài báo](https://journals.sagepub.com/doi/10.1177/0013164493053002008). Theo tóm tắt của tác giả, khác biệt về độ tin cậy và khả năng phân biệt giữa sáu cách chấm không có ý nghĩa thống kê. Multiple-true-false, correction-for-guessing và let-omit dễ hơn sau điều chỉnh, multiple-response cho trung bình điểm thấp hơn. Không có một cách chấm tối ưu rõ ràng cho diễn giải chuẩn hóa. Với chuẩn đạt, cách chấm ảnh hưởng mốc đỗ và diễn giải.
2. Brassil & Couch, *Multiple-true-false questions reveal more thoroughly the complexity of student thinking than multiple-choice questions*, *International Journal of STEM Education* 6, 2019, DOI `10.1186/s40594-019-0169-0`, [toàn văn](https://link.springer.com/article/10.1186/s40594-019-0169-0). Ở mục Methods và Results, dữ liệu 194 sinh viên đồng ý tham gia được phân tích bằng mô hình IRT Bayes trên các câu cùng nội dung ở hai định dạng. MTF biểu thị tốt hơn mức hiểu đầy đủ, hiểu một phần và các ngộ nhận vì đánh giá từng lựa chọn. Tỷ lệ đoán ngẫu nhiên cũng khác, khoảng 25% cho một lựa chọn MC bốn phương án so với 50% cho mỗi mệnh đề MTF, nên không so sánh điểm thô mà bỏ qua thiết kế chấm.
3. Lahner et al., *Multiple true-false items: a comparison of scoring algorithms*, PMID `29189963`, [PubMed](https://pubmed.ncbi.nlm.nih.gov/29189963/). [Bản tác giả, tr. 1](https://boris-portal.unibe.ch/bitstreams/c36e92ed-f313-4141-b0e5-230992bf8034/download#page=1) phân tích 998 câu MTF trong 37 kỳ thi y khoa. Với 3/4 ý đúng, chấm trọn nhóm cho 0, PS50 cho 0,5 và PS1/n cho 0,75. Hai cách cho điểm từng phần đạt α = 0,75 so với α = 0,70 khi chấm trọn nhóm. Khác biệt trong mẫu này rõ hơn kết quả của Tsai và Suen. Không chuyển các hệ số sang INT3209.

### Item-writing, phủ định và dấu hiệu độ dài

1. Downing, *The effects of violating standard item writing principles on tests and students*, *Advances in Health Sciences Education* 10, 2005, DOI `10.1007/s10459-004-4019-5`, [PubMed](https://pubmed.ncbi.nlm.nih.gov/16078098/). Bốn bài thi được phân loại mù bởi ba giám khảo. 36–65% item bị xem là vi phạm, item lỗi khó hơn 0–15 điểm phần trăm, và tỷ lệ đỗ trên item chuẩn là 53% so với 47% trên item lỗi. Lỗi viết tạo phương sai không liên quan đến cấu trúc cần đo và gây bất lợi cho một số người thi.
2. Pham, Besanko & Devitt, *Examining the impact of specific types of item-writing flaws*, DOI `10.15694/mep.2018.0000225.1`, [PubMed](https://pubmed.ncbi.nlm.nih.gov/38089249/) và [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10711986/). Thiết kế crossover gồm 100 cặp câu, thử 10 loại lỗi. Chỉ 4/10 dự đoán ảnh hưởng điểm trung bình được xác nhận. “Đáp án dài nhất là đúng” và một số dấu hiệu từ ngữ có thể làm điểm tăng, trong khi “ý trung tâm nằm trong lựa chọn thay vì stem” làm điểm giảm. Độ dài cần kiểm soát khi kiểm tra thực lực, nhưng không chứng minh ý định dùng bẫy của cô.

## Kết luận chắc chắn

- Slide cô Quỳnh trong bộ tài liệu ghi cuối kỳ 60% là vấn đáp cá nhân ở PDF tr. 55.
- Tài liệu ôn tập có câu nhiều mệnh đề A–D với lời dẫn chọn phát biểu ĐÚNG/SAI. Bẫy được viết quanh điều kiện, tử/mẫu số, chiều quan hệ, trạng thái trung gian và cam kết “luôn”.
- V25 có chọn một, chọn nhiều và điền số. Câu chọn nhiều yêu cầu khớp toàn bộ tập đáp án, không partial credit và không điểm âm.
- V25 có sổ luyện boolean Đúng/Sai riêng, 44 mệnh đề, không tính vào điểm thi.
- Nghiên cứu MTF không ủng hộ một cách chấm duy nhất tốt nhất. Cách chấm phải công bố vì ảnh hưởng độ khó và diễn giải.
- Hai nghiên cứu về viết câu hỏi khảo sát câu chọn đáp án trong giáo dục y khoa. Áp dụng thận trọng vào luyện Đúng/Sai bằng cách giữ một kết luận có thể kiểm chứng mỗi ý, nêu rõ điều kiện biên, tránh phủ định kép và giải thích phản ví dụ cho ý sai. Không gán mức ảnh hưởng của từng lỗi sang lớp này.

## Kết luận chưa chắc chắn

- Thông báo xác nhận có câu Đúng/Sai. Chưa có bằng chứng về cách gom 4 mệnh đề mỗi câu, tỷ lệ 2 đúng + 2 sai hoặc quy tắc chấm từng phần.
- Không có tỷ lệ kiến thức của đề cuối kỳ hiện tại. Các tỷ lệ 19/41, 48/12 và 10–14 chỉ là mô phỏng.
- Không có bằng chứng cô chủ ý dùng “đáp án dài nhất” hay phủ định như bẫy.
- Không dùng thống kê từ bản tổng hợp Hệ điều hành để suy đoán INT3209.
- Khi có ma trận và biểu điểm chính thức, cập nhật cấu hình và quy tắc chấm luyện tập.

## Kiểm định khi có đề thật

Ghi một dòng cho mỗi mệnh đề với mã đề, câu, mệnh đề, chủ đề, đáp án chính thức, nguồn slide/trang, điểm mệnh đề, partial credit, điểm âm và tình trạng đủ dữ kiện. Tách MC, multiple-response và MTF. Chỉ tính tỷ lệ sau khi có toàn bộ đề và rubric. Nếu nhiều mệnh đề chỉ được trả lời bằng một tập lựa chọn, phải xác định đó là multiple-response hay MTF trước khi suy ra cách chấm.

## Nguồn cục bộ

- `../Tai-lieu-KPDL/INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh.md`, dòng 30–56, 62–73, 94–126, 517–557, 563–565, 585–608, 656–713, 889–955.
- `../Tai-lieu-KPDL/slides.json`, khóa `1`, slide 54–55 ánh xạ tới `1.KPDL - Gioi thieu (1).pdf`, PDF tr. 54–55.
- `dist-v23/index.html`, dòng 366, 549–569, 672–677, 684–690 và `content/focus/focus.js`, dòng 23–80.
- `reports/v25/EXAMS.md`, phần “Kiểm thử rút đề và chấm điểm”.

## Từ mẫu thử đến đề giấy

Thiết kế dùng một quyết định Đúng hoặc Sai cho từng nhận định. Kiểm tra trước bằng bốn mẫu, sau đó áp dụng cùng tiêu chí vào 40 nhận định mỗi nhóm. Các câu tự biên dưới đây minh họa cách xét một điều kiện. Số liệu lấy từ bài luyện, không phải câu của giảng viên.

| Mục lý thuyết | Nhận định thử | Khóa và điểm cần xét |
|---|---|---|
| 1.4 | Một khách mua A sáng và B chiều ở hai hóa đơn. Có một hóa đơn chứa cả hai. | Sai. Đổi đơn vị từ khách sang hóa đơn làm thay đổi kết luận. |
| 2.3 | Q1 = 4, Q3 = 10. Giá trị 19 vượt rào trên 1,5 IQR. | Sai. 19 đúng bằng rào trên. |
| 5.6 | Tập {0, 2, 4}, ε = 2, MinPts = 3, tính cả chính điểm và dùng lân cận đóng. Điểm 2 là lõi. | Đúng. Cả ba khoảng cách đều không vượt ε. |
| 6.8 | Hàng dự đoán, cột nhãn thật. Ô hàng âm cột dương là FN. | Đúng. Mẫu dương bị dự đoán âm. |

Mỗi câu có lời giải kèm mục lý thuyết để tra nguồn. Đề mặc định có 11 bài số phủ 11 nhóm, 16 câu chọn một và 20 nhận định, 5 nhận định mỗi nhóm. Tám mã đề phủ 160 nhận định không lặp. Số đúng trong từng đề thay đổi. Không dùng quy tắc suy số đáp án từ vị trí. Khi thay số câu, đề lấy tiếp dữ liệu của mã kế tiếp nên có thể trùng giữa các mã. Chế độ cấp tốc lấy 3 bài số, 4 chọn một, 5 Đúng/Sai. Mỗi câu đúng tính một lượt đúng, không trừ điểm và không quy đổi sang điểm thi.
