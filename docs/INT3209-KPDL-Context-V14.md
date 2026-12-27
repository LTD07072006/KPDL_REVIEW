# INT3209 · Toàn bộ bối cảnh cuộc trò chuyện về website ôn thi Khai phá dữ liệu

**Chốt ngày 27/12/2026 · UET, ĐHQGHN · Bản công khai V14 · Ngôn ngữ làm việc là tiếng Việt**

[Website công khai](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/) · [Đề cố định DM01](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/dm01.html) · [Hướng dẫn bài tập](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/1/1) · [Ôn tập lý thuyết](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/1) · [Luyện đọc hình](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/1/figs)

**Dùng để chuyển cuộc trò chuyện.** Gửi tệp này cho phiên chat tiếp theo để giữ các quyết định đã chốt. Nếu cần sửa mã, gửi kèm `INT3209-KPDL-1000-v14.zip` hoặc cấp quyền vào dự án web hiện có. Nếu cần kiểm chứng kiến thức, gửi thêm các PDF liên quan theo mã P01–P24 ở mục 4.

**Phạm vi.** Đây là bản tổng hợp theo trình tự trao đổi, có phần chép lại các yêu cầu của người dùng và phần tóm lược kết quả của trợ lý từ những lượt còn truy xuất được. Các câu trả lời cũ đã được biên tập lại theo dữ liệu dự án. Tài liệu không phải bản xuất nguyên văn cả hai phía. Tệp đính kèm, mã nguồn, ảnh và toàn văn 1.000 câu được nhận diện bằng tên, đường dẫn và chỉ mục để tra lại.

## Mục lục

