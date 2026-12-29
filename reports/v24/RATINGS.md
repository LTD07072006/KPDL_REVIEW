# V24 · Lượt đánh giá độc lập sơ bộ theo P38

Đọc bản làm việc của `dist-v23/index.html` trên nền Git `e4e1dff3f19cfe455049a3724717963d769d5bff`. Mảng [ratings.json](ratings.json) có 1.250 số nguyên, phần tử ở chỉ số i ứng với id i. Bảng dưới ghi số câu bằng id + 1. Có 293 câu mức 1, 890 câu mức 2 và 67 câu mức 3.

## Cách chấm

Theo [P38](VALIDATION.md#p38--độ-khó-và-thuật-toán), mức 1 là nhận diện hoặc áp dụng trực tiếp. Mức 2 cần kết hợp điều kiện, chọn mẫu số, so sánh các trạng thái hoặc giải ngược một công thức đơn giản. Mức 3 cần tìm nghiệm có ràng buộc, chứng minh cận đạt được hoặc kiểm tra các trường hợp để xác nhận tối ưu. Chẳng hạn câu 1162 chỉ cần lấy khoảng cách thứ tư nên ở mức 2 dù đề hỏi ε nhỏ nhất.

Tôi xem đoạn hỏi đích của 350 bài số, đối chiếu thêm lời giải ở các ca biên. Bài số mặc định mức 2, với 126 nhãn riêng theo nội dung. Với 900 câu có lựa chọn, quy tắc dò dấu hiệu trong lời dẫn và ý giải, xét cả việc phải kiểm tra nhiều kết luận theo tình huống. Tôi xem mẫu theo cả 16 chủ đề và ghi 171 nhãn riêng cho phần này. Các nhãn riêng có ưu tiên cao nhất, gồm cả ca xác nhận mức mặc định. Mọi nhãn mức 3 đều được chỉ định theo nội dung. Khóa tra cứu là 10 chữ số hex đầu của SHA-256 lời dẫn UTF-8, đã kiểm tra duy nhất trên bản này. ID chỉ dùng để kiểm tra thứ tự. Không dùng độ dài, dấu phủ định, lô bổ sung hay nhãn nâng cao của ứng dụng để chấm.

## Mẫu đối chiếu

| Chủ đề | Câu | Mức | Thao tác |
|---|---:|---:|---|
| Hiểu dữ liệu | 1 | 1 | Phân biệt nhóm máu theo tên. |
| Khoảng cách và tương tự | 559 | 3 | Kiểm tra các đẳng thức với mọi cặp vectơ cùng chuẩn và các trường hợp bị loại. |
| Tiền xử lý | 55 | 2 | So tổng phương sai tích lũy với ngưỡng 85%. |
| Mẫu phổ biến | 61 | 2 | Nối các cặp rồi kiểm tra đủ tập con. |
| Luật kết hợp | 721 | 3 | Chặn giao bằng 48 và chứng minh có cách bố trí đạt cận. |
| Cây quyết định | 101 | 1 | Nhận ra công thức Gini. |
| Bayes và phân lớp | 774 | 2 | Cộng hai khối lượng rồi chia cho xác suất E của cả ba lớp. |
| K láng giềng gần nhất | 155 | 1 | Nhận diện chiều sắp xếp theo cosine. |
| Đánh giá mô hình | 161 | 1 | Nhận diện dương giả. |
| K-means và phân hoạch | 837 | 3 | Tìm toàn bộ khoảng tối ưu của tổng khoảng cách tuyệt đối. |
| Phân cụm phân cấp | 201 | 1 | Đọc số nhánh tại đường cắt. |
| DBSCAN | 467 | 3 | Loại ε dưới 3 rồi kiểm tra chuỗi lõi và điểm biên ở 3. |
| Phát hiện ngoại lai | 249 | 1 | Tìm hàng có hai mật độ bằng nhau. |
| Học sâu | 1082 | 1 | Thế hai giá trị cổng vào công thức. |
| Xử lý ngôn ngữ | 1088 | 1 | Đếm các bigram phân biệt. |
| Hệ gợi ý | 301 | 1 | Nhận diện gợi ý dựa trên thuộc tính phim. |

## Giới hạn

Đây là một lượt có hỗ trợ tự động. Tôi chưa đọc trọn mọi phương án, bảng và hình của từng câu. Dấu hiệu trong ý giải có thể phản ánh cách viết lời giải. Mặc định mức 2 cho bài số có thể làm mức này quá rộng. Có thể bỏ sót bài cần xét nhiều trường hợp nếu lời dẫn không nêu rõ. Khi thay đổi lựa chọn hoặc bảng mà giữ lời dẫn, cần duyệt lại khóa tương ứng. Chưa có đánh giá thứ hai, độ đồng thuận, phân xử hoặc kết quả thi thật trong lượt này. Cần đối chiếu các bất đồng trước khi chọn tập nâng cao.

## Tái lập

SHA-256 tính trên UTF-8 với xuống dòng LF. Khối Python gồm cả LF cuối, bỏ hai dòng hàng rào Markdown. Chạy từ thư mục gốc kho để in mảng.

- HTML đầu vào `f78429e4f1b6717cc6ecf8a6aee74051d830cf857e5f932726eef8bcd763c1bd`
- Phương pháp gồm mã và nhãn theo nội dung `8259293c093add5f14a0c5dacdf4bd56a3d664d437d49859d64ccf6c97dd4029`
- JSON có LF cuối `9689929613d8ef0b3434dade528766db6ded4c14cfdec7e55c5acc00e8b8816a`

```python
import hashlib, json
import re
from pathlib import Path
html = Path('dist-v23/index.html').read_text(encoding='utf8')
Q = json.JSONDecoder().raw_decode(html.split('const [Q,T,S,files]=',1)[1])[0][0]
assert len(Q)==1250 and all(q['id']==n for n,q in enumerate(Q))
def key(q):
    return hashlib.sha256(q['q'].encode()).hexdigest()[:10]
assert len(set(map(key,Q)))==1250
review = {}
for k in """
05176441d6 0782d16fc3 086fe34191 0d09766020 0ddf7928ff 10ab8419e0 11bca664b4 13f0cdb001
141f2defc8 1e6ed406b7 20eaae5e4b 2149ed0fb3 22cb2c728b 2349334693 2432bcca1b 278e4fbd67
2b36a5c1fc 2d2c11acf9 3001cd05e4 335aa9f908 375dfc9c88 3894348f76 39bc520d5d 3bcf1879de
3d82245d0c 40dfe1fd7d 4271411f7c 437a531308 4416881696 465cc95f5a 4717eae9b4 479c77bf09
48a1959f12 48b1cc60e6 48d2e30fa2 49dfb4c4f0 4a68b1f94e 4af044c04f 4cceeebe84 50c7121455
520be63d17 5329e92610 5508b42ce3 585fb2d0cb 59020714bb 596d0b6197 5bea9b06c4 5cda7cf3d4
5e0b0552e0 5fd3b2c6cb 63943ec04e 650964ee3f 6b575fbf06 700fd5ff3e 710f91b8a0 711acd18ba
74ac03fb98 75d8ca3b44 77ffd306f8 797a34e6db 7a0a698376 7a3d45b244 7f5c5984ae 840c2d1c91
887f9307bd 943c08e37b 94b678a320 9722189784 99dfe6fe44 9a9e3c4b7d 9f5193d989 9f549b4cbe
a152f3e8c3 a8ca650745 aa53216f47 aacf679565 ac6766347f acb1ad9260 b0318e5cc3 b2a5d4c5f3
b656aebbbc b96f25ae95 bb4cb28f8e bdefa8d8b5 be77a09206 bea8db717a bf6072efca c2b210835b
c3f1519666 c400fd82d4 c68069b3a1 c88f41a566 c939c8eb37 ca3f12197d caafd8a981 cbb76ee30e
cf3b96afda cf583ea348 d3121cfc71 d3497c5480 d426feac49 d42a4dabee d82023d0c6 d90753c744
da05e4a346 df4e49e304 e00daa5b4c e6492b7820 e8b50e228d e95ecc41d1 e97bd09bd1 eace2d53d7
eb68a4cdf7 edb2a45e79 f4740f7769 f64f866b22 f88e440bcf f8a579cb04 fad93b81ef fb6313f415
ff2b17d6f7
""".split():
    review[k] = 1
for k in """
0141289270 0152cbd726 0182d7c104 03341cce74 06bfafd240 0a17e74471 0cabe0c7b0 0db17464ab
1211ccd2f4 16e24d817c 19e4c4e118 1c0a889a7b 1dd0f89934 2234119e8e 228819548c 2899ce43c5
2ad7266ac0 2b13c4c3b4 2bdf11548e 2d7e9edeb3 2e70754769 3046191570 325ec04b84 3270b65951
33c3435bd6 341100b276 392b558991 392f946d6f 399d8ad966 3b79133f1c 3c2a00a9e6 3db709a97f
40b5314a2c 417a9f8766 4d4614dc59 4e30904046 508fe7c86d 524633bc7a 54d615e0fb 57d80d5b8b
57e728274a 5bf0840ceb 61152651ab 617894c9ad 623c86d29d 646541051c 6500a54fd0 6586e2575c
6620825145 6b7ee605e1 6d52741455 6edf9245e0 6f1981fd2d 6fc3069403 706ddb54b4 72d82f064b
741dbce0bf 783ce66210 7b8aabc593 7ed6743dfd 7f3db176a6 84228fe817 842d2b8ec2 85f589dc88
86a0d915fe 89f54466ed 8c593b39bc 96b3c07991 9da37acaea a38319ba8b a3b52b0c11 a634188178
aabdb6cbef ac43c7a7c9 ad12e7f45d b21db7dcb4 b518ec58f7 b5290410c8 b675e61d61 bb0b961750
be4849e647 c0522e537f c09e42ec76 c1b9dfcd3f c1d19822a0 c1d92f11f9 c3a00a863d ca74942d9e
cae7cdf112 cceecc30ee cd52920d17 d0854f6b4e d13e8bcc9f d272e9244b d5d1b0dd00 d83796ef5d
e12af1712d e48344a6a0 e56ae0bd0e e65a06cfbc e783cb7bb1 ec9f700385 efe1ea24c2 f07f1a40ef
f26c1fb270 f2a947fd13 f94eaa9899 fba9f86ccb fc3eb40783
""".split():
    review[k] = 2
for k in """
00cde8a050 02a3e6eceb 05c93fea08 09b466332f 0b69a0af17 0ccaefc5b5 16788189cf 16bec0be5e
1849d5af8a 1aa9e8c256 1b6aeed676 1e855bdc1b 1ffb5b70df 2552e5fe73 2cf42b6d46 2d83b245d2
2f944f3d03 2fb4241e8c 411e8399ed 45fe6266e7 47c9417f09 509bf84a4e 50c3089443 557d1e2d27
590f6dcd67 59dec65366 5d0cfc9cdd 5f958e8ecc 61e457e0f5 66e53141d6 6fc60e17a4 70d1132193
7f5e2f0e48 814a07f9d0 81a13a435a 850b798b4d 89d8aa81e9 8d85967a09 9554b0d0a7 95606c9438
95e1989703 9af65e7147 a0fa8af305 a21bedb6a2 a987b174f5 b6af773e0e ba06095562 bd601f6948
c4218c734f c7377e6553 cbf882d2c5 ccfff9c758 d1a5ef29b9 d6d89e6968 d78e2e5bb0 d95a3c6ca4
dede7e0cc1 e0fee55e93 e3ffc60b7a e72bf2c558 ed28c47419 f2ae593cab f4e34afe29 f94ef8b0d6
faa701b59e fbc3b68c96 fddeecf1d9
""".split():
    review[k] = 3
def rate(q):
    s=q['q'].casefold()
    i=q['idea'].casefold()
    if re.search(r'mọi .* thỏa|giữ nguyên|thay đổi|tăng thêm|giảm đi|sau khi .* lại|nếu .* (tăng|giảm|thêm|đổi|bỏ)|vẫn |đồng thời|cả hai|nhưng|đảo chiều|rút gọn|có thể xảy ra|có thể kết luận|phải thỏa|chắc chắn|bảo đảm|tương đương|kết hợp|so với|sau .* bước|tăng .* từ|tăng .* lên|giảm .* xuống|ít nhất .* và|trước và sau|khác nhau|chênh lệch|tỷ lệ .* trong|hậu nghiệm|trung bình có trọng số|phân bố .*đều|trường hợp nào .*đúng với|khi .* thay|sau khi (thêm|xóa|loại|gộp|bỏ|chia|tách)',s):
        return 2
    if re.search(r'trong khi|ngược lại|vì vậy .* vẫn|cùng lúc|cùng .* nhưng|còn lại .* nên|trước .* sau|mẫu số|tử số|trọng số|triệt tiêu|chỉ khi|phụ thuộc vào|chưa đủ|có thể .* hoặc|tổng hợp|nhân .* với .* rồi|điều kiện .* và|đồng thời|lần thứ hai|trường hợp .* còn|phải .* rồi|tách riêng|mặt khác|lần lượt|chênh lệch|cả .* đều .* nên|còn .* thì|suy ra|đổi dấu|giữ nguyên|không đổi|thay đổi|đảo chiều|tăng .* giảm|nếu .* thì .* còn|loại .* rồi|thay .* vào|sau khi .* (tính|đếm)|≥|≤|∑|× .* =',i):
        return 2
    if len(q['a'])>1 and re.search(r'\d|[εαβ∣→]|nếu |giả sử|khi |với |trong |cho |mỗi |một ',s):
        return 2
    return 1
def score(q):
    if key(q) in review:
        return review[key(q)]
    return rate(q) if q['o'] else 2

ratings = [score(q) for q in Q]
print(json.dumps(ratings, separators=(',', ':')))
```
