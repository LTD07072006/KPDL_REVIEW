# INT3209 KPDL · Kế hoạch giao việc cho T3 Code từ V14 đến V20

**20 phase · 6 mốc bàn giao · 1 prompt điều phối · 1 prompt cho mỗi phase**

[Website V14](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/) · [Đề DM01](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/dm01.html) · [Bài tập](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/1/1) · [Lý thuyết](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/1) · [Đọc hình](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/1/figs)

Đây là kế hoạch đề xuất, chưa chạy các phase. V14 là mốc đã có. V15 là báo cáo kiểm định. V16 là bản sửa đầu tiên nên dùng để ôn thi. V17–V20 mở rộng theo kết quả kiểm định và thời gian còn lại.

## Bắt đầu trong T3 Code

1. Mở đúng thư mục dự án. Nếu có mã mới hơn V14, dùng bản mới làm nền và ghi lại phần khác biệt. Nếu chỉ có ZIP, giải nén vào thư mục riêng. Giữ nguyên bản gốc.
2. Lưu file này tại `docs/INT3209-T3-Phases.md`. Đặt `INT3209-KPDL-Context-V14.md` cạnh file kế hoạch. Cho T3 Code biết đường dẫn bộ 24 PDF, đề cương DOCX và Markdown chiến thuật. Có thể để nguồn học ngoài repo để tránh đưa PDF lên web.
3. Dán prompt điều phối bên dưới vào thread chính. Lượt đầu chạy **P00**. Khi P00 đã có dữ liệu chuẩn, giao P01–P04 cho các thread riêng hoặc làm tuần tự.
4. Nếu chỉ có một thread, dùng cùng prompt và thay mã phase. Nếu còn ít thời gian trước kỳ thi, làm tới **P09**, sau đó chọn **P10** và **P16** theo nhu cầu. Không cần làm trọn V20 để có bản ôn hữu ích.

### Prompt điều phối dùng ngay

```text
Đọc docs/INT3209-T3-Phases.md và docs/INT3209-KPDL-Context-V14.md.
Bạn là người điều phối dự án INT3209 KPDL. Lượt này thực hiện P00.
Tìm đúng mã đang dùng, đối chiếu số liệu thực tế, tạo bộ kiểm tra nền
và danh sách batch để các thread P01–P04 có thể làm việc độc lập.
Nếu dự án có cấu trúc khác file context, ghi chênh lệch trước khi chọn nguồn dữ liệu.

Giữ thay đổi hiện có của người dùng. Chỉ sửa trong phạm vi phase.
Không phát hành web, không đẩy lên remote, không ghi đè bản gốc.
Nếu thiếu nguồn, ghi chính xác tệp thiếu và phạm vi chưa kiểm được.
Tiếp tục mọi kiểm tra không phụ thuộc vào nguồn thiếu.
Không suy ra đáp án đúng từ khóa đáp án có sẵn rồi gọi đó là kiểm chứng độc lập.

Kết thúc bằng kết quả thực tế, file đã tạo, lệnh và kết quả test,
phần chưa xác minh, nhánh hoặc commit đang dùng, và prompt tiếp theo.
Tạo WORKLOG.md ghi trạng thái từng phase. Khi đọc xong phải bắt tay làm.
```

### Prompt dùng lại cho các lượt sau

```text
Đọc docs/INT3209-T3-Phases.md, WORKLOG.md và các đầu ra mà phase cần.
Thực hiện [Pxx], phạm vi [batch hoặc toàn phase]. Đọc thẻ công việc tương ứng.
Kiểm tra đầu vào có cùng phiên bản dữ liệu. Nếu đầu vào thay đổi,
tính lại các kết quả bị ảnh hưởng. Không sửa ngoài phạm vi đã giao.
Làm đến khi đạt tiêu chí nghiệm thu hoặc có trở ngại cụ thể.
Ghi bằng chứng, số đã kiểm trên tổng số, phần còn thiếu và bước tiếp theo.
Không deploy. Nếu chạy ở worktree phụ, ghi handoff riêng trong thư mục
của phase, để thread điều phối cập nhật WORKLOG.md sau khi tổng hợp.
```

## Bản đồ thực hiện

| Mốc | Phase | Sản phẩm để nghiệm thu | Khi nào chuyển tiếp |
|---|---|---|---|
| V15 · Kiểm định | P00–P05 | Bản dữ liệu chuẩn, báo cáo học thuật, tính lại, ma trận nguồn, backlog | Mỗi câu có trạng thái. Biết câu nào cần sửa hoặc chưa đủ bằng chứng |
| V16 · Sửa lỗi | P06–P09 | Ngân hàng đã sửa, bộ kiểm thử, lịch sử tương thích | Không còn lỗi chặn phát hành trong phần được chấm |
| V17 · Hình và bài giảng | P10–P12 | Câu hỏi đọc hình, mô phỏng thuật toán, bài giải và lý thuyết bổ sung | Dữ liệu, hình và đáp án khớp nhau |
| V18 · Ôn cá nhân | P13–P15 | Phân tích điểm yếu, lịch ôn, thẻ nhớ và tờ công thức | Học lại đúng hạn, có thể khôi phục tiến độ |
| V19 · Luyện thi | P16–P17 | Đề cố định, chế độ thi, luyện vấn đáp | Các đề đạt ma trận, có đáp án và nguồn |
| V20 · Bàn giao | P18–P19 | Giao diện, kiểm thử cuối, gói ZIP, hướng dẫn quay lại bản cũ | Chạy cục bộ và bản xem thử đạt yêu cầu |

### Cách chia thread và worktree

| Thread | Vai trò gợi ý | Đợt 1 | Đợt 2 | Đợt 3 |
|---|---|---|---|---|
| A · Điều phối | Astra | P00, sau đó P05 | P06 và P09 | Tích hợp các mốc, P19 |
| B · Kiến thức | Astra | P01 | P07 | P12 và P17 |
| C · Tính toán | Astra | P02 | Kiểm tra lại bài số của P07 | P11 và kiểm chứng các mô phỏng |
| D · Nội dung và giao diện | Hydrogen | P04 | P08 | P10 và P18 |
| E · Phản biện | Neon hoặc thread độc lập | P03 | Kiểm tra chéo P07–P09 | Kiểm tra độc lập V17–V20 |

Tên model là gợi ý theo cách làm việc hiện tại. Có thể dùng ba thread A, B, C và lần lượt giao vai trò D, E. Những phase P13–P16 được phân theo phụ thuộc ghi trên từng thẻ. Để tiết kiệm quota, dùng script đếm và đối chiếu cấu trúc trước. Chỉ đưa vào mỗi lượt đọc các câu, trang tài liệu và phát hiện liên quan.