1. [Trạng thái cần kế thừa](#tom-tat)
2. [Nhật ký đầy đủ yêu cầu và kết quả](#nhat-ky)
3. [Các phiên bản và lần rà soát](#phien-ban)
4. [Nguồn học, đề tham khảo và 24 PDF](#nguon)
5. [Phong cách DM01 và tiêu chí biên soạn](#dm01)
6. [Ma trận ngân hàng, thuật toán rút đề và chấm điểm](#ma-tran)
7. [Hướng dẫn bài tập, đủ 9 dạng và 50 ví dụ](#bai-tap)
8. [Ôn lý thuyết, đủ 65 mục và các hình](#ly-thuyet)
9. [Mã nguồn, vận hành và kiểm tra](#ky-thuat)
10. [Đoạn bàn giao dùng cho chat mới](#ban-giao)

<a id="tom-tat"></a>

## 1. Trạng thái cần kế thừa

Mục tiêu ban đầu là làm một file HTML ôn thi từ tài liệu do người học gửi. Qua nhiều lần sửa, sản phẩm trở thành website công khai có thể gửi link cho bạn học, chạy cục bộ và triển khai riêng. Yêu cầu xuyên suốt là học đúng nội dung KPDL, mô phỏng cách hỏi của cô **Lê Hoàng Quỳnh**, luyện cả nhận định, đọc hình và tính toán. DM01 được dùng làm mẫu luyện thi. Chưa có căn cứ khẳng định đây là cấu trúc đề thi chính thức của lớp.

- **Bản dùng tiếp là V14.** Địa chỉ công khai vẫn chứa `500` vì được đặt từ phiên bản đầu. Ngân hàng hiện tại có 1.000 câu, trong đó 400 câu nâng cao đã nằm trong tổng số này.
- **Một đề có 55 câu, tối đa 70 điểm.** 15 bài điền số × 2 điểm, 32 câu chọn một × 1 điểm và 8 câu chọn nhiều × 1 điểm. Một lượt thi thông thường lấy từ toàn bộ ngân hàng. Chế độ nâng cao chỉ lấy từ câu 601–1.000.
- **Phân bố đã chốt.** Học sâu, Xử lý ngôn ngữ và Hệ gợi ý còn 33 câu mỗi bài. Tổng ba bài là 99/1.000 và chiếm 5–6 câu mỗi đề. 90 câu bù đã được đưa vào những chủ đề khác.
- **Sáu tab chính** gồm Tổng quan, Ngân hàng, Phòng thi, Lịch sử, Hướng dẫn bài tập và Ôn tập lý thuyết. Ôn theo chủ đề có ba cách xem theo bài giảng, theo 24 PDF hoặc theo 16 nhóm kiến thức.
- **Học trước khi thi.** 50 ví dụ giải từng bước đi kèm 78 câu luyện lấy từ ngân hàng. 65 câu tự kiểm tra của phần lý thuyết được quản lý riêng. Ngoài ra có trang 12 câu mẫu và một đề DM01 cố định.
- **Ưu tiên của người dùng.** Câu hỏi phải viết trọn ý, dễ hiểu, phương án nhiễu hợp lý, hỏi sâu cả chi tiết nhỏ và trường hợp biên. Lời giải bài số phải nêu công thức rồi mới thay số. Khi sửa web, người dùng muốn cập nhật cùng link công khai và có thể lấy mã để tự đăng.

<a id="nhat-ky"></a>

## 2. Nhật ký đầy đủ yêu cầu và kết quả

Các đoạn trích giữ cách viết tắt, lỗi gõ và lượt yêu cầu lặp lại. Hai URL xuất hiện trong lời nhắn gốc và được đặt tên để tiện tra cứu ở mục 4. Phần sau mỗi trích dẫn tóm lược diễn biến hoặc kết quả tương ứng.

### 01 · Tiếp nhận đợt đầu

> tiếp nhận tất cả tài liệu này

Người dùng gửi bộ tài liệu học phần đầu tiên. Các tài liệu tiếp tục được bổ sung ở lượt kế.

### 02 · Tiếp nhận bổ sung

> tiếp nhận thêm những file này nữa

Sau hai lượt, danh mục dùng cho dự án có 24 PDF với 4.974 trang tính theo từng tệp. Tài liệu chiến thuật ở dạng Markdown được xử lý riêng.

### 03 · Tạo HTML và phòng thi

> dựa trên toàn bộ 24 tài liệu này và file .md chiến thuật ra đề của cô Quỳnh, hãy tạo 1 file html ôn tập, trong đó có testbank tầm 500 câu về khai phá dữ liệu theo format cô quỳnh, trong đó dao động 20% +-5% số câu hỏi có nhiều đáp án về lý thuyết, và tầm 25% +-10% câu hỏi có đáp án đúng là đáp án dài nhất, trong đó phần BÀI TẬP theo dạng là bài tập điền số, còn trắc nghiệm lý thuyết có cả chọn 1 và chọn nhiều đáp án đúng. Phần bài tập mỗi câu 2 điểm, lý thuyết mỗi câu 1 điểm, từ 500 câu đó tạo hệ thống phòng thi ảo trích ra 55 câu trong đó, với 15 câu btap và 40 câu lý thuyết chấm điểm lập tức + giải thích đáp án đúng.

Tạo bản HTML 500 câu. Yêu cầu 55 câu của người dùng thay cho ma trận tham khảo 60 câu trong tài liệu chiến thuật.

### 04 · Đóng gói web tĩnh

> có đóng thử thành dong thanh cai web kieu github.io dc ko

Chuyển sang cách đóng gói có trang chủ index.html, phù hợp với lưu trữ web tĩnh.

### 05 · Kiểm tra khả năng chia sẻ

> có link công khai không

Người dùng quan tâm đến cách người khác truy cập bằng liên kết.

### 06 · Bật công khai

> bật công khai để chỉ cần gửi link là dc

Website được công khai trên miền chatgpt.site. GitHub Pages là phương án tự đăng bằng gói mã nguồn.

### 07 · Cân bằng kiến thức

> sửa lại sao cho các dạng nó phân bố 1 ít đi (từ hiểu dữ liệu tới hết), sau đó gen lại câu hỏi

Tạo lại bộ 500 câu bản V2, trải các dạng từ Hiểu dữ liệu đến Hệ gợi ý.

### 08 · Thử mẫu lý thuyết

> thử tạo ra dc mấy câu lý thuyết nó kiểu như này đi, hoặc bám theo format ra ở
> https://docs.google.com/document/d/1mcX5QjIMiSfys-S7SwRk0bYKkQNsPAQfKA6JxMH_aWk/mobilebasic
> https://docs.google.com/document/d/1NwAfgsrEGlHghylf2_Qet6VQlGGP4X8FJseYokCR0zE/edit?tab=t.0
> 
> nhưng mà phải là môn KPDL, gen từ slide

Kèm ảnh mẫu Entropy và Gini. Hình thức cần học là nhận định A–D, có thể có nhiều đáp án đúng. Bộ minh họa 12 câu lý thuyết còn ở trang ly-thuyet.html.

### 09 · Đưa mẫu lên trang

> sửa lại ở link trực tiếp công khai luôn dc k

Các bản tiếp theo tiếp tục dùng địa chỉ chung.

### 10 · Đọc mẫu bằng trình duyệt

> https://docs.google.com/document/d/1mcX5QjIMiSfys-S7SwRk0bYKkQNsPAQfKA6JxMH_aWk/mobilebasic
> https://docs.google.com/document/d/1NwAfgsrEGlHghylf2_Qet6VQlGGP4X8FJseYokCR0zE/edit?tab=t.0
> 
> /browser vào 2 link này. học lỏm theo phong cách ra đề đi, nhưng mà base vào 24 file pdf tôi gửi và tài liệu để gen đề KPDL

Hai Google Docs đã được đối chiếu trong lượt trước để học cách đặt câu. Tạo đề mô phỏng DM01 cố định 55 câu, 70 điểm, gồm các cụm câu dùng chung bảng và câu hỏi đổi điều kiện.

### 11 · Viết lại 500 rồi cộng 100

> gen lại toàn bộ 500 câu theo phong cách đề DM01 này đi, rồi cập nhật trực tiếp lên link công khai luôn, sau đó gen thêm 100 câu nữa y như vậy

Bộ DM 500 có 280 chọn một, 80 chọn nhiều, 140 bài số. Khi lên 600, ba nhóm lần lượt là 336, 96, 168.

### 12 · Rà soát 600 câu lần đầu

> rà soát lại toàn bộ 600 câu xem có câu nào trùng ý, sai đáp án hoặc chưa sát phong cách ra đề của cô Quỳnh k, nếu có thì sửa trực tiếp trên link công khai luôn

Đặt ba tiêu chí kiểm tra cho cả ngân hàng. Câu cùng bảng được giữ khi đòi hỏi thao tác suy luận khác nhau.

### 13 · Nhắc lại yêu cầu rà soát 600 câu

> rà soát lại toàn bộ 600 câu xem có câu nào trùng ý, sai đáp án hoặc chưa sát phong cách ra đề của cô Quỳnh k, nếu có thì sửa trực tiếp trên link công khai luôn

Bản 600 câu sau đợt rà soát được lưu dưới mốc V7. Hai lượt yêu cầu giống nhau được giữ ở đây để thể hiện thứ tự chat.

### 14 · Xin mã nguồn

> có code của toàn bộ cái web ôn này k, gửi tôi để tôi up cho bạn

Đã đóng gói mã web thành ZIP kèm hướng dẫn chạy và tự đăng. Gói mới nhất là V14.

### 15 · Mở rộng 1.000 câu

> add thêm lên thành 1000 câu dc k, vẫn phân bố y như thế, mấy câu hỏi thử nhiễu hơn đi, hỏi kĩ hơn

V8 giữ 600 câu đầu rồi bổ sung 400 câu nâng cao, trong đó 224 chọn một, 64 chọn nhiều và 112 điền số.

### 16 · Kiểm tra 400 câu mới trong toàn bộ ngân hàng

> rà soát lại toàn bộ 1000 câu xem có câu nào trùng ý, sai đáp án hoặc chưa sát phong cách ra đề của cô Quỳnh k, đặc biệt là 400 câu mới, nếu có thì sửa trực tiếp trên link công khai luôn

V9 chỉnh câu hỏi, đáp án và phương án nhiễu. Các so sánh định lượng nằm ở mục 3.

### 17 · Hạ tỷ trọng ba bài cuối

> sửa lại 1000 câu, giảm tỉ trọng câu ở 3 bài cuối xuống, bù lại bằng những câu khác sao cho vẫn giữ tỉ lệ

V10 thay 90 vị trí. Ba bài cuối giảm từ 189 xuống 99 câu. Bù 54 câu ở phần 1–600 và 36 câu ở phần 601–1.000.

### 18 · Rà 90 câu và sửa văn phong

> rà soát lại toàn bộ 1000 câu, đặc biệt là 90 câu mới xem có trùng ý, sai đáp án hoặc chưa sát phong cách ra đề của cô Quỳnh k, nếu có thì sửa trực tiếp trên link công khai luôn. Viết lại câu hỏi dưới dạng câu toàn văn cho dễ hiểu hơn, chứ giờ câu hỏi khó hiểu quá

V11 viết lại phần hỏi của cả 1.000 câu thành câu hoàn chỉnh, đặt bối cảnh và dữ kiện trước yêu cầu, tránh viết tắt gây khó hiểu.

### 19 · Giải thích và tổ chức lại chủ đề

> viết lại cả phần giải thích đáp án của 1000 câu cho dễ hiểu hơn đi, nhất là bài tập thì giải chi tiết từng bước, có công thức rồi mới thay số, cập nhật trực tiếp lên link công khai luôn, phần "ôn theo chủ đề" thì phân bố lại theo đúng các bài trong 24 file pdf tôi gửi

V12 bổ sung suy luận và giải thích từng lựa chọn, lời giải từng bước cho bài số. Có 9 bài chính, 2 chuyên đề, bộ lọc theo PDF và theo nhóm kiến thức.

### 20 · Hướng dẫn tính toán

> tạo thêm 1 tab nữa, hướng dẫn chi tiết giải quyết các dạng của phần bài tập/tính toán, mỗi gạch đầu dòng là 1 dạng, phải chi tiết từng bước tính như nào, công thức như nào lấy từ 24 file pdf

V13 theo 9 gạch đầu dòng của phần I trong KPDL_On tap.docx. Thêm 50 ví dụ, công thức, thay số, lỗi thường gặp, trang đối chiếu và bài luyện tại chỗ.

### 21 · Đào sâu lý thuyết và hình học

> tạo thêm phần ôn tập lý thuyết chi tiết, đào sâu y như những câu hỏi của cô, chú ý cả các hình học từ bài đầu tới bài cuối, phân tích càng chi tiết càng tốt

V14 thêm 65 mục từ bài đầu tới bài cuối và hai chuyên đề. Có 39 mục kèm hình, 21 mục cho phép chuyển trường hợp và 65 câu tự kiểm tra. Đã cập nhật cùng địa chỉ công khai.

### 22 · Lưu bối cảnh

> tạo 1 md chứa toàn bộ context của chat này từ trước tới giờ

Tạo chính tài liệu này để dùng tiếp ở cuộc trò chuyện mới. Bản web vẫn ở V14.

<a id="phien-ban"></a>

## 3. Các phiên bản và lần rà soát

### Các tệp đã xuất trong quá trình làm

- HTML ban đầu gồm `INT3209-Testbank-500.html`, `index.html`, sau đó là `INT3209-500-V2.html`.
- Tệp minh họa phong cách gồm `INT3209-DM01.html` và bộ 12 câu lý thuyết. Hai trang này vẫn truy cập được từ trang chủ.
- Bộ 600 câu có bản `INT3209-DM-600.html`, sau đó có gói `INT3209-KPDL-600-v7.zip`.
- Các bản 1.000 câu là `INT3209-KPDL-1000-v8.zip`, `INT3209-KPDL-1000-v9.zip`, `INT3209-KPDL-1000-v10.zip`, `INT3209-KPDL-1000-v11.zip`, `INT3209-KPDL-1000-v12.zip`, `INT3209-KPDL-1000-v13.zip` và **`INT3209-KPDL-1000-v14.zip`**.

### Đối chiếu dữ liệu qua các mốc

Bảng dùng các bản dữ liệu có thể so sánh trực tiếp. Cột cuối là số vị trí cũ có phần câu hỏi thay đổi so với dòng trên. Những câu mới nối tiếp không tính vào cột này.

| Mốc | Một | Nhiều | Số | Tổng | 3 bài cuối | Đổi câu dẫn |
| --- | --- | --- | --- | --- | --- | --- |
| DM 500 | 280 | 80 | 140 | 500 | 90 | — |
| DM 600 | 336 | 96 | 168 | 600 | 114 | 7 |
| V7 | 336 | 96 | 168 | 600 | 114 | 217 |
| V8 | 560 | 160 | 280 | 1000 | 189 | 0 |
| V9 | 560 | 160 | 280 | 1000 | 189 | 206 |
| V10 | 560 | 160 | 280 | 1000 | 99 | 90 |
| V11 | 560 | 160 | 280 | 1000 | 99 | 1000 |
| V12 | 560 | 160 | 280 | 1000 | 99 | 0 |
| V13 | 560 | 160 | 280 | 1000 | 99 | 0 |
| V14 | 560 | 160 | 280 | 1000 | 99 | 0 |

V8 giữ nguyên câu dẫn của 600 vị trí đầu khi thêm 400 câu. V9 có 206 vị trí đổi câu dẫn. V10 thay 90 câu để cân bằng chủ đề. V11 sửa câu chữ ở cả 1.000 vị trí. V12 tập trung vào lời giải và phân loại. **Dữ liệu 1.000 câu ở V12, V13 và V14 giống nhau** khi đối chiếu cả đối tượng dữ liệu. Hai tab học sau đó có dữ liệu riêng.

Các số trên phản ánh thay đổi văn bản tại cùng vị trí. Không thể suy ra số câu sai chuyên môn từ số lần sửa. Thứ tự các phương án có thể đổi nên cần đối chiếu nội dung trước khi kết luận một đáp án đã thay đổi.

<a id="nguon"></a>

## 4. Nguồn học, đề tham khảo và 24 PDF

### Nguồn định hướng

- **`INT3209-Khai-pha-du-lieu-Chien-thuat-ra-de-Le-Hoang-Quynh(1).md`** là tệp chiến thuật đã nhận. Tệp có ma trận tham khảo 60 câu, 19 bài tập và 41 câu lý thuyết, cách đọc biểu đồ, bảng, mã giả, ví dụ, prompt tạo đề và hướng dẫn tự kiểm định. Trong dự án này, quy cách 55 câu do người dùng nêu được ưu tiên.
- **`KPDL_On tap.docx`** có ba phần. Phần I là 9 dạng tính toán tại mục 7. Phần II nêu kiến thức chung, hiểu và tiền xử lý dữ liệu, phân cụm, phân lớp, học sâu. Phần III nhấn mạnh vấn đáp ở hiểu và tiền xử lý dữ liệu, phân cụm, phân lớp và học sâu. Ứng dụng như NLP, hệ tư vấn, phân lớp web và vòng đời khách hàng là hướng mở rộng được khuyến khích khi vấn đáp.
- [Google Docs mẫu 1](https://docs.google.com/document/d/1mcX5QjIMiSfys-S7SwRk0bYKkQNsPAQfKA6JxMH_aWk/mobilebasic) và [Google Docs mẫu 2](https://docs.google.com/document/d/1NwAfgsrEGlHghylf2_Qet6VQlGGP4X8FJseYokCR0zE/edit?tab=t.0) được dùng để học cấu trúc và cách đặt câu ở các lượt trước. Phần kiến thức lấy từ tài liệu KPDL.
- **Ảnh ví dụ Entropy và Gini** được chép lại ở mục 5. Hình, bảng và tình huống trong phần ôn tập được biên soạn hoặc vẽ lại để luyện suy luận.

Ưu tiên quy ước giảng viên xác nhận cho lớp, rồi slide và bài tập đúng học kỳ. Dùng slide cô Quỳnh làm trục, tham chiếu slide thầy Phan Xuân Hiếu và sách khi cần làm rõ. Nếu hai nguồn dùng quy ước khác nhau, ghi giả thiết ngay trong đề và kiểm tra lại đáp án theo giả thiết ấy.

### Danh mục PDF

Mã P01–P24 dùng trong tài liệu này theo thứ tự danh sách tệp của V14. Cột **Câu** đếm câu trong ngân hàng có dẫn tệp. Cột **Ví dụ** và **Mục LT** đếm số ví dụ tính toán và mục lý thuyết có dẫn tệp. Một nội dung có thể dẫn nhiều nguồn. Tổng 4.974 trang tính cả các tệp có nội dung giao nhau. Trang dẫn dùng vị trí từ đầu PDF, có thể lệch với số in dưới slide.

| Mã | Tên tệp gốc | Trang | Câu | Ví dụ | Mục LT |
| --- | --- | --- | --- | --- | --- |
| P01 | `02-classification-decisiontree-202009.pdf` | 40 | 14 | 3 | 1 |
| P02 | `1.KPDL - Gioi thieu (1).pdf` | 65 | 4 | 0 | 5 |
| P03 | `2. Hieu du lieu (2).pdf` | 114 | 62 | 14 | 8 |
| P04 | `3. Tien xu ly du lieu (1).pdf` | 100 | 51 | 13 | 9 |
| P05 | `3. data-understanding.pdf` | 106 | 4 | 7 | 1 |
| P06 | `4. Luat ket hop (1).pdf` | 93 | 95 | 0 | 5 |
| P07 | `5. Phan cum (1).pdf` | 84 | 193 | 10 | 9 |
| P08 | `6. Phan lop - Doc them (1).pdf` | 49 | 8 | 2 | 2 |
| P09 | `7. Deep learning.pdf` | 95 | 36 | 0 | 9 |
| P10 | `7. Phan lop (3).pdf` | 93 | 201 | 8 | 10 |
| P11 | `8. NLP.pdf` | 66 | 33 | 0 | 6 |
| P12 | `9. Recommendation system.pdf` | 62 | 25 | 0 | 5 |
| P13 | `Book1-DataMining-ConceptsAndTechniques(3rdEd).pdf` | 740 | 35 | 7 | 13 |
| P14 | `Book2-DataMiningTheTextbook.pdf` | 746 | 61 | 0 | 3 |
| P15 | `Book4-MiningOfMassiveDatasets.pdf` | 513 | 3 | 0 | 2 |
| P16 | `Book5-Data Mining and Analysis - Fundamental Concepts and Algorithms.pdf` | 659 | 54 | 5 | 3 |
| P17 | `Book6-Charu C. Aggarwal (auth.) - Recommender Systems_ The Textbook (2016, Springer).pdf` | 518 | 2 | 0 | 2 |
| P18 | `association-pattern-mining.pdf` | 93 | 79 | 0 | 4 |
| P19 | `data-classification.pdf` | 159 | 181 | 10 | 7 |
| P20 | `data-clustering.pdf` | 135 | 107 | 7 | 8 |
| P21 | `data-preprocessing-and-preparation.pdf` | 103 | 29 | 10 | 1 |
| P22 | `data-understanding.pdf` | 106 | 29 | 7 | 2 |
| P23 | `distance-and-similarity.pdf` | 33 | 85 | 6 | 5 |
| P24 | `recommender-systems.pdf` | 202 | 19 | 1 | 3 |

Hai tệp `3. data-understanding.pdf` và `data-understanding.pdf` được giữ riêng theo tên đã gửi. Số đầu tên tệp có thể khác thứ tự học trên web. Ví dụ, `7. Phan lop (3).pdf` thuộc bài Phân lớp, còn `7. Deep learning.pdf` thuộc bài Học sâu. Các PDF gốc và tệp DOCX không được đóng gói vào bộ web công khai.

<a id="dm01"></a>

## 5. Phong cách DM01 và tiêu chí biên soạn

### Mẫu người dùng gửi bằng ảnh

> **Ví dụ 2. Entropy và Gini**
>
> **Câu hỏi. Chọn các phát biểu ĐÚNG.**
>
> A. Entropy và Gini đều có thể được sử dụng để đánh giá độ hỗn tạp của một tập dữ liệu phân lớp.
>
> B. Entropy luôn bằng Gini đối với cùng một tập dữ liệu.
>
> C. Một tập dữ liệu chỉ chứa một lớp có Entropy và Gini bằng 0.
>
> D. Gini chỉ có thể được sử dụng tại nút gốc của cây quyết định.

**Phân tích bổ sung cho mẫu.** A và C đúng. Ở nút thuần, xác suất một lớp bằng 1 nên cả hai độ đo bằng 0. Với hai lớp tỷ lệ 1/2 và 1/2, entropy cơ số 2 bằng 1 bit, Gini bằng 0,5. Phản ví dụ này loại B. Có thể đánh giá độ hỗn tạp ở nút con nên D sai. Để xác định tiêu chí chia, cần đọc thuật toán và yêu cầu cụ thể. ID3 dùng Information Gain dựa trên entropy, còn CART phân lớp thường dùng Gini. Không có nguyên tắc đổi từ entropy ở gốc sang Gini ở mọi nút dưới.

### Cách tạo câu gần phong cách đã chọn

| Kiểu hỏi | Điều cần giữ khi viết | Ví dụ kiểm tra |
|---|---|---|
| Chọn ĐÚNG, SAI, KHÔNG hoặc NGOẠI TRỪ | Nêu rõ chọn một hay nhiều, tránh phủ định chồng nhau | Tập mục phổ biến có bảo đảm mọi luật sinh ra đạt MinConf? |
| Dùng lại một bảng | Mỗi câu hỏi một thao tác và có thể tự giải | Từ một bảng, tính Gini sau chia rồi chuyển sang Information Gain |
| Đổi một điều kiện | Nêu rõ dữ kiện nào cố định, dữ kiện nào đổi | Nếu thay ≤ bằng < thì điểm đúng trên biên đi đâu? |
| Đọc hình | Xác định trục, đơn vị, chú giải, miền áp dụng và biên | Cắt dendrogram ở độ cao cho trước được bao nhiêu cụm? |
| Đọc mã giả hoặc trạng thái giữa vòng | Ghi rõ đã gán điểm hay đã cập nhật tâm | Tâm sau một vòng Lloyd có tọa độ nào? |
| Hỏi ngược | Truy ra đại lượng, điều kiện hoặc nguyên nhân | Mẫu số TP + FP ứng với độ đo nào? |
| Tìm ngoại lệ | Dùng phản ví dụ phân biệt “luôn”, “có thể” và “đủ” | Hai phân hoạch khác nhau có thể cho cùng SSE? |
| Phân biệt khái niệm gần nhau | Các phương án cùng loại, mỗi nhiễu gắn với một sai lầm cụ thể | Nhầm support với confidence, precision với recall, KNN với K-means |

### Chuẩn diễn đạt qua các lần sửa

1. Mở bằng tình huống trọn câu. Đặt bảng hoặc hình đúng trước yêu cầu. Nêu rõ đối tượng, thang đo, ngưỡng, thứ tự xử lý và đại lượng cần tìm.
2. Tạo độ khó bằng suy luận và điều kiện biên. Tránh câu cụt, nhiễu vô lý, từ tuyệt đối lặp máy móc hoặc đáp án đúng luôn dài hơn hẳn.
3. Lý thuyết cần nêu lý do cốt lõi, sau đó giải thích từng phương án. Khi loại một mệnh đề, nêu điều kiện thiếu hoặc đưa phản ví dụ cụ thể.
4. Bài số cần có công thức hoặc quy tắc, ý nghĩa ký hiệu, cách chọn số, thay số, kết quả trung gian, kết luận và quy tắc làm tròn. Phân biệt tỷ lệ với phần trăm, độ giảm với giá trị sau chia, số đếm với tần suất.
5. Khi hai câu giống nhau về ý, so thao tác người học thực hiện. Nếu chỉ khác tên người hoặc thay vài con số, nên đổi cách hỏi. Nếu cùng bảng nhưng đo hai khái niệm khác nhau, có thể giữ thành cụm.

### Ví dụ về cụm câu đã làm trong DM01

Trong đề cố định, một bảng thời gian chờ được dùng để tính IQR, xác định ngưỡng ngoại lai và làm mịn bằng biên thùng. Câu đầu dùng trung vị của từng nửa để được Q₁ = 5 và Q₃ = 12. IQR = 12 − 5 = 7. Câu tiếp giữ nguyên bảng, tính rào trên 12 + 1,5 × 7 = 22,5. Giá trị nguyên nhỏ nhất vượt rào là 23. Bẫy nằm ở việc tự thêm quan sát mới vào bảng rồi tính lại tứ phân vị.

<a id="ma-tran"></a>

## 6. Ma trận ngân hàng, thuật toán rút đề và chấm điểm

| Phạm vi | Chọn một | Chọn nhiều | Điền số | Tổng |
| --- | --- | --- | --- | --- |
| Câu 1–600 | 336 | 96 | 168 | 600 |
| Câu 601–1.000 | 224 | 64 | 112 | 400 |
| Toàn bộ V14 | 560 | 160 | 280 | 1000 |
| Trong đó, 90 vị trí thay từ V10 | 51 | 15 | 24 | 90 |
| Một đề thi | 32 | 8 | 15 | 55 |

### Hai tỷ lệ dễ nhầm

- **Chọn nhiều.** Mục tiêu 20% ± 5 điểm phần trăm trong lý thuyết. V14 có 160/720 = 22,22%. Một đề có 8/40 = 20%.
- **Đáp án đúng dài nhất.** Mục tiêu 25% ± 10 điểm phần trăm. V14 tính theo số ký tự của nội dung phương án. Với câu chọn nhiều, phương án đúng dài nhất phải dài hơn mọi phương án sai. Nếu độ dài tối đa hòa với một phương án sai thì không tính. Có 140/560 = 25% ở nhóm chọn một và 87/160 ở nhóm chọn nhiều. Tính chung đạt 227/720 ≈ 31,53%, nằm trong khoảng 15–35% ở cấp toàn bộ lý thuyết. Tỷ lệ riêng của nhóm chọn nhiều là 54,38%.
- **Theo đề.** Có 8/32 câu chọn một đạt tiêu chí độ dài, cộng 2–6 câu chọn nhiều, tổng 10–14/40. Các tỷ lệ này là quy ước mô phỏng phục vụ luyện tập, không phải quy luật dự đoán đáp án thi thật.

### Theo bài giảng

Mỗi câu chỉ thuộc một hàng trong bảng. Hai chuyên đề bổ trợ được tách riêng. Cột cuối cho biết số mục học trong tab lý thuyết.

| Bài | Một | Nhiều | Số | Cộng | Mục LT |
| --- | --- | --- | --- | --- | --- |
| Bài 1 · Giới thiệu về khai phá dữ liệu | 3 | 1 | 0 | 4 | 5 |
| Bài 2 · Hiểu dữ liệu | 45 | 13 | 21 | 79 | 7 |
| Bài 3 · Tiền xử lý và chuẩn bị dữ liệu | 39 | 11 | 21 | 71 | 6 |
| Bài 4 · Khai phá mẫu phổ biến và luật kết hợp | 78 | 22 | 38 | 138 | 6 |
| Bài 5 · Phân cụm dữ liệu | 117 | 33 | 60 | 210 | 8 |
| Bài 6 · Phân lớp | 154 | 45 | 77 | 276 | 9 |
| Bài 7 · Học sâu | 18 | 5 | 10 | 33 | 7 |
| Bài 8 · Xử lý ngôn ngữ tự nhiên | 18 | 5 | 10 | 33 | 6 |
| Bài 9 · Hệ gợi ý | 18 | 5 | 10 | 33 | 5 |
| Bổ trợ 1 · Khoảng cách và độ tương tự | 39 | 11 | 19 | 69 | 4 |
| Bổ trợ 2 · Phát hiện ngoại lai | 31 | 9 | 14 | 54 | 2 |

### Theo 16 nhóm dùng để rút đề

Bộ lọc bài giảng trả lời câu hỏi “Câu này học ở bài nào?”. Nhóm kiến thức dùng để cân bằng kỹ năng trong từng đề. Vì vậy một bài như Phân lớp có thể tập hợp nhiều nhóm. Cột nâng cao và cột thay mới đều là tập con của cột tổng.

| Nhóm | Một | Nhiều | Số | Tổng | Nâng cao | Thay mới V10 |
| --- | --- | --- | --- | --- | --- | --- |
| Hiểu dữ liệu | 39 | 11 | 19 | 69 | 26 | 7 |
| Khoảng cách và tương tự | 39 | 11 | 19 | 69 | 29 | 7 |
| Tiền xử lý | 39 | 11 | 19 | 69 | 27 | 7 |
| Mẫu phổ biến | 39 | 11 | 19 | 69 | 27 | 7 |
| Luật kết hợp | 39 | 11 | 19 | 69 | 27 | 7 |
| Cây quyết định | 39 | 12 | 19 | 70 | 28 | 8 |
| Bayes và phân lớp | 39 | 11 | 19 | 69 | 30 | 7 |
| K láng giềng gần nhất | 39 | 11 | 19 | 69 | 30 | 7 |
| Đánh giá mô hình | 39 | 12 | 20 | 71 | 27 | 8 |
| K-means và phân hoạch | 39 | 11 | 20 | 70 | 26 | 7 |
| Phân cụm phân cấp | 39 | 11 | 20 | 70 | 29 | 7 |
| DBSCAN | 39 | 11 | 20 | 70 | 28 | 7 |
| Phát hiện ngoại lai | 38 | 11 | 18 | 67 | 27 | 4 |
| Học sâu | 18 | 5 | 10 | 33 | 13 | 0 |
| Xử lý ngôn ngữ | 18 | 5 | 10 | 33 | 13 | 0 |
| Hệ gợi ý | 18 | 5 | 10 | 33 | 13 | 0 |

### Cách đề được tạo và chấm

- Đề thường dùng cả 1.000 câu. Nút **400 câu nâng cao → Thi thử nâng cao** giới hạn vào câu 601–1.000. Đề cố định DM01 là trang riêng.
- 15 câu đầu là bài số, gồm 7 cặp dùng chung dữ kiện và 1 bài đơn, tổng cộng 8 nhóm dữ kiện. Trong phần 40 câu lý thuyết, mỗi câu có mã nhóm tình huống khác nhau. Thuật toán ưu tiên câu ít xuất hiện và tránh câu vừa gặp ở đề trước.
- Mỗi nhóm trong 13 nhóm đầu được phân 3–4 câu. Ba nhóm cuối cùng có tổng 5–6 câu. Thuật toán cố gắng giữ 9–14 câu lý thuyết chứa SAI, KHÔNG hoặc NGOẠI TRỪ. Việc đếm theo từ khóa chỉ là chỉ dấu hình thức.
- Chọn **Kiểm tra** để khóa câu và xem giải thích ngay. Có thể chuyển câu rồi chấm cả lượt khi nộp. Câu bỏ trống được tính 0 và đưa vào danh sách cần ôn. Với câu chọn nhiều, phải chọn đủ và đúng toàn bộ đáp án, thứ tự chọn không ảnh hưởng.
- Bài số chấp nhận dấu chấm hoặc dấu phẩy thập phân. Không nhập phân số hay ký hiệu %. Làm tròn đến 3 chữ số thập phân nếu cần. Bộ chấm dùng sai số tuyệt đối khoảng 0,0005. Ví dụ, nếu đề hỏi tỷ lệ 5/8 thì nhập 0,625.
- Tổng tối đa bằng 15 × 2 + 40 × 1 = 70 điểm. Trang có đồng hồ đếm thời gian đã làm, đánh dấu câu, xem kết quả theo dạng, làm lại hoặc ôn câu sai. Lịch sử giữ tối đa 50 lượt nộp gần nhất ở trình duyệt hiện tại.

<a id="bai-tap"></a>

## 7. Hướng dẫn bài tập · V13

Các dạng đi theo 9 gạch đầu dòng phần I của đề cương. Mỗi ví dụ có cách nhận biết, công thức, dữ kiện, các bước giải, đáp số, lỗi dễ gặp và nguồn theo trang. Có tìm kiếm, thu gọn lời giải và luyện tại chỗ. 78 câu luyện là các câu khác nhau lấy từ ngân hàng. Một câu có thể dùng cho vài dạng.

Các liên kết dưới đây mở thẳng ví dụ trên trang công khai. Mã tài liệu P01–P24 tra ở mục 4.

### Dạng 1 · Xu hướng trung tâm

Mean, median, mode, midrange. Có 5 ví dụ và 5 lượt liên kết đến câu luyện.

| Ví dụ | Khi nào dùng | Trang PDF |
| --- | --- | --- |
| [Trung bình cộng (mean)](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/1/1) | Đề cho từng quan sát và hỏi trung bình mỗi người, mỗi lần hoặc mỗi ngày. Mỗi quan sát có trọng số như nhau. | P03 tr. 52–55, P05 tr. 51–53 |
| [Trung bình có trọng số và bảng tần số](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/1/2) | Đề cho mỗi giá trị kèm số lần xuất hiện, số tín chỉ hoặc quy mô của từng nhóm. | P03 tr. 54, P22 tr. 52 |
| [Trung vị (median) với số phần tử chẵn hoặc lẻ](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/1/3) | Đề hỏi giá trị ở giữa dãy đã sắp xếp hoặc muốn đo vị trí trung tâm ít chịu ảnh hưởng của giá trị cực lớn. | P03 tr. 56–57, P05 tr. 54–55 |
| [Mốt (mode) và trường hợp có nhiều mốt](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/1/4) | Đề hỏi giá trị hoặc nhãn nào xuất hiện thường xuyên nhất. Có thể áp dụng cả cho dữ liệu định tính. | P03 tr. 58, P22 tr. 56 |
| [Trung điểm khoảng biến thiên (midrange)](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/1/5) | Đề hỏi trung điểm của hai cực trị hoặc vị trí cách đều giá trị nhỏ nhất và lớn nhất. | P03 tr. 59, P05 tr. 57 |

### Dạng 2 · Độ phân tán và biểu đồ hộp

Range, quantiles, quartiles, IQR, box plot. Có 4 ví dụ và 4 lượt liên kết đến câu luyện.

| Ví dụ | Khi nào dùng | Trang PDF |
| --- | --- | --- |
| [Khoảng biến thiên (range)](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/2/1) | Đề hỏi khoảng cách từ quan sát nhỏ nhất đến quan sát lớn nhất hoặc độ rộng toàn bộ dãy. | P03 tr. 63, P22 tr. 61 |
| [Phân vị, thập phân vị và bách phân vị (quantiles)](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/2/2) | Đề hỏi điểm cắt ở tỷ lệ p, chẳng hạn D₇ hoặc P₇₀. Trước khi tính, xác định quy ước chọn vị trí trong mẫu. | P03 tr. 64–68, P05 tr. 62–65 |
| [Tứ phân vị và khoảng tứ phân vị (quartiles, IQR)](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/2/3) | Đề yêu cầu tính Q₁, Q₂, Q₃ hoặc độ rộng của 50% quan sát ở giữa. Ví dụ này dùng cách lấy trung vị của hai nửa như biểu đồ lương trong slide. | P03 tr. 69, P03 tr. 75, P05 tr. 64–65, P05 tr. 70 |
| [Biểu đồ hộp, râu và ngoại lai (box-plot)](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/2/4) | Đề yêu cầu tóm tắt năm số, xác định điểm nào nằm ngoài rào hoặc vẽ biểu đồ hộp theo quy tắc 1,5 × IQR. | P03 tr. 71–75, P22 tr. 66–70 |

### Dạng 3 · Tương quan và kiểm định

Pearson, Spearman, Chi-square, χ². Có 4 ví dụ và 7 lượt liên kết đến câu luyện.

| Ví dụ | Khi nào dùng | Trang PDF |
| --- | --- | --- |
| [Tương quan tuyến tính Pearson](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/3/1) | Đề cho các cặp số đo của hai biến định lượng trên cùng các đối tượng và hỏi mức độ liên hệ tuyến tính. | P03 tr. 86–92, P05 tr. 81–82, P03 tr. 106 |
| [Spearman khi không có đồng hạng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/3/2) | Cả hai cột đều có các giá trị phân biệt. Có thể tính Pearson trên hạng như trong slide hoặc dùng công thức rút gọn tương đương sau đây. | P03 tr. 94–95, P22 tr. 87–88, P24 tr. 190 |
| [Tương quan hạng Spearman khi có giá trị trùng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/3/3) | Đề cho dữ liệu thứ bậc hoặc yêu cầu xét thứ hạng thay cho độ lớn của số đo, kể cả khi nhiều đối tượng đồng hạng. | P03 tr. 94–95, P22 tr. 81–82, P22 tr. 87–88 |
| [Kiểm định độc lập chi bình phương (χ², chi-square test)](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/3/4) | Đề cho bảng đếm chéo hai thuộc tính phân loại và hỏi tần số kỳ vọng, thống kê kiểm định hoặc kết luận ở mức ý nghĩa α. | P03 tr. 97–103, P05 tr. 90–96, P03 tr. 106 |

### Dạng 4 · Làm sạch dữ liệu

Data cleaning, missing values, noisy data. Có 3 ví dụ và 5 lượt liên kết đến câu luyện.

| Ví dụ | Khi nào dùng | Trang PDF |
| --- | --- | --- |
| [Điền giá trị thiếu bằng trung bình hoặc trung vị](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/4/1) | Đề yêu cầu thay dấu ? theo toàn cột hoặc theo nhóm đã biết. Hãy xác định trước những dòng được phép tham gia tính. | P04 tr. 12–19, P21 tr. 18–21 |
| [Dùng hồi quy để điền thiếu và kiểm tra nhiễu](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/4/2) | Đề cho đường hồi quy và một số cặp (x, y). Có dòng thiếu y, có dòng cần kiểm tra độ lệch so với dự đoán. | P04 tr. 18, P04 tr. 27, P13 tr. 142–143 |
| [Nhận diện điểm nhiễu bằng mật độ](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/4/3) | Đề cho bán kính ε, ngưỡng MinPts và yêu cầu dùng DBSCAN để tách điểm lõi, điểm biên và nhiễu. | P04 tr. 28, P07 tr. 50–55, P20 tr. 106–107 |

### Dạng 5 · Biến đổi dữ liệu

Conversion, discretization, smoothing, normalization. Có 10 ví dụ và 9 lượt liên kết đến câu luyện.

| Ví dụ | Khi nào dùng | Trang PDF |
| --- | --- | --- |
| [Chuyển thuộc tính định danh thành các cột nhị phân](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/1) | Đề yêu cầu nhị phân hóa hoặc mã hóa one-hot một thuộc tính có k giá trị phân biệt. | P04 tr. 44–45, P21 tr. 46 |
| [Đổi văn bản thành vectơ tần suất](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/2) | Đề cho từ vựng và yêu cầu biểu diễn văn bản dưới dạng túi từ theo số lần xuất hiện hoặc theo sự có mặt. | P04 tr. 46, P21 tr. 47 |
| [Rời rạc hóa theo độ rộng hoặc số phần tử bằng nhau](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/3) | Khi gặp equi-width, hãy chia miền giá trị. Khi gặp equi-depth hoặc equal-frequency, hãy chia danh sách đã sắp xếp. | P04 tr. 38–42, P21 tr. 42–44 |
| [Rời rạc hóa theo thang logarit](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/4) | Đề dùng equi-log hoặc yêu cầu các mốc dương liên tiếp có hiệu logarit bằng nhau. | P04 tr. 41, P21 tr. 43 |
| [Rời rạc hóa bằng phân cụm K-means](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/5) | Đề cho tâm cụm và muốn dùng nhãn cụm thay cho giá trị số. | P04 tr. 43, P20 tr. 55–58 |
| [Chuyển chuỗi thời gian thành ký hiệu bằng SAX](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/6) | Đề cho chuỗi theo thời gian, độ dài cửa sổ và các ngưỡng chia ký hiệu. | P04 tr. 47, P21 tr. 48 |
| [Làm mịn bằng trung bình, trung vị hoặc biên thùng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/7) | Đề yêu cầu làm mịn theo thùng (smoothing by bin means, medians hoặc boundaries). Cần trả về dãy đã thay giá trị cho từng quan sát. | P04 tr. 25–26, P04 tr. 48, P21 tr. 27–28 |
| [Chuẩn hóa min–max sang một miền mới](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/8) | Đề yêu cầu đưa dữ liệu về [0, 1], [−1, 1] hoặc một khoảng [a, b] xác định. | P04 tr. 52, P21 tr. 53, P21 tr. 57 |
| [Chuẩn hóa điểm z và chọn mẫu số](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/9) | Đề hỏi giá trị cách trung bình bao nhiêu độ lệch chuẩn hoặc yêu cầu chuẩn hóa z-score. | P04 tr. 53, P03 tr. 79–81, P21 tr. 54, P21 tr. 58 |
| [Chuẩn hóa bằng dịch dấu thập phân](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/5/10) | Đề hỏi số vị trí cần dịch dấu thập phân hoặc yêu cầu decimal scaling. | P04 tr. 54, P21 tr. 55 |

### Dạng 6 · Khoảng cách

Giữa hai điểm và giữa hai cụm, distance, linkage. Có 10 ví dụ và 16 lượt liên kết đến câu luyện.

| Ví dụ | Khi nào dùng | Trang PDF |
| --- | --- | --- |
| [Khoảng cách Manhattan, Euclid, Minkowski và Chebyshev](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/1) | Đề cho hai điểm cùng số chiều. Hãy xác định cách gộp các chênh lệch tọa độ. | P07 tr. 12–13, P23 tr. 7–9, P13 tr. 110–111 |
| [Độ tương tự cosine và khoảng cách cosine](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/2) | Đề quan tâm đến hướng hai vectơ, chẳng hạn hai vectơ đếm từ. | P07 tr. 14, P23 tr. 11 |
| [Hamming, độ khác biệt định danh và Jaccard](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/3) | Đề cho hai dãy nhị phân hoặc hai tập hợp. Kiểm tra xem cần đếm vị trí khác nhau hay đo phần giao trên hợp. | P07 tr. 15–16, P23 tr. 10, P23 tr. 18, P23 tr. 26 |
| [Khoảng cách khi có nhiều kiểu thuộc tính](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/4) | Đề cho hồ sơ vừa có số, vừa có thuộc tính định danh, thứ bậc hoặc giá trị thiếu. | P23 tr. 18–24 |
| [Độ phân kỳ Kullback–Leibler có hướng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/5) | Đề cho hai phân phối xác suất hoặc hai vectơ tần số cần chuẩn hóa. Xác định phân phối nào đứng trước dấu ∥. | P23 tr. 13–16, P07 tr. 17 |
| [Khoảng cách chỉnh sửa Levenshtein](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/6) | Đề cho hai chuỗi và yêu cầu tìm số thao tác chèn, xóa hoặc thay ký tự ít nhất. | P23 tr. 28–30 |
| [Single, complete, average và centroid linkage](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/7) | Đề cho hai cụm A và B. Với ba cách đầu, lập bảng khoảng cách chéo. Với centroid, trước hết tính tâm từng cụm. | P07 tr. 32, P20 tr. 43–45 |
| [Chọn cặp cụm để gộp và cập nhật khoảng cách](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/8) | Đề cho nhiều cụm, yêu cầu tính lượt gộp kế tiếp theo một tiêu chí liên kết. | P07 tr. 32–33, P20 tr. 43–46, P16 tr. 417–419 |
| [Bán kính và đường kính của cụm sau khi gộp](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/9) | Đề yêu cầu xét cụm mới C = A ∪ B theo radius hoặc diameter. | P07 tr. 32, P20 tr. 46 |
| [Mức tăng sai số khi gộp theo Ward](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/6/10) | Đề nâng cao hỏi tổng bình phương sai lệch tăng bao nhiêu sau khi gộp hai cụm theo khoảng cách Euclid. | P16 tr. 416–417 |

### Dạng 7 · Đánh giá phân cụm và phân lớp

Silhouette, precision, recall, F1, micro, macro. Có 5 ví dụ và 10 lượt liên kết đến câu luyện.

| Ví dụ | Khi nào dùng | Trang PDF |
| --- | --- | --- |
| [Silhouette của một điểm](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/7/1) | Đề cho một điểm và nhãn cụm. Hãy đo xem điểm này gần các điểm cùng cụm hơn các cụm còn lại đến mức nào. | P07 tr. 73–75, P20 tr. 126–127, P13 tr. 526–527 |
| [Silhouette toàn bộ dữ liệu](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/7/2) | Đề hỏi chất lượng cả cách chia cụm. Cần tính hệ số của từng điểm rồi mới gộp. | P07 tr. 73–75, P20 tr. 126–127, P13 tr. 526–527 |
| [Ma trận nhị phân và F₁](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/7/3) | Đề cho bảng dự đoán hoặc số lần báo đúng, báo nhầm và bỏ sót. Xác định lớp dương trước khi tính. | P10 tr. 15–18, P19 tr. 117–119, P16 tr. 614–615 |
| [Micro P, R và F₁](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/7/4) | Với đề đa lớp hỏi micro, hãy gộp số đếm của tất cả lớp trước khi chia. | P10 tr. 19–21, P19 tr. 117–121, P16 tr. 612–614 |
| [Macro P, R và F₁](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/7/5) | Với đề hỏi macro, mỗi lớp có trọng số ngang nhau. Hãy tính riêng cả ba chỉ số cho từng lớp. | P10 tr. 19–21, P19 tr. 117–121, P16 tr. 612–614 |

### Dạng 8 · Cây quyết định

Gini, information gain, entropy, gain ratio. Có 6 ví dụ và 13 lượt liên kết đến câu luyện.

| Ví dụ | Khi nào dùng | Trang PDF |
| --- | --- | --- |
| [Gini và entropy của một nút](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/8/1) | Khi đề chỉ cho số mẫu của từng lớp tại một nút, hãy đổi các số đếm thành tỷ lệ trước khi tính độ hỗn tạp. | P10 tr. 35, P10 tr. 39, P08 tr. 33–34 |
| [Chọn phép chia theo Gini của CART](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/8/2) | Đề cho vài cách chia cùng một nút và yêu cầu tìm Gini sau chia hoặc mức giảm Gini. | P10 tr. 35–38, P19 tr. 55–61 |
| [Chọn thuộc tính bằng Information Gain của ID3](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/8/3) | Khi đề hỏi số bit thu được sau phép chia hoặc thuộc tính làm nút gốc của ID3, hãy tính độ giảm entropy. | P10 tr. 39–40, P01 tr. 23–25, P19 tr. 41–49 |
| [Tính SplitInfo và Gain Ratio của C4.5](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/8/4) | Khi đề yêu cầu chuẩn hóa Information Gain, hãy tính thêm entropy của kích thước các nhánh. | P10 tr. 40, P01 tr. 33–36, P13 tr. 377–378 |
| [Tìm ngưỡng chia một thuộc tính số](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/8/5) | Đề cho các cặp giá trị và nhãn, yêu cầu tìm điểm cắt tốt nhất theo entropy hoặc Gini. | P19 tr. 51, P19 tr. 57–58, P08 tr. 38 |
| [Tính tiếp ở nút con và dự đoán tại lá](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/8/6) | Sau khi chọn gốc, đề có thể yêu cầu dựng tiếp cây ID3 hoặc đếm số mẫu bị phân lớp sai. | P01 tr. 23–25, P01 tr. 29–31, P19 tr. 30–32 |

### Dạng 9 · Naive Bayes

Xác suất tiên nghiệm, hậu nghiệm, Laplace. Có 3 ví dụ và 12 lượt liên kết đến câu luyện.

| Ví dụ | Khi nào dùng | Trang PDF |
| --- | --- | --- |
| [Naive Bayes với thuộc tính rời rạc](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/9/1) | Đề cho bảng huấn luyện hoặc số đếm theo lớp. Cần dự đoán nhãn, tính điểm chưa chuẩn hóa hoặc xác suất hậu nghiệm của một mẫu mới. | P10 tr. 55–58, P19 tr. 15–17, P19 tr. 20–22 |
| [Làm trơn Laplace khi có số đếm bằng 0](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/9/2) | Đề yêu cầu cộng một hoặc có giá trị chưa xuất hiện trong một lớp khiến tích xác suất bằng 0. | P19 tr. 17, P19 tr. 19, P13 tr. 391–392 |
| [Naive Bayes với thuộc tính số có phân phối chuẩn](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#huong-dan/9/3) | Khi đề nêu giả thiết Gaussian, dùng mật độ chuẩn để đánh giá mức phù hợp của một giá trị số với từng lớp. | P19 tr. 15–16, P22 tr. 73–74, P13 tr. 389–390 |

<a id="ly-thuyet"></a>

## 8. Ôn tập lý thuyết · V14

[Đọc bài](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/1) · [Luyện đọc hình](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/1/figs) · [Tự kiểm tra](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/1/test) · [Cần ôn lại](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/1/wrong)

**65 mục, 48 câu chọn một và 17 câu chọn nhiều.** Mỗi mục có câu hỏi dẫn, giải thích cơ chế, bảng dữ kiện, hướng dẫn suy luận, tình huống đổi điều kiện, một câu tự kiểm tra bốn phương án và lời giải từng lựa chọn. Câu sai được lưu lại đến khi trả lời đúng. Có thể chuyển từ bài đọc sang câu lý thuyết tương ứng trong ngân hàng.

**39 mục có hình.** Trong số đó, 21 mục cho phép đổi trường hợp. Tổng cộng có 68 trạng thái hình SVG. Ở bảng sau, “Tĩnh” là một hình, “Đổi × n” là số trạng thái của mục tương tác, dấu “—” là mục dùng phần chữ và bảng. Cột câu hỏi dẫn tóm đúng trọng tâm cần giải thích khi học hoặc luyện vấn đáp.

### Bài 1 · Giới thiệu về khai phá dữ liệu

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Từ dữ liệu đến tri thức](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/1) | Một truy vấn đã trả về đúng con số cần tìm. Khi nào ta còn cần khai phá dữ liệu? | — | Một | P02 tr. 17–23, P13 tr. 43–47 |
| [Đọc quy trình CRISP-DM](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/2) | Vì sao mô hình tốt trên tập kiểm thử vẫn có thể chưa đủ điều kiện triển khai? | Tĩnh | Nhiều | P02 tr. 20–23, P03 tr. 6–11 |
| [Đọc đầu ra để gọi tên bài toán](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/3) | Vì sao hai hệ thống cùng chia khách thành ba nhóm lại có thể giải hai bài toán khác nhau? | — | Một | P02 tr. 31–32, P13 tr. 52–57, P13 tr. 61–62 |
| [Đơn vị quan sát và cấu trúc](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/4) | Một lần mua hàng là một dòng, một tập mục hay một cạnh trên đồ thị? | Đổi × 2 | Một | P02 tr. 28–29, P03 tr. 38–46, P13 tr. 49–51 |
| [Mẫu phổ biến và giá trị sử dụng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/1/5) | Một quy luật đúng trên phần lớn trường hợp được xét có chắc giúp ra quyết định? | — | Một | P02 tr. 22, P13 tr. 54–55, P03 tr. 106 |

### Bài 2 · Hiểu dữ liệu

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Thang đo và phép biến đổi](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/2/1) | Cùng được lưu dưới dạng số nguyên, vì sao có cột được so tỷ lệ, có cột chỉ được so bằng nhau? | — | Nhiều | P03 tr. 14–23 |
| [Quan sát độc lập và dữ liệu có cấu trúc](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/2/2) | Hai cột cùng tăng có làm các quan sát trong bảng mất tính độc lập không? | — | Một | P03 tr. 25–32, P03 tr. 34–46 |
| [Biểu đồ hộp và phân phối lệch](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/2/3) | Hai nhóm cùng trung vị có nhất thiết biến động như nhau không? | Đổi × 2 | Một | P03 tr. 60–63, P03 tr. 69–81, P05 tr. 66–70 |
| [Histogram và biểu đồ cột](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/2/4) | Có thể đổi chỗ hai cột để biểu đồ dễ đọc hơn trong trường hợp nào? | Đổi × 2 | Nhiều | P04 tr. 68–69, P13 tr. 90–92 |
| [Biểu đồ Q–Q và đường tham chiếu](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/2/5) | Các điểm Q–Q nằm trên một đường thẳng có đủ chứng minh hai phân phối trùng nhau không? | Tĩnh | Một | P13 tr. 88–91 |
| [Đám mây điểm và góc Pearson](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/2/6) | Vì sao một đám mây điểm rất có quy luật vẫn có thể cho hệ số Pearson bằng 0? | Tĩnh | Một | P03 tr. 84–92, P13 tr. 91–93, P22 tr. 81–82 |
| [Tương quan hạng và kiểm định độc lập](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/2/7) | Làm thế nào chọn phép đo khi dữ liệu có thứ tự, có nhãn hoặc chỉ có bảng đếm? | — | Một | P03 tr. 84–89, P03 tr. 94–106, P22 tr. 87–88 |

### Bài 3 · Tiền xử lý và chuẩn bị dữ liệu

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Giá trị thiếu và thời điểm dự đoán](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/3/1) | Một ô trống có phải lỗi và có nên điền theo lớp để dự đoán chính lớp đó không? | — | Một | P04 tr. 12–19, P10 tr. 14, P13 tr. 407–408 |
| [Tích hợp và xung đột dữ liệu](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/3/2) | Khi ghép hai bảng, tại sao từng giá trị đúng vẫn có thể cho tổng doanh thu sai? | — | Nhiều | P04 tr. 20–23, P04 tr. 30–34, P04 tr. 49 |
| [Chia khoảng, làm mịn và mã hóa](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/3/3) | Khi nào hai cách chia thùng giống nhau nhưng kết quả biến đổi lại khác nhau? | Tĩnh | Một | P04 tr. 24–28, P04 tr. 37–45, P04 tr. 48 |
| [Đổi thang đo và láng giềng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/3/4) | Một phép đổi đơn vị giữ nguyên thứ tự từng cột. Vì sao điểm gần nhất có thể thay đổi? | Đổi × 2 | Một | P04 tr. 51–56, P23 tr. 7–9 |
| [PCA và phép chiếu trực giao](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/3/5) | Tại sao hai điểm khác nhau có thể trùng sau khi giảm chiều bằng PCA? | Đổi × 2 | Một | P04 tr. 59–67, P21 tr. 64–66 |
| [Lấy mẫu và mức đại diện](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/3/6) | Đã chia sinh viên thành các lớp hành chính, làm sao phân biệt lấy mẫu phân tầng với lấy mẫu cụm? | — | Nhiều | P04 tr. 74–89, P04 tr. 90–97 |

### Bài 4 · Khai phá mẫu phổ biến và luật kết hợp

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Giao dịch và mẫu phổ biến](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/4/1) | Mua ba hộp sữa trong một hóa đơn đóng góp bao nhiêu lần vào độ hỗ trợ? | — | Nhiều | P06 tr. 10–18, P15 tr. 219–225 |
| [Đọc dàn tập mục và mã giả Apriori](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/4/2) | Khi nào có thể loại một ứng viên trước cả bước quét giỏ hàng? | Đổi × 2 | Một | P06 tr. 23–37, P18 tr. 38–41, P15 tr. 227–230 |
| [Phổ biến, đóng và cực đại](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/4/3) | Có thể vừa đóng vừa không cực đại hay không? | — | Một | P13 tr. 284–285, P14 tr. 121–122, P16 tr. 276–279 |
| [Sinh luật và đổi chiều](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/4/4) | Vì sao đảo mũi tên có thể làm một luật mạnh bị loại? | — | Một | P06 tr. 16–18, P06 tr. 38–39, P18 tr. 43–48 |
| [FP-tree và đường tiền tố](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/4/5) | Một nút C có số đếm 2 có cho biết C chỉ xuất hiện ở hai giao dịch? | Đổi × 2 | Nhiều | P06 tr. 42–58, P18 tr. 51–61 |
| [Luật mạnh và mức liên hệ](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/4/6) | Confidence đạt 80% có đủ để đề xuất bán kèm? | — | Một | P06 tr. 63–70, P18 tr. 70–81, P16 tr. 347–349 |

### Bài 5 · Phân cụm dữ liệu

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Hình dạng cụm và thang đo](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/5/1) | Vì sao đổi đơn vị của một trục có thể làm một điểm chuyển cụm dù đối tượng thực tế vẫn như cũ? | Đổi × 3 | Một | P07 tr. 6–14, P20 tr. 15–17, P04 tr. 52–54 |
| [Cắt cây phân cấp](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/5/2) | Trên dendrogram, nên nhìn vào khoảng cách ngang giữa hai lá hay độ cao nơi hai nhánh gặp nhau? | Đổi × 3 | Nhiều | P07 tr. 26–33, P20 tr. 38–42, P20 tr. 47–50 |
| [Linkage và hiệu ứng dây chuyền](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/5/3) | Tại sao cùng một bảng khoảng cách nhưng hai thuật toán phân cấp lại gộp hai cặp khác nhau? | Tĩnh | Một | P07 tr. 32–33, P20 tr. 43–46, P16 tr. 417–418 |
| [K-means và đường phân chia](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/5/4) | Khi tâm dịch chuyển, thời điểm nào nhãn điểm mới được phép thay đổi? | Đổi × 2 | Một | P07 tr. 37–45, P20 tr. 55–61, P20 tr. 63–66 |
| [Chọn k và chọn đại diện](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/5/5) | Nếu tăng k luôn giúp giảm sai số tối ưu thì vì sao không chọn mỗi điểm làm một cụm? | Tĩnh | Một | P07 tr. 44–48, P20 tr. 66–71, P20 tr. 117–121 |
| [DBSCAN và hướng lan cụm](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/5/6) | Hai điểm cùng nằm trong bán kính ε của nhau thì có nhất thiết mở rộng được cụm theo cả hai chiều? | Đổi × 2 | Nhiều | P07 tr. 50–59, P20 tr. 106–111 |
| [Silhouette và nhãn tham chiếu](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/5/7) | Một điểm có silhouette âm có chắc chắn bị gán sai lớp theo nhãn chuyên gia không? | Tĩnh | Một | P07 tr. 65–80, P20 tr. 126–132 |
| [Gán mềm và mô hình hỗn hợp](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/5/8) | Nếu hai điểm cách đều hai tâm, xác suất thuộc hai thành phần Gaussian có bắt buộc bằng nhau? | Tĩnh | Một | P20 tr. 75–80, P20 tr. 88–95, P20 tr. 101–102 |

### Bài 6 · Phân lớp

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Huấn luyện, chọn mô hình và kiểm thử](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/1) | Nếu mô hình chưa bao giờ nhìn thấy nhãn kiểm thử, tại sao điểm báo cáo vẫn có thể lạc quan quá mức? | — | Một | P10 tr. 5–14, P19 tr. 132–136, P04 tr. 52–53 |
| [Từ cây quyết định đến miền phẳng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/2) | Vì sao một đường chia ngang trên bản đồ phân lớp chỉ xuất hiện ở nửa bên trái? | Đổi × 2 | Nhiều | P10 tr. 25–32, P08 tr. 12–14, P19 tr. 33–37, P19 tr. 68–71 |
| [Độ hỗn tạp và chọn nút](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/3) | ID3 có dùng entropy ở gốc rồi chuyển sang Gini ở mọi nút con không? | Tĩnh | Một | P10 tr. 32–42, P08 tr. 33–46, P19 tr. 41–58, P01 tr. 33–36 |
| [Naive Bayes và biến phụ thuộc](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/4) | Nếu một thuộc tính được sao chép thành hai cột giống hệt nhau, dự đoán có thể đổi hay không? | — | Một | P10 tr. 53–64, P19 tr. 10–23 |
| [k-NN và đường biên địa phương](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/5) | Giữ nguyên dữ liệu và k, tại sao một điểm vẫn có thể đổi lớp? | Đổi × 2 | Một | P10 tr. 65–66, P19 tr. 82–85, P07 tr. 38–40 |
| [SVM và hai đường lề](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/6) | Một điểm nằm đúng phía của đường phân cách có nhất thiết thỏa điều kiện lề cứng không? | Tĩnh | Nhiều | P10 tr. 67–70 |
| [Đọc ROC khi trượt ngưỡng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/7) | Trên đồ thị ROC, bước đi ngang hay đi lên cho biết vừa có thêm một mẫu dương thật? | Đổi × 5 | Một | P10 tr. 22, P19 tr. 124–130 |
| [Ma trận nhầm lẫn và lớp hiếm](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/8) | Nhìn thấy số 0,8 trên đường chéo của ma trận chuẩn hóa, ta đã đủ dữ kiện để gọi nó là recall chưa? | — | Một | P10 tr. 15–21, P19 tr. 113–121, P19 tr. 128–130 |
| [Học bán giám sát và vùng mật độ thấp](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/9) | Tại sao thêm nhiều mẫu chưa có nhãn có thể khiến đường phân lớp xấu đi? | Đổi × 2 | Một | P10 tr. 71–77, P10 tr. 82–87 |

### Bài 7 · Học sâu

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Học biểu diễn từ ảnh](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/7/1) | Khi mô hình phân biệt ảnh trong nhà và ngoài trời, vì sao chỉ cần nhãn của ảnh mà mạng vẫn có thể học cách phát hiện cạnh? | — | Nhiều | P09 tr. 14–22, P09 tr. 24–26 |
| [Nơron và biên quyết định](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/7/2) | Đổi hàm kích hoạt có nhất thiết làm đường phân cách nghiêng đi không? | Đổi × 2 | Một | P09 tr. 31–33, P09 tr. 44–49 |
| [Đọc một vòng huấn luyện](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/7/3) | Sai số được tính ở đâu và thời điểm nào trọng số mới thay đổi? | — | Một | P09 tr. 34–43, P09 tr. 49–51 |
| [Bộ lọc trượt trong CNN](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/7/4) | Vì sao một bộ lọc có thể sinh ra bốn số mà chỉ cần học bốn trọng số? | Đổi × 4 | Nhiều | P09 tr. 53–57 |
| [Gộp vùng và thông tin vị trí](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/7/5) | Nhìn vào bản đồ sau max pooling, em còn biết chính xác điểm sáng nhất nằm ở đâu không? | Đổi × 2 | Một | P09 tr. 58–60 |
| [Đọc đường truyền bộ nhớ LSTM](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/7/6) | Vì sao ô nhớ còn lưu thông tin trong khi trạng thái ẩn gần bằng 0? | Đổi × 2 | Một | P09 tr. 65–78 |
| [Đọc một hàng của ma trận chú ý](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/7/7) | Một từ chú ý mạnh vào từ khác thì đầu ra có phải bản sao của từ ấy không? | Tĩnh | Một | P09 tr. 79–81, P09 tr. 85–89 |

### Bài 8 · Xử lý ngôn ngữ tự nhiên

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Tách tiếng, tách từ và gán nhãn](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/8/1) | Trong câu “Học sinh học sinh học.”, hai tiếng “sinh” có cùng vai trò không? | — | Một | P11 tr. 4–5, P11 tr. 18–24 |
| [Thực thể, quan hệ và sự kiện](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/8/2) | Nhận đúng mọi tên riêng trong một bản tin đã đủ để biết ai bổ nhiệm ai chưa? | Tĩnh | Nhiều | P11 tr. 28–35 |
| [Túi từ và trọng số TF–IDF](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/8/3) | Nếu một từ lặp lại hai lần trong cùng một văn bản thì tần suất tài liệu của nó tăng bao nhiêu? | — | Một | P11 tr. 36–42 |
| [Vị trí của từ trong không gian nhúng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/8/4) | Vì sao hai lần xuất hiện của cùng một từ có thể xa nhau hơn hai từ khác nhau? | Tĩnh | Một | P11 tr. 43–47, P09 tr. 86–88 |
| [Từ chuỗi sang đồ thị văn bản](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/8/5) | Trong câu có nhiều từ chen giữa, bằng cách nào hai từ cách xa nhau lại truyền tin chỉ sau một bước? | Tĩnh | Một | P11 tr. 60–63, P09 tr. 64–69 |
| [Đọc bảng kết quả tóm tắt](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/8/6) | Một hệ thống đứng đầu về độ trùng từ có còn đứng đầu khi xét các cụm hai từ không? | — | Một | P11 tr. 48 |

### Bài 9 · Hệ gợi ý

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Nguồn thông tin của hệ gợi ý](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/9/1) | Cùng đề xuất một cuốn sách, vì sao hai hệ thống có thể thuộc hai nhóm phương pháp khác nhau? | — | Một | P12 tr. 16–26, P12 tr. 29–33, P24 tr. 24–25 |
| [Đọc theo hàng hay theo cột](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/9/2) | Muốn điền ô còn thiếu của A, ta nên tìm người giống A hay tìm sản phẩm giống Z? | Đổi × 2 | Một | P12 tr. 37–40, P24 tr. 43–47, P24 tr. 55–56, P17 tr. 55–56 |
| [Hình học của nhân tử ẩn](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/9/3) | Tại sao sản phẩm cùng hướng với sở thích người dùng có thể đứng sau sản phẩm lệch hướng? | Tĩnh | Nhiều | P12 tr. 41, P24 tr. 118–123, P17 tr. 137 |
| [Tín hiệu ngầm và thứ tự giỏ hàng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/9/4) | Mua hai món trong một lần có cho biết món nào được mua trước không? | — | Một | P12 tr. 37–38, P12 tr. 42–49, P12 tr. 53 |
| [Đúng món và đúng thứ hạng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/9/5) | Hai danh sách chứa cùng ba món thì chỉ số nào vẫn phát hiện được sự khác biệt? | Tĩnh | Một | P12 tr. 52–58 |

### Bổ trợ 1 · Khoảng cách và độ tương tự

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Quả cầu của một độ đo](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/10/1) | Cùng một bán kính, vì sao hai thuật toán có thể đếm số láng giềng khác nhau? | Đổi × 3 | Nhiều | P23 tr. 5–9, P07 tr. 12–13 |
| [Góc, độ dài và phần giao](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/10/2) | Vì sao hai tài liệu khác nhau vẫn có thể cách nhau bằng 0 theo cosine? | Tĩnh | Một | P23 tr. 10–11, P23 tr. 26, P13 tr. 110–115 |
| [Thuộc tính hỗn hợp](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/10/3) | Nên so sánh hai hồ sơ thế nào nếu vừa có tuổi, mức thành viên và mã địa bàn? | — | Một | P23 tr. 18–24, P13 tr. 105–110 |
| [Phân phối và chuỗi ký tự](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/10/4) | Hai chuỗi có cùng biểu đồ tần suất có nhất thiết giống nhau về thứ tự? | — | Một | P23 tr. 13–16, P23 tr. 28–30 |

### Bổ trợ 2 · Phát hiện ngoại lai

| Nội dung | Câu hỏi dẫn | Hình | Chọn | Trang PDF |
| --- | --- | --- | --- | --- |
| [Ngoại lai theo bối cảnh](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/11/1) | Có phải cứ là giá trị lớn nhất thì phải loại khỏi dữ liệu? | Tĩnh | Một | P13 tr. 581–585, P14 tr. 272–273 |
| [Mật độ cục bộ và LOF](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/11/2) | Vì sao điểm ở xa láng giềng hơn lại có thể ít bất thường hơn? | — | Nhiều | P13 tr. 597–603, P14 tr. 272–277 |

### Ví dụ cần nhớ khi phát triển thêm bài đọc hình

Ở [mục cây quyết định và miền phẳng](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/#ly-thuyet/6/2), nút gốc xét x ≤ 4. Chỉ nhánh trái mới xét tiếp y ≤ 3. Miền A thỏa cả hai điều kiện, miền B thỏa x ≤ 4 và y > 3, miền C thỏa x > 4. Vì vậy đường y = 3 chỉ được vẽ trong miền x ≤ 4. Biết riêng y ≤ 3 chưa đủ kết luận A, vì (5, 1) thuộc C.

Với cây ban đầu, P(4, 3) đi đến A. Đổi điều kiện gốc thành x < 4 thì P chuyển sang C. Những điểm có x khác 4 giữ nguyên đường đi. Câu tự kiểm tra hỏi về cây ban đầu nên phải căn cứ vào giả thiết trong câu, kể cả khi trên màn hình đang xem hình đã đổi. Đây là ví dụ cụ thể cho yêu cầu hỏi kỹ dấu bằng, điều kiện tổ tiên, điểm nằm trên biên và ảnh hưởng của việc thay đúng một giả thiết.

<a id="ky-thuat"></a>

## 9. Mã nguồn, vận hành và kiểm tra

### Nhận diện bản đang dùng

- Địa chỉ công khai duy nhất cần kế thừa là [website INT3209](https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/). Gói bàn giao là `INT3209-KPDL-1000-v14.zip` gồm 9 tệp HTML và `README.md`.
- Mốc mã đã công bố trong cuộc chat là `71558656244ef402ea0874e65dee4834f9b81092`. Nếu có thay đổi sau V14, kiểm tra phiên bản thực tế trước khi chỉnh sửa để tránh ghi đè bản mới.
- Website sử dụng HTML, CSS và JavaScript thuần. Nội dung và đáp án được nhúng trong mã nguồn, phù hợp cho tự luyện. Người mở mã có thể thấy đáp án. Không có cơ chế bảo mật đề thi hay đồng bộ lịch sử qua tài khoản.

### Cấu trúc bản ZIP

| Tệp | Vai trò |
|---|---|
| `index.html` | Trang chính V14, bộ 1.000 câu, các chế độ thi, lịch sử, hướng dẫn và lý thuyết |
| `dm01.html` | Đề mô phỏng cố định 55 câu |
| `ly-thuyet.html` | Bộ 12 câu minh họa cũ. Tab lý thuyết mới nằm trong index.html |
| `bo-cu.html`, `bo-02.html` | Hai bản 500 câu |
| `bo-03.html` | Bản 600 câu trước đây |
| `bo-08.html`, `bo-09.html`, `bo-10.html` | Các bản 1.000 câu cũ phục vụ xem lại |
| `README.md` | Cách mở, tự đăng, cấu trúc dữ liệu và hướng dẫn sử dụng |

### Cách chạy và tự đăng

1. Giải nén cả ZIP rồi mở `index.html`. Nếu muốn chạy như máy chủ web, mở terminal ở thư mục đã giải nén và chạy `py -m http.server 8000 --bind 127.0.0.1` trên Windows hoặc `python3 -m http.server 8000 --bind 127.0.0.1` trên máy có Python 3. Mở `http://127.0.0.1:8000/`. Dừng bằng Ctrl+C.
2. Nếu tự đăng qua GitHub Pages, đưa cả chín tệp HTML vào cùng thư mục gốc của nhánh `main`. Vào Settings → Pages → Deploy from a branch → main → / (root). Giữ nguyên tên và đường dẫn tương đối.
3. Nếu tiếp tục cập nhật website cũ, mở đúng dự án đang phục vụ địa chỉ công khai. Chỉnh trang chính trong `dist/index.html`, giữ các trang lịch sử, kiểm thử và kiểm tra đường dẫn sau khi công bố. Việc tạo bản sao trên một miền khác sẽ có lịch sử trình duyệt riêng.

### Vị trí cần tìm trong index.html

| Vị trí | Ý nghĩa |
|---|---|
| `const [Q,T,S,files]` | Dữ liệu câu hỏi, 16 nhóm kiến thức, ánh xạ nguồn và danh sách 24 PDF |
| `id`, `t`, `lesson`, `docs` | Chỉ số bắt đầu từ 0. Số câu hiển thị bằng id + 1. P01 trong tài liệu này tương ứng files[0] |
| `q`, `o`, `a`, `g` | Câu dẫn, danh sách phương án, đáp án và mã cụm tình huống. Bài số có o rỗng và a là số. Lý thuyết có a là mảng chỉ số đúng |
| `b`, `image`, `ref` | Bảng dữ kiện, hình và nguồn theo trang |
| `idea`, `why`, `formula`, `steps` | Lập luận, giải thích từng phương án, công thức và bước giải |
| `draw()`, `drawOnce()`, `isLongest` | Rút đề, cân bằng nhóm, tính dấu hiệu độ dài |
| `grade()`, `solution()` | Chấm điểm và hiển thị lời giải |
| `manualTopics`, `manualData`, `manual()` | Dữ liệu và giao diện tab bài tập, đường dẫn `#huong-dan/dạng/ví-dụ` với số bắt đầu từ 1 |
| `thBook`, `thFigs`, `theory()` | Bài đọc, hình SVG và phần lý thuyết, đường dẫn `#ly-thuyet/bài/mục` |
| `int3209.quiz.dm07`, `int3209.theory.reader.14` | Hai khóa localStorage của bài làm chính và trạng thái học lý thuyết |

Tiến độ lưu theo trình duyệt và địa chỉ web. Xóa dữ liệu trang, đổi thiết bị hoặc đổi miền có thể khiến lịch sử cũ không xuất hiện. ZIP không chứa bài làm cá nhân. Khi đổi nội dung hoặc thứ tự đáp án ở một ID cũ, cần kiểm tra khả năng mở lại bài đã lưu và ánh xạ lựa chọn trước khi công bố.

### Những kiểm tra đã thực hiện ở V14

- Mô phỏng 330 lượt rút đề thường và 330 lượt nâng cao. Kiểm tra 55 ID riêng biệt, 70 điểm, thứ tự bài số, nhóm dữ kiện, số câu chọn nhiều và phân bố chủ đề. Trong lượt chạy đã lưu, đề thường đã dùng đủ 1.000 ID và chế độ nâng cao đã dùng đủ 400 ID.
- Thử chấm đủ 1.000 câu với đáp án trong dữ liệu và đầu vào sai. Kiểm tra bài nộp đúng toàn bộ được 70/70. Thử dấu phẩy thập phân, hiển thị bảng trước câu hỏi và nội dung lời giải.
- Duyệt 50 ví dụ và 78 câu luyện được liên kết. Kiểm tra 65 câu lý thuyết với 447 tổ hợp chọn hợp lệ, có cả đúng và sai. Kiểm tra các trạng thái hình, chỉ mục nguồn và số trang hợp lệ. Thử trực tiếp thao tác đổi dấu ở ví dụ cây quyết định và xem giải thích.
- Kiểm tra cấu trúc ZIP, cú pháp JavaScript, các liên kết nội bộ và trạng thái trang công khai sau cập nhật.

Các phép thử xác nhận cách ứng dụng xử lý dữ liệu. Độ đúng học thuật của từng nhận định, mức trùng ý và độ sát phong cách cần tiếp tục được đối chiếu với slide khi có phản hồi cụ thể. Tỷ lệ câu hỏi và quy ước mô phỏng có thể thay đổi nếu có thông báo chính thức mới của lớp.

<a id="ban-giao"></a>

## 10. Đoạn bàn giao dùng cho chat mới

Có thể sao chép nguyên khối sau cùng với yêu cầu mới và đính kèm tệp này.

```text
Tôi đang phát triển website ôn thi INT3209 Khai phá dữ liệu tại UET theo phong cách hỏi của cô Lê Hoàng Quỳnh và hai mẫu Google Docs được ghi trong file context. Hãy tiếp tục bằng tiếng Việt từ V14, kiểm tra bản đang chạy và yêu cầu mới trước khi sửa.

Website công khai là https://int3209-kpdl-500.kh-ng-gian-l-0729.chatgpt.site/
Gói mã gần nhất là INT3209-KPDL-1000-v14.zip. Khi cần sửa web, ưu tiên cập nhật đúng link công khai đã có nếu phiên làm việc có quyền. Nếu thiếu quyền hoặc thiếu file, nói rõ phần đã thực hiện và phần chưa thể kiểm chứng. Không tự nhận đã xuất bản khi mới sửa cục bộ.

Giữ các quyết định hiện hành trừ khi tôi yêu cầu đổi. Ngân hàng có 1.000 câu gồm 560 chọn một, 160 chọn nhiều, 280 điền số. Nhóm 601–1.000 là 400 câu nâng cao. Mỗi đề có 15 bài số × 2 điểm và 40 lý thuyết × 1 điểm, gồm 32 chọn một và 8 chọn nhiều. Tổng 70 điểm. Duy trì 16 nhóm rút đề, 9 bài chính và 2 chuyên đề, bộ lọc theo 24 PDF. Học sâu, NLP, Hệ gợi ý mỗi bài có 33 câu, gộp lại 5–6 câu mỗi đề.

Bám 24 PDF để viết nội dung, file chiến thuật và DM01 để học cách hỏi. Bài tập theo 9 dạng của KPDL_On tap.docx. Viết câu trọn ý, nhiễu sát lỗi tư duy, có điều kiện biên và đọc hình. Giải thích từng lựa chọn. Với bài số, nêu công thức, ký hiệu, thay số từng bước, kết quả và cách làm tròn. Khi chỉnh ngân hàng, kiểm tra trùng ý, đáp án, nguồn, tỷ lệ và khả năng làm lại bài cũ.

Giữ các tab và lịch sử. Phần hướng dẫn có 50 ví dụ, 78 câu luyện lấy từ ngân hàng. Phần lý thuyết có 65 mục và 65 câu tự kiểm tra riêng, 39 mục có hình, 21 mục tương tác. Các phần này không cộng vào tổng 1.000 câu. Tra bảng trong file context để mở đúng ví dụ và trang tài liệu.

Yêu cầu tiếp theo của tôi là [điền yêu cầu mới].
```

**Điểm kết thúc của cuộc trò chuyện.** Người dùng yêu cầu lưu bối cảnh vào một tệp Markdown sau khi V14 đã công khai. Lượt này chỉ tạo tài liệu bàn giao, không phát hành phiên bản web mới.
