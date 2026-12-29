"""P37. Run with python -B tools/audit/duplicates24.py from any directory."""
import collections
import hashlib
import itertools
import json
import math
from pathlib import Path
import random
import re
import unicodedata

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'reports/v24'
html = (ROOT / 'dist-v23/index.html').read_text(encoding='utf8')
Q = json.JSONDecoder().raw_decode(html.split('const [Q,T,S,files]=', 1)[1])[0][0]
if [q['id'] for q in Q] != list(range(1250)):
    raise ValueError('Expected ordered IDs 0..1249')


def norm(s):
    return re.sub(r'\W', '', unicodedata.normalize('NFKC', s).casefold())


def template(s):
    return re.sub(r'\d+(?:[.,]\d+)?', ' NUM ', unicodedata.normalize('NFC', s).casefold())


def vectors(strings):
    counts = [collections.Counter(re.findall(r'\w+|[<>≤≥≠=]', template(s))) for s in strings]
    df = collections.Counter(k for c in counts for k in c)
    for c in counts:
        v = {k: n*(1+math.log((len(strings)+1)/(df[k]+1))) for k, n in c.items()}
        length = math.sqrt(sum(x*x for x in v.values()))
        yield {k: x/length for k, x in v.items()}


def scores(strings):
    vs = list(vectors(strings))
    index = collections.defaultdict(list)
    for j, v in enumerate(vs):
        for k, w in v.items():
            index[k].append((j, w))
    for i, v in enumerate(vs):
        row = [0.0]*len(vs)
        for k, w in v.items():
            for j, x in index[k]:
                if j > i:
                    row[j] += w*x
        for j in range(i+1, len(vs)):
            yield (i, j), round(row[j], 9)


stems = [q['q'] for q in Q]
ideas = [q.get('formula') or q['idea'] for q in Q]

# Decisions apply to this bank only. Each edge is deliberate, no transitive closure.
reviews = {}


def review(label, decision, evidence, *pairs):
    for pair in pairs:
        assert pair[0] < pair[1] and pair not in reviews
        reviews[pair] = dict(label=label, separate=decision, evidence=evidence)


review('V', True, 'Sau sửa, nhận diện giả thiết và chỉ ra hậu quả nhân đôi likelihood là hai đích khác nhau.', (338, 1010))
for k in (338, 1010):
    review('V', True, 'Lời dẫn bài số nêu giả thiết độc lập khi biết lớp. Tách cả câu hỏi về hệ quả khi vi phạm.',
           *((min(k, j), max(k, j)) for j in (415, 417, 418, 419, 420, 421, 422)))
review('C', True, 'Cùng A,B,B với d=1,3,4. Phương án nêu kết quả phiếu đều hoặc tỷ số 12/7 xác định lớp thắng theo 1/d.',
       (528, 1013), (529, 1013))
review('V', True, 'Lời dẫn về vị trí ít hiển thị cho biết vì sao thiếu click chưa chứng minh không thích.', (1091, 1249))
review('V', True, 'Bảng giống hệt, phương án LOF=1 nhắc lại điều kiện hai mật độ bằng nhau.', (248, 251))
review('D', True, 'R=max(d,dₖ(q)). Tính hai chiều và đảo max(d,3)=5 trên cùng mô típ 3,5.', (904, 905))
review('V', True, 'Hai tích dương so với một tích bằng 0. Giữ ca biên và tách để đa dạng.', (415, 417))
review('V', True, 'Cùng bảng kiểu X,Y. Tỷ số triệt tiêu mẫu số, khác chuẩn hóa hậu nghiệm.', (415, 419), (417, 419))
review('C', False, 'Cùng ma trận, single-link chọn min, complete-link so max.', (216, 217))
review('C', False, 'Cùng bootstrap bốn lượt, một câu xét khả năng có lặp, câu kia đếm 6 × (16 − 2) trên 256 chuỗi.', (509,674))
review('V', False, 'Đếm lõi và biên đòi hỏi hai điều kiện khác nhau.', (459, 461))
review('C', False, 'IDF=3 dùng để suy df hoặc tính trọng số sau đổi TF.', (594, 596))
review('C', False, 'P(E)=0,4 là mẫu số của 0,22/0,4. Hoãn phản hồi đến hết cụm.', (772, 773))
review('C', False, 'Cùng báo động nhưng đổi biến cố đích từ xưởng A sang hàng đạt chuẩn.', (969, 973))
review('D', False, 'Tính R và tìm nghiệm nguyên nhỏ nhất của bất đẳng thức nghiêm.', (904, 918))
review('V', False, 'Kích thước cụm và epsilon nối cụm khác đích.', (464, 466))
review('V', False, 'Suy phần riêng từ lift và tối đa hóa giao khác thao tác.', (576, 720))
for i, why in [(1158, 'average-link gộp theo cỡ cụm và suy khoảng cách thành phần'),
               (1166, 'rào Tukey và suy Q3'), (1168, 'chiều rộng đầu ra và cực tiểu đầu vào'),
               (1170, 'trạng thái sau hai bước và suy cổng quên')]:
    review('D', False, why, (i, i+1))