- Từ cùng một commit P00, tạo các worktree riêng, ví dụ `audit/p01-theory`, `audit/p02-numeric`, `audit/p03-style`, `audit/p04-coverage`. Nếu chưa dùng Git, tạo bản sao làm việc riêng và ghi cùng mã phiên bản dữ liệu.
- Mỗi thread ghi đúng thư mục được giao. Chỉ A hợp nhất dữ liệu và sinh lại trang chính. Không cho nhiều thread cùng sửa khối dữ liệu nhúng trong `index.html`.
- Khi P01 cần chia nhỏ, giao từng batch có danh sách ID không giao nhau. P02 cũng vậy. P03 cần đọc toàn ngân hàng để bắt trùng giữa các batch.
- Mỗi handoff ghi mốc nguồn, ID đã xử lý, lệnh chạy lại, tệp thay đổi, số lỗi theo mức và các quyết định còn mở. Không đưa PDF, hồ sơ cá nhân hoặc dữ liệu bài làm thật vào gói web.

## Quy ước nghiệm thu chung

### Số liệu nền V14 cần đo lại ở P00

| Hạng mục | Mốc V14 |
|---|---|
| Ngân hàng | 1.000 câu gồm 560 chọn một, 160 chọn nhiều và 280 điền số |
| Câu 1–600 | 336 chọn một, 96 chọn nhiều, 168 điền số |
| Câu 601–1.000 | 224 chọn một, 64 chọn nhiều, 112 điền số |
| 90 câu thay ở V10 | 54 ở 600 câu đầu, 36 ở nhóm nâng cao. Đây là tập con |
| Đề thi | 15 bài số đầu tiên, 32 chọn một, 8 chọn nhiều. 70 điểm tối đa |
| Phân bố | 16 nhóm. 13 nhóm đầu mỗi nhóm 3–4 câu mỗi đề. Học sâu, NLP, Hệ gợi ý có 33 câu mỗi bài trong kho và tổng cộng 5–6 câu mỗi đề |
| Các kiểu ôn | 9 bài, 2 chuyên đề, 24 PDF. Một câu có thể dẫn nhiều tài liệu |
| Bài tập | 9 dạng, 50 ví dụ và 78 câu luyện khác nhau lấy từ kho |
| Lý thuyết riêng | 65 mục, 48 câu chọn một, 17 chọn nhiều, 39 mục có hình và 21 mục đổi được trường hợp |
| Trong 1.000 câu chính | 293 trường bảng có dữ liệu và 16 trường hình có dữ liệu. Hai số này không cộng vào nhau |
| Lưu tiến độ | Kiểm tra hai khóa cũ `int3209.quiz.dm07` và `int3209.theory.reader.14`, cả phiên đang làm và lịch sử 50 lượt |
| Độ dài | 140/560 chọn một, 87/160 chọn nhiều, tổng 227/720 ≈ 31,53%. Một đề có 10–14/40 theo tiêu chí V14 |

**Cách hiểu các số.** Bộ chấm hiện dùng ID bắt đầu từ 0. Báo cáo cho người học dùng số câu bắt đầu từ 1. Đếm đáp án dài nhất bằng cách so độ dài lớn nhất trong nhóm đúng với độ dài lớn nhất trong nhóm sai, chỉ tính khi lớn hơn hẳn. Ở câu chọn nhiều, nhiều phương án cùng đúng khiến chỉ số này dễ cao hơn. Đo thêm theo số đáp án đúng và độ dài trung bình. Không kéo dài đáp án sai chỉ để đạt một tỷ lệ.

**Cách áp dụng.** Giữ ma trận đề và cách chấm đã chốt. Số lượng học liệu mở rộng ở các phase sau là mục tiêu đề xuất. Khi phát hiện nguồn chưa đủ rõ, ghi lại quy ước hoặc thay câu đã kiểm chứng tương đương trước khi mở chấm. Không tăng tổng số câu để che vị trí lỗi.

### Trạng thái và mức độ lỗi

Dùng mã phase P00–P19 và mức lỗi S0–S3 để tránh nhầm hai hệ thống.

| Mức | Ví dụ | Xử lý |
|---|---|---|
| S0 | Khóa sai, có nhiều kết quả hợp lệ dù yêu cầu duy nhất, chấm sai, mất tiến độ | Chặn phát hành phần liên quan, tạo ca kiểm thử tái hiện |
| S1 | Thiếu giả thiết ảnh hưởng kết luận, lời giải mâu thuẫn, hình cho dữ liệu sai | Sửa và kiểm lại độc lập trước khi dùng để chấm |
| S2 | Trùng thao tác, nhiễu quá dễ, diễn đạt gượng, nguồn quá rộng | Xếp ưu tiên theo độ ảnh hưởng và tần suất gặp |
| S3 | Chính tả, trình bày, cải thiện thao tác | Gom vào đợt chỉnh giao diện |

Mỗi câu có một trạng thái chính gồm `verified`, `issue`, `needs_source`, `needs_review` hoặc `not_checked`. Một câu có thể có nhiều phát hiện. Không đánh dấu verified chỉ vì mã chấm khớp đáp án được lưu.

### Mẫu bản ghi cho mỗi câu

```json
{
  "display_id": 1,
  "id": 0,
  "bank_version": "v14",
  "kind": "single",
  "status": "not_checked",
  "sources": [],
  "independent_answer": null,
  "stored_answer": null,
  "findings": [],
  "test_case": null,
  "reviewer": null
}
```

Khi có phát hiện, ghi mã lỗi, mức S0–S3, nội dung đang có, bằng chứng, tài liệu và trang, đề xuất sửa, độ tin cậy và cách kiểm tra lại. Đáp án phải gắn với nội dung phương án hoặc chỉ số gốc. A–D trên màn hình có thể bị đảo.

---

## V15 · Lập báo cáo kiểm định

### P00 · Chốt phiên bản và tạo bộ kiểm tra nền

**Phụ thuộc** — Có mã nguồn. **Chủ trì** — A. **Ghi ở** — `tools/audit/`, `audits/v15/base/`, `WORKLOG.md`.

- Xác định web chạy từ `index.html` ở gốc ZIP hay `dist/index.html` trong dự án. Kiểm tra branch, commit và thay đổi chưa commit. Ghi nhận bản nguồn đã chọn.
- Trích dữ liệu `Q, T, S, files`, `manualData`, `manualTopics`, `thBook`, `thFigs` bằng cách đọc cấu trúc dữ liệu an toàn. Giữ chuỗi Unicode, thứ tự phương án, bảng và ID.
- Tạo `manifest.json`, `bank.json`, `baseline.md`, `batches.json`. Ghi dấu kiểm tra phiên bản, số lượng từng loại và các đường dẫn thiếu. Không cần đưa nội dung PDF vào Git.
- Chia lý thuyết thành 12 batch × 60 câu, bài số thành 14 batch × 20 câu nếu số liệu đúng V14. Chia theo loại rồi theo chủ đề, lưu danh sách ID cụ thể vì các ID liên tiếp không cùng loại. Đánh cờ nâng cao và 90 vị trí thay từ V10.

**Đạt khi** — Hợp các batch chứa đủ 1.000 ID duy nhất. Có lệnh tái tạo báo cáo từ thư mục sạch. Chạy lại không làm đổi bản web. Nếu dữ liệu mới khác V14, nêu số liệu mới và điều chỉnh batch cuối thay vì bỏ sót câu.

**Prompt** — Dùng prompt điều phối đầu file. Sau P00 có thể chạy đồng thời P01–P04.

