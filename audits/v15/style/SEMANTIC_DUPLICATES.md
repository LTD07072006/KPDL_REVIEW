# P03 · Cặp trùng thao tác và biến thể

**ISSUES · 3 cặp S2 đề nghị P08 đổi kỹ năng.** Giữ 96 cặp còn lại trong mẫu đọc. Xem [toàn bộ 99 quyết định](pairs.csv) và [mốc dữ liệu](HANDOFF.md). ID bắt đầu từ 0. Các cột display_id cộng 1.

## Phạm vi và cách chọn

Quét 1.000/1.000 câu của [Q](../base/bank.json). Có 1.000 chuỗi khác nhau sau NFKC, casefold và loại mọi ký tự ngoài \w. Có 499.500/499.500 cặp i < j, gồm 240.000/240.000 cặp i < 600 ≤ j. So toàn bộ câu dẫn, không hạn chế chủ đề khi tính điểm. Bảng và phương án được tách khỏi điểm để tránh bỏ sót trường hợp đổi số hoặc đổi cách trả lời.

Dùng NFC, casefold, thay số bằng NUM rồi lấy TF theo số lần xuất hiện, IDF trơn ln(1001/(df+1))+1, chuẩn hóa L2. Chọn 67 cặp cosine ≥ 0,90 và bổ sung 32 cặp đứng đầu xuyên hai phần, một cặp mỗi chủ đề cho mỗi loại điền số và lý thuyết. Ngưỡng cao tập trung vào mẫu lời dẫn lặp. Cách bổ sung tìm được 576/720 chỉ đạt 0,701.

Đọc thủ công 99/99 cặp đã chọn, phủ 163 ID, gồm 36 cặp xuyên hai phần, 48 cặp cùng mã g và 28 cặp có cùng bảng b khác rỗng. Những tập này có thể giao nhau. Xét câu hỏi, điều kiện, phương án hoặc dữ kiện liên quan và đại lượng đích. Cột topic chỉ khái niệm, group và same_nonempty_table chỉ tình huống, reason ghi thao tác và đích của hai câu theo thứ tự. Trạng thái verified chỉ xác nhận quyết định giữ cặp về mặt kỹ năng. 499.401 cặp còn lại chỉ qua máy. Đổi từ đồng nghĩa, đổi bối cảnh và công thức tương đương vẫn có thể lọt.

| Mã | Nhãn | Số cặp | Ví dụ và quyết định |
|---|---|---:|---|
| N | Gần nguyên văn | 1 | 415/417 cùng khung Bayes. Giữ vì bảng sau có lớp đếm 0. |
| T | Thay dữ kiện, cùng thao tác chính | 3 | Đề nghị thay ID thứ hai, xem dưới. |
| D | Đảo chiều | 10 | 472/473 tính điểm theo k rồi tìm k nhỏ nhất qua ngưỡng. |
| C | Chung dữ kiện, khác kỹ năng | 35 | 120/121 tiên nghiệm và hậu nghiệm, 216/217 single-link và complete-link. |
| V | Biến thể cần giữ | 50 | 182/183 đổi cách xử lý hòa, 529/792 tạo hòa trọng số. |

## Ba đề xuất S2 có độ tin cậy vừa

- **464/466**, câu 465/467. Đều đếm lõi và biên của cụm DBSCAN trên trục số. Cách xác định cụm nhỏ nhất và cụm chứa 3 còn khác nhau. Cân nhắc thay 466 bằng tìm ngưỡng nối thành phần lõi. Nhãn nguồn 5. Phan cum (1).pdf tr. 51–57.
- **576/720**, câu 577/721. Cùng suy số giao từ lift 1,5 và hai số biên rồi trừ. Đổi 720 sang tìm miền lift khả thi có ràng buộc số nguyên. Nhãn nguồn 4. Luat ket hop (1).pdf tr. 64–68 và association-pattern-mining.pdf tr. 14–16, 73–74.
- **904/918**, câu 905/919. Cùng lấy hai max có hướng. Bài số 918 chỉ thêm phép trừ và đọc hàng a. Đổi 918 sang xét độ nhạy của R khi giữ dₖ cố định, bảo toàn bảng cho 919/920. Nhãn nguồn Book2-DataMiningTheTextbook.pdf tr. 276–278.

P08 cần giữ loại câu, chủ đề và liên kết cụm. Tính lại độc lập, thử điều kiện biên và quét lại. Các trang trên lấy từ ref, chưa đối soát PDF.

## Tái tạo tại gốc repo với Python 3.11

Đoạn sau chỉ đọc dữ liệu, kiểm tra lại danh sách và điểm trong CSV.

~~~python
import json,math,re,collections,itertools,hashlib,pathlib,unicodedata
p=pathlib.Path
src=p('audits/v15/base/bank.json').read_text(encoding='utf8')
assert hashlib.sha256(src.encode()).hexdigest()=='057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6'
data=json.loads(src)
Q=data['Q']
D=json.JSONDecoder().raw_decode(p("dm01.html").read_text(encoding='utf8').split('const [Q,T]=')[1])[0][0]
def tags(q):
    return re.findall(r'\w+|[<>≤≥≠=]',re.sub(r'\d+(?:[.,]\d+)?',' NUM ',unicodedata.normalize('NFC',q['q']).casefold()))
def cosim(Q):
    tokens=[tags(q) for q in Q]
    df=collections.Counter(k for t in tokens for k in set(t))
    vectors=[]
    for t in tokens:
        v={k:n*(math.log((len(Q)+1)/(df[k]+1))+1) for k,n in collections.Counter(t).items()}
        size=math.sqrt(sum(x*x for x in v.values()))
        vectors.append({k:x/size for k,x in v.items()})
    return [(sum(x*vectors[j].get(k,0) for k,x in vectors[i].items()),i,j) for i,j in itertools.combinations(range(len(Q)),2)]
def pairs():
    scores=cosim(Q)
    assert len(scores)==499500 and sum(i<600<=j for _,i,j in scores)==240000
    chosen={(i,j):s for s,i,j in scores if s>=.90}
    for t in range(16):
        for k in [False,True]:
            eligible=[(s,i,j) for s,i,j in scores if i<600<=j and Q[i]['t']==Q[j]['t']==t and bool(Q[i]['o'])==bool(Q[j]['o'])==k]
            s,i,j=max(eligible)
            chosen[i,j]=s
    return chosen
import csv
rows=list(csv.DictReader(p('audits/v15/style/pairs.csv').open(encoding='utf8')))
expected=pairs()
assert len(rows)==len(expected)==99
for r,((i,j),score) in zip(rows,sorted(expected.items())):
    assert (int(r['id_a']),int(r['id_b']))==(i,j)
    assert r['cosine']==f'{score:.6f}'
print('PASS 99')
~~~