review('V', False, 'Kiểm tra confidence hai chiều và suy giao từ hợp khác đích.', (1036, 1140))
review('V', False, 'Đếm cửa sổ không đệm và có đệm. Giữ điều kiện biên.', (1083, 1168))
review('V', False, 'Học bán giám sát và thiết kế tập thử độc lập khác yêu cầu.', (1075, 1235))
review('V', True, 'Hai hình khác tọa độ nhưng cùng đồ thị A–B–C–D và E cô lập. Phương án liệt kê hai lõi B,C.', (1198, 1216))
# Second review after replacing the repeated operation in each flagged pair.
for i, j, reason in [
    (470,1164,'Tính LOF và tính độ giảm khi sửa một láng giềng'),
    (470,1210,'Tính tỷ số và chọn phần tử cần bỏ để giảm tỷ số'),
    (1164,1210,'Sửa một giá trị giữ nguyên cỡ nhóm và tối ưu loại một điểm'),
    (586,1161,'Kiểm tra đồng thời hai lõi sau khi xóa điểm'),
    (594,1173,'Suy df và giữ IDF không đổi khi mở rộng kho'),
    (1004,1229,'So với nền và xét sai lệch khi gộp hai nhóm độc lập'),
    (1049,1126,'Nội suy đơn và so sánh hai quy ước phân vị'),
    (1067,1158,'Trung bình có trọng số và sai số khi gộp sai'),
    (1118,1193,'Tính lift và suy số giỏ cần giảm để độc lập'),
    (1090,1209,'Tìm cực đại và so thứ hạng khi đổi hồ sơ')]:
    review('V', True, reason, (i,j))


review('V', True, 'Cùng công thức và điều kiện chọn j. Lời dẫn 658 gọi tên co giãn thập phân.', (49, 658))
review('V', True, 'Lời dẫn 138 định nghĩa self-training đúng với tình huống 132.', (132, 138))
review('V', True, '908 gọi tên Mahalanobis trong cùng cấu hình tương quan mạnh và hai hướng lệch.', (254, 908))
review('V', True, 'Câu nhận diện PCA mô tả tối đa phương sai hình chiếu, là khóa câu hỏi về trục đầu.', (52, 1057))
review('V', True, 'Bình phương metric và phản ví dụ trên 0,1,2 cùng hỏi tiên đề tam giác.', (30, 1053))
review('V', True, 'Cùng bốn lựa chọn, cùng kết luận đóng nhưng không cực đại. Dữ kiện trừu tượng nêu sẵn quan hệ số đếm.', (62, 1003))
review('V', False, 'Cùng danh sách phép sửa nhưng chèn khác thay thế.', (36, 37))
review('V', False, 'Cùng các số trong phương án, khác cả bài toán lẫn đơn vị.', (678, 1067))
review('V', False, 'Từ khóa FPR đơn lẻ không chỉ ra tính bất biến khi sửa FN.', (166, 434))
review('V', False, 'Nêu Information Gain khi tính độ lợi không xác định quy tắc ID3.', (101, 408))
review('V', False, 'Mất thứ tự trong unigram và phép lấy trung bình vectơ có cơ chế khác.', (1030, 1086))
review('V', False, 'Một bên đếm bằng 0, một bên có quan sát dương trước làm trơn.', (1011, 1150))
review('V', True, 'Cùng đổi thứ tự trong top 5 và yêu cầu nhận ra Precision@5 bất biến.', (1031, 1107))