### P01 · Đọc và kiểm chứng toàn bộ 720 câu lý thuyết

**Sau P00 · B ·** `audits/v15/theory/`

- Mỗi lượt xử lý một batch. Khi suy luận lần đầu, ẩn `a`, `why`, `idea` và lời giải. Đọc dữ kiện, bảng, hình và phần tài liệu liên quan. Ghi kết luận độc lập cho từng phương án trước khi so khóa.
- Đánh dấu câu phủ định, điều kiện cần và đủ, từ tuyệt đối, trường hợp hòa, ranh giới và quy ước. Với mệnh đề sai, ghi phản ví dụ hoặc chỉ ra điều kiện thiếu.
- Kiểm tra từng trích dẫn theo đúng tệp và số trang PDF. Công thức hoặc hình không đọc được từ lớp chữ cần xem trang gốc. Ghi đúng phần thiếu khi chưa có quyền đọc nguồn.
- Đọc lại toàn bộ S0/S1 và các câu có nhiều cách hiểu bằng một lượt độc lập. Đối chiếu cả phần giải thích đúng lẫn lý do loại lựa chọn sai.

**Đầu ra và nghiệm thu** — `batch-XX.jsonl` và `THEORY_AUDIT.md`. 720 ID có trạng thái, gồm 560 chọn một và 160 chọn nhiều. Báo riêng số đã xem đủ bốn lựa chọn, số có bằng chứng và số còn thiếu.

```text
Chạy P01 cho batch lý thuyết chưa có kết quả đầu tiên. Giải độc lập
trước khi mở khóa. Ghi kết luận và nguồn từng phương án. Lưu checkpoint
theo ID để có thể chạy tiếp batch sau mà không đọc lại phần đã hoàn tất.
```

### P02 · Tính lại độc lập 280 bài điền số

**Sau P00 · C ·** `tools/numeric/`, `audits/v15/numeric/`

- Tách dữ kiện từ câu dẫn, bảng và hình. Người viết bộ giải không lấy số trung gian từ `steps`, `formula`, `e` hoặc `a`. Khóa đáp án chỉ đưa vào bước so sánh cuối.
- Bắt đầu bằng các họ có nhiều câu như khoảng cách, Bayes, cây, chỉ số đánh giá và phân cụm. Với từng câu ghi đầu vào, công thức, kết quả chưa làm tròn, kết quả cần nhập và sai lệch với khóa.
- Kiểm tra log₂, xác suất 0, chia 0, tứ phân vị, độ lệch chuẩn mẫu/tổng thể, xét chính điểm trong MinPts, liên kết giữa cụm, micro/macro, Laplace, quy tắc xử lý hòa và dấu bằng.
- Dùng số chính xác khi có thể. Câu chưa tự động hóa cần có phép tính tay tái lập hoặc trạng thái chờ. Thử dấu chấm, dấu phẩy, giá trị âm, khoảng quanh sai số 0,0005 và trường hợp phần trăm.

**Đầu ra và nghiệm thu** — Bộ giải chạy lại được, `cases.jsonl`, `NUMERICAL_VERIFICATION.md`. Tổng số đã kiểm bằng mã, kiểm tay và chưa xác minh bằng 280. Có ít nhất một ca kiểm tra biết trước cho mỗi họ công thức đã triển khai. Nếu cố ý đổi khóa trong dữ liệu thử, bộ so sánh phải phát hiện.

```text
Chạy P02, bắt đầu bằng batch 20 câu. Tách bộ giải khỏi bộ so khóa.
Lưu phép tính có thể tái lập và test biên. Sau khi kiểm tra lượt đầu,
tái sử dụng bộ giải cho những batch còn lại, liệt kê rõ ID cần giải tay.
```

### P03 · Tìm trùng ý và đánh giá phong cách DM01

**Sau P00 · E ·** `audits/v15/style/`

- So cả kho với nhau, kể cả cặp 1–600 với 601–1.000. Gắn nhãn khái niệm, dữ kiện, thao tác và đại lượng cần tìm. Dùng chuẩn hóa văn bản hoặc TF-IDF để đề cử cặp gần nhau, sau đó đọc lại.
- Phân loại “trùng gần nguyên văn”, “thay số cùng thao tác”, “đảo chiều”, “chung dữ kiện nhưng khác kỹ năng”, “biến thể cần giữ”. Không tự động xóa bằng ngưỡng tương đồng.
- Kiểm tra câu dẫn toàn văn, phương án nhiễu, độ nổi bật của đáp án đúng, lặp từ tuyệt đối, phủ định kép và tình huống học thuộc mẹo. Tách chỉ số độ dài cho câu có 1, 2 và 3 đáp án đúng.
- Đối chiếu đề cố định DM01, ảnh Entropy/Gini, tệp chiến thuật và hai Google Docs nếu truy cập được. Đánh giá mức giống theo dạng câu và thao tác, không gán xác suất trúng đề thật.

**Đầu ra và nghiệm thu** — `SEMANTIC_DUPLICATES.md`, `pairs.csv`, `EXAM_STYLE_AUDIT.md`. Mỗi cặp đề nghị thay có hai ID, lý do và kỹ năng mới đề xuất. Mỗi nhận định về tỷ lệ có tử số, mẫu số và cách đếm.

```text
Chạy P03 trên toàn bộ kho. Lập danh sách cặp nghi trùng, đọc lại từng
cặp được kiến nghị sửa và tách cặp chung bảng có chủ đích. Phân tích
độ dài theo số đáp án đúng. Không thay nội dung ở phase này.
```

### P04 · Kiểm tra độ phủ 24 PDF, hình và bài hướng dẫn

**Sau P00 · D ·** `audits/v15/coverage/`

- Tạo bảng theo tên PDF, chương hoặc trang, khái niệm, công thức, hình, bảng, mã giả, ID câu, ví dụ bài tập và mục lý thuyết tương ứng. Ghi riêng “có dẫn”, “đã đối chiếu” và “chưa xem”.
- Dùng đề cương `KPDL_On tap.docx` và slide đúng lớp để ưu tiên. Với sách dày, đánh dấu chương liên quan và phạm vi đã đọc. Không dùng số tệp được dẫn để suy ra đã đọc trọn 4.974 trang.
- Kiểm tra cả 50 ví dụ, liên kết 78 câu luyện, 65 câu tự kiểm tra, 39 mục có hình và 68 trạng thái SVG. Xác định dữ kiện nào người học phải tự đọc từ hình.
- Thống kê riêng câu dùng hình, câu có bảng, câu thật sự cần suy luận thị giác. Ưu tiên kỹ năng thiếu và chủ đề có nhiều lỗi từ P01–P02 khi hợp nhất.

**Đầu ra và nghiệm thu** — `SLIDE_COVERAGE.csv`, `VISUAL_COVERAGE.md`, `GUIDE_AUDIT.md`. Đủ danh mục 24 tệp với phạm vi thực đọc, chín dạng bài tập và 11 nhóm bài học. Mỗi khoảng trống có đề xuất cụ thể kèm nguồn hoặc ghi chờ nguồn.

