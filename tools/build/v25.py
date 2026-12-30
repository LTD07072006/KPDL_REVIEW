"""P40–P45. Preserve the V24 exam pool and stable question IDs."""
from collections import Counter
from pathlib import Path
import json
import hard25

ROOT = Path(__file__).resolve().parents[2]


def corrections(bank):
    # Clarifications only. Neither the answer keys nor distractor order change.
    bank[183]['o'][4] = 'Nếu đổi quy tắc hòa để 4 vào cụm hai, tâm mới của cụm một sẽ bằng 1.'
    bank[183]['why'][4] = 'Khi đổi quy tắc, cụm một chỉ còn 0 và 2, nên tâm bằng (0 + 2)/2 = 1.'
    bank[1005]['q'] = ('Sau khi chia, nhánh thuần có tổng trọng số mẫu là 1. Nhánh còn lại có '
                       'tổng trọng số mẫu là 99 và Gini bằng 0,4. Gini có trọng số sau chia là bao nhiêu?')
    bank[1035]['o'][3] = 'BC đạt minsup nên Apriori không thể dùng BC để tỉa ABC.'
    bank[1071]['q'] = bank[1071]['q'].replace('nằm sát p', 'thỏa d(p, q) ≤ ε')


def core(bank, meta, conflicts):
    blocked = {i for pair in conflicts for i in pair}
    chosen, groups = [], set()
    for t in range(16):
        families, levels = Counter(), Counter()
        def rank(q):
            level, family, _ = meta[q['id']]
            return (families[family], levels[level], not bool(q['image']),
                    not bool(q['b']), -len(q['ref']), q['id'])
        # Numeric, multiple, single. Alternate formats within each topic.
        counts = (6, 3, 11) if t < 13 else (4, 2, 8 if t == 13 else 7)
        pool = [q for q in bank if q['t'] == t and q['id'] not in blocked]
        for n in range(max(counts)):
            for size, count in zip((0, 5, 4), counts):
                if n >= count:
                    continue
                q = min((q for q in pool if len(q['o']) == size and q['g'] not in groups), key=rank)
                chosen.append(q['id'])
                groups.add(q['g'])
                level, family, _ = meta[q['id']]
                families[family] += 1
                levels[level] += 1
    return chosen


def integrate(src, update):
    def data(key):
        return json.JSONDecoder().raw_decode(src.split(key, 1)[1])[0]
    bank = data('const [Q,T,S,files]=')[0]
    ids = core(bank, data('const metadata24='), data('const exclusions24='))
    new = hard25.questions(bank)
    def extend(payload):
        corrections(payload[0])
        payload[0].extend(new)
    src = update(src, 'const [Q,T,S,files]=', extend)
    src = update(src, 'const metadata24=', lambda m: m.extend([3, q['g'], False] for q in new))
    scripts = '\n;\n'.join((ROOT/'content/v25'/name).read_text(encoding='utf8')
                          for name in ('formats.js', 'models.js', 'study.js'))
    marker = '\nroute20()\n</script>'
    for old, new_text in [
        ('function sim17(){', 'function sim17(initial=0){'),
        ('let m=0,d=0,i=0', 'let m=initial,d=0,i=0'),
        ('1.250 câu', '1.350 câu'), ("['1.250','Câu", "['1.350','Câu"),
        ("['350','Bài", "['450','Bài"), ('Bản 24</div>', 'Bản 25.2</div>'),
        ('INT3209 · V24 ·', 'INT3209 · V25.2 ·'),
        ('Đề thường rút từ toàn bộ 1.350 câu.', 'Đề thường rút từ 1.250 câu đầu. 100 bài suy luận mới dành cho luyện riêng.'),
        ("btn('400 câu nâng cao','extraBank()')", "btn('300 câu trọng tâm','extraBank(4)')+btn('100 bài suy luận','extraBank(5)')+btn('400 câu nâng cao','extraBank()')"),
        ('<button class="bare" onclick="extraBank(3)">', '<a class="lesson" href="#chuyen-sau">300 câu trọng tâm · 100 bài suy luận</a><button class="bare" onclick="extraBank(3)">'),
        ("[1,'Ngân hàng','bank()']", "[18,'Luyện chuyên sâu',\"location.hash='#chuyen-sau'\"],[1,'Ngân hàng','bank()']"),
        ('const release20=24;', 'const release20=25.2;'),
        ('version18=q=>q.phase||', "version18=q=>q.phase===43?'v25':q.phase||"),
        ('Q.filter(q=>q.t===t&&type(q)===k)', 'Q.filter(q=>q.phase!==43&&q.t===t&&type(q)===k)'),
        ('filter.bonus===3?q.id>=1000', 'filter.bonus===4?core25.has(q.id):filter.bonus===5?q.phase===43:filter.bonus===3?q.id>=1000&&q.id<1250'),
        ("filter.bonus===3?'250", "filter.bonus===4?'300 câu trọng tâm':filter.bonus===5?'100 bài suy luận':filter.bonus===3?'250"),
        ('  const worked=h.match', "  if(h==='#chuyen-sau')return study25()\n  const worked=h.match"),
        (marker, '\n;\nconst core25=new Set('+json.dumps(ids)+')\n'+scripts+marker),
    ]:
        if old not in src:
            raise ValueError(old)
        src = src.replace(old, new_text)
    return src