# Remaining high-cosine pairs, reviewed by target.
for row in """510 672 V Không gặp A so với gặp đúng hai lần
429 430 V Cộng riêng lớp B so với cộng toàn bộ ba láng giềng
645 646 C KL một chiều so với trung bình hai chiều
496 497 C Dùng cả ba người so với chọn lại và chuẩn hóa
672 674 C Số lần của A khác số dòng phân biệt
768 769 C Likelihood khác posterior
80 83 C Phương án nhắc bất biến support khi đảo luật trên cùng giỏ
698 699 C Đếm cực đại khác đếm đóng
472 473 D Điểm số theo k và k để qua ngưỡng
620 621 C Tổng bình phương khác phương sai gộp
489 492 C Kỳ vọng số phép thử khác số bước còn lại
482 483 C Một ô khác tổng đầu ra
120 121 C Prior và posterior sau quan sát
208 211 C Chọn biểu thức khác đánh giá thay đổi cỡ cụm
415 420 V Hai đặc trưng khác quan sát riêng X
586 587 D Đổi vai trò epsilon và MinPts
868 869 C SSE sau gộp khác mức tăng lần tiếp
919 920 C LRD là trung gian trước LOF
417 420 V Ca tần số không khác quan sát riêng X
441 447 V Một tọa độ khác khoảng cách hai tâm
923 924 D Tính D² và tối ưu theo y
240 243 C Mệnh đề 31 ngoài rào trên trùng đáp án câu chọn một
643 644 C Đổi tuổi rồi tính lại các đóng góp hợp lệ
494 495 C Precision và recall khác mẫu số lẫn k
582 583 C b(i) là trung gian cho silhouette
549 550 C Tăng MinPts khác tăng epsilon
447 449 C Khoảng cách hai tâm khác đếm đổi cụm
770 771 D Xác suất theo x và x đạt ngưỡng
490 491 C IDF là trung gian cho TF-IDF
946 947 C Tổng đầu ra khác đếm phần tử đổi
182 183 C Đổi quy tắc hòa nhưng phương án nêu đúng tâm của 0 và 2
893 895 D Đếm cặp và tìm MinPts để gộp
974 994 C Kỳ vọng khác xác suất vượt ngưỡng
647 648 C Manhattan khác Minkowski bậc ba
747 748 C Điểm hòa khác ngưỡng chọn gốc
846 847 C Cập nhật trung bình khác tham số thành phần khác
387 388 C Support khác confidence đảo
88 91 C Phương án chỉ ra BC → A cao nhất trên đúng bốn luật
124 125 C Không làm trơn khác cộng một
423 430 V Max khác tổng khoảng cách
795 796 C Đếm lỗi khác đếm nhãn dự báo
108 111 C Tìm lá L₁ khác phản thực đổi nhánh và xét dấu bằng
893 894 C Cụm khác thành phần đồ thị lõi
672 673 C Lặp A khác kỳ vọng số dòng
441 449 V Tâm lần đầu khác đếm đổi cụm
873 874 C Lần gộp cuối khác mốc thứ ba
552 555 C Rào ban đầu khác tính lại khi thay dữ liệu
490 959 V Thêm tài liệu chứa t khác không chứa t
415 422 V Hậu nghiệm khác mức thay đổi
673 674 C Kỳ vọng khác xác suất đúng hai dòng
360 361 C Trung bình toàn lớp khác phần còn lại
896 897 C Từ lõi sang nhiễu khác đếm sau thêm điểm
510 674 V Không gặp A khác đúng hai dòng phân biệt
96 97 C Luật hợp lệ khác giao hai vế khác rỗng""".splitlines():
    a, b, label, reason = row.split(' ', 3)
    review(label, int(a) in {80, 88, 182, 240}, reason, (int(a), int(b)))


def kind(q):
    return 'num' if not q['o'] else 'multi' if len(q['a']) > 1 else 'single'


def features(q):
    s = q['q']
    sentences = re.split(r'(?<=[.?!])\s+', s)
    target = sentences[-1]
    theory = bool(q['o'])
    return dict(skill=q.get('skill'), slides=q['ref'], group=q['g'], topic=q['t'],
                kind=kind(q), target=target, method=ideas[q['id']],
                operations=q.get('steps', q['why']),
                distractors=[x for k, x in enumerate(q['why']) if k not in q['a']] if theory else [],
                boundaries=re.findall(r'≤|≥|<|>|ít nhất|tối đa|nhỏ nhất|lớn nhất|không quá|bằng 0', s.casefold()),
                direction_hint='inverse?' if re.search(r'tìm |suy ra|nhỏ nhất|tối đa', target.casefold()) else None)