```text
Chạy P04. Lập ma trận nguồn tới câu hỏi và học liệu. Xem trang gốc
khi cần đọc hình. Chỉ ra những kỹ năng chưa được hỏi, phân biệt
thiếu nội dung với đã có nội dung nhưng thiếu dẫn nguồn.
```

### P05 · Hợp nhất phát hiện và chốt thứ tự sửa

**Sau P01–P04 · A và E ·** `audits/v15/`

- Hợp nhất theo ID và phiên bản. Nếu hai báo cáo mâu thuẫn, giữ cả hai kết luận và dẫn chứng, kiểm tra lại giả thiết trước khi chốt.
- Tạo danh sách ưu tiên S0 → S1 → S2 → S3. Trong cùng mức ưu tiên lỗi ảnh hưởng nhiều câu hoặc xuất hiện thường xuyên. Mỗi dòng ghi người phụ trách, cách sửa, tiêu chí và ca kiểm thử.
- Viết báo cáo một trang nêu số câu thực sự đã xác minh, lỗi theo nhóm kiến thức, điểm còn thiếu tài liệu và danh sách cần thay. UUID hoặc tên phát hiện phải ổn định qua lần chạy tiếp.

**Đầu ra và nghiệm thu** — `ACADEMIC_AUDIT.md`, `QUESTION_ISSUES.json`, `IMPROVEMENT_ROADMAP.md`. Đủ 1.000 trạng thái chính. Báo cáo tách số câu bị ảnh hưởng khỏi số lỗi. V15 không sửa web hoặc deploy.

```text
Chạy P05. Hợp nhất và kiểm định chéo bốn báo cáo, xử lý xung đột,
xếp thứ tự sửa, nêu số chưa được xác minh. Tạo danh sách batch V16
để mỗi ID chỉ có một chủ sở hữu. Giữ nguyên mã web.
```

## V16 · Sửa nội dung và bảo vệ tiến độ

### P06 · Tạo cách sửa dữ liệu có kiểm soát

**Sau P05 · A ·** `tools/build/`, `tests/regression/`, `content/` nếu phù hợp cấu trúc repo.

- Dùng cách build hiện có nếu có. Với ZIP HTML thuần, tạo công cụ nhỏ để đọc và sinh lại đúng khối dữ liệu. Chỉ duy trì một nguồn dữ liệu chính. Đầu ra vẫn mở được bằng cách nhấp đúp `index.html`.
- Định nghĩa thay đổi theo ID, phiên bản nguồn, trường cũ, trường mới và lý do. Dừng khi dữ liệu gốc của ID đã thay đổi. Mỗi ID có phiên bản nội dung khi đổi nghĩa, đổi đáp án hoặc đổi thứ tự lựa chọn.
- Tạo ca thử cho một phiên đang làm, một lượt đã nộp, một câu chọn nhiều được đảo, một câu bài số, danh sách học lại và dữ liệu cũ thiếu trường. Dùng bài làm giả lập.
- Đặt quy tắc giữ câu cũ để xem lại. Nếu câu đã đổi nghĩa, hiển thị phiên bản cũ hoặc đánh dấu cần làm lại. Không gán câu trả lời cũ sang câu khác chỉ vì cùng ID.

**Đạt khi** — Chưa áp dụng sửa đổi thì so dữ liệu cũ và mới bằng nhau. Có thể chạy build hai lần cho cùng kết quả. Trang chủ và tám trang phụ vẫn mở được. Có cách hoàn tác bản vá thử.

```text
Chạy P06. Tạo đường sửa theo ID, kiểm tra phiên bản, test build
không đổi dữ liệu và bộ dữ liệu lịch sử giả lập. Giữ web tĩnh và
khả năng dùng offline. Chưa áp dụng các thay đổi học thuật.
```

### P07 · Sửa khóa, dữ kiện, lời giải và nguồn

**Sau P06 · B và C ·** `patches/v16/academic/`

- Sửa S0 rồi S1. B phụ trách lý thuyết, C phụ trách bài số. Đối với câu có lỗi ở cả dữ kiện và lời giải, sửa trọn gói trong cùng một bản vá.
- Mỗi câu lý thuyết có lập luận cốt lõi và giải thích đủ bốn lựa chọn. Mỗi bài số có công thức, ký hiệu, số liệu, bước tính, kết quả và cách nhập. Chỉ làm tròn ở cuối trừ khi đề yêu cầu khác.
- Kiểm tra tác động dây chuyền tới các câu chung bảng, liên kết từ hướng dẫn, ví dụ và hình. Giải lại độc lập sau khi sửa. Nếu không thể xác lập đáp án duy nhất, viết lại giả thiết hoặc thay bằng câu cùng loại có nguồn.
- Chạy theo đợt 10–20 lỗi có liên quan. Chuyển cho người kiểm tra độc lập trước khi đóng lỗi. Không sửa chỉ dựa trên điểm tương đồng từ P03.

**Đạt khi** — Mỗi lỗi đã đóng có bản trước/sau, dẫn chứng, kết quả kiểm tra và ID. Phần còn thiếu nguồn ghi tách biệt. Không còn khóa sai đã biết được đưa vào đề phát hành.

```text
Chạy P07 cho nhóm S0/S1 chưa xử lý có mức ảnh hưởng cao nhất.
Sửa trọn câu và các liên kết phụ thuộc. Gửi bản vá theo ID cùng
bằng chứng trước/sau. Chạy lại các phép tính và test bị ảnh hưởng.
```

### P08 · Thay câu trùng và cải thiện phương án nhiễu

**Sau P06 · D ·** `patches/v16/style/`. Chạy song song P07 với ID tách biệt. ID giao nhau xử lý sau khi đọc bản sửa P07.

- Chọn câu cần thay theo P03 và kiến thức thiếu ở P04. Giữ loại câu, nhóm kiến thức, phần thường/nâng cao và vai trò trong cụm dữ kiện. Khi cần chuyển nhóm, tính lại ma trận trước khi hợp nhất.
- Viết lại câu dẫn theo trình tự tình huống → điều kiện → câu hỏi. Mỗi phương án sai nên ứng với một lỗi tư duy cụ thể. Kiểm tra các lựa chọn có cùng đơn vị và cùng đối tượng.
- Ví dụ với Gini, các nhiễu có thể là Gini nút cha, trung bình không trọng số và độ giảm Gini. Tính lại từng nhiễu để tránh trùng kết quả đúng trên bộ số đã chọn.
- Kiểm tra độ dài sau khi câu có nội dung chuẩn. Mục tiêu cũ 15–35% áp dụng cho toàn bộ lý thuyết và cho đề. Báo riêng nhóm chọn nhiều. Không bắt buộc nhóm này xuống 25% nếu gây méo câu chữ.

**Đạt khi** — Mỗi câu thay có kỹ năng đích và nguồn. Đã so trùng với phần còn lại của kho, kiểm tra một lần nữa các vị trí thuộc nhóm 400 và 90 câu. Có báo cáo phân bố trước/sau.

