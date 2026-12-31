"""Build the separate final practice pack without changing the legacy exam contract."""
import json
from pathlib import Path
from random import Random
from motion import compile_lessons

ROOT = Path(__file__).resolve().parents[2] / "content/v26"

# One column per paper, one row per computational topic. Positive numbers are UI IDs.
NUMBERS = [
    [-9, 362, -11, 478, -10, 1111, -12, 1251],
    [363, -13, 1127, -15, -16, -14, 1259, -17],
    [-18, 368, 623, -19, 625, 1131, -20, 620],
    [383, 384, -2, -3, -4, -5, -6, -7],
    [379, 381, 382, 385, 387, 670, 1116, 1138],
    [370, 451, 371, 452, 372, 453, 374, 1160],
    [584, -23, 434, 581, 582, -24, 1122, 1164],
    [406, 409, 408, 745, 747, 1145, 1147, 1148],
    [415, 416, 417, 418, 420, 422, 1149, 1151],
    [388, 389, 390, 391, 392, 394, 1143, 1144],
    [487, 492, -21, 595, 969, 1173, 488, -22],
]
# 1-based UI IDs for extended single-choice items (1 DL + 1 NLP + 1 RecSys per paper).
EXTENDED_ONE = [
    [278, 282, 301],
    [928, 951, 306],
    [271, 955, 313],
    [934, 289, 976],
    [935, 567, 983],
    [1084, 962, 981],
    [938, 964, 979],
    [1083, 1088, 572],
]
EXTRA = [
    ('Dãy 7, 12, 4, 4, 21 có khoảng biến thiên bằng bao nhiêu?',17,'Lấy lớn nhất trừ nhỏ nhất, 21 − 4 = 17.'),
    ('Điền ô thiếu của dãy 2, 3, ?, 10 bằng trung bình các giá trị đã biết. Giá trị được điền là bao nhiêu?',5,'Bỏ ô thiếu khi tính mẫu số. (2 + 3 + 10)/3 = 5.'),
    ('Nhóm A có giá trị 8, 12, ?. Nhóm B có 30, 40. Điền thiếu bằng trung bình của nhóm tương ứng. Tìm giá trị điền.',10,'Chỉ dùng hai số đã biết trong nhóm A. (8 + 12)/2 = 10.'),
    ('Dùng hồi quy ŷ = 2 + 3x để điền y thiếu tại x = 4. Tìm giá trị điền.',14,'Thay x = 4 vào phương trình, 2 + 3 × 4 = 14.'),
    ('Giá trị quan sát là 7, mô hình dự báo 11. Tính phần dư có dấu theo quy ước quan sát trừ dự báo.',-4,'Phần dư là 7 − 11 = −4. Trị tuyệt đối 4 không còn dấu.'),
    ('Phần dư lần lượt là −5, −3, 0, 3, 4. Đánh dấu nghi nhiễu khi trị tuyệt đối của phần dư vượt 3. Có mấy điểm bị đánh dấu?',2,'Chỉ −5 và 4 vượt ngưỡng về độ lớn. Hai giá trị đúng biên được giữ.'),
    ('Cột có 1, 4, ?, 8, 99. Dùng trung vị của các số đã biết để điền. Giá trị mới là bao nhiêu?',6,'Bốn số đã biết có hai số giữa 4 và 8. Trung vị bằng 6.'),
    ('Ba lớp có F1 lần lượt 0,9, 0,6 và 0,3. Tính macro-F1 theo trung bình đều F1 từng lớp.',0.6,'Cộng ba F1 rồi chia cho 3. (0,9 + 0,6 + 0,3)/3 = 0,6.'),
    ('Dãy số liệu đo thời gian (phút): 14, 9, 12, 14, 7, 12, 14, 9, 18. Mốt (mode) duy nhất của dãy bằng bao nhiêu?',14,'Đếm tần số: 14 xuất hiện 3 lần, 9 và 12 mỗi số 2 lần, 7 và 18 mỗi số 1 lần. Giá trị xuất hiện nhiều nhất là 14. (Khác median = 12, mean = 12,111).'),
    ('Bảng điểm ghi nhận điểm 6 xuất hiện 3 lần, điểm 7 xuất hiện 5 lần, điểm 8 xuất hiện k lần và điểm 9 xuất hiện 2 lần. Tìm số nguyên dương k nhỏ nhất để 8 là mốt duy nhất.',6,'Để 8 là mốt duy nhất, tần số k phải lớn hơn nghiêm ngặt tần số lớn nhất còn lại là 5, nên k nhỏ nhất bằng 6. (Bẫy biên: k = 5 tạo hai mốt 7 và 8).'),
    ('Dãy dữ liệu chưa sắp xếp gồm 18, 7, 25, 11, 41, 14, 25. Tính trung điểm miền (midrange) của dãy.',24,'Giá trị nhỏ nhất là 7, lớn nhất là 41. Midrange = (7 + 41)/2 = 24 (khác trung vị 18 và trung bình ≈ 20,143).'),
    ('Một dãy số có giá trị nhỏ nhất bằng −6 và trung điểm miền (midrange) bằng 13. Giá trị lớn nhất của dãy bằng bao nhiêu?',32,'Từ (−6 + max)/2 = 13 suy ra −6 + max = 26, nên max = 32 (chú ý dấu âm của giá trị nhỏ nhất; nhầm thành 20 là sai dấu).'),
    ('Một cảm biến ghi lại 7 mức chênh lệch nhiệt độ: −5, 12, 4, −8, 19, 7, 0. Tính khoảng biến thiên (range) của dãy.',27,'Giá trị lớn nhất là 19 và nhỏ nhất là −8. Range = 19 − (−8) = 27 (nhầm thành 19 − 8 = 11 là sai dấu).'),
    ('Dãy số gồm 15, 22, 18, 29, 95, 14, 26. Nếu loại bỏ giá trị ngoại lai 95 khỏi dãy, khoảng biến thiên (range) giảm đi bao nhiêu đơn vị?',66,'Range ban đầu là 95 − 14 = 81; sau khi loại 95, range mới là 29 − 14 = 15. Mức giảm là 81 − 15 = 66.'),
    ('Một phân bố có tứ phân vị thứ nhất Q₁ = 28 và tứ phân vị thứ ba Q₃ = 44. Tính rào dưới (Q₁ − 1,5 × IQR) theo quy tắc biểu đồ hộp.',4,'IQR = 44 − 28 = 16 và 1,5 × IQR = 24. Rào dưới = 28 − 24 = 4.'),
    ('Dãy 10 số đã sắp xếp tăng: 1, 15, 18, 20, 21, 23, 25, 28, 43, 50. Chia dãy thành hai nửa bằng nhau (5 số mỗi nửa) để lấy trung vị mỗi nửa làm Q₁, Q₃. Theo quy tắc ngoại lai nhỏ hơn Q₁ − 1,5 × IQR hoặc lớn hơn Q₃ + 1,5 × IQR, dãy có bao nhiêu điểm ngoại lai?',2,'Q₁ = 18, Q₃ = 28, IQR = 10, 1,5 × IQR = 15. Hai rào là 3 và 43; chỉ 1 (nhỏ hơn 3) và 50 (lớn hơn 43) vượt rào, còn 43 nằm đúng rào nên có 2 ngoại lai.'),
    ('Dãy 10 số đã sắp xếp tăng: 8, 12, 14, 15, 17, 19, 21, 22, 31, 45. Chia dãy thành hai nửa bằng nhau để lấy trung vị mỗi nửa làm Q₁, Q₃. Theo quy tắc biểu đồ hộp Tukey 1,5 × IQR, đầu râu trên kết thúc tại giá trị quan sát nào?',31,'Q₁ = 14, Q₃ = 22, IQR = 8, rào trên = 22 + 1,5 × 8 = 34. Quan sát lớn nhất không vượt rào 34 là 31 (không kéo tới rào 34 hay ngoại lai 45).'),
    ('Khảo sát 200 sinh viên theo giới tính và mức độ hài lòng: Nam gồm (Thích: 35, Bình thường: 25, Không thích: 20); Nữ gồm (Thích: 45, Bình thường: 35, Không thích: 40). Dưới giả thuyết độc lập, tần số kỳ vọng của ô (Nữ, Không thích) bằng bao nhiêu?',36,'Tổng hàng Nữ = 120, tổng cột Không thích = 60, tổng N = 200. Tần số kỳ vọng E = 120 × 60 / 200 = 36.',[['Giới tính','Thích','Bình thường','Không thích'],['Nam',35,25,20],['Nữ',45,35,40]]),
    ('Bảng tương quan 2 × 2 giữa nhóm học và kết quả thi của 100 sinh viên: Nhóm A gồm (Đạt: 36, Chưa đạt: 24); Nhóm B gồm (Đạt: 14, Chưa đạt: 26). Tính giá trị thống kê χ² Pearson không hiệu chỉnh (không Yates).',6,'Tổng hàng 60, 40; tổng cột 50, 50. Kỳ vọng E = (30, 30; 20, 20). Độ lệch đều ±6 nên χ² = 36/30 + 36/30 + 36/20 + 36/20 = 1,2 + 1,2 + 1,8 + 1,8 = 6.',[['Nhóm','Đạt','Chưa đạt'],['Nhóm A',36,24],['Nhóm B',14,26]]),
    ('Bảng tương quan 2 × 3 của 200 khách hàng: Nhóm 1 gồm (Gói A: 46, Gói B: 14, Gói C: 20); Nhóm 2 gồm (Gói A: 54, Gói B: 36, Gói C: 30). Tính giá trị thống kê χ² Pearson không hiệu chỉnh (không Yates).',4.5,'Tổng hàng 80, 120; tổng cột 100, 50, 50. Kỳ vọng E = (40, 20, 20; 60, 30, 30). Tính χ² = 36/40 + 36/20 + 0 + 36/60 + 36/30 + 0 = 0,9 + 1,8 + 0,6 + 1,2 = 4,5.',[['Nhóm','Gói A','Gói B','Gói C'],['Nhóm 1',46,14,20],['Nhóm 2',54,36,30]]),
    ('Hệ thống dùng từ điển chữ thường [an, bình, học, thi], biểu diễn mỗi văn bản bằng vector đếm tần suất Bag of Words và bỏ mọi từ ngoài từ điển (OOV). Cho d₁ = “an học thi an x học học y” và d₂ = “bình học z thi thi an”. Tính khoảng cách Manhattan giữa hai vector biểu diễn.',5,'Bỏ các từ OOV (x, y, z) thu được v₁ = (2, 0, 3, 1) và v₂ = (1, 1, 1, 2). Khoảng cách Manhattan = |2−1| + |0−1| + |3−1| + |1−2| = 1 + 1 + 2 + 1 = 5.'),
    ('Hệ thống dùng từ điển chữ thường [dữ, liệu, học, máy], biểu diễn mỗi văn bản bằng vector đếm tần suất Bag of Words và bỏ mọi từ ngoài từ điển (OOV). Cho d₁ = “dữ liệu k dữ liệu dữ liệu k liệu” và d₂ = “liệu học z liệu học liệu học liệu”. Tính độ tương tự Cosine giữa hai vector.',0.64,'Bỏ OOV (k, z) được v₁ = (3, 4, 0, 0) và v₂ = (0, 4, 3, 0). Tích vô hướng = 16, chuẩn Euclid hai vector đều bằng 5 nên Cosine = 16/25 = 0,64.'),
    ('Ma trận nhầm lẫn 3 lớp A, B, C (Hàng = nhãn thật, Cột = dự đoán): hàng A = (6, 0, 0); hàng B = (4, 6, 2); hàng C = (0, 2, 18). Tính Macro-F1 theo trung bình cộng đều F1 từng lớp (nhập dạng số thập phân trong [0, 1]).',0.75,'Lớp A: P=6/10=0,6; R=6/6=1 → F1=0,75. Lớp B: P=6/8=0,75; R=6/12=0,5 → F1=0,6. Lớp C: P=18/20=0,9; R=18/20=0,9 → F1=0,9. Macro-F1 = (0,75+0,6+0,9)/3 = 0,75. (Tách rõ Micro-F1 ≈ 0,789 và F1(Macro-P,Macro-R) ≈ 0,774).',[['Thật \\ Dự đoán','A','B','C'],['A',6,0,0],['B',4,6,2],['C',0,2,18]]),
    ('Ma trận nhầm lẫn 3 lớp A, B, C của 50 mẫu đơn nhãn (Hàng = nhãn thật, Cột = dự đoán): hàng A = (18, 2, 0); hàng B = (3, 12, 5); hàng C = (1, 3, 6). Tính Micro-F1 của cả 3 lớp (nhập dạng số thập phân trong [0, 1]).',0.72,'Tổng TP = 18 + 12 + 6 = 36, tổng FP = tổng FN = 14. Micro-P = Micro-R = 36/50 = 0,72 nên Micro-F1 = 0,72 (khác Macro-F1 ≈ 0,692 và Macro-R = 0,70).',[['Thật \\ Dự đoán','A','B','C'],['A',18,2,0],['B',3,12,5],['C',1,3,6]]),
]


