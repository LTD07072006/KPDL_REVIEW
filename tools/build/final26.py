"""Build the separate final practice pack without changing the legacy exam contract."""
from base64 import b64encode
import json
from pathlib import Path
from random import Random
from motion import compile_lessons

ROOT = Path(__file__).resolve().parents[2] / "content/v26"

# One column per paper, one row per computational topic. Positive numbers are UI IDs.
NUMBERS = [
    [361, 362, 477, 478, 573, 1111, 1112, 1251],
    [363, 364, 1127, 1128, 1167, 1168, 1259, -1],
    [367, 368, 619, 620, 623, 625, 1131, 1132],
    [383, 384, -2, -3, -4, -5, -6, -7],
    [379, 381, 382, 385, 387, 670, 1116, 1138],
    [370, 451, 371, 452, 372, 453, 374, 1160],
    [584, 433, 434, 581, 582, 1164, 1122, -8],
    [406, 409, 408, 745, 747, 1145, 1147, 1148],
    [415, 416, 417, 418, 420, 422, 1149, 1151],
    [388, 389, 390, 391, 392, 394, 1143, 1144],
    [487, 488, 492, 595, 969, 971, 1173, 1174],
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
]


def make_data(bank, lessons, conflicts):
    rng = Random(260109)
    tf = []
    for group, name in enumerate(('general','data','cluster','classify')):
        for line in (ROOT/(name+'.txt')).read_text('utf8').splitlines():
            mark, text, why = line.split('|')
            if mark[-1] not in '+-' or mark[:-1] not in lessons:
                raise ValueError(mark)
            tf.append(dict(group=group, lesson=mark[:-1], text=text, ok=mark[-1]=='+', why=why))
    # Shuffle across groups without a predictable true/false pattern.
    groups = [rng.sample(range(i, i+40),40) for i in range(0,160,40)]
    papers = []
    chosen = set()
    blocked = {i for pair in conflicts for i in pair}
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
                          and q['id']+1 not in (286,1041,1042,1043,1044,1045,1221,1222)]
            take(rng.choice(candidates))
        ids = [j for group in groups for j in group[i*5:i*5+5]]
        for arr in (nums,one,ids):
            rng.shuffle(arr)
        papers.append([nums,one,ids])
    return dict(tf=tf, extra=EXTRA, sets=papers, counts=[11,16,20])


def integrate(src, replace):
    def data(marker):
        return json.JSONDecoder().raw_decode(src.split(marker,1)[1])[0]
    pack = make_data(data('const [Q,T,S,files]=')[0],data('const [lessons21,figures21,readingNotes]=')[0],
                     data('const exclusions24='))
    def read(name):
        return (ROOT/name).read_text('utf8')
    js = 'const finalData26='+json.dumps(pack,ensure_ascii=False,separators=(',',':'))+'\n'
    js += read('paper.js')+'\n;\n'+read('final.js')
    # Keep the offline ZIP self-contained, including reduced-motion stills.
    motion = ROOT.parent/'motion'
    art = {name: [b64encode((motion/(name+ext)).read_bytes()).decode('ascii')
                  for ext in ('.gif', '.png')] for name in ('apriori','knn','kmeans','self')}
    catalog = compile_lessons(motion, data('const [lessons21,figures21,readingNotes]=')[0])
    js += '\n;\nconst motionArt='+json.dumps(art)+'\nconst motionCatalog='+catalog+'\n'
    js += (motion/'draw.js').read_text('utf8')+'\n'+(motion/'lesson.js').read_text('utf8')
    end = '\nroute20()\n</script>'
    # Replace the accumulated home shortcuts in this release only.
    start = src.index('<p>Mỗi đề có 55 câu', src.index('function home()'))
    stop = src.index('</div></section>', start)
    src = src[:start] + read('home.html').strip() + src[stop:]
    for old,new in [
        ('Có thể kiểm tra ngay từng câu.', 'Lời giải mở khi nộp bài.'),
        ('Phòng thi thử · DM01 · 1.350 câu · Bản 25.2</div>', 'Phòng thi thử · 1.350 câu</div>'),
        ('INT3209 · V25.2 ·','INT3209 · V26 ·'),
        ('const release20=25.2;', 'const release20=26;'),
        ("[0,'Tổng quan','home()'],", """[0,'Tổng quan','home()'],[19,'Thi cuối kỳ',"location.hash='#cuoi-ky'"],"""),
        ('<h1>Phòng thi</h1>', '<h1>Phòng thi</h1><p><a href="#cuoi-ky">Đề giấy cuối kỳ · Điền số, chọn một và Đúng/Sai</a></p>'),
        ("  if(h==='#chuyen-sau')", "  if(h==='#cuoi-ky'||h.startsWith('#cuoi-ky/'))return final26(h)\n  if(h==='#chuyen-sau')"),
        ("[5,'Ôn tập lý thuyết','theory()'],", """[5,'Ôn tập lý thuyết','theory()'],[20,'Minh họa',"location.hash='#minh-hoa'"],"""),
        ("  if(h==='#chuyen-sau')", "  if(h==='#minh-hoa'||h.startsWith('#minh-hoa/'))return showMotion(h)\n  if(h==='#chuyen-sau')"),
        ('</style>',read('final.css')+'\n'+read('home.css')+'\n'+(motion/'lesson.css').read_text('utf8')+'\n</style>'),
        (end,'\n;\n'+js+end),
    ]:
        src = replace(src,old,new)
    return src