```text
Chạy P08. Chỉ sửa các ID được phân công, giữ ma trận và các cặp
chung dữ kiện. Gắn mỗi nhiễu với một lỗi tư duy, giải lại cả câu,
kiểm tra trùng với toàn bộ kho và xuất bản vá riêng.
```

### P09 · Kiểm thử độc lập và đóng gói V16

**Sau P07 và P08 · A tích hợp, E kiểm tra ·** `tests/`, `reports/v16/`

- Kiểm tra ID trùng, mảng đáp án hợp lệ, bốn phương án riêng biệt, nguồn tồn tại và trang trong phạm vi. So lại 1.000 câu, 400 câu nâng cao, 90 vị trí thay và toàn bộ thay đổi đến V16.
- Chạy ít nhất 330 lần rút đề thường và 330 lần nâng cao, gồm nhiều trạng thái lịch sử. Ghi seed thử nghiệm hoặc dữ liệu tái hiện đề lỗi. Kiểm tra 55 ID, 70 điểm, 7 cặp bài số + 1 bài đơn, 8 chọn nhiều, 16 nhóm và ba bài cuối. Đo cả tỷ lệ phủ định, độ dài, lặp đề liên tiếp và độ phủ ID.
- Test chọn thiếu, thừa, đảo thứ tự, bỏ trống, chấm ngay, nộp cả lượt, khóa câu, làm lại, sai số số học và tải lại trang. Cố ý gài một khóa sai vào dữ liệu thử để kiểm tra khả năng phát hiện.
- Mở lại phiên V14 giả lập trên cùng địa chỉ thử nghiệm. Kiểm tra liên kết sâu, bộ lọc, các trang cũ, 50 ví dụ và 65 câu tự kiểm tra riêng. Kiểm tra trên màn hình điện thoại và máy tính.

**Đạt khi** — Không còn S0/S1 chưa giải quyết trong phần phát hành. Tất cả lỗi test quan trọng đã có kết quả chạy lại. Có `RELEASE_NOTES.md`, bản ZIP chạy cục bộ, báo cáo lỗi còn lại và hướng dẫn quay lại V14. Nếu thiếu bằng chứng, ghi rõ mức tin cậy và giới hạn của bản thử.

```text
Chạy P09 trên bản đã hợp nhất. Phản biện độc lập toàn bộ thay đổi,
tái hiện lỗi bằng ca kiểm thử và báo PASS/FAIL/BLOCKED theo từng nhóm.
Sửa lỗi trong phạm vi tích hợp, chạy lại, đóng gói V16 nếu đạt.
Không tự công bố lên web.
```

**Điểm dừng nếu sắp thi.** Dùng bản đạt P09 để luyện ngay. Ưu tiên những mục người học đang sai trước khi phát triển thêm.

---

## V17 · Đọc hình, mô phỏng và đào sâu lý thuyết

### P10 · Bổ sung câu hỏi đọc hình thật sự

**Sau P09 · D thiết kế, B kiểm chứng ·** `content/visual/`, `reports/v17/visual.md`

Bắt đầu bằng **24 câu thí điểm**, 8 nhóm × 3 câu. Chọn ID thay từ danh sách có chất lượng thấp. Giữ 1.000 câu chính. Ưu tiên phần mà V14 ít có trường hình. Con số 150–200 câu có hình là hướng mở rộng dài hạn nếu có đủ tình huống khác nhau.

| Nhóm | Hình cần dựng | Ba thao tác nên kiểm tra |
|---|---|---|
| Hiểu dữ liệu | Box plot, histogram, scatter plot | Đọc tứ phân vị, nhận ngoại lai, phân biệt tương quan và nhân quả |
| Khoảng cách và KNN | Điểm trên mặt phẳng, miền lân cận | Đổi metric, đổi k, xác định điểm hòa |
| Tiền xử lý | Phân thùng, trục trước và sau chuẩn hóa | Tìm biên, so thang đo, nhận rò rỉ dữ liệu |
| Mẫu và luật | Lattice, FP-tree, bảng giỏ hàng | Tỉa ứng viên, đọc số đếm, đổi chiều luật |
| Cây và phân lớp | Đường chia, miền lá, biên SVM | Theo nhánh, xét dấu bằng, nhận support vector |
| Đánh giá | Ma trận nhầm lẫn, ROC hoặc PR | Đổi trục, đổi ngưỡng, chọn mẫu số |
| Phân cụm | Tâm cụm, dendrogram, lân cận ε | Gán điểm, cắt cây, phân biệt lõi/biên/nhiễu |
| Học sâu và ứng dụng | Cửa sổ CNN, chuỗi token, ma trận đánh giá | Đọc stride, theo vị trí, phân biệt thiếu và 0 |

- Tạo SVG từ dữ liệu. Trục, đơn vị, chú thích và dấu bằng phải nhất quán. Có bảng hoặc mô tả tương đương để dùng bàn phím và trình đọc màn hình. Không tiết lộ đáp án trong nhãn.
- Thử che hình và dữ liệu thay thế. Nếu vẫn chọn được chỉ từ câu chữ thì không đếm là câu đọc hình. Kiểm tra riêng dữ liệu đầu vào với trạng thái hình đang hiển thị.
- Sau 24 câu, đánh giá lỗi hiển thị và chất lượng suy luận. Có thể tăng theo đợt 25 câu nếu đã đủ nguồn, giữ các điều kiện tại P09.

**Đạt khi** — Mỗi câu có một kỹ năng thị giác cụ thể, lời giải chỉ ra vị trí dữ kiện và ít nhất một ca biên. Không cắt nhãn ở 360 px. Có số câu thực sự cần hình trước và sau.

```text
Chạy P10 bản thí điểm 24 câu. Tạo dữ liệu dùng chung cho hình, bảng
thay thế và lời giải. Dùng ID được duyệt thay thế. Test ở desktop,
mobile và chế độ bàn phím. Chỉ mở rộng sau khi đánh giá đợt đầu.
```

### P11 · Mô phỏng thuật toán từng bước

**Sau P09 · C xử lý phép tính, D hiển thị ·** Tách dữ liệu khỏi P10. Hợp nhất sau khi hai bên thống nhất quy ước đồ họa.

1. K-means. Chọn tâm ban đầu, hiển thị khoảng cách, gán toàn bộ điểm rồi cập nhật tâm, theo dõi SSE. Nêu cách xử lý hòa và cụm rỗng.
2. DBSCAN. Đổi ε và MinPts, phân biệt lõi, biên và nhiễu. Nêu có tính chính điểm hay không. Trường hợp biên sát hai cụm phải ghi quy tắc duyệt.
3. Cây quyết định. Từ bảng nhãn đến entropy, IG, Gini và miền lá. Cho đổi dấu ≤ thành <, giải thích điểm nào đổi lớp.
4. Phân cụm phân cấp. Cho đổi single, complete, average linkage, theo dõi ma trận sau từng lần gộp và cắt dendrogram.
5. Nếu bốn mô phỏng trên đã đạt, bổ sung KNN, Apriori, ROC và CNN theo khoảng trống của P04.