def make_data(bank, lessons, conflicts):
    rng = Random(260109)
    tf = []
    for group, name in enumerate(('general','data','cluster','classify','extended')):
        for line in (ROOT/(name+'.txt')).read_text('utf8').splitlines():
            if not line.strip():
                continue
            mark, text, why = line.split('|')
            if mark[-1] not in '+-' or mark[:-1] not in lessons:
                raise ValueError(mark)
            tf.append(dict(group=group, lesson=mark[:-1], text=text, ok=mark[-1]=='+', why=why))
    if len(tf) != 192:
        raise ValueError(f'Expected 192 T/F items, got {len(tf)}')
    # Shuffle across groups without a predictable true/false pattern.
    groups = [rng.sample(range(i, i+40),40) for i in range(0,160,40)]
    ext_groups = [rng.sample(range(160+i, 160+i+8),8) for i in range(0,32,8)]
    papers = []
    chosen = set()
    blocked = {i for pair in conflicts for i in pair}
    ext_ids = {ui for row in EXTENDED_ONE for ui in row}
    for i in range(8):
        nums = [row[i]-1 if row[i]>0 else row[i] for row in NUMBERS]
        used = {bank[j]['g'] for j in nums if j>=0}
        one = []
        def take(q):
            one.append(q['id'])
            chosen.add(q['id'])
            used.add(q['g'])
        take(bank[[286,1041,1042,1043,1044,1045,1221,1222][i]-1])
        for t in [0,0,2,2,1,9,10,11,9+i%3,5,6,7,8,5+i%4,5+(i+2)%4]:
            candidates = [q for q in bank if q['t']==t and len(q['o'])==4 and not q['image']
                          and q['id'] not in blocked|chosen and q['g'] not in used
                          and q['id']+1 not in (286,1041,1042,1043,1044,1045,1221,1222)
                          and q['id']+1 not in ext_ids]
            take(rng.choice(candidates))
        for ui in EXTENDED_ONE[i]:
            q = bank[ui-1]
            if (len(q['o'])!=4 or len(q['a'])!=1 or q['image']
                or q['id'] in blocked|chosen or q['g'] in used):
                raise ValueError(f'Invalid extended single-choice UI {ui} in paper {i+1}')
            take(q)
        ids = [j for group in groups for j in group[i*5:i*5+5]] + [group[i] for group in ext_groups]
        for arr in (nums,one,ids):
            rng.shuffle(arr)
        papers.append([nums,one,ids])
    return dict(tf=tf, extra=EXTRA, sets=papers, counts=[11,19,24])