def sample(rest):
    rng = random.Random(3209)
    buckets = collections.defaultdict(list)
    for pair in rest:
        i, j = pair
        buckets[tuple(sorted((Q[i]['lesson'], Q[j]['lesson'])))].append(pair)
    groups = sorted(buckets)
    result = []
    while len(result) < 100:
        rng.shuffle(groups)
        for key in groups:
            b = buckets[key]
            if b:
                k = rng.randrange(len(b))
                result.append(b[k])
                b[k] = b[-1]
                b.pop()
                if len(result) == 100:
                    return result


def run():
    digest = hashlib.sha256(json.dumps(Q, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()
    if digest != '432743c7aec9cbe0f94bc288c3ef7ff7e69bb6bad4b80a38f48ede8642824a56':
        raise ValueError('Bank changed. Recheck manual decisions before exporting conflicts. SHA256=' + digest)
    old = dict(scores(stems[:1000]))
    score = dict(scores(stems))
    idea = dict(scores(ideas))
    keys = [norm(s) for s in stems]
    correct = [[norm(q['o'][k]) for k in q['a'] if len(norm(q['o'][k])) >= 12]
               if q['o'] else [] for q in Q]
    F = [features(q) for q in Q]
    flags = collections.defaultdict(list)
    def flag(pair, label):
        flags[pair].append(label)

    for field, values in dict(raw=stems, normalized=keys,
                              rounding=[norm(re.sub(r'làm tròn[^.?]*', '', s, flags=re.I)) for s in stems],
                              table=[q['b'] for q in Q], image=[q['image'] for q in Q],
                              options=[sorted(q['o']) for q in Q],
                              idea_exact=ideas, method=[template(s) for s in ideas],
                              method_target=[(template(s), template(f['target'])) for s, f in zip(ideas, F)],
                              operations_target=[(list(map(template, f['operations'])), template(f['target'])) for f in F]).items():
        groups = collections.defaultdict(list)
        for i, value in enumerate(values):
            if value:
                groups[json.dumps(value, ensure_ascii=False)].append(i)
        for ids in groups.values():
            for pair in itertools.combinations(ids, 2):
                flag(pair, field)
    nearest = collections.defaultdict(list)
    control = collections.defaultdict(list)
    parts = collections.Counter()
    for pair, v in score.items():
        i, j = pair
        parts['new' if i >= 1000 else 'cross' if j >= 1000 else 'old'] += 1
        if v >= .90:
            flag(pair, 'stem90')
        if idea[pair] >= .90:
            flag(pair, 'idea90')
        if any(k in keys[j] for k in correct[i]) or any(k in keys[i] for k in correct[j]):
            flag(pair, 'key_in_stem')
        if j >= 1000:
            nearest[j].append((-v, pair))
            if i >= 1000:
                nearest[i].append((-v, pair))
            elif Q[i]['t'] == Q[j]['t'] and kind(Q[i]) == kind(Q[j]):
                control[Q[i]['t'], kind(Q[i])].append((-v, pair))
    assert parts == dict(old=499500, cross=250000, new=31125)
    for rows in nearest.values():
        for _, pair in sorted(rows)[:3]:
            flag(pair, 'top3')
    for _, pair in sorted(min(rows) for rows in control.values())[:32]:
        flag(pair, 'control')
    for pair in reviews:
        flag(pair, 'review')
    for pair in sample(pair for pair in score if pair not in flags):
        flag(pair, 'sample')
    conflicts = sorted(p for p, r in reviews.items() if r['separate'])
    assert not any(not Q[i]['o'] and not Q[j]['o'] and Q[i]['g'] == Q[j]['g'] for i,j in conflicts)
    data = dict(conflicts=conflicts, sha256_lf=hashlib.sha256(html.encode()).hexdigest(),
                bank_sha256=digest,
                pairs=parts, thresholds={k: [sum(v >= x for v in d.values()) for x in (.9,.95,.99)]
                                        for k,d in [('old1000',old),('v24',score)]},
                counts=collections.Counter(itertools.chain.from_iterable(flags.values())),
                reviewer='Codex', p32='not verified', version='V24', questions=F,
                candidates=[dict(ids=p, numbers=[x+1 for x in p], score=score[p], old=old.get(p),
                                 idea=idea[p], flags=flags[p], review=reviews.get(p))
                            for p in sorted(flags, key=lambda p: (-score[p],p))])
    (OUT/'duplicates24.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='\n')
    print({k:v for k,v in data.items() if k not in ('questions','candidates','conflicts')},len(flags),len(reviews),len(conflicts))


if __name__ == '__main__':
    run()