**Đạt khi** — Có nút lùi, tiến, đặt lại và một dự đoán trước khi hiện lời giải. Mỗi mô phỏng có tối thiểu ba bộ dữ kiện nhỏ với đáp án độc lập, gồm trường hợp biên. Thay đầu vào phải xóa các bước cũ không còn hợp lệ. Không thay đổi điểm thi.

```text
Chạy P11 theo thứ tự K-means, DBSCAN, cây quyết định, phân cụm
phân cấp. Hoàn tất phép tính, ca chuẩn và giao diện của từng mô phỏng
trước khi mở mô phỏng tiếp theo. Chạy lại test V16 sau tích hợp.
```

### P12 · Hoàn thiện bài giảng và lời giải tính toán

**Sau P09 và bản đồ P04 · B ·** `content/lessons/`, `content/examples/`

- Với mỗi bài, chọn phần còn thiếu có tác động lớn nhất. Viết theo mẫu câu hỏi dẫn, cơ chế, điều kiện, bảng hoặc hình, đổi một giả thiết, phản ví dụ, bài kiểm tra và trang PDF.
- Đợt đầu đề xuất 12 mục lý thuyết và 9 ví dụ tính toán mới, mỗi dạng một ví dụ. Tập trung vào khác biệt giữa quy ước, phép tính ngược và bước trung gian.
- Liên kết hai chiều từ câu sai tới đúng mục lý thuyết, công thức và bài luyện liên quan. Giữ đường dẫn cũ bằng ID cố định hoặc bảng ánh xạ.
- Sau khi đo độ phủ, có thể nâng dần tới 120–150 mục, 100–120 ví dụ và 200–250 câu tự kiểm tra. Đây là định hướng dài hạn, không dùng làm điều kiện phát hành đợt đầu.

**Đạt khi** — Mỗi mục mới có nguồn và kỹ năng riêng. Ví dụ số đã được tính lại. Toàn bộ 65 mục và 50 ví dụ cũ vẫn đúng đường dẫn. Kiểm tra tìm kiếm có dấu, không dấu và thuật ngữ tiếng Anh.

```text
Chạy P12. Chọn phần thiếu từ P04, bổ sung theo đợt nhỏ, đủ dẫn nguồn
và bài tự kiểm tra. Kiểm chứng lại mỗi ví dụ, bảo toàn liên kết cũ,
xuất danh mục trước/sau và báo cáo kỹ năng mới được bao phủ.
```

---

## V18 · Ôn tập theo điểm yếu

### P13 · Thống kê lỗi và tạo buổi luyện cá nhân

**Sau P09 · A hoặc C ·** Có thể phát triển độc lập với V17 nếu giao diện và mã dữ liệu tách riêng.

- Ghi theo phiên bản câu, kỹ năng, lần làm, kết quả lần đầu, lần làm lại, đã xem lời giải hay chưa và thời gian chủ động. Tách thi, luyện và tự kiểm tra. Không ghi dữ liệu nhận dạng lên máy chủ.
- Hiển thị tỷ lệ làm đúng lần đầu, số câu khác nhau đã gặp, câu sai lặp và điểm theo bài. Phân biệt bỏ trống với trả lời sai. Với quá ít dữ liệu, hiện “Chưa đủ dữ liệu” và số mẫu.
- Tạo buổi 15 câu đề xuất gồm 7 câu thuộc kỹ năng yếu, 5 câu cần ôn, 3 câu chưa gặp. Loại trùng ID, có quy tắc bù nếu thiếu. Trước khi có P14, dùng câu sai cũ cho phần cần ôn.
- Giữ chế độ thi thường đúng ma trận. Báo cáo mô tả kết quả đã quan sát, không tự dự báo điểm thi thật hoặc tỷ lệ đỗ.

**Đạt khi** — Test người mới, người làm lại nhiều lần một câu, người chỉ học một bài và người bỏ trống. Làm lại không làm tăng giả tỷ lệ đúng lần đầu. Dữ liệu V14 thiếu trường được hiển thị đúng giới hạn.

```text
Chạy P13. Thêm thống kê theo kỹ năng và buổi luyện 15 câu giải thích
được lý do chọn. Tạo dữ liệu thử cho bốn kiểu người học, đối chiếu
số liệu bằng tay, giữ chế độ thi chuẩn và dữ liệu cũ.
```

### P14 · Lịch ôn cách quãng và sao lưu tiến độ

**Sau P13 · C ·** Ưu tiên chạy cục bộ.

- Đề xuất lịch dễ hiểu 1, 3, 7, 14, 30 ngày. Trả lời đúng độc lập thì lên một bậc. Sai thì quay về bậc đầu, đưa vào buổi luyện lại sau một số câu khác. Xem lời giải rồi trả lời đúng ngay chưa tính là nhớ độc lập.
- Lưu ngày đến hạn, bậc ôn, phiên bản câu và lần trả lời độc lập gần nhất. Xử lý đổi ngày theo múi giờ thiết bị, mất mạng và khôi phục phiên. Tránh đếm lại cùng sự kiện.
- Cho xuất JSON có phiên bản, nhập thử và xem số bản ghi hợp lệ trước khi hợp nhất. Tạo bản sao trước khi nhập. Chỉ đọc dữ liệu theo schema, từ chối file hỏng và nội dung có thể thực thi.

**Đạt khi** — Chạy bằng đồng hồ giả qua các mốc đến hạn, đổi ngày và quá hạn. Xuất rồi nhập lại không nhân đôi lịch sử. Nếu lỗi, dữ liệu đang có vẫn dùng được.

```text
Chạy P14. Tạo lịch ôn minh bạch, kiểm tra bằng đồng hồ giả, bổ sung
xuất nhập dữ liệu có phiên bản. Test file hỏng, nhập lặp, ID cũ,
mất mạng và thay đổi ngày. Không thay đổi điểm thi.
```

### P15 · Flashcards và tờ công thức

**Sau P12 · B hoặc D ·** Dùng P14 khi tích hợp lịch ôn.

- Tạo 45 thẻ thử nghiệm theo 9 dạng bài, mỗi dạng 5 thẻ về nhận dạng công thức, mẫu số, điều kiện, lỗi hay gặp và giải ngược. Sinh từ dữ liệu đã kiểm chứng để tránh hai bản công thức khác nhau.
- Mặt trước hỏi một việc. Mặt sau có đáp án ngắn, lý do, ví dụ và link tới bài đầy đủ. Thẻ tự đánh giá không tự động tính thành câu thi đúng.
- Tạo chế độ xem công thức theo dạng và bản in A4. Nêu ký hiệu, đơn vị, miền áp dụng, trường hợp không xác định và cách làm tròn. Có tìm kiếm, đánh dấu và truy cập nhanh từ câu sai.

**Đạt khi** — Đã đối chiếu công thức với P02/P12. In không cắt biểu thức hay chia đôi bảng quan trọng. Thẻ chuyển mặt được bằng bàn phím, dữ liệu nhớ theo phiên bản.

```text
Chạy P15. Tạo thẻ và trang công thức từ cùng dữ liệu đã duyệt.
Kiểm tra 45 thẻ thử nghiệm, bản in và liên kết về bài học.
Tích hợp lịch P14 khi có và giữ thống kê thi tách biệt.
```