def integrate(src, replace):
    def data(marker):
        return json.JSONDecoder().raw_decode(src.split(marker,1)[1])[0]
    pack = make_data(data('const [Q,T,S,files]=')[0],data('const [lessons21,figures21,readingNotes]=')[0],
                     data('const exclusions24='))
    def read(name):
        return (ROOT/name).read_text('utf8')
    js = 'const finalData26='+json.dumps(pack,ensure_ascii=False,separators=(',',':'))+'\n'
    js += read('paper.js')+'\n;\n'+read('final.js')
    # Lazy-load the four flagship GIF/PNG pairs from ./assets/motion/ (works offline on file:// and https://).
    motion = ROOT.parent/'motion'
    art = {name: [f'./assets/motion/{name}.gif', f'./assets/motion/{name}.png']
           for name in ('apriori','knn','kmeans','self')}
    catalog = compile_lessons(motion, data('const [lessons21,figures21,readingNotes]=')[0])
    js += '\n;\nconst motionArt='+json.dumps(art)+'\nconst motionCatalog='+catalog+'\n'
    js += (motion/'draw.js').read_text('utf8')+'\n'+(motion/'lesson.js').read_text('utf8')
    end = '\nroute20()\n</script>'
    # Replace the accumulated home shortcuts in this release only.
    start = src.index('<p>Mỗi đề có 55 câu', src.index('function home()'))
    stop = src.index('</div></section>', start)
    src = src[:start] + read('home.html').strip() + src[stop:]
    nav_start = src.index('function navigation20(p){')
    nav_stop = src.index('\nfunction after20(', nav_start)
    nav_js = """function navigation20(p){
 const nav=$('nav')
 const groups=[
  [0,'Tổng quan','home()'],
  [19,'Thi cuối kỳ',"location.hash='#cuoi-ky'"],
  [5,'Lý thuyết','theory()'],
  [4,'Bài tập mẫu','manual()'],
  [20,'GIF minh họa',"location.hash='#minh-hoa'"],
  [1,'Ngân hàng','bank()'],
  [15,'Sổ lỗi sai',"location.hash='#loi-sai'"]
 ]
 const moreGroups=[
  ['Luyện nâng cao & Trực quan',[
   [14,'Ôn trọng tâm',"location.hash='#trong-tam'"],
   [18,'Luyện chuyên sâu',"location.hash='#chuyen-sau'"],
   [16,'Ôn nhanh lỗi yếu',"location.hash='#cap-toc'"],
   [17,'Kỹ năng tính toán',"location.hash='#ky-nang'"],
   [7,'Mô phỏng tương tác','sim17()'],
   [6,'Đọc hình & biểu đồ','visual17()'],
   [10,'Thẻ học','cards18()']
  ]],
  ['Bộ đề cũ & Theo dõi',[
   [13,'Đề cũ DM01–DM10 (chọn nhiều)','lobby20()'],
   [3,'Lịch sử đề cũ','historyView()'],
   [8,'Thống kê cá nhân','stats18()'],
   [9,'Lịch ôn','schedule18()']
  ]]
 ]
 const isOn=id=>id===p||id===13&&[2,11].includes(p)
 const tab=([id,label,action])=>btn(label,action,isOn(id)?'on':'')
 const moreOn=[14,18,16,17,7,6,10,13,2,11,3,8,9].includes(p)
 const menu=moreGroups.map(([title,items])=>'<div class="moreGroup27" role="group" aria-label="'+title+'"><b>'+title+'</b>'+items.map(tab).join('')+'</div>').join('')
 nav.innerHTML=groups.map(tab).join('')+'<details class="more20'+(moreOn?' hasOn':'')+'"><summary>Luyện mở rộng</summary><div>'+menu+'</div></details>'
 nav.querySelector('.on')?.setAttribute('aria-current','page')
}"""
    src = src[:nav_start] + nav_js + src[nav_stop:]
    legacy_home_links = (
        """${version10?'<p class="muted">Đã giữ tiến độ với các câu chỉ đổi cách diễn đạt. <a href="./bo-10.html">Bài đang làm và lịch sử bản 10</a></p>':''}"""
        """${version9?'<p class="muted"><a href="./bo-09.html">Bài đang làm và lịch sử bản 9</a></p>':''}"""
        """${version8?'<p class="muted">Đã giữ tiến độ các câu không đổi. <a href="./bo-08.html">Bài đang làm và lịch sử bản 8</a></p>':''}"""
        """${priorBank?'<p class="muted">Đã giữ kết quả các câu không đổi. <a href="./bo-03.html">Bài đang làm và lịch sử trước rà soát</a></p>':''}"""
        """${old?'<p class="muted">Điểm bộ cũ được lưu riêng. <a href="./bo-02.html">Làm tiếp bộ 02</a>.</p>':''}"""
    )
    legacy_ref_links = '<p><a class="sectionlink" href="./bo-10.html">Bản 10</a> · <a class="sectionlink" href="./bo-09.html">Bản 9</a> · <a class="sectionlink" href="./bo-08.html">Bản 8</a> · <a class="sectionlink" href="./bo-03.html">Bộ 600 câu ban đầu</a> · <a class="sectionlink" href="./bo-02.html">Bộ 02 và lịch sử cũ</a> · <a class="sectionlink" href="./bo-cu.html">Bộ 01</a></p>'
    legacy_hist_links = (
        """+(version10?'<p><a href="./bo-10.html">Mở bài làm và lịch sử bản 10</a></p>':'')"""
        """+(version9?'<p><a href="./bo-09.html">Mở bài làm và lịch sử bản 9</a></p>':'')"""
        """+(version8?'<p><a href="./bo-08.html">Mở bài làm và lịch sử bản 8</a></p>':'')"""
    )
    for old,new in [
        ('Có thể kiểm tra ngay từng câu.', 'Lời giải mở khi nộp bài.'),
        ('Phòng thi thử · DM01 · 1.350 câu · Bản 25.2</div>', 'Phòng thi thử · 1.350 câu</div>'),
        ('INT3209 · V25.2 ·','INT3209 · V26 ·'),
        ('const release20=25.2;', 'const release20=26;'),
        ("['#cap-toc','Ôn cấp tốc']", "['#cap-toc','Ôn nhanh lỗi yếu']"),
        ('screen(15,`<section class="review23">', 'screen([15,17,16][i],`<section class="review23">'),
        (legacy_home_links, ''),
        (legacy_ref_links, ''),
        (legacy_hist_links, ''),
        ('<h1>Phòng thi</h1>', '<h1>Phòng thi</h1><p><a href="#cuoi-ky">Đề giấy cuối kỳ · Điền số, chọn một và Đúng/Sai</a></p>'),
        ("  if(h==='#chuyen-sau')", "  if(h==='#cuoi-ky'||h.startsWith('#cuoi-ky/'))return final26(h)\n  if(h==='#chuyen-sau')"),
        ("  if(h==='#chuyen-sau')", "  if(h==='#minh-hoa'||h.startsWith('#minh-hoa/'))return showMotion(h)\n  if(h==='#chuyen-sau')"),
        ('</style>',read('final.css')+'\n'+read('home.css')+'\n'+(motion/'lesson.css').read_text('utf8')+'\n</style>'),
        (end,'\n;\n'+js+end),
    ]:
        src = replace(src,old,new)
    return src
