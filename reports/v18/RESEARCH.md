# V18 · Cơ sở thiết kế và ca kiểm thử P13–P15

Đối chiếu [kế hoạch V18](../../docs/INT3209-T3-Phases.md#v18--ôn-tập-theo-điểm-yếu) tại `35225c647696cec66a55331624699237e0d4e4d1` với đặc tả và phần tóm tắt của hai nghiên cứu thực nghiệm gốc. Các ca kiểm thử dưới đây là đề xuất nghiệm thu, chưa chạy trên ứng dụng.

## P13 · Đo thời gian làm câu

[HTML, Page visibility](https://html.spec.whatwg.org/multipage/interaction.html#page-visibility) mô tả trạng thái hiển thị và sự kiện `visibilitychange` trên `document`. Trang đang hiện vẫn có thể bị người học bỏ quên. Nên ghi nhãn “Thời gian ước tính khi câu đang hiển thị” và công bố quy tắc tạm dừng nếu có. Không suy ra mức tập trung từ số giây.

Trong cùng một trang, lấy hiệu hai lần gọi `performance.now()`. Đồng hồ này không lùi khi chỉnh giờ hệ thống, còn bộ hẹn giờ có thể bị trì hoãn hoặc đóng băng khi chạy nền. Không đếm số lần bộ hẹn giờ chạy. Khi tải lại, khôi phục tổng thời lượng đã chốt và tạo mốc mới. [High Resolution Time, đồng hồ đơn điệu và Performance](https://www.w3.org/TR/hr-time-3/#sec-monotonic-clock).

**Ca thử** — Mở câu 8 giây, ẩn 60 giây, hiện lại 4 giây rồi nộp. Kỳ vọng khoảng 12 giây. Chốt đoạn đang mở đúng một lần khi ẩn, đổi câu, xem giải hoặc nộp. Tách thời gian đọc giải khỏi lần làm độc lập. Nếu thiếu mốc ở dữ liệu cũ, hiện “Chưa có dữ liệu”. Nếu trình duyệt đóng đột ngột, đoạn chưa lưu có thể mất.

## P14 · Lưu cục bộ và ngày đến hạn

**Mở trực tiếp bằng `file:`** — [URL Standard, Origin](https://url.spec.whatwg.org/#origin) để cách xác định nguồn của URL tệp cho trình duyệt quyết định. Với nguồn không xác định được danh tính (opaque origin) hoặc chính sách chặn lưu, ngay cả thao tác lấy `window.localStorage` cũng có thể gây `SecurityError`. Ghi có thể gây `QuotaExceededError` theo [HTML, Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html#the-localstorage-attribute). [Storage Standard, Storage endpoints](https://storage.spec.whatwg.org/#storage-endpoints) nêu hạn mức 5 MiB cho `localStorage`. Đây không phải dung lượng trống được bảo đảm cho mỗi tệp.

**Ca thử** — Ngắt mạng, mở tệp, ghi, đóng rồi mở lại cùng đường dẫn và hồ sơ trình duyệt. Thử thêm khi đổi đường dẫn, chặn lưu và hết hạn mức. Bắt lỗi cả lúc truy cập lẫn lúc ghi. Khi chỉ lưu được trong bộ nhớ, báo rõ nguy cơ mất dữ liệu khi đóng trang và cho tải JSON ngay. Không hứa lịch sử đi theo tệp HTML khi sao chép.

**Ngày lịch** — Chuỗi chỉ có ngày như `2026-12-28` được [Date.parse](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-date.parse) hiểu theo UTC. [toISOString](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-date.prototype.toisostring) cũng xuất UTC. Ví dụ 00 giờ 15 ngày 28/12 tại UTC+7 vẫn là 17 giờ 15 ngày 27/12 UTC. Cắt 10 ký tự đầu sẽ cho ngày hôm qua.

**Quy ước đề xuất** — Lưu thời điểm sự kiện theo UTC và hạn ôn dưới dạng ngày lịch `YYYY-MM-DD` đã kiểm tra hợp lệ. Lấy năm, tháng, ngày địa phương của thiết bị. Cộng ngày theo lịch bằng [setDate](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-date.prototype.setdate) trên bản sao ngày địa phương, tránh cộng cố định 24 giờ qua ngày đổi giờ mùa hè. Khi đổi múi giờ, giữ nguyên nhãn ngày đến hạn, tính lại hôm nay khi mở hoặc quay lại trang. Chọn các hạn nhỏ hơn hoặc bằng hôm nay. Việc đổi đồng hồ không tự sinh lượt ôn.

**Ca thử với đồng hồ giả** — Kiểm tra trước và sau nửa đêm UTC+7, 28/02/2028 cộng một ngày, 31/12 chuyển năm, ngày đổi giờ mùa hè và mở lại sau ba ngày quá hạn. Một câu quá hạn chỉ vào hàng đợi một lần. Chuyển múi giờ có thể làm thay đổi trạng thái đến hạn dù chưa qua 24 giờ.

## P14 · Nhập bản sao JSON

1. **Đọc có giới hạn.** Đặt giới hạn byte trước khi đọc, giới hạn độ sâu, số bản ghi và chiều dài chuỗi. Dùng `JSON.parse`, không dùng `eval`. [RFC 8259 §9](https://www.rfc-editor.org/rfc/rfc8259#section-9) cho phép giới hạn tài nguyên và [§12](https://www.rfc-editor.org/rfc/rfc8259#section-12) cảnh báo việc thực thi đầu vào. Kiểm tra độ sâu sau khi phân tích không bảo vệ chính bước phân tích.
2. **Kiểm tra cấu trúc và ý nghĩa.** Chọn schema theo phiên bản được hỗ trợ. Khai báo trường bắt buộc, kiểu, miền giá trị và đóng từng đối tượng bằng `additionalProperties: false` khi dùng schema đơn giản. Xem [JSON Schema Validation §6](https://json-schema.org/draft/2020-12/json-schema-validation#section-6) và [Core §10.3.2.3](https://json-schema.org/draft/2020-12/json-schema-core#section-10.3.2.3). Đối chiếu cặp ID và phiên bản câu với ngân hàng, kiểm tra ngày có thật, bậc hợp lệ và thời lượng hữu hạn không âm. Báo riêng ID cũ chưa ánh xạ, không gán cho câu mới.
3. **Chỉ nhận dữ liệu.** Dựng bản ghi mới từ các trường đã duyệt. Từ chối trường lạ, mã thực thi và nội dung đánh dấu ở trường chỉ nhận ID hoặc giá trị liệt kê. Liên kết bài học lấy từ danh mục nội bộ. Hiện tên tệp và thông báo bằng [DOM textContent](https://dom.spec.whatwg.org/#dom-node-textcontent) trên phần tử văn bản thông thường. Không đưa chuỗi nhập vào HTML, mã lệnh hoặc URL thực thi.
4. **Phân biệt hai loại trùng.** Với khóa lặp trong cùng đối tượng, [ECMAScript JSON.parse](https://tc39.es/ecma262/multipage/structured-data.html#sec-json.parse) giữ giá trị cuối. Muốn từ chối phải phát hiện trong lúc đọc cú pháp, trước khi mất khóa. Với bản ghi lặp, đề xuất dùng ID sự kiện ổn định, bỏ qua bản giống hệt và báo xung đột nếu cùng ID khác nội dung. Hai lần làm cùng câu có thể là hai sự kiện hợp lệ.
5. **Nhập thử trước khi ghi.** Theo [P14](../../docs/INT3209-T3-Phases.md#p14--lịch-ôn-cách-quãng-và-sao-lưu-tiến-độ), hiển thị số hợp lệ, mới, trùng, lỗi và chưa ánh xạ. Từ chối tệp hỏng, sai schema hoặc có xung đột chưa xử lý. Tạo bản sao phục hồi trước khi hợp nhất. Dựng trạng thái mới trong bộ nhớ, chỉ đổi trạng thái đang dùng khi ghi thành công. [HTML, setItem](https://html.spec.whatwg.org/multipage/webstorage.html#dom-storage-setitem) kiểm tra lỗi dung lượng trước khi thay giá trị một khóa. Nhiều lần ghi khóa riêng không tạo thành một giao dịch.

**Ca thử** — Nhập hai lần cùng bản xuất, kiểm tra số lượt, lịch và điểm không đổi ở lần hai. Thử tệp bị cắt, sai phiên bản, ngày 30/02, trường lạ, ID xung đột và hết chỗ khi sao lưu hoặc ghi. Sau mỗi lỗi, mở lại và đối chiếu dữ liệu cũ. Nếu không tạo được bản sao, dừng trước khi ghi đè.

## P14–P15 · Luyện nhớ lại và tự đánh giá

[Karpicke và Roediger, Science (2008)](https://pubmed.ncbi.nlm.nih.gov/18276894/) cho sinh viên học từ vựng ngoại ngữ. Sau lần nhớ đúng, tiếp tục kiểm tra giúp tăng khả năng nhớ lại ở lần kiểm tra sau. Dự đoán của sinh viên không tương quan với kết quả thực tế trong thí nghiệm này. Nghiên cứu đo dự đoán kết quả, chưa trực tiếp kiểm định nút tự chấm trên thẻ công thức KPDL.

[Cepeda và cộng sự, Psychological Science (2008)](https://pubmed.ncbi.nlm.nih.gov/19076480/) thay đổi khoảng cách giữa lần học và lần ôn kiến thức thực tế. Khoảng cách cho kết quả tốt nhất phụ thuộc thời gian từ lúc ôn đến khi kiểm tra. Nghiên cứu không xác lập chuỗi nhiều bậc tối ưu cho môn này.

**Áp dụng theo kế hoạch V18** — Dùng 1, 3, 7, 14, 30 ngày làm quy tắc sản phẩm. Khuyến khích tự nhớ trước khi lật. Ghi tự đánh giá riêng theo phiên bản thẻ. Chỉ tăng bậc khi có câu trả lời đúng độc lập được chấm. Sai thì về bậc đầu và xen câu khác trước khi thử lại. Thử lật thẻ, tự chấm “nhớ”, rồi trả lời đúng ngay sau khi xem giải. Cả ba thao tác đều không được làm tăng số câu thi đúng hoặc tỷ lệ đúng độc lập lần đầu.

## P15 · In A4 và thao tác bàn phím

**Bản in** — [CSS Paged Media §7.1](https://www.w3.org/TR/css-page-3/#page-size-prop) định nghĩa A4 dọc 210 × 297 mm. Đề xuất `@page { size: A4 portrait; margin: 12mm; }` cho vùng nội dung danh nghĩa 186 × 273 mm. Trong `@media print`, ẩn điều khiển, bỏ chiều cao cố định và vùng cuộn, đặt `break-inside: avoid` cho cụm công thức hoặc bảng ngắn. [CSS Fragmentation §4.4](https://www.w3.org/TR/css-break-3/#unforced-breaks) cho phép trình duyệt bỏ ràng buộc tránh ngắt khi thiếu chỗ. Quy tắc này cũng không xử lý tràn ngang.

**Ca thử** — Xem trước và xuất PDF A4 ở tỷ lệ 100% trên các trình duyệt hỗ trợ. Kiểm tra cả chín dạng, đặc biệt phân số dài, chỉ số, cột cuối và bảng gần cuối trang. Nếu bảng cao hơn vùng in, chia theo nhóm có tiêu đề và đơn vị lặp lại. Ghi lại lề, tỷ lệ và trạng thái đầu/chân trang khi thử để tái hiện lỗi.

**Bàn phím** — Dùng nút HTML `type="button"` với tên rõ ràng, xử lý một lần qua `click`. Theo [WAI-ARIA APG, Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/), Enter và Space kích hoạt nút, tiêu điểm thường ở lại khi ngữ cảnh không đổi. Nếu dùng nút bật/tắt có `aria-pressed`, giữ tên cố định. Nếu đổi tên hành động giữa “Xem đáp án” và “Xem câu hỏi”, có thể dùng nút thường.

**Ca thử** — Chỉ dùng Tab và Shift+Tab đi qua tìm kiếm, đánh dấu, lật và chuyển thẻ. Kiểm tra Enter và Space mỗi lần chỉ lật một mặt, không cuộn trang ngoài ý muốn, tiêu điểm vẫn thấy được và gõ trong ô tìm kiếm không làm lật thẻ. Đối chiếu [WCAG 2.2, 2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) và [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible).