---

## V19 · Luyện đề và vấn đáp

### P16 · Bộ đề cố định DM01–DM10 và chế độ thi

**Sau P09 · A hoặc B ·** Có thể ưu tiên ngay sau V16. Nếu V17 đã thay dữ liệu, tạo đề từ bản đã hợp nhất.

- Giữ nguyên đường dẫn DM01 hiện có, kiểm tra lại cấu trúc thực tế và báo riêng khác biệt. Tạo thêm DM02–DM10 để có tổng cộng 10 đề. Ghi phiên bản, ID gốc, thứ tự lựa chọn và dữ kiện của từng đề để mở lại đúng nội dung.
- Mỗi đề mới có 15 bài số, 32 câu chọn một, 8 câu chọn nhiều. Giữ phân bố 16 nhóm, 70 điểm, quy tắc độ dài và 5–6 câu thuộc ba bài cuối. Cân đối mức khó bằng số bước suy luận. Công bố ma trận và độ trùng ID, cụm dữ kiện, kỹ năng giữa các đề.
- Giảm lặp câu bằng tối ưu phân bố. Không hứa 10 đề hoàn toàn không trùng khi chưa kiểm tra ràng buộc. Nếu DM01 cần sửa, giữ trang cũ và ghi phiên bản hiệu chỉnh.
- Chế độ luyện được chấm ngay. Chế độ thi mô phỏng tùy chọn ẩn lời giải đến khi nộp, có đánh dấu, cảnh báo bỏ trống, khôi phục khi tải lại. Nếu thêm đếm ngược thì cho người học đặt thời lượng. Chưa có xác nhận về thời gian thi thật.

**Đạt khi** — Chạy tự động toàn bộ đề mới, nộp bài đúng hết đạt 70/70, bỏ trống đạt 0, chọn thiếu ở câu nhiều đáp án đạt 0 cho câu đó. Bảng kiểm từng đề được lưu. Mở lại sau tải trang không đổi đề hay thứ tự lựa chọn.

```text
Chạy P16. Bảo toàn DM01, tạo DM02–DM10 theo ma trận đã kiểm chứng,
xuất bảng độ trùng giữa các đề và test chấm cả lượt. Bổ sung chế độ
thi không lộ lời giải trước khi nộp, giữ nguyên chế độ luyện nhanh.
```

### P17 · Luyện vấn đáp theo đề cương

**Sau P12 hoặc P09 nếu dùng bài hiện có · B và E**

- Soạn thí điểm 24 chuỗi câu hỏi, mỗi phần 6 chuỗi cho hiểu và tiền xử lý dữ liệu, phân cụm, phân lớp, học sâu. NLP, hệ gợi ý và tình huống ứng dụng dùng cho câu mở rộng.
- Mỗi chuỗi gồm câu mở đầu, câu hỏi tại sao, thay một giả thiết, một phản ví dụ và tiêu chí tự chấm. Có câu buộc người học vẽ hoặc giải thích sơ đồ bằng lời.
- Ví dụ, hỏi vì sao SSE của K-means không tăng sau bước Lloyd chuẩn, lúc nào có thể bằng nhau, điều gì xảy ra nếu đổi hàm khoảng cách và cách phân biệt hội tụ với tối ưu toàn cục.
- Thang tự đánh giá đề xuất 0–3 dựa trên xác định đúng khái niệm, giải thích được cơ chế và xử lý được biến thể. Không cần dịch vụ AI bên ngoài để dùng chế độ này.

**Đạt khi** — Có gợi ý theo tầng, đáp án mẫu, ý bắt buộc và nguồn. Phần tự chấm tách khỏi điểm thi 70. Người học có thể quay lại đúng mục còn yếu.

```text
Chạy P17. Tạo 24 chuỗi vấn đáp có câu hỏi nối tiếp và thang tự chấm.
Phản biện các câu trả lời mẫu, thử cả câu hỏi thay điều kiện. Liên kết
tới nguồn và bài học, giữ ứng dụng dùng được offline.
```

---

## V20 · Kiểm thử và bàn giao

### P18 · Giao diện, khả năng tiếp cận và hiệu năng

**Sau khi tích hợp các tính năng được chọn · D, E kiểm tra độc lập**

- Ưu tiên luồng học trên điện thoại. Kiểm tra 360, 390, 768 và 1440 px, phóng to 200%, bàn phím, focus, chữ tiếng Việt, bảng dài, hình SVG và công thức. Không chỉ dùng màu để phân biệt đúng/sai.
- Giữ tên các tab chính quen thuộc. Nhóm chức năng phụ vào bài học, lịch ôn hoặc phòng thi để tránh thêm quá nhiều tab. Kiểm tra liên kết sâu, nút trở lại, tìm kiếm không dấu và đường dẫn khi host trong thư mục con.
- Đo thời gian mở lần đầu, chuyển câu, lọc 1.000 câu và mở bài nhiều hình trên cùng thiết bị trước/sau. Chỉ tối ưu chỗ đã đo được. Dark mode và phím tắt làm sau khi luồng chính ổn định.
- Thử cả mở bằng tệp cục bộ lẫn HTTP. Kiểm tra khi trình duyệt chặn lưu trữ, dữ liệu cũ không đầy đủ, mạng bị ngắt và trang tải lại giữa câu đang làm.

**Đạt khi** — Không tràn ngang toàn trang. Bảng rộng có cuộn riêng và chú thích. Có thể hoàn tất một lượt thi bằng bàn phím. Có ảnh minh chứng hoặc biên bản kiểm tra cho từng kích thước. Không tự tuyên bố đạt chuẩn tiếp cận nếu chưa kiểm đủ.

```text
Chạy P18. Kiểm thử hành trình từ mở trang, chọn bài, làm câu,
xem giải thích, thi và khôi phục tiến độ trên các kích thước đã nêu.
Sửa lỗi ưu tiên cao, đo lại và bàn giao bằng chứng trước/sau.
```

### P19 · Phản biện độc lập, đóng gói và chuẩn bị phát hành

**Sau P18 và mọi phase được chọn · E rà soát, A tích hợp**

1. Từ bản sạch, chạy lại P09 và các test mới. Đọc toàn bộ thay đổi liên quan khóa, công thức, ma trận và lưu tiến độ. Kiểm tra ngẫu nhiên thêm nội dung không đổi theo từng chủ đề, ghi rõ cỡ mẫu.
2. Kiểm tra ZIP sau giải nén, tất cả liên kết tương đối, đường dẫn cũ, đề cố định và luồng offline. Gói web chỉ chứa tài nguyên cần để chạy. Loại tài liệu gốc, dữ liệu cá nhân, đường dẫn máy, tệp bí mật và báo cáo nội bộ.
3. Xuất mã phiên bản, ghi chú thay đổi, kết quả test, lỗi còn mở, cách nâng cấp và cách quay lại bản cũ. Thử quay lại trên bản sao có dữ liệu giả lập, kể cả thay đổi cấu trúc lưu trữ.
4. Mặc định kết thúc ở bản thử và ZIP. Nếu nhiệm vụ được giao gồm xuất bản, dùng đúng dự án và URL đã có, kiểm tra phiên bản hiện hành trước khi ghi, rồi xác nhận bản mới trên link công khai. Nếu không có quyền hoặc thiếu công cụ, ghi đúng tình trạng.
5. Sau khi công bố, mở trang chủ, thử một câu chọn nhiều, một bài số, một hình tương tác, tải lại giữa lượt làm và mở lịch sử. Nếu phát hiện S0, dùng phương án quay lại đã thử.

