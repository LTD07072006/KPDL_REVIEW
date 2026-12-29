"""Extend the live bank after the versioned source patches have run."""
import json

import calibrate24
from questions24 import add_questions, rows


def update(src, marker, edit):
    start = src.index(marker) + len(marker)
    value, end = json.JSONDecoder().raw_decode(src, start)
    edit(value)
    return src[:start] + json.dumps(value, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + src[end:]


def extend(q, row, theory=False):
    option, reason, chosen = row
    options = q['options' if theory else 'o']
    key = q['key' if theory else 'a']
    if len(options) != 4 or len(key) < 2 or chosen not in ('0', '1'):
        raise ValueError(row)
    options.append(option)
    q['why'].append(reason)
    if chosen == '1':
        key.append(4)
    if 'truth' in q:
        q['truth'].append((chosen == '1') != q['neg'])


def validate(items, theory=False):
    for q in items:
        options = q['options' if theory else 'o']
        key = q['key' if theory else 'a']
        if not options:
            continue
        if (len(options) != len(set(options)) or len(options) != len(q['why'])
                or len(key) > 1 and len(options) < 5 or not 0 < len(key) < len(options)
                or sorted(set(key)) != key or min(key) < 0 or max(key) >= len(options)):
            raise ValueError(q)


def integrate(src, name):
    other = {key: row for key, *row in rows('other.txt')}

    def standalone(items, prefix):
        for q in items:
            if q['o'] and len(q['a']) > 1:
                extend(q, other[prefix+str(q['id']+1)])
        validate(items)

    src = src.replace("letters='ABCD'", "letters='ABCDE'")
    if name != 'index.html':
        prefix = 'D' if name == 'dm01.html' else 'T'
        return update(src, 'const [Q,T]=', lambda data: standalone(data[0], prefix)).replace(
            "key='int3209.dm01.1'", "key='int3209.dm01.2'").replace(
            "key='int3209.slides12.1'", "key='int3209.slides12.2'")

    bank = []
    def main(data):
        for number, *row in rows('fifth.txt'):
            extend(data[0][int(number)-1], row)
        lessons, _ = json.JSONDecoder().raw_decode(src.split('const [lessons21,figures21,readingNotes]=')[1])
        add_questions(data[0], data[3], lessons[0])
        validate(data[0])
        bank.extend(data[0])

    def fixed(data):
        standalone(data['original'], 'D')
        for n, paper in enumerate(data['sets']):
            paper['version'] += '.5'
            for j, item in enumerate(paper['items']):
                q = (bank if n else data['original'])[item['id']]
                if len(q['o']) == 5:
                    item['order'].insert((n+j) % 5, 4)
                if sorted(item['order']) != list(range(len(q['o']))):
                    raise ValueError(item)

    def theory(book):
        for g, units in book.items():
            for i, unit in enumerate(units, 1):
                if len(unit['key']) > 1:
                    extend(unit, other[f'{g}.{i}'], True)
            validate(units, True)

    src = update(src, 'const [Q,T,S,files]=', main)
    src = update(src, 'const fixedData19=', fixed)
    src = update(src, 'const thBook=', theory)
    src = update(src, 'const revisions = ', lambda rev: rev.update(
        {str(q['id']): 'five-1' for q in bank[:1000] if len(q['o']) == 5}))
    src = update(src, 'const revisions = ', lambda rev: rev.update(
        {str(i): 'v24' for i in range(1000,1055)}))
    src = src.replace('thOrder=shuffle([0,1,2,3])',
                      'thOrder=shuffle(thBook[thG][thN-1].options.map((_,i)=>i))')
    for old,new in [
        ('function target17(q){', 'function target17(q){\n if(q.skill)return {L:q.skill}'),
        ('INT3209 · V23 ·', 'INT3209 · V24 ·'), ('Bản 23</div>', 'Bản 24</div>'),
        ('1.000 câu', '1.250 câu'), ("['1.000','Câu", "['1.250','Câu"),
        ("['560','Chọn", "['700','Chọn"), ("['160','Chọn", "['200','Chọn"),
        ("['280','Bài", "['350','Bài"), ('720 câu lý thuyết','900 câu lý thuyết'),
        ('160 câu chọn nhiều','200 câu chọn nhiều, mỗi câu có ít nhất 5 phương án'),
        ('560 câu chọn một','700 câu chọn một'),
        ('${filter.bonus===1?', '''${filter.bonus===3?`<div class="card row"><label>Nhóm câu mới <select onchange="filter.phase=Number(this.value);listing()"><option value="0">Tất cả 250 câu</option><option value="33">110 lý thuyết</option><option value="34">70 bài số</option><option value="35">40 đọc hình</option><option value="36">30 tình huống</option></select></label>${btn('Thi bộ 55 câu cố định','start([...Q.slice(1110,1125),...Q.slice(1000,1040)],true)','primary')}</div>`:''}${filter.bonus===1?'''),
        ('q.id>=600','q.id>=600&&q.id<1000'), ('it.id>=600','it.id>=600&&it.id<1000'),
        ("filter.bonus===2?'100 câu", "filter.bonus===3?'250 câu mới · #1001–1250':filter.bonus===2?'100 câu"),
        ('filter.bonus===2?q.id', 'filter.bonus===3?q.id>=1000&&(!filter.phase||q.phase===filter.phase):filter.bonus===2?q.id'),
        ('<button class="bare" onclick="extraBank()">',
         '<button class="bare" onclick="extraBank(3)">250 câu mới</button><button class="bare" onclick="extraBank()">'),
        ("btn('Câu 501–600','extraBank(2)')", "btn('Câu 501–600','extraBank(2)')+btn('250 câu mới','extraBank(3)')"),
        ("key='int3209.fixed19.'", "key='int3209.fixed19.five.'"),
    ]:
        if old not in src:
            raise ValueError(old)
        src = src.replace(old,new)
    return calibrate24.integrate(src,bank)