**Đạt khi** — Báo cáo cuối phân biệt rõ bản đã build, bản đã test và bản đã công bố. Mỗi dòng có phiên bản và bằng chứng. Không còn S0/S1 trên các chức năng phát hành. Người khác giải nén và dùng được theo README.

```text
Chạy P19 với một lượt review độc lập từ bản sạch. Kiểm tra mã,
nội dung, lưu trữ, gói ZIP, rollback và đường dẫn. Ghi PASS/FAIL/BLOCKED
có bằng chứng cho từng phần. Mặc định dừng ở bản đóng gói, chỉ công bố
khi nhiệm vụ hiện tại bao gồm triển khai đúng website đã xác định.
```

## Phụ lục A · Lộ trình khi ít thời gian hoặc quota

| Tình huống | Thứ tự nên giao | Đầu ra hữu ích nhất |
|---|---|---|
| Cần ôn thi gấp | P00 → P02 và P01 theo bài yếu → P05 giới hạn phạm vi → P06–P09 | Bản sửa có danh sách rõ phần chưa kiểm. Chưa gọi đây là kiểm định toàn kho |
| Cần nâng chất lượng trọn bộ | P00 → P01–P04 → P05 → P06 → P07 và P08 → P09 | V16 với kiểm định 1.000 câu |
| Yếu đọc hình | Sau P09, ưu tiên P10 → P11 → P12 | 24 câu hình thí điểm và 4 mô phỏng |
| Muốn luyện sát ngày thi | Sau P09, ưu tiên P16 → P17 | 10 đề tính cả DM01 và luyện vấn đáp |
| Muốn dùng lâu dài | Sau P09, thực hiện P10–P17 theo phụ thuộc → P18 → P19 | Bản đầy đủ có lịch ôn, thống kê, bộ đề và hướng dẫn |

**Nếu chạy rút gọn**, giữ nguyên nhãn các phase chưa làm. Không dùng kết quả của một batch để báo đã kiểm hết kho. Không cần chạy lại toàn bộ P01–P04 nếu chỉ thay giao diện và kiểm tra phiên bản cho thấy dữ liệu không đổi.

## Phụ lục B · Phân lô V14 để kiểm soát khối lượng

Bảng dưới đếm trực tiếp theo trường nhóm kiến thức của V14. Cột hình chỉ tính trường hình trong câu chính, chưa xác định mức độ cần thiết của hình. Dùng bảng để phát hiện câu rơi khỏi batch.

| Nhóm | Chọn một | Chọn nhiều | Điền số | Tổng | Có bảng | Có hình |
|---|---:|---:|---:|---:|---:|---:|
| Hiểu dữ liệu | 39 | 11 | 19 | 69 | 19 | 4 |
| Khoảng cách và tương tự | 39 | 11 | 19 | 69 | 18 | 0 |
| Tiền xử lý | 39 | 11 | 19 | 69 | 15 | 0 |
| Mẫu phổ biến | 39 | 11 | 19 | 69 | 24 | 4 |
| Luật kết hợp | 39 | 11 | 19 | 69 | 18 | 0 |
| Cây quyết định | 39 | 12 | 19 | 70 | 26 | 4 |
| Bayes và phân lớp | 39 | 11 | 19 | 69 | 14 | 0 |
| K láng giềng gần nhất | 39 | 11 | 19 | 69 | 23 | 0 |
| Đánh giá mô hình | 39 | 12 | 20 | 71 | 25 | 0 |
| K-means và phân hoạch | 39 | 11 | 20 | 70 | 24 | 0 |
| Phân cụm phân cấp | 39 | 11 | 20 | 70 | 20 | 4 |
| DBSCAN | 39 | 11 | 20 | 70 | 18 | 0 |
| Phát hiện ngoại lai | 38 | 11 | 18 | 67 | 25 | 0 |
| Học sâu | 18 | 5 | 10 | 33 | 4 | 0 |
| Xử lý ngôn ngữ | 18 | 5 | 10 | 33 | 4 | 0 |
| Hệ gợi ý | 18 | 5 | 10 | 33 | 16 | 0 |
| **Tổng** | 560 | 160 | 280 | 1000 | 293 | 16 |

## Phụ lục C · Mẫu báo cáo cuối mỗi thread

```text
Phase / batch / commit nguồn
Trạng thái PASS, FAIL, PARTIAL hoặc BLOCKED
Đã xử lý … / … ID, trong đó xác minh được …, còn thiếu nguồn …
Phát hiện mới S0 …, S1 …, S2 …, S3 …
ID bị ảnh hưởng và nguồn PDF kèm trang
Những tệp đã tạo hoặc sửa
Lệnh chạy lại và kết quả thực tế
Phần chưa kiểm được và tác động
Xung đột với thread khác nếu có
Bước tiếp theo và prompt đề xuất
```

### Prompt phản biện độc lập cho Neon hoặc một thread mới

```text
Bạn là reviewer độc lập của phase [Pxx]. Đọc yêu cầu gốc và tiêu chí
nghiệm thu trước khi đọc báo cáo tác giả. Tự tái hiện các kiểm tra
quan trọng từ commit được giao. Với câu hỏi, tự giải từ đề và nguồn
trước khi so khóa. Tìm ít nhất một trường hợp biên cho mỗi quy tắc
đã thay. Không tạo lỗi giả để đủ số lượng.

Báo từng phát hiện theo mức S0–S3, ID hoặc tệp, bằng chứng, cách tái hiện,
kết quả mong đợi và kết quả thực tế. Phân biệt lỗi xác nhận được với
điểm còn nghi ngờ và việc chưa kiểm. Không sửa trực tiếp bản của tác giả.
Kết luận phase đạt hay cần sửa. Ghi test nào đã chạy, test nào chưa chạy.
```

### Prompt tiếp tục khi hết quota hoặc đổi thread

```text
Đọc WORKLOG.md, handoff mới nhất, manifest, phiên bản nguồn và thẻ phase
trong docs/INT3209-T3-Phases.md. Đối chiếu ID đã có kết quả với batch.
Tiếp tục từ ID còn thiếu đầu tiên. Không đọc lại toàn bộ PDF nếu chỉ
cần vài trang. Nếu dữ liệu đã đổi, xác định ID chịu ảnh hưởng và kiểm
lại những ID đó. Giữ nguyên checkpoint cũ, báo tiến độ thật và phần còn lại.
```

**Lệnh đầu tiên nên giao hôm nay là P00.** Sau đó ưu tiên P02 và P01 nếu quota hạn chế. Dùng P04 để chọn đúng nội dung cần đào sâu trước khi tăng số lượng học liệu.
